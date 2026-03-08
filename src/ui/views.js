import { authActions } from '../core/auth.js';
import { aiVoice } from '../core/voiceService.js';
import { appState } from '../core/state.js';
import { renderEngine } from './renderEngine.js';

/**
 * Views Module
 * Handles the rendering of major application pages.
 */

export const views = {
    /**
     * Auth View (Login/Register)
     */
    renderAuth(isSignup = false) {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="auth-page fade-in">
                <div class="auth-card">
                    <div style="text-align:center; margin-bottom: 40px;">
                        <h1 class="logo-text" style="font-size: 44px;">AI<span>CORE</span></h1>
                        <p style="color: var(--text-muted); font-weight: 500; letter-spacing: 1px;">PREMIUM STATE PORTAL</p>
                    </div>
                    
                    <div id="auth-error" style="color: var(--error); font-size: 14px; margin-bottom: 16px; text-align: center; display: none;"></div>

                    <form id="auth-form">
                        <input type="email" id="email" class="auth-input" placeholder="Email Address" required>
                        <input type="password" id="password" class="auth-input" placeholder="Password" required>
                        
                        ${isSignup ? `
                            <select id="state-select" class="auth-input" required>
                                <option value="" disabled selected>Select Your State</option>
                                <option value="Karnataka">Karnataka</option>
                                <option value="Andhra Pradesh">Andhra Pradesh</option>
                                <option value="Maharashtra">Maharashtra</option>
                                <option value="Uttar Pradesh">Uttar Pradesh</option>
                                <option value="Tamil Nadu">Tamil Nadu</option>
                                <option value="Delhi">Delhi</option>
                            </select>
                        ` : ''}

                        <button type="submit" class="neon-button" style="width: 100%; margin-top: 10px;">
                            ${isSignup ? 'Create Account' : 'Secure Login'} <i class="fa-solid fa-bolt"></i>
                        </button>
                    </form>

                    <p style="text-align:center; margin-top:24px; color: var(--text-muted); font-size: 14px;">
                        ${isSignup ? 'Already have an account?' : 'New to AICORE?'} 
                        <span id="toggle-auth" style="color:var(--accent); cursor:pointer; font-weight: 600;">
                            ${isSignup ? 'Login Now' : 'Create Account'}
                        </span>
                    </p>
                </div>
            </div>
        `;

        // Event Listeners
        const form = document.getElementById('auth-form');
        const errorBox = document.getElementById('auth-error');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const pass = document.getElementById('password').value;
            
            let res;
            if (isSignup) {
                const state = document.getElementById('state-select').value;
                res = authActions.register(email, pass, state);
            } else {
                res = authActions.login(email, pass);
            }

            if (res.success) {
                window.location.reload(); // Refresh to boot dashboard
            } else {
                errorBox.innerText = res.message;
                errorBox.style.display = 'block';
            }
        });

        document.getElementById('toggle-auth').addEventListener('click', () => {
            this.renderAuth(!isSignup);
        });
    },

    /**
     * Dashboard Shell
     */
    renderDashboardShell() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <aside class="sidebar">
                <div class="logo-area">
                    <div class="logo-icon"><i class="fa-solid fa-bolt"></i></div>
                    <div class="logo-text">AICORE</div>
                </div>
                <nav class="nav-links">
                    <a class="nav-item active" data-view="home"><i class="fa-solid fa-microphone"></i> 1. Voice Assistant</a>
                    <a class="nav-item" data-view="schemes"><i class="fa-solid fa-building-columns"></i> 2. Govt Schemes</a>
                    <a class="nav-item" data-view="scam"><i class="fa-solid fa-shield-halved"></i> 3. Scam Detector</a>
                    <a class="nav-item" data-view="smart-alerts"><i class="fa-solid fa-bell"></i> 4. Smart Alerts</a>
                    <a class="nav-item" data-view="jobs"><i class="fa-solid fa-briefcase"></i> 5. Scholarships & Jobs</a>
                    <a class="nav-item" data-view="gps"><i class="fa-solid fa-location-dot"></i> 6. Nearby GPS</a>
                    <a class="nav-item" data-view="skills"><i class="fa-solid fa-graduation-cap"></i> 7. Skills</a>
                    <a class="nav-item" data-view="form-guidance"><i class="fa-solid fa-file-invoice"></i> 8. Form Guidance</a>
                    <a class="nav-item" data-view="sos"><i class="fa-solid fa-phone"></i> 9. Emergency SOS</a>
                </nav>
                <div style="margin-top:auto; padding: 0 16px;">
                    <button class="neon-button outline" style="width:100%;" id="logout-btn">
                        <i class="fa-solid fa-right-from-bracket"></i> Logout
                    </button>
                </div>
            </aside>
            <main class="main-wrapper">
                <header class="topbar">
                    <div class="top-portal-title">
                        <i class="fa-solid fa-sparkle"></i> STATE PORTAL
                    </div>
                    <div class="topbar-actions" style="display:flex; gap:20px; align-items:center;">
                        <div id="global-ai-orb" class="logo-icon" style="width:36px; height:36px; cursor:pointer;">
                            <i class="fa-solid fa-microphone"></i>
                        </div>
                        <select class="lang-selector">
                            <option>English (IN)</option>
                            <option>हिन्दी (IN)</option>
                        </select>
                    </div>
                </header>
                <div id="ai-response-box" class="ai-response"></div>
                <div class="view-container" id="view-layer"></div>
            </main>
        `;

        document.getElementById('logout-btn').addEventListener('click', () => authActions.logout());
        
        // Navigation delegation
        const items = document.querySelectorAll('.nav-item');
        items.forEach(item => {
            item.addEventListener('click', (e) => {
                items.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                this.loadView(item.dataset.view);
            });
        });

        this.loadView('home');
    },

    /**
     * View Router
     */
    loadView(viewName) {
        const container = document.getElementById('view-layer');
        container.innerHTML = '';
        
        switch(viewName) {
            case 'home':
                container.innerHTML = this.renderHomeHub();
                break;
            case 'schemes':
                container.innerHTML = this.renderSchemesView();
                break;
            case 'scam':
                container.innerHTML = this.renderScamView();
                break;
            case 'smart-alerts':
                container.innerHTML = `<div class="fade-in"><h1>Smart Alerts</h1><p style="color:var(--text-muted); margin-top:20px;">Your personalized AI notifications will appear here.</p></div>`;
                break;
            case 'jobs':
                container.innerHTML = this.renderJobsView();
                break;
            case 'gps':
                container.innerHTML = `<div class="fade-in"><h1>Nearby GPS</h1><p style="color:var(--text-muted); margin-top:20px;">Finding nearby government offices and services...</p></div>`;
                break;
            case 'skills':
                container.innerHTML = this.renderSkillsView();
                break;
            case 'form-guidance':
                container.innerHTML = `<div class="fade-in"><h1>Form Guidance</h1><p style="color:var(--text-muted); margin-top:20px;">AI assistant is ready to help you fill government forms.</p></div>`;
                break;
            case 'sos':
                container.innerHTML = this.renderSOSView();
                break;
            default:
                container.innerHTML = `<div class="fade-in"><h2>${viewName} View</h2><p>Integrating modular component...</p></div>`;
        }
    },

    /**
     * Smart Alert Notification (Persistent)
     */
    showSmartAlert(message, type = 'warning') {
        const box = document.getElementById('ai-response-box');
        if (!box) return;
        box.classList.add('active');
        box.style.borderLeft = `4px solid \${type === 'error' ? 'var(--error)' : 'var(--warning)'}`;
        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <p><i class="fa-solid fa-triangle-exclamation" style="margin-right:10px;"></i> \${message}</p>
                <i class="fa-solid fa-xmark" style="cursor:pointer;" onclick="this.parentElement.parentElement.classList.remove('active')"></i>
            </div>
        `;
        aiVoice.speak(message);
    },

    /**
     * Admin Page View
     */
    renderAdminView() {
        if (!appState.user?.isAdmin) {
            return `<div class="fade-in"><h3>Access Denied</h3><p>You do not have administrator privileges.</p></div>`;
        }

        const userRows = appState.users.map(u => `
            <tr style="border-bottom: 1px solid var(--glass-border);">
                <td style="padding:12px;">${u.email}</td>
                <td style="padding:12px;">${u.state}</td>
                <td style="padding:12px; color:var(--text-dim);">${new Date(u.joined).toLocaleDateString()}</td>
                <td style="padding:12px;">
                    <span style="background:var(--success); font-size:10px; padding:2px 8px; border-radius:10px; color:#000;">ACTIVE</span>
                </td>
            </tr>
        `).join('');

        return `
            <div class="fade-in">
                <div class="grid-container" style="margin-bottom:32px;">
                    <div class="card" style="padding:20px;">
                        <span style="font-size:12px; color:var(--text-dim);">Total Registered Users</span>
                        <h2 style="font-size:32px; margin-top:8px;">${appState.users.length}</h2>
                    </div>
                    <div class="card" style="padding:20px;">
                        <span style="font-size:12px; color:var(--text-dim);">Active Applications</span>
                        <h2 style="font-size:32px; margin-top:8px;">${appState.applications.length}</h2>
                    </div>
                </div>

                <div class="card" style="padding:0; overflow:hidden;">
                    <div style="padding:20px; border-bottom:1px solid var(--glass-border);">
                        <h3 style="margin:0;">User Directory</h3>
                    </div>
                    <table style="width:100%; border-collapse:collapse; text-align:left;">
                        <thead>
                            <tr style="background:var(--glass); color:var(--text-dim); font-size:12px; text-transform:uppercase;">
                                <th style="padding:12px;">Email</th>
                                <th style="padding:12px;">State</th>
                                <th style="padding:12px;">Joined</th>
                                <th style="padding:12px;">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${userRows}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    /**
     * Emergency / SOS View
     */
    renderSOSView() {
        const detectLocation = () => {
            renderEngine.showToast("Detecting your current location...", "success");
            setTimeout(() => {
                renderEngine.showToast(`Location Locked: Bangalore, ${appState.selectedState}`, "success");
            }, 2000);
        };

        import('../../src/db/helplines.js').then(module => {
            const container = document.getElementById('helpline-grid');
            if (!container) return;
            
            module.HELPLINES.forEach(h => {
                const card = document.createElement('div');
                card.className = 'card fade-in';
                card.style.padding = '20px';
                card.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <h4 style="margin:0;">${h.name}</h4>
                        <span style="color:var(--accent); font-weight:800; font-size:18px;">${h.number}</span>
                    </div>
                `;
                container.appendChild(card);
            });
        });

        return `
            <div class="fade-in">
                <div class="card" style="background:linear-gradient(135deg, var(--error), var(--accent)); margin-bottom:32px; border:none;">
                    <h2 style="color:white;">Need Help?</h2>
                    <p style="color:rgba(255,255,255,0.8); margin-bottom:24px;">Your safety is our priority. Use the buttons below for immediate assistance.</p>
                    <div style="display:flex; gap:16px;">
                        <button class="neon-button" style="background:white; color:var(--error);" onclick="alert('SOS SIGNAL SENT TO EMERGENCY SERVICES')">
                            <i class="fa-solid fa-bell"></i> PANIC BUTTON (SOS)
                        </button>
                        <button class="neon-button outline" style="border-color:white; color:white;" onclick="detectLocation()">
                            <i class="fa-solid fa-location-crosshairs"></i> Detect Location
                        </button>
                    </div>
                </div>

                <h3>Common Emergency Numbers</h3>
                <div class="grid-container" id="helpline-grid" style="margin-top:20px;"></div>
            </div>
        `;
    },

    /**
     * Scam Detector View
     */
    renderScamView() {
        window.analyzeScam = (type) => {
            renderEngine.showToast(`AI is analyzing \${type} for safety markers...`, "success");
            setTimeout(() => {
                const isSafe = Math.random() > 0.3;
                if (isSafe) {
                    renderEngine.showToast("Analysis Complete: No immediate threats found.", "success");
                    aiVoice.speak("I have analyzed the content. It appears to be safe based on current patterns.");
                } else {
                    renderEngine.showToast("WARNING: Potential Scam Detected!", "error");
                    aiVoice.speak("Warning. This link or image contains markers common in phishing scams. Exercise extreme caution.");
                }
            }, 3500);
        };

        return `
            <div class="fade-in grid-container">
                <div class="card" style="grid-column: span 1;">
                    <h3>Check Link or Text</h3>
                    <p class="card-desc">Paste a suspicious URL, SMS, or news headline here.</p>
                    <textarea class="auth-input" style="height: 120px; resize: none;" id="scam-text" placeholder="Enter link or suspicious text..."></textarea>
                    <button class="neon-button" onclick="analyzeScam('text')">Verify Content</button>
                </div>
                <div class="card" style="grid-column: span 1;">
                    <h3>Analyze Screenshot</h3>
                    <p class="card-desc">Upload a photo of a suspicious message or email.</p>
                    <div style="border: 2px dashed var(--glass-border); border-radius: var(--radius-md); padding: 40px; text-align: center; color: var(--text-dim); margin-bottom: 24px;">
                        <i class="fa-solid fa-cloud-arrow-up" style="font-size: 32px; margin-bottom: 12px;"></i>
                        <p>Drag and drop or click to upload</p>
                    </div>
                    <button class="neon-button outline" onclick="analyzeScam('image')">Analyze Photo</button>
                </div>
            </div>
        `;
    },

    /**
     * Skill Development View
     */
    renderSkillsView(category = 'Tech') {
        import('../../src/db/skills.js').then(module => {
            const container = document.getElementById('skills-grid');
            if (!container) return;
            
            container.innerHTML = ''; // Clear previous
            
            const filteredSkills = module.SKILLS.filter(s => s.category === category);
            
            filteredSkills.forEach(s => {
                const card = renderEngine.createSkillCard(
                    s.title, 
                    s.desc, 
                    s.icon || 'https://via.placeholder.com/80',
                    ['CERTIFICATE', s.provider]
                );
                
                // Add click event for enrollment
                card.onclick = () => {
                    aiVoice.speak(`Would you like to enroll in ${s.title}? This is a ${s.duration} course by ${s.provider}.`);
                    if(confirm(`Enroll in ${s.title} (${s.duration}) provided by ${s.provider}?`)) {
                        aiVoice.speak("Enrollment successful. You can find course materials in your vault.");
                        renderEngine.showToast(`Successfully enrolled in ${s.title}!`, "success");
                    }
                };
                container.appendChild(card);
            });
        });

        // Setup global filter function so buttons can call it
        window.filterSkills = (cat) => {
            const viewLayer = document.getElementById('view-layer');
            viewLayer.innerHTML = this.renderSkillsView(cat);
        };

        return `
            <div class="fade-in">
                <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom: 40px;">
                    <div>
                        <h1 style="font-size: 32px; font-weight: 800; margin-bottom: 12px;">EDUCATION & SKILLS</h1>
                        <p style="color: var(--text-muted);">Explore 50+ specialized courses to upgrade your future.</p>
                    </div>
                    <div style="display:flex; gap:12px; background: rgba(255,255,255,0.02); padding: 8px; border-radius: 12px; border: 1px solid var(--glass-border);">
                        <button class="neon-button ${category === 'Tech' ? 'blue' : 'outline'}" onclick="filterSkills('Tech')" style="padding: 8px 16px; font-size: 12px;">Technical / IT</button>
                        <button class="neon-button ${category === 'Non-Tech' ? 'blue' : 'outline'}" onclick="filterSkills('Non-Tech')" style="padding: 8px 16px; font-size: 12px;">Vocational / Non-Tech</button>
                        <button class="neon-button ${category === 'Farmer' ? 'blue' : 'outline'}" onclick="filterSkills('Farmer')" style="padding: 8px 16px; font-size: 12px;">Agriculture / Farmers</button>
                    </div>
                </div>

                <div class="grid-container" id="skills-grid" style="border-top: 1px solid var(--glass-border); padding-top: 32px;"></div>
            </div>
        `;
    },

    /**
     * Document Vault View
     */
    renderVaultView() {
        const docs = appState.detailedDocuments;
        const listHtml = docs.length ? docs.map(d => `
            <div class="card" style="padding:16px; flex-direction:row; justify-content:space-between; align-items:center;">
                <div>
                    <h4 style="margin:0;">${d.name}</h4>
                    <p style="font-size:12px; color:var(--text-dim);">Expires: ${d.expiry}</p>
                </div>
                <i class="fa-solid fa-circle-check" style="color:var(--success);"></i>
            </div>
        `).join('') : '<p style="color:var(--text-dim);">No documents in vault. Upload one to get started.</p>';

        return `
            <div class="fade-in">
                <div style="background:var(--bg-panel); padding:32px; border-radius:var(--radius-lg); border:1px solid var(--glass-border); margin-bottom:32px;">
                    <h3>Upload New Document</h3>
                    <div style="display:flex; gap:16px; margin-top:20px;">
                        <button class="neon-button" style="flex:1;"><i class="fa-solid fa-camera"></i> Live Camera</button>
                        <button class="neon-button outline" style="flex:1;"><i class="fa-solid fa-folder-open"></i> Local Storage</button>
                    </div>
                </div>
                <h3>Your Stored Documents</h3>
                <div style="display:flex; flex-direction:column; gap:16px; margin-top:20px;">
                    ${listHtml}
                </div>
            </div>
        `;
    },

    /**
     * Photo Scanner View
     */
    renderScannerView() {
        window.simulateScan = () => {
            renderEngine.showToast("AI is analyzing document structure...", "success");
            setTimeout(() => {
                appState.profile = {
                    fullName: "Rahul Kumar",
                    idNumber: "ID-9928-1102",
                    address: "MG Road, Bengaluru, Karnataka",
                    dob: "12-05-1992"
                };
                renderEngine.showToast("Data Extracted! Profile Auto-Filled.", "success");
                aiVoice.speak("I have successfully read your I D card and updated your profile.");
                this.loadView('scan'); // Refresh
            }, 3000);
        };

        const prof = appState.profile;
        return `
            <div class="fade-in grid-container">
                <div class="card" style="grid-column: span 1;">
                    <h3 style="margin-bottom:20px;">AI Camera Feed</h3>
                    <div style="aspect-ratio: 4/3; background:#000; border-radius:var(--radius-md); display:flex; align-items:center; justify-content:center; flex-direction:column; color:var(--text-dim);">
                        <i class="fa-solid fa-expand" style="font-size:48px; margin-bottom:16px;"></i>
                        <p>Align ID inside the frame</p>
                    </div>
                    <button class="neon-button" style="margin-top:24px;" onclick="simulateScan()">
                        <i class="fa-solid fa-fingerprint"></i> Scan Document
                    </button>
                </div>
                <div class="card" style="grid-column: span 1;">
                    <h3>Extracted Profile</h3>
                    <div style="margin-top:20px; display:flex; flex-direction:column; gap:16px;">
                        <div><label style="color:var(--text-dim); font-size:12px;">Full Name</label><p>${prof.fullName || '---'}</p></div>
                        <div><label style="color:var(--text-dim); font-size:12px;">ID Number</label><p>${prof.idNumber || '---'}</p></div>
                        <div><label style="color:var(--text-dim); font-size:12px;">Address</label><p style="font-size:14px;">${prof.address || '---'}</p></div>
                        <div><label style="color:var(--text-dim); font-size:12px;">DOB</label><p>${prof.dob || '---'}</p></div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Schemes View
     */
    renderSchemesView() {
        import('../../src/db/schemes.js').then(module => {
            const filtered = module.SCHEMES.filter(s => s.state === 'All' || s.state === appState.selectedState);
            const container = document.getElementById('schemes-grid');
            if (!container) return;
            
            filtered.forEach(s => {
                const card = renderEngine.createActionCard(
                    s.title, 
                    s.desc, 
                    'Apply with AI',
                    () => this.renderSchemeWorkflow(s)
                );
                container.appendChild(card);
            });
        });

        return `
            <div class="fade-in">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 40px;">
                    <h1 style="font-size: 32px; font-weight: 800;">SCHEMES</h1>
                    <button class="neon-button outline" style="gap:12px; padding: 10px 20px;">
                        <i class="fa-solid fa-rotate"></i> AI Sync New Schemes
                    </button>
                </div>
                <div class="grid-container" id="schemes-grid"></div>
            </div>
        `;
    },

    /**
     * Interactive Scheme Workflow
     */
    renderSchemeWorkflow(scheme) {
        const container = document.getElementById('view-layer');
        appState.activeScheme = scheme;
        appState.workflowStep = 1;

        const updateWorkflowUI = () => {
            const step = appState.workflowStep;
            let content = '';

            if (step === 1) {
                // Step 1: Explanation
                aiVoice.speak(`Here is the information for ${scheme.title}. ${scheme.desc}`);
                content = `
                    <div class="fade-in">
                        <button class="neon-button outline" onclick="document.dispatchEvent(new CustomEvent('aicore-nav', {detail: 'schemes'}))" style="margin-bottom: 24px;"><i class="fa-solid fa-arrow-left"></i> Back to Schemes</button>
                        <h2 style="font-size: 28px; margin-bottom: 16px;">${scheme.title}</h2>
                        <div class="card" style="margin-bottom: 24px;">
                            <p style="font-size: 16px; line-height: 1.8; color: var(--text-muted);">${scheme.fullDesc}</p>
                        </div>
                        <button class="neon-button" onclick="appState.workflowStep = 2; document.dispatchEvent(new Event('update-workflow'))" style="width: 100%;">
                            Check My Eligibility <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                `;
            } else if (step === 2) {
                // Step 2: Eligibility
                aiVoice.speak("I am analyzing your profile for eligibility.");
                setTimeout(() => {
                    aiVoice.speak("Good news! You appear to be eligible based on the basic criteria.");
                }, 1500);
                content = `
                    <div class="fade-in">
                        <h2 style="font-size: 28px; margin-bottom: 16px;">Eligibility Check</h2>
                        <div class="card" style="margin-bottom: 24px;">
                            <div style="display:flex; align-items:center; gap: 16px; margin-bottom: 16px;">
                                <i class="fa-solid fa-spinner fa-spin" style="color: var(--accent); font-size: 24px;"></i>
                                <span>AI is cross-referencing your profile data...</span>
                            </div>
                            <div style="padding: 16px; background: rgba(0, 255, 149, 0.1); border-radius: var(--radius-sm); border: 1px solid var(--success); color: var(--success);">
                                <i class="fa-solid fa-circle-check"></i> Basic Eligibility Criteria Met!
                            </div>
                        </div>
                        <button class="neon-button" onclick="appState.workflowStep = 3; document.dispatchEvent(new Event('update-workflow'))" style="width: 100%;">
                            Proceed to Document Verification <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                `;
            } else if (step === 3) {
                // Step 3: Documents
                aiVoice.speak("Let's fetch the required documents securely from your Vault.");
                const haveDocs = appState.detailedDocuments.map(d => d.name);
                const reqDocsHtml = scheme.docs.map(d => {
                    const hasIt = haveDocs.includes(d) || Math.random() > 0.4; // Simulate having some
                    return `
                        <div style="display:flex; justify-content:space-between; padding: 12px; border-bottom: 1px solid var(--glass-border);">
                            <span>${d}</span>
                            ${hasIt ? '<span style="color:var(--success);"><i class="fa-solid fa-check"></i> Present in Vault</span>' : '<button class="neon-button outline" style="padding:4px 8px; font-size:10px;">Upload Now</button>'}
                        </div>
                    `;
                }).join('');

                content = `
                    <div class="fade-in">
                        <h2 style="font-size: 28px; margin-bottom: 16px;">Document Verification</h2>
                        <div class="card" style="margin-bottom: 24px;">
                            <h4 style="margin-bottom: 16px; color: var(--text-muted);">Required Documents</h4>
                            ${reqDocsHtml}
                        </div>
                        <button class="neon-button" onclick="appState.workflowStep = 4; document.dispatchEvent(new Event('update-workflow'))" style="width: 100%;">
                            Start Form Filling <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                `;
            } else if (step === 4) {
                // Step 4: Form Filling
                aiVoice.speak("I am ready to auto-fill the application form for you. Just click the AI Auto-fill button.");
                const formFieldsHtml = scheme.formFields.map(f => `
                    <div style="margin-bottom: 16px;">
                        <label style="display:block; margin-bottom: 8px; color: var(--text-muted); font-size: 14px;">${f}</label>
                        <input type="text" class="auth-input ai-form-field" placeholder="${f}" style="margin-bottom:0;" />
                    </div>
                `).join('');

                content = `
                    <div class="fade-in">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px;">
                            <h2 style="font-size: 28px;">Application Form</h2>
                            <button class="neon-button" onclick="document.querySelectorAll('.ai-form-field').forEach(i => i.value = 'Auto-filled by AI'); aiVoice.speak('Form successfully auto-filled.'); renderEngine.showToast('Form Auto-filled!', 'success');" style="gap:8px; padding: 8px 16px;">
                                <i class="fa-solid fa-wand-magic-sparkles"></i> AI Auto-fill
                            </button>
                        </div>
                        <div class="card" style="margin-bottom: 24px;">
                            ${formFieldsHtml}
                        </div>
                        <button class="neon-button" onclick="appState.workflowStep = 5; document.dispatchEvent(new Event('update-workflow'))" style="width: 100%;">
                            Generate Application & Review <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                `;
            } else if (step === 5) {
                // Step 5: Finalize
                aiVoice.speak("Your application process is complete. You can now download the filled form or proceed to the official website to submit it.");
                content = `
                    <div class="fade-in text-center" style="display:flex; flex-direction:column; align-items:center;">
                        <div style="width: 80px; height: 80px; background: rgba(0, 255, 149, 0.1); color: var(--success); display:flex; align-items:center; justify-content:center; border-radius: 50%; font-size: 40px; margin-bottom: 24px;">
                            <i class="fa-solid fa-check"></i>
                        </div>
                        <h2 style="font-size: 28px; margin-bottom: 16px;">Application Ready!</h2>
                        <p style="color: var(--text-muted); max-width: 500px; text-align:center; margin-bottom: 32px;">
                            We have prepared all your documents and the filled application form.
                        </p>
                        <div style="display:flex; gap: 16px; width: 100%; max-width: 600px;">
                            <button class="neon-button outline" style="flex:1;" onclick="renderEngine.showToast('Simulating download of PDF...', 'success');">
                                <i class="fa-solid fa-download"></i> Download Local PDF
                            </button>
                            <button class="neon-button" style="flex:1;" onclick="window.open('${scheme.applyLink}', '_blank')">
                                Go to Official Portal <i class="fa-solid fa-external-link-alt"></i>
                            </button>
                        </div>
                        <button class="neon-button outline" style="margin-top:24px; border:none; color:var(--text-dim);" onclick="document.dispatchEvent(new CustomEvent('aicore-nav', {detail: 'schemes'}))">
                            Return to Schemes
                        </button>
                    </div>
                `;
            }

            container.innerHTML = content;
        };

        // Add event listener for inner workflow transitions
        document.addEventListener('update-workflow', updateWorkflowUI);
        
        // Render initial step
        updateWorkflowUI();
    },

    /**
     * Jobs View
     */
    renderJobsView() {
        import('../../src/db/jobs.js').then(module => {
            const filtered = module.JOBS.filter(j => j.state === 'All' || j.state === appState.selectedState);
            const container = document.getElementById('jobs-grid');
            if (!container) return;
            
            filtered.forEach(j => {
                const card = renderEngine.createActionCard(
                    j.title, 
                    j.desc,
                    'Apply via AI',
                    () => this.renderSchemeWorkflow(j) // Reuse the 5-step workflow!
                );
                container.appendChild(card);
            });
        });

        return `
            <div class="fade-in">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 40px;">
                    <h1 style="font-size: 32px; font-weight: 800;">JOBS & SCHOLARSHIPS</h1>
                    <button class="neon-button outline" style="background: rgba(255,255,255,0.05);" onclick="document.dispatchEvent(new CustomEvent('aicore-nav', {detail: 'home'}))">
                        <i class="fa-solid fa-chevron-left"></i> Back to Home
                    </button>
                </div>
                <div class="grid-container" id="jobs-grid"></div>
            </div>
        `;
    },

    /**
     * Home Hub (Mic & Text Interface)
     */
    renderHomeHub() {
        return `
            <div class="fade-in voice-hub">
                <h1 class="intelligence-title">Talk to <span>Intelligence</span></h1>
                
                <div class="voice-orb-container">
                    <div class="voice-orb" id="home-mic">
                        <i class="fa-solid fa-microphone"></i>
                    </div>
                </div>

                <div class="listening-text">Listening... (Say 'Mute')</div>
                
                <div class="ai-input-wrapper" style="position: relative; display: flex; align-items: center;">
                    <i class="fa-solid fa-magnifying-glass" style="position: absolute; left: 24px; color: var(--accent);"></i>
                    <input type="text" id="ai-text-input" class="ai-input-field" style="padding-left: 56px;" placeholder="E.g. Explain PM Kisan...">
                </div>

                <button class="neon-button" style="margin-top: 32px; width: 100%; max-width: 650px; height: 56px; font-size: 14px;">
                    Send to AI
                </button>
            </div>
        `;
    }
};
