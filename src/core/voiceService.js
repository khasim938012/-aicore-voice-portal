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
        
        this.synth.cancel(); // Stop current speech
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = appState.currentLanguage;
        utterance.rate = 1.0;
        
        utterance.onstart = () => { appState.isSpeaking = true; };
        utterance.onend = () => { appState.isSpeaking = false; };
        
        this.synth.speak(utterance);
    }

    handleCommand(text) {
        // Universal Commands
        if (text.includes("mute") || text.includes("stop listening")) {
            this.speak("Muting my microphone.");
            appState.aiMuted = true;
            this.recognition.stop();
            return;
        }

        // Specific Scheme/Job/Skill Commands (Dynamic matching)
        Promise.all([
            import('../db/schemes.js'),
            import('../db/jobs.js'),
            import('../db/skills.js')
        ]).then(([schemesModule, jobsModule, skillsModule]) => {
            const allItems = [...schemesModule.SCHEMES, ...jobsModule.JOBS, ...skillsModule.SKILLS];
            for (const item of allItems) {
                const titleLower = item.title.toLowerCase();
                if (text.includes(titleLower) || (item.id && text.includes(item.id))) {
                    
                    if (skillsModule.SKILLS.includes(item)) {
                        this.speak(`Opening course details for ${item.title}.`);
                        window.dispatchEvent(new CustomEvent('aicore-nav', { detail: 'skills' }));
                        // Filter to the specific category first
                        setTimeout(() => {
                            if(window.filterSkills) window.filterSkills(item.category);
                            setTimeout(() => {
                                // Simulate click on the specific skill card (in a real app, we'd trigger the modal directly)
                                this.speak(`Would you like to enroll in ${item.title}? This is a ${item.duration} course by ${item.provider}. Say yes to confirm.`);
                                // For simulation, just trigger the confirm manually after a short delay
                                setTimeout(() => {
                                    if(confirm(`Enroll in ${item.title} (${item.duration}) provided by ${item.provider}?`)) {
                                        this.speak("Enrollment successful. You can find course materials in your vault.");
                                        import('../ui/renderEngine.js').then(r => r.renderEngine.showToast(`Successfully enrolled in ${item.title}!`, "success"));
                                    }
                                }, 3000);
                            }, 500);
                        }, 500);
                        return;
                    }

                    this.speak(`Opening details for ${item.title}.`);
                    // Find out which view this belongs to
                    const targetView = schemesModule.SCHEMES.includes(item) ? 'schemes' : 'jobs';
                    window.dispatchEvent(new CustomEvent('aicore-nav', { detail: targetView }));
                    
                    setTimeout(() => {
                        import('../ui/views.js').then(v => {
                            v.views.renderSchemeWorkflow(item); // Note: renderSchemeWorkflow handles both
                        });
                    }, 500); // Wait for view to switch
                    return;
                }
            }

            // Navigation Router Fallback
            const navMap = {
                'home': ['home', 'dashboard', 'main'],
                'schemes': ['schemes', 'government schemes', 'yojana'],
                'scam': ['scam', 'fake', 'fraud', 'detect'],
                'jobs': ['job', 'work', 'scholarship', 'vacancy'],
                'skills': ['skill', 'course', 'learn', 'education'],
                'vault': ['vault', 'documents', 'form guidance', 'upload'],
                'sos': ['emergency', 'sos', 'police', 'ambulance']
            };

            for (const [target, keywords] of Object.entries(navMap)) {
                if (keywords.some(k => text.includes(k))) {
                    this.speak(`Opening ${target} page.`);
                    // Trigger global navigation event (to be handled in views.js)
                    window.dispatchEvent(new CustomEvent('aicore-nav', { detail: target }));
                    return;
                }
            }

            // Contextual AI Response placeholder
            this.speak("I heard you say: " + text + ". How can I assist you with that?");
        });
    }

    toggleMute() {
        appState.aiMuted = !appState.aiMuted;
        if (appState.aiMuted) {
            this.recognition.stop();
            this.speak("AI Muted.");
        } else {
            this.recognition.start();
            this.speak("AI Unmuted. I am listening.");
        }
    }
}

export const aiVoice = new VoiceService();
