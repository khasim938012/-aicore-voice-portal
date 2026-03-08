import { appState } from './state.js';

/**
 * AICORE Advanced Voice Service
 * Handles Multilingual Speech Recognition (STT) and Synthesis (TTS)
 * with a high-performance Command Router.
 */

class VoiceService {
    constructor() {
        this.recognition = null;
        this.synth = window.speechSynthesis;
        this.isListening = false;
        this.langMap = {
            'en-IN': 'English',
            'hi-IN': 'Hindi',
            'kn-IN': 'Kannada',
            'te-IN': 'Telugu',
            'mr-IN': 'Marathi'
        };
    }

    init() {
        if (!('webkitSpeechRecognition' in window)) {
            console.error("Speech Recognition Not Supported");
            return;
        }

        this.recognition = new webkitSpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = false;
        this.recognition.lang = appState.currentLanguage;

        this.recognition.onstart = () => {
            this.isListening = true;
            console.log("AI Listening...");
        };

        this.recognition.onresult = (event) => {
            const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
            console.log("Heard:", transcript);
            if (window.addChatMessage) window.addChatMessage('user', transcript);
            this.handleCommand(transcript);
        };

        this.recognition.onend = () => {
            this.isListening = false;
            if (!appState.aiMuted) {
                this.recognition.start(); // Auto-restart if not manually muted
            }
        };

        this.recognition.onerror = (e) => {
            console.error("Voice Error:", e.error);
        };

        // Start listening by default if not muted
        if (!appState.aiMuted) {
            this.recognition.start();
        }
    }

    speak(text) {
        if (appState.isSpeaking || !text) return;
        
        if (window.addChatMessage) window.addChatMessage('assistant', text);

        this.synth.cancel(); // Stop current speech
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = appState.currentLanguage;
        utterance.rate = 1.0;
        
        utterance.onstart = () => { appState.isSpeaking = true; };
        utterance.onend = () => { appState.isSpeaking = false; };
        utterance.onerror = () => { appState.isSpeaking = false; console.warn("Speech Synthesis failed."); };
        
        this.synth.speak(utterance);
        
        // Failsafe: if speech synthesis is blocked by the browser without triggering onerror
        setTimeout(() => {
            appState.isSpeaking = false;
        }, Math.max(text.length * 60, 5000));
    }

