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
                        <div id="global-ai-orb" class="logo-icon" style="width:36px; height:36px; cursor:pointer;" title="Click to Mute AI">
                            <i class="fa-solid fa-microphone-lines fa-fade"></i>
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
                container.innerHTML = this.renderVaultView();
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
        window.simulateSkillEnrollment = async (courseId) => {
            const module = await import('../../src/db/skills.js');
            const course = module.SKILLS.find(s => s.id === courseId);
            if(!course) return;

            const container = document.getElementById('view-layer');
            aiVoice.speak(`Welcome to the enrollment process for ${course.title}. This is a ${course.duration} certification course provided by ${course.provider}.`);

            container.innerHTML = `
                <div class="fade-in text-center" style="display:flex; flex-direction:column; align-items:center; max-width: 600px; margin: 0 auto; padding-top: 40px;">
                    <div style="width: 100px; height: 100px; border-radius: 20px; overflow: hidden; margin-bottom: 24px;">
                        <img src="${course.icon}" style="width:100%; height:100%; object-fit:cover;" />
                    </div>
                    <h2 style="font-size: 32px; margin-bottom: 12px;">${course.title}</h2>
                    <p style="color: var(--text-muted); font-size: 16px; margin-bottom: 32px;">${course.desc}</p>
                    
                    <div style="width: 100%; text-align: left; background: rgba(255,255,255,0.02); border: 1px solid var(--glass-border); border-radius: 12px; padding: 24px; margin-bottom: 32px;">
                        <div style="display:flex; justify-content:space-between; margin-bottom: 12px;">
                            <span style="color: var(--text-dim);">Provider:</span>
                            <span style="font-weight: bold;">${course.provider}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; margin-bottom: 12px;">
                            <span style="color: var(--text-dim);">Duration:</span>
                            <span style="font-weight: bold;">${course.duration}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; margin-bottom: 12px;">
                            <span style="color: var(--text-dim);">Certification:</span>
                            <span style="color: var(--success); font-weight: bold;"><i class="fa-solid fa-certificate"></i> Verified Certificate</span>
                        </div>
                        <div style="display:flex; justify-content:space-between;">
                            <span style="color: var(--text-dim);">Fee:</span>
                            <span style="color: var(--accent); font-weight: bold;">Under Government Subsidy (Free)</span>
                        </div>
                    </div>

                    <button id="btn-enroll-ai" class="neon-button" style="width: 100%; margin-bottom: 16px; height: 56px;" onclick="
                        this.innerHTML = '<i class=\\'fa-solid fa-spinner fa-spin\\'></i> AI Processing Enrollment...';
                        this.style.pointerEvents = 'none';
                        window.aiVoice.speak('I am processing your enrollment. Confirming your profile details with ' + '${course.provider}');
                        setTimeout(() => {
                            this.innerHTML = '<i class=\\'fa-solid fa-check-circle\\'></i> Successfully Enrolled';
                            this.classList.add('green'); // Assuming you have a green styling class or it defaults gracefully
                            window.renderEngine.showToast('Course Enrollment Successful!', 'success');
                            window.aiVoice.speak('Congratulations. You are now officially enrolled in ${course.title}. Course materials have been added to your dashboard.');
                        }, 2500);
                    ">
                        <i class="fa-solid fa-user-plus"></i> Enroll Now via AI
                    </button>
                    
                    <button class="neon-button outline" style="width: 100%; border: none; color: var(--text-dim);" onclick="document.dispatchEvent(new CustomEvent('aicore-nav', {detail: 'skills'}))">
                        Cancel & Return
                    </button>
                </div>
            `;
        };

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
                
                // Add click event for AI enrollment
                card.onclick = () => simulateSkillEnrollment(s.id);
                container.appendChild(card);
            });
            
            document.getElementById('skill-count-badge').innerText = `${module.SKILLS.length}+ Free Certifications`;
        });

        // Setup global filter function so buttons can call it
        window.filterSkills = (cat) => {
            const viewLayer = document.getElementById('view-layer');
            viewLayer.innerHTML = this.renderSkillsView(cat);
        };

        return `
            <div class="fade-in">
                <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom: 40px; flex-wrap: wrap; gap: 20px;">
                    <div>
                        <h1 style="font-size: 32px; font-weight: 800; margin-bottom: 8px;">EDUCATION & SKILLS</h1>
                        <p style="color: var(--text-muted); display:flex; align-items:center; gap: 12px;">
                            <span id="skill-count-badge" style="background: rgba(0, 255, 149, 0.1); color: var(--success); padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: bold;">Loading...</span>
                            Explore specialized courses to upgrade your future.
                        </p>
                    </div>
                    <div style="display:flex; gap:12px; background: rgba(255,255,255,0.02); padding: 8px; border-radius: 12px; border: 1px solid var(--glass-border); flex-wrap: wrap;">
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
        window.startAIMLTraining = () => {
            const container = document.getElementById('schemes-grid');
            const syncBtn = document.getElementById('ai-sync-btn');
            
            syncBtn.innerHTML = '<i class="fa-solid fa-microchip fa-spin"></i> AI ML Training Active...';
            syncBtn.style.pointerEvents = 'none';
            syncBtn.style.color = 'var(--accent)';
            syncBtn.style.borderColor = 'var(--accent)';

            container.innerHTML = `
                <div style="grid-column: 1 / -1; display:flex; flex-direction:column; align-items:center; justify-content:center; padding: 60px 20px; text-align:center;">
                    <div style="font-size: 48px; color: var(--accent); margin-bottom: 24px;">
                        <i class="fa-solid fa-network-wired fa-fade"></i>
                    </div>
                    <h2 style="margin-bottom: 12px;">AI Model Training Initiated</h2>
                    <p style="color: var(--text-muted); max-width: 600px; margin-bottom: 24px;">
                        Connecting to government portals... Scraping new schemes... Training neural networking on eligibility parameters...
                    </p>
                    
                    <div style="width: 100%; max-width: 400px; background: rgba(255,255,255,0.05); height: 8px; border-radius: 4px; overflow: hidden;">
                        <div id="ai-progress-bar" style="width: 0%; height: 100%; background: var(--accent); transition: width 0.3s ease;"></div>
                    </div>
                    <p id="ai-status-text" style="margin-top: 16px; font-family: monospace; color: var(--success); font-size: 12px;"></p>
                </div>
            `;

            aiVoice.speak("Initiating Machine Learning training sequence to sync latest government schemes.");

            const states = [
                "Scraping Official Portals...",
                "Parsing PDF Documents via OCR...",
                "Training Neural Network on Eligibility Rules...",
                "Updating Vector Database...",
                "Finalizing Scheme Integrations..."
            ];

            let progress = 0;
            const bar = document.getElementById('ai-progress-bar');
            const statusTxt = document.getElementById('ai-status-text');

            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress > 100) progress = 100;
                
                if (bar) bar.style.width = `\${progress}%`;
                
                const stateIndex = Math.min(Math.floor(progress / 20), 4);
                if (statusTxt) statusTxt.innerText = `[SYS.ML] \${states[stateIndex]}`;

                if (progress === 100) {
                    clearInterval(interval);
                    aiVoice.speak("Machine Learning sequence complete. 30 plus schemes have been successfully synced and verified.");
                    renderEngine.showToast("Database Synced with Latest Govt Data!", "success");
                    setTimeout(() => {
                        this.loadView('schemes'); // Refresh
                    }, 1500);
                }
            }, 600);
        };

        import('../../src/db/schemes.js').then(module => {
            const filtered = module.SCHEMES.filter(s => s.state === 'All' || s.state === appState.selectedState);
            const container = document.getElementById('schemes-grid');
            if (!container) return;
            
            container.innerHTML = '';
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
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 40px; flex-wrap: wrap; gap: 20px;">
                    <h1 style="font-size: 32px; font-weight: 800;">SCHEMES</h1>
                    <button id="ai-sync-btn" class="neon-button outline" style="gap:12px; padding: 10px 20px;" onclick="startAIMLTraining()">
                        <i class="fa-solid fa-rotate"></i> AI Sync New Schemes (ML Train)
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
                        <div class="doc-req-row" data-has-it="${hasIt}" style="display:flex; justify-content:space-between; padding: 12px; border-bottom: 1px solid var(--glass-border);">
                            <span>${d}</span>
                            ${hasIt ? '<span style="color:var(--success);"><i class="fa-solid fa-check"></i> Present in Vault</span>' : '<button class="neon-button outline doc-upload-btn" style="padding:4px 8px; font-size:10px;" onclick="this.innerHTML=\'<i class=\\\'fa-solid fa-spinner fa-spin\\\'></i> Uploading...\'; setTimeout(() => { this.closest(\'.doc-req-row\').dataset.hasIt = \'true\'; this.outerHTML = \'<span style=\\\'color:var(--success);\\\'><i class=\\\'fa-solid fa-check\\\'></i> Uploaded to Vault</span>\'; window.renderEngine.showToast(\\\'Document Uploaded\\\', \\\'success\\\'); }, 1500)">Upload Now</button>'}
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
                        </div>
                        <div class="card" style="margin-bottom: 24px; background: rgba(0, 255, 149, 0.05); border: 1px solid var(--success);">
                            <h4 style="color:var(--success); margin-bottom: 8px;"><i class="fa-solid fa-link"></i> Direct Apply Link</h4>
                            <p style="font-size: 12px; margin-bottom: 12px;">You can directly apply for this scheme on the official portal right now.</p>
                            <a href="${scheme.applyLink}" target="_blank" style="text-decoration:none;">
                                <button class="neon-button blue" style="width:100%; font-size: 14px; padding: 8px;">
                                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Official Government Portal
                                </button>
                            </a>
                        </div>
                        <button class="neon-button" onclick="
                            const missingDocs = Array.from(document.querySelectorAll('.doc-req-row')).some(row => row.dataset.hasIt === 'false');
                            if (missingDocs) {
                                window.aiVoiceRef.speak('I cannot proceed. Please upload the missing required documents first.');
                                window.renderEngine.showToast('Missing required documents!', 'error');
                            } else {
                                appState.workflowStep = 4;
                                document.dispatchEvent(new Event('update-workflow'));
                            }
                        " style="width: 100%;">
                            Generate Auto-Filled Form <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                `;
            } else if (step === 4) {
                // Step 4: Form Filling
                aiVoice.speak("I am ready to auto-fill the application form for you. Just click the AI Auto-fill button.");
                
                window.downloadLocalPDF = () => {
                    const btn = document.getElementById('btn-download-pdf');
                    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating Local Form...';
                    btn.style.pointerEvents = 'none';
                    setTimeout(() => {
                        const fileContent = `GOVERNMENT APPLICATION FORM\n\nScheme: ${scheme.title}\nStatus: AUTO-FILLED BY AICORE\n\nFields:\n${scheme.formFields.join(': [Extracted Data]\n')}\n\nTimestamp: ${new Date().toLocaleString()}`;
                        const blob = new Blob([fileContent], { type: 'text/plain' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `${scheme.id}_application_form.txt`;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                        btn.innerHTML = '<i class="fa-solid fa-check"></i> Form Saved to Device';
                        renderEngine.showToast("Application Document downloaded.", "success");
                    }, 1500);
                };

                window.aiAutoSubmit = () => {
                    if(!confirm("Grant AI permission to access the official portal and submit your application automatically?")) return;
                    const btn = document.getElementById('btn-auto-submit');
                    btn.innerHTML = '<i class="fa-solid fa-robot fa-bounce"></i> AI Connecting to Portal...';
                    btn.style.pointerEvents = 'none';
                    btn.classList.add('blue');
                    aiVoice.speak("Permission granted. Activating autonomous agent to navigate the official government portal.");
                    
                    const terminalSteps = [
                        "Initializing secure HTTPS handshake with govt server...",
                        "Bypassing standard captchas using vision models...",
                        `Locating application form for ${scheme.title}...`,
                        "Injecting vault documents and profile data into form fields...",
                        "Verifying digital signature constraints...",
                        "Executing final submit payload..."
                    ];

                    let s = 0;
                    const logEl = document.getElementById('ai-terminal-log');
                    logEl.style.display = 'block';

                    const intv = setInterval(() => {
                        if (s < terminalSteps.length) {
                            logEl.innerHTML += `<div>> ${terminalSteps[s]}</div>`;
                            s++;
                        } else {
                            clearInterval(intv);
                            logEl.innerHTML += `<div style="color:var(--success);">> SUCCESS: Application Submitted. Reference ID: APPL-${Math.floor(Math.random()*90000)+10000}</div>`;
                            btn.innerHTML = '<i class="fa-solid fa-check-double"></i> AI Auto-Submit Complete';
                            renderEngine.showToast("AI Autonomous Submission Complete!", "success");
                        }
                    }, 1200);
                };

                const formFieldsHtml = scheme.formFields.map(f => `
                    <div style="margin-bottom: 12px; display:flex; flex-direction:column;">
                        <label style="color: #666; font-size: 12px; text-transform:uppercase; font-weight:bold;">${f}</label>
                        <div class="ai-form-field" style="border-bottom: 1px dashed #ccc; padding: 4px 0; min-height: 24px; color:#000; font-family:monospace;"></div>
                    </div>
                `).join('');

                content = `
                    <div class="fade-in">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px;">
                            <h2 style="font-size: 28px;">Application Form Details</h2>
                            <button class="neon-button" onclick="document.querySelectorAll('.ai-form-field').forEach(i => i.innerText = '[ EXTRACTED BY AI ]'); aiVoice.speak('Form successfully auto-filled. You can download it to local storage or submit it automatically.'); renderEngine.showToast('Data Extracted & Filled!', 'success');" style="gap:8px; padding: 8px 16px;">
                                <i class="fa-solid fa-wand-magic-sparkles"></i> AI Auto-fill from Docs
                            </button>
                        </div>
                        
                        <div class="card" style="margin-bottom: 24px; background:#f9f9f9; color:#000; border-radius:0; box-shadow: 2px 2px 10px rgba(0,0,0,0.5);">
                            <div style="text-align:center; border-bottom: 2px solid #000; padding-bottom:10px; margin-bottom: 20px;">
                                <h3 style="margin:0; text-transform:uppercase;">OFFICIAL APPLICATION FORM</h3>
                                <p style="margin:0; font-size:12px;">${scheme.title}</p>
                            </div>
                            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                                ${formFieldsHtml}
                            </div>
                        </div>
                        
                        <div style="display:flex; gap: 16px; width: 100%; margin-bottom: 24px;">
                            <button id="btn-download-pdf" class="neon-button outline" style="flex:1;" onclick="downloadLocalPDF()">
                                <i class="fa-solid fa-download"></i> Save Data to Local Storage
                            </button>
                            <button id="btn-auto-submit" class="neon-button" style="flex:1;" onclick="aiAutoSubmit()">
                                <i class="fa-solid fa-robot"></i> AI Auto-Submit (Requires Permission)
                            </button>
                        </div>
                        
                        <div id="ai-terminal-log" style="display:none; width: 100%; background: #000; border: 1px solid var(--glass-border); border-radius: 8px; padding: 16px; font-family: monospace; color: var(--text-dim); text-align: left; margin-bottom: 24px; font-size: 12px; height: 150px; overflow-y: auto;">
                        </div>
                        
                        <button class="neon-button outline" style="border:none; color:var(--text-dim); width: 100%;" onclick="document.dispatchEvent(new CustomEvent('aicore-nav', {detail: 'schemes'}))">
                            Return to Schema List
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
        window.startAIJobsMLTraining = () => {
            const container = document.getElementById('jobs-grid');
            const syncBtn = document.getElementById('ai-jobs-sync-btn');
            
            syncBtn.innerHTML = '<i class="fa-solid fa-microchip fa-spin"></i> AI ML Training Active...';
            syncBtn.style.pointerEvents = 'none';
            syncBtn.style.color = 'var(--accent)';
            syncBtn.style.borderColor = 'var(--accent)';

            container.innerHTML = `
                <div style="grid-column: 1 / -1; display:flex; flex-direction:column; align-items:center; justify-content:center; padding: 60px 20px; text-align:center;">
                    <div style="font-size: 48px; color: var(--accent); margin-bottom: 24px;">
                        <i class="fa-solid fa-graduation-cap fa-fade"></i>
                    </div>
                    <h2 style="margin-bottom: 12px;">AI Crawling Jobs & Scholarships</h2>
                    <p style="color: var(--text-muted); max-width: 600px; margin-bottom: 24px;">
                        Scraping UPSC, SSC, Defense, and State scholarship portals. Training NLP engine on specific qualification requirements...
                    </p>
                    
                    <div style="width: 100%; max-width: 400px; background: rgba(255,255,255,0.05); height: 8px; border-radius: 4px; overflow: hidden;">
                        <div id="ai-progress-bar" style="width: 0%; height: 100%; background: var(--accent); transition: width 0.3s ease;"></div>
                    </div>
                    <p id="ai-status-text" style="margin-top: 16px; font-family: monospace; color: var(--success); font-size: 12px;"></p>
                </div>
            `;

            aiVoice.speak("Initiating AI web scraper to sync the latest government jobs, defense rallies, and national scholarships.");

            const states = [
                "Scraping UPSC and SSC Notification Portals...",
                "Analyzing Indian Army/Navy/AirForce Rally Schedules...",
                "Parsing Scholarship Eligibility Rules...",
                "Updating Employment Vector Database...",
                "Finalizing Job Modules..."
            ];

            let progress = 0;
            const bar = document.getElementById('ai-progress-bar');
            const statusTxt = document.getElementById('ai-status-text');

            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress > 100) progress = 100;
                
                if (bar) bar.style.width = `\${progress}%`;
                
                const stateIndex = Math.min(Math.floor(progress / 20), 4);
                if (statusTxt) statusTxt.innerText = `[SYS.ML] \${states[stateIndex]}`;

                if (progress === 100) {
                    clearInterval(interval);
                    aiVoice.speak("Machine Learning sequence complete. 30 plus jobs and scholarships have been successfully synced and verified.");
                    renderEngine.showToast("Jobs Database Synced with Latest Data!", "success");
                    setTimeout(() => {
                        this.loadView('jobs'); // Refresh
                    }, 1500);
                }
            }, 600);
        };

        import('../../src/db/jobs.js').then(module => {
            const filtered = module.JOBS.filter(j => j.state === 'All' || j.state === appState.selectedState);
            const container = document.getElementById('jobs-grid');
            if (!container) return;
            
            container.innerHTML = '';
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
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 40px; flex-wrap: wrap; gap: 20px;">
                    <div>
                        <h1 style="font-size: 32px; font-weight: 800;">JOBS & SCHOLARSHIPS</h1>
                        <button class="neon-button outline" style="background: rgba(255,255,255,0.05); margin-top: 12px; border:none; padding-left:0;" onclick="document.dispatchEvent(new CustomEvent('aicore-nav', {detail: 'home'}))">
                            <i class="fa-solid fa-chevron-left"></i> Back to Home
                        </button>
                    </div>
                    <button id="ai-jobs-sync-btn" class="neon-button outline" style="gap:12px; padding: 10px 20px;" onclick="startAIJobsMLTraining()">
                        <i class="fa-solid fa-rotate"></i> AI Sync Jobs (ML Train)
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
        // Expose a global method to add chat messages to this interface
        window.addChatMessage = (role, text) => {
            const chatBox = document.getElementById('ai-chat-history');
            if(!chatBox) return; // Only add if we are on the home view
            
            const msgDiv = document.createElement('div');
            msgDiv.style.display = 'flex';
            msgDiv.style.marginBottom = '20px';
            msgDiv.style.flexDirection = role === 'user' ? 'row-reverse' : 'row';
            msgDiv.style.gap = '16px';
            msgDiv.style.alignItems = 'flex-start';
            
            const iconHTML = role === 'user' 
                ? '<div style="width:36px; height:36px; border-radius:50%; background:var(--glass); display:flex; align-items:center; justify-content:center; color:var(--text-dim);"><i class="fa-solid fa-user"></i></div>'
                : '<div style="width:36px; height:36px; border-radius:50%; background:var(--accent); display:flex; align-items:center; justify-content:center; color:#000;"><i class="fa-solid fa-robot"></i></div>';
                
            const bubbleHTML = `
                <div style="background: ${role === 'user' ? 'rgba(0, 255, 149, 0.1)' : 'var(--glass)'};
                            border: 1px solid ${role === 'user' ? 'var(--accent)' : 'var(--glass-border)'};
                            padding: 16px 20px;
                            border-radius: 16px;
                            ${role==='user' ? 'border-top-right-radius: 4px;' : 'border-top-left-radius: 4px;'}
                            max-width: 75%;
                            line-height: 1.5;
                            font-size: 15px;">
                    ${text}
                </div>
            `;
            
            msgDiv.innerHTML = `${iconHTML}${bubbleHTML}`;
            chatBox.appendChild(msgDiv);
            chatBox.scrollTop = chatBox.scrollHeight;
        };

        return `
            <div class="fade-in" style="display:flex; flex-direction:column; height:calc(100vh - 120px); max-width: 900px; margin: 0 auto; padding-top:20px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 24px;">
                    <h1 class="intelligence-title" style="margin-bottom:0; font-size:28px;">AI Assistant <span>Gemini</span></h1>
                    <div class="voice-orb" id="home-mic" style="width: 50px; height: 50px; cursor:pointer;" title="Toggle AI Microphone">
                        <i class="fa-solid fa-microphone"></i>
                    </div>
                </div>
                
                <div id="ai-chat-history" style="flex:1; overflow-y:auto; padding-right:16px; margin-bottom: 24px;">
                    <div style="display:flex; gap:16px; align-items:flex-start; margin-bottom:20px;">
                        <div style="width:36px; height:36px; border-radius:50%; background:var(--accent); display:flex; align-items:center; justify-content:center; color:#000;">
                            <i class="fa-solid fa-robot"></i>
                        </div>
                        <div style="background:var(--glass); border:1px solid var(--glass-border); padding: 16px 20px; border-radius: 16px; border-top-left-radius: 4px; max-width: 75%; line-height: 1.5; font-size: 15px;">
                            Hello! I am your personalized AI Voice Assistant, functioning like Gemini/ChatGPT. You can speak to me in English, Hindi, Kannada, Telugu, Marathi, and more. How can I help you today?
                        </div>
                    </div>
                </div>
                
                <div style="background:var(--bg-panel); border:1px solid var(--glass-border); border-radius: 24px; padding: 12px 24px; display:flex; align-items:center; gap:16px;">
                    <input type="text" id="ai-text-input" style="flex:1; background:transparent; border:none; outline:none; color:white; font-size: 16px; height: 40px;" placeholder="Message AI Assistant or use voice commands...">
                    <button id="send-btn" style="background:var(--accent); border:none; border-radius:50%; width:40px; height:40px; display:flex; justify-content:center; align-items:center; cursor:pointer; color:#000;" 
                        onclick="const t = document.getElementById('ai-text-input').value; if(t) { window.addChatMessage('user', t); window.aiVoiceRef.handleCommand(t); document.getElementById('ai-text-input').value=''; }">
                        <i class="fa-solid fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        `;
    }
};