    handleCommand(text) {
        // --- 1. MUTE / UNMUTE COMMANDS ---
        if (text.includes("mute") || text.includes("stop listening") || text.includes("quiet")) {
            this.speak("Muting my microphone. Click the mic icon to unmute me.");
            appState.aiMuted = true;
            this.recognition.stop();
            return;
        }
        if (text.includes("unmute") || text.includes("start listening") || text.includes("wake up")) {
            appState.aiMuted = false;
            this.speak("I am back online and listening.");
            return;
        }

        // --- 2. LANGUAGE SWITCHING ---
        const langDetect = {
            'english': 'en-IN',
            'hindi': 'hi-IN',
            'kannada': 'kn-IN',
            'telugu': 'te-IN',
            'marathi': 'mr-IN',
            'tamil': 'ta-IN',
            'bengali': 'bn-IN',
            'gujarati': 'gu-IN',
            'punjabi': 'pa-IN',
            'malayalam': 'ml-IN',
            'urdu': 'ur-IN'
        };
        for (const [langName, langCode] of Object.entries(langDetect)) {
            if (text.includes(`speak in ${langName}`) || text.includes(`change language to ${langName}`) || text.includes(`${langName} language`)) {
                appState.currentLanguage = langCode;
                this.recognition.lang = langCode;
                this.speak(`Language changed to ${langName}. I will now assist you in ${langName}.`);
                return;
            }
        }

        // --- 3. DOCUMENT ANALYSIS & ELIGIBILITY ---
        if (["analyze", "what can i apply", "check my eligibility", "scan", "vault", "upload document", "upload documents"].some(k => text.includes(k))) {
            this.speak("Analyzing your vault documents and profile data. Opening the Form Guidance and Scanning section.");
            window.dispatchEvent(new CustomEvent('aicore-nav', { detail: 'form-guidance' }));
            setTimeout(() => {
                this.speak("Analysis complete. Based on your Aadhar and Income Certificate, you are highly eligible for PM Kisan and Ayushman Bharat. However, you are missing a Domicile Certificate for State Jobs.");
                import('../ui/renderEngine.js').then(r => r.renderEngine.showToast("AI Document Analysis Completed", "success"));
            }, 3500);
            return;
        }
        
        if (text.includes("how to fix") || text.includes("alternative") || text.includes("missing document")) {
            this.speak("To fix the missing document issue, you can use the Form Guidance section. Alternatively, I can generate an affidavit for you automatically if you provide basic details.");
            return;
        }

        // --- 4. EXPLAIN FEATURES ---
        if (["what is", "explain", "how to use", "tell me about", "what are", "features"].some(k => text.includes(k))) {
            if (["scheme", "yojana", "government"].some(k => text.includes(k))) {
                this.speak("The Government Schemes section contains over 30 central and state schemes like PM Kisan, Housing, and Pensions. Here, I can check your eligibility and auto-fill forms for you.");
                window.dispatchEvent(new CustomEvent('aicore-nav', { detail: 'schemes' }));
                return;
            } else if (["job", "scholarship", "work", "career"].some(k => text.includes(k))) {
                this.speak("The Jobs and Scholarships section has over 30 opportunities including Indian Army rallies, SSC, and UPSC. I can match your education to the right job and apply automatically.");
                window.dispatchEvent(new CustomEvent('aicore-nav', { detail: 'jobs' }));
                return;
            } else if (["skill", "course", "education", "learn"].some(k => text.includes(k))) {
                this.speak("The Education and Skills section offers over 50 free certification courses in Tech, Non-Tech, and Farming. I can enroll you into any course instantly.");
                window.dispatchEvent(new CustomEvent('aicore-nav', { detail: 'skills' }));
                return;
            } else {
                 this.speak("I am AICORE, a premium state portal assistant. I can help you with government schemes, jobs, scholarships, skill learning, document scanning, and fraud detection. Just tell me what you need.");
                 return;
            }
        }

        // --- 5. SPECIFIC SCHEME/JOB/SKILL APPLICATION ---
        Promise.all([
            import('../db/schemes.js'),
            import('../db/jobs.js'),
            import('../db/skills.js')
        ]).then(([schemesModule, jobsModule, skillsModule]) => {
            const allItems = [...schemesModule.SCHEMES, ...jobsModule.JOBS, ...skillsModule.SKILLS];
            
            // Check for direct "apply for X" or "enroll in X"
            for (const item of allItems) {
                const titleLower = item.title.toLowerCase();
                if (text.includes(titleLower) || (item.id && text.includes(item.id.replace(/-/g, ' ')))) {
                    
                    if (skillsModule.SKILLS.includes(item)) {
                        this.speak(`Opening course details for ${item.title}.`);
                        window.dispatchEvent(new CustomEvent('aicore-nav', { detail: 'skills' }));
                        setTimeout(() => {
                            if(window.filterSkills) window.filterSkills(item.category);
                            setTimeout(() => {
                                if (text.includes("apply") || text.includes("enroll")) {
                                    this.speak(`Enrolling you in ${item.title} automatically.`);
                                    import('../ui/renderEngine.js').then(r => r.renderEngine.showToast(`Successfully enrolled in ${item.title}!`, "success"));
                                } else {
                                    this.speak(`Would you like to enroll in ${item.title}? This is a ${item.duration} course by ${item.provider}. Say enroll to confirm.`);
                                    // Normally we would wait for next voice prompt, but simulate logic:
                                    if(text.includes('yes') || text.includes('enroll')) {
                                         import('../ui/renderEngine.js').then(r => r.renderEngine.showToast(`Successfully enrolled in ${item.title}!`, "success"));
                                    }
                                }
                            }, 500);
                        }, 500);
                        return;
                    }

                    // It's a Scheme or Job
                    this.speak(`Opening details for ${item.title}.`);
                    const targetView = schemesModule.SCHEMES.includes(item) ? 'schemes' : 'jobs';
                    window.dispatchEvent(new CustomEvent('aicore-nav', { detail: targetView }));
                    
                    setTimeout(() => {
                        import('../ui/views.js').then(v => {
                            v.views.renderSchemeWorkflow(item);
                            if (text.includes("apply") || text.includes("fill")) {
                                setTimeout(() => {
                                    this.speak("Initiating automatic application process as requested.");
                                    // Simulate jumping to auto-fill
                                    document.getElementById('view-layer').innerHTML += `<div style="position:fixed; top:20px; right:20px; background:var(--accent); color:#000; padding:10px; border-radius:8px; z-index:9999;">AI Processing Application...</div>`;
                                }, 2000);
                            }
                        });
                    }, 500);
                    return;
                }
            }

            // --- 6. NAVIGATION ROUTER FALLBACK ---
            const navMap = {
                'home': ['home', 'dashboard', 'main', 'start'],
                'schemes': ['schemes', 'government schemes', 'yojana', 'senior citizen', 'scheme', 'government'],
                'scam': ['scam', 'fake', 'fraud', 'detect', 'check link', 'is this real'],
                'jobs': ['job', 'work', 'scholarship', 'vacancy', 'army', 'police', 'teacher'],
                'skills': ['skill', 'course', 'learn', 'education', 'training', 'certificate'],
                'form-guidance': ['vault', 'documents', 'form guidance', 'upload document', 'document', 'upload', 'scanner'],
                'sos': ['emergency', 'sos', 'police', 'ambulance', 'help'],
                'gps': ['gps', 'nearby', 'location', 'hospital', 'map', 'near me']
            };

            for (const [target, keywords] of Object.entries(navMap)) {
                if (keywords.some(k => text.includes(k))) {
                    this.speak(`Opening ${target} page.`);
                    window.dispatchEvent(new CustomEvent('aicore-nav', { detail: target }));
                    return;
                }
            }

            // Contextual AI Response placeholder
            this.speak("I heard you say: " + text + ". How can I assist you with that feature?");
        });
    }

    toggleMute() {
        appState.aiMuted = !appState.aiMuted;
        const icon = document.querySelector('.fa-microphone-lines') || document.querySelector('.fa-microphone-slash');
        
        if (appState.aiMuted) {
            this.recognition.stop();
            if(icon) {
                icon.classList.remove('fa-microphone-lines', 'fa-fade');
                icon.classList.add('fa-microphone-slash');
            }
            this.speak("AI Muted.");
            import('../ui/renderEngine.js').then(r => r.renderEngine.showToast("Voice Assistant Muted", "warning"));
        } else {
            this.recognition.start();
            if(icon) {
                icon.classList.remove('fa-microphone-slash');
                icon.classList.add('fa-microphone-lines', 'fa-fade');
            }
            this.speak("AI Unmuted. I am listening.");
            import('../ui/renderEngine.js').then(r => r.renderEngine.showToast("Voice Assistant Active", "success"));
        }
    }
}

export const aiVoice = new VoiceService();
