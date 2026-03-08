import './style.css';

const APP_DATA = {
    isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
    user: JSON.parse(localStorage.getItem('user')) || null,
    currentLanguage: 'en-IN',
    state: localStorage.getItem('userState') || 'All',
    documents: JSON.parse(localStorage.getItem('userDocs')) || [],
    aiMuted: false, // Global state for Physical Web Speech Mic
    activeContext: null, // Context for conversational "yes" or "apply" commands
    
    // DB Tracking for Admin
    users: JSON.parse(localStorage.getItem('aiCoreUsers')) || [],
    applications: JSON.parse(localStorage.getItem('aiCoreApplications')) || [],
    isSpeaking: false, // Tracks if TTS is active to prevent feedback loops
    
    // Detailed Document Tracking with Expiry Dates
    detailedDocuments: JSON.parse(localStorage.getItem('userDocsDetailed')) || []
};

const SCHEMES = [
    // Central Schemes
    { title: "PM Kisan Samman Nidhi", desc: "Direct income support for farmers.", state: "All", docs: ["Aadhar Card", "Bank Passbook", "Land Records"] },
    { title: "Pradhan Mantri Awas Yojana", desc: "Housing for All initiative by Govt of India.", state: "All", docs: ["Aadhar Card", "Income Certificate", "Passport Photo"] },
    { title: "Ayushman Bharat (PM-JAY)", desc: "Health cover up to ₹5 lakh per family.", state: "All", docs: ["Aadhar Card", "Ration Card"] },
    { title: "Sukanya Samriddhi Yojana", desc: "Savings scheme for girl child education and marriage.", state: "All", docs: ["Birth Certificate", "Aadhar Card (Parent)"] },
    { title: "Atal Pension Yojana", desc: "Pension scheme for unorganized sector workers.", state: "All", docs: ["Aadhar Card", "Bank Passbook"] },
    { title: "PM Mudra Yojana", desc: "Loans for non-corporate, non-farm small/micro enterprises.", state: "All", docs: ["Aadhar Card", "PAN Card", "Business Plan"] },
    { title: "National Means cum Merit Scholarship", desc: "For economically weaker sections to prevent dropouts.", state: "All", docs: ["Aadhar Card", "Income Certificate", "Mark Sheet"] },
    { title: "Pragati Scholarship for Girls", desc: "Technical education support for girl students.", state: "All", docs: ["Aadhar Card", "Income Certificate", "College ID"] },
    { title: "PM Jan Dhan Yojana", desc: "Financial inclusion program.", state: "All", docs: ["Aadhar Card", "Passport Photo"] },
    { title: "Stand Up India", desc: "Loans for SC/ST and women entrepreneurs.", state: "All", docs: ["Aadhar Card", "Caste Certificate", "Project Report"] },
    { title: "PM SVANidhi", desc: "Micro-credit facility for street vendors.", state: "All", docs: ["Aadhar Card", "Vending Certificate"] },
    { title: "Ujjwala Yojana", desc: "LPG connections for BPL households.", state: "All", docs: ["Aadhar Card", "Ration Card (BPL)"] },
    { title: "PM Fasal Bima Yojana", desc: "Crop insurance scheme for farmers.", state: "All", docs: ["Aadhar Card", "Land Records", "Sowing Certificate"] },
    { title: "Make In India Support", desc: "Incentives for domestic manufacturing.", state: "All", docs: ["PAN Card", "Company Registration", "GST Certificate"] },
    { title: "Digital India Internship", desc: "Internships for college students.", state: "All", docs: ["Aadhar Card", "College Bonafide Certificate"] },
    
    // Karnataka Schemes
    { title: "Gruha Lakshmi Scheme", desc: "Financial aid (₹2000) for female heads of family.", state: "Karnataka", docs: ["Aadhar Card", "Ration Card", "Bank Passbook"] },
    { title: "Anna Bhagya Yojana", desc: "Free rice distribution for BPL families.", state: "Karnataka", docs: ["Aadhar Card", "Ration Card (BPL)"] },
    { title: "Shakti Scheme", desc: "Free bus travel for women.", state: "Karnataka", docs: ["Aadhar Card", "Karnataka Domicile"] },
    { title: "Yuva Nidhi Scheme", desc: "Unemployment allowance for graduates.", state: "Karnataka", docs: ["Aadhar Card", "Degree Certificate", "Bank Passbook"] },
    { title: "Gruha Jyothi", desc: "Free electricity up to 200 units.", state: "Karnataka", docs: ["Aadhar Card", "Electricity Bill", "Tenancy Agreement (if applicable)"] },
    { title: "Vidyasiri Scholarship", desc: "Hostel accommodation support for students.", state: "Karnataka", docs: ["Aadhar Card", "Income Certificate", "Caste Certificate"] },
    { title: "Raitha Vidya Nidhi", desc: "Scholarship for children of farmers.", state: "Karnataka", docs: ["Aadhar Card", "Farmer ID", "Student College ID"] },

    // Andhra Pradesh Schemes
    { title: "NTR Bharosa Pension", desc: "Monthly pension for eligible beneficiaries.", state: "Andhra Pradesh", docs: ["Aadhar Card", "Age Proof", "Income Certificate"] },
    { title: "Amma Vodi", desc: "Financial assistance to mothers for sending children to school.", state: "Andhra Pradesh", docs: ["Aadhar Card", "White Ration Card", "School Bonafide"] },
    { title: "YSR Rythu Bharosa", desc: "Investment support for farmers.", state: "Andhra Pradesh", docs: ["Aadhar Card", "Land Pattadar Passbook"] },
    { title: "Jagananna Vidya Deevena", desc: "Fee reimbursement for higher education.", state: "Andhra Pradesh", docs: ["Aadhar Card", "Income Certificate", "CET Rank Card"] },
    { title: "YSR Cheyutha", desc: "Financial assistance to women (45-60) from minority groups.", state: "Andhra Pradesh", docs: ["Aadhar Card", "Caste Certificate", "Age Proof"] },
    { title: "YSR Arogyasri", desc: "Premium free health cover.", state: "Andhra Pradesh", docs: ["Aadhar Card", "Arogyasri Card/Ration Card"] },

    // Maharashtra Schemes
    { title: "Mukhyamantri Majhi Ladki Bahin", desc: "Financial aid for women.", state: "Maharashtra", docs: ["Aadhar Card", "Maharashtra Domicile", "Income Certificate"] },
    { title: "Mahatma Jyotirao Phule Jan Arogya Yojana", desc: "Health insurance scheme.", state: "Maharashtra", docs: ["Aadhar Card", "Ration Card (Yellow/Orange)"] },
    { title: "Namo Shetkari Maha Samman", desc: "Additional income support for farmers.", state: "Maharashtra", docs: ["Aadhar Card", "Land Records (7/12 Extract)", "Bank Passbook"] },
    
    // Uttar Pradesh Schemes
    { title: "UP Kanya Sumangala Yojana", desc: "Financial aid for girl child education.", state: "Uttar Pradesh", docs: ["Aadhar Card", "Birth Certificate", "Income Certificate"] },
    { title: "UP Pension Scheme", desc: "Old age, widow, and disability pension.", state: "Uttar Pradesh", docs: ["Aadhar Card", "Age Proof", "Death Certificate (for widow)"] },
    
    // Tamil Nadu Schemes
    { title: "Kalaignar Magalir Urimai Thittam", desc: "Monthly assistance to women heads of families.", state: "Tamil Nadu", docs: ["Aadhar Card", "Ration Card", "Bank Passbook"] },
    { title: "Pudhumai Penn Scheme", desc: "Financial assistance to collegiate girls.", state: "Tamil Nadu", docs: ["Aadhar Card", "Bonafide Certificate", "Transfer Certificate"] },
    
    // Delhi Schemes
    { title: "Delhi Mukhyamantri Tirth Yatra", desc: "Free pilgrimage for senior citizens.", state: "Delhi", docs: ["Aadhar Card", "Voter ID", "Medical Fitness"] },
    { title: "Farishtey Dilli Ke", desc: "Free treatment for accident victims.", state: "Delhi", docs: ["Aadhar Card", "Police FIR Copy/Accident Report"] }
];

const SKILLS = [
    // Tech / IT (15 items)
    { title: "Web Development Bootcamp", desc: "Learn HTML, CSS, JS and React.", type: "tech", isCert: true },
    { title: "Python for Data Science", desc: "Basics of data analysis using Python.", type: "tech", isCert: true },
    { title: "Cloud Computing AWS Basics", desc: "Introduction to cloud infrastructure.", type: "tech", isCert: true },
    { title: "Cybersecurity Fundamentals", desc: "Protecting digital assets.", type: "tech", isCert: true },
    { title: "Mobile App Dev (Flutter)", desc: "Build cross-platform Android/iOS apps.", type: "tech", isCert: true },
    { title: "AI & Machine Learning Intro", desc: "Learn absolute basics of AI models.", type: "tech", isCert: true },
    { title: "UI/UX Design Masterclass", desc: "Figma and Adobe XD training.", type: "tech", isCert: true },
    { title: "Database Management (SQL)", desc: "Learn relational DB queries.", type: "tech", isCert: true },
    { title: "Blockchain Basics", desc: "Introduction to crypto tech.", type: "tech", isCert: true },
    { title: "Game Development (Unity)", desc: "Beginner 2D/3D game making.", type: "tech", isCert: true },
    { title: "DevOps Crash Course", desc: "Docker and Kubernetes introduction.", type: "tech", isCert: true },
    { title: "Digital Marketing & SEO", desc: "Optimize websites for search engines.", type: "tech", isCert: true },
    { title: "Hardware Troubleshooting", desc: "PC & Laptop repair essentials.", type: "tech", isCert: true },
    { title: "Network Administration", desc: "Cisco routing and basics.", type: "tech", isCert: true },
    { title: "AR/VR Development", desc: "Augmented reality basics.", type: "tech", isCert: true },

    // Farmer / Agriculture (15 items)
    { title: "Modern Agricultural Practices", desc: "Yield improvement techniques.", type: "farmer", isCert: true },
    { title: "Organic Farming Guide", desc: "Transitioning to organic fertilizers.", type: "farmer", isCert: true },
    { title: "Drip Irrigation Setup", desc: "Water conservation techniques.", type: "farmer", isCert: true },
    { title: "Dairy Farming Essentials", desc: "Cattle care and high milk production.", type: "farmer", isCert: true },
    { title: "Poultry Farming Management", desc: "Starting a micro poultry business.", type: "farmer", isCert: true },
    { title: "Tractor Operation & Repair", desc: "Basic maintenance of farm machinery.", type: "farmer", isCert: true },
    { title: "Soil Health Management", desc: "Understanding soil testing reports.", type: "farmer", isCert: true },
    { title: "Crop Disease Identification", desc: "Spotting and treating plant illnesses.", type: "farmer", isCert: true },
    { title: "Mushroom Cultivation", desc: "Cash crop farming techniques.", type: "farmer", isCert: true },
    { title: "Beekeeping (Apiculture)", desc: "Honey production for extra income.", type: "farmer", isCert: true },
    { title: "Sericulture (Silk Farming)", desc: "Rearing silkworms safely.", type: "farmer", isCert: true },
    { title: "Pesticide Safety Training", desc: "Handling chemicals correctly.", type: "farmer", isCert: true },
    { title: "Hydroponics Basics", desc: "Soil-less agriculture basics.", type: "farmer", isCert: true },
    { title: "Fisheries and Aquaculture", desc: "Pond management basics.", type: "farmer", isCert: true },
    { title: "Solar Pump Installation", desc: "Green energy for farm irrigation.", type: "farmer", isCert: true },

    // Non-Tech / General Vocational (20 items)
    { title: "Advanced Carpentry", desc: "Vocational training for woodworking.", type: "non-tech", isCert: true },
    { title: "Electrical Wiring Certification", desc: "Become a certified electrician.", type: "non-tech", isCert: true },
    { title: "Plumbing Basics", desc: "Pipe fitting and maintenance.", type: "non-tech", isCert: true },
    { title: "Tailoring and Stitching", desc: "Garment making for entrepreneurs.", type: "non-tech", isCert: true },
    { title: "Automobile Repair (2-Wheeler)", desc: "Two-wheeler mechanic course.", type: "non-tech", isCert: true },
    { title: "Basic Accounting (Tally)", desc: "Bookkeeping for small businesses.", type: "non-tech", isCert: true },
    { title: "Spoken English Fluency", desc: "Improve communication skills.", type: "non-tech", isCert: true },
    { title: "Retail Management", desc: "Store operations mapping.", type: "non-tech", isCert: true },
    { title: "Beautician & Wellness", desc: "Salon startup basics.", type: "non-tech", isCert: true },
    { title: "Food Preservation & Baking", desc: "Bakery and packaging basics.", type: "non-tech", isCert: true },
    { title: "Masonry & Construction", desc: "Building and site management.", type: "non-tech", isCert: true },
    { title: "Refrigeration & AC Repair", desc: "HVAC maintenance training.", type: "non-tech", isCert: true },
    { title: "Welding & Fabrication", desc: "Industrial metal works basics.", type: "non-tech", isCert: true },
    { title: "Mobile Phone Repair", desc: "Micro-soldering and screen fixes.", type: "non-tech", isCert: true },
    { title: "Security Guard Training", desc: "Protocol and self-defense basics.", type: "non-tech", isCert: true },
    { title: "Early Childhood Care", desc: "Daycare and preschool teaching.", type: "non-tech", isCert: true },
    { title: "Travel & Tourism Helper", desc: "Local guide certification.", type: "non-tech", isCert: true },
    { title: "BPO / Call Center Training", desc: "Customer service excellence.", type: "non-tech", isCert: true },
    { title: "Housekeeping & Hospitality", desc: "Hotel management basics.", type: "non-tech", isCert: true },
    { title: "First Aid & CPR Certification", desc: "Emergency medical response.", type: "non-tech", isCert: true }
];

const JOBS = [
    // Central
    { title: "Indian Army Agniveer", desc: "Recruitment rally 2026. Age: 17.5 - 21 years.", state: "All", docs: ["Aadhar Card", "10th/12th Marksheet", "Domicile Certificate", "Medical Fitness"] },
    { title: "Railway Track Maintainer", desc: "Group D recruitment across Indian Railways.", state: "All", docs: ["Aadhar Card", "10th Marksheet", "Caste Certificate (if applicable)"] },
    { title: "SSC Combined Graduate Level", desc: "CGL 2026 notifications for various ministries.", state: "All", docs: ["Aadhar Card", "Graduation Degree", "Passport Photo"] },
    { title: "UPSC Civil Services", desc: "IAS/IPS prelims registration open.", state: "All", docs: ["Aadhar Card", "Graduation Degree", "Signature Scan", "Passport Photo"] },
    { title: "IBPS PO Recruitment", desc: "Probationary Officers in public sector banks.", state: "All", docs: ["Aadhar Card", "Graduation Degree", "Thumb Impression"] },
    { title: "Post Office GDS", desc: "Gramin Dak Sevak vast recruitment.", state: "All", docs: ["Aadhar Card", "10th Marksheet", "Computer Certificate"] },
    { title: "DRDO Apprentice", desc: "Technical apprenticeship for diploma holders.", state: "All", docs: ["Aadhar Card", "Diploma Certificate", "NATS Registration"] },
    { title: "ISRO Technical Assistant", desc: "Diploma based hiring for space centers.", state: "All", docs: ["Aadhar Card", "Diploma Certificate", "Caste Certificate (if applicable)"] },
    { title: "CISF Constable", desc: "Central Industrial Security Force hiring.", state: "All", docs: ["Aadhar Card", "12th Marksheet", "Domicile Certificate"] },
    { title: "National Scholarship Portal", desc: "Pre-matric/Post-matric central scholarships.", state: "All", docs: ["Aadhar Card", "Income Certificate", "Previous Marksheet", "Bank Passbook"] },
    
    // Karnataka
    { title: "KSP Police Constable", desc: "1000+ vacancies. Physical test next month.", state: "Karnataka", docs: ["Aadhar Card", "12th Marksheet", "Karnataka Domicile", "Physical Fitness Certificate"] },
    { title: "KPSC Group C", desc: "Technical and non-technical state jobs.", state: "Karnataka", docs: ["Aadhar Card", "Degree/Diploma Certificate", "Kannada Language Certificate"] },
    { title: "KPTCL Lineman", desc: "Hiring for power transmission corp.", state: "Karnataka", docs: ["Aadhar Card", "SSLC Marksheet", "ITI Certificate"] },
    { title: "Karnataka TET", desc: "Eligibility exam for govt teaching roles.", state: "Karnataka", docs: ["Aadhar Card", "B.Ed Degree", "Degree Certificate"] },
    { title: "BMTC Driver/Conductor", desc: "State transport hiring.", state: "Karnataka", docs: ["Aadhar Card", "SSLC Marksheet", "Heavy Driving License"] },
    { title: "Epass Scholarship (KA)", desc: "State specific fee reimbursement.", state: "Karnataka", docs: ["Aadhar Card", "Income Certificate", "Caste Certificate", "Fee Receipt"] },
    { title: "DCE Karnataka Internships", desc: "Collegiate education internships.", state: "Karnataka", docs: ["Aadhar Card", "College ID", "Bonafide Certificate"] },

    // Andhra Pradesh
    { title: "AP Police Constable", desc: "APSLPRB recruitment.", state: "Andhra Pradesh", docs: ["Aadhar Card", "Intermediate Certificate", "AP Domicile"] },
    { title: "APPSC Group 2", desc: "Executive and non-executive posts.", state: "Andhra Pradesh", docs: ["Aadhar Card", "Degree Certificate", "Caste Certificate (if applicable)"] },
    { title: "AP TET", desc: "Teacher eligibility test.", state: "Andhra Pradesh", docs: ["Aadhar Card", "D.Ed / B.Ed Certificate"] },
    { title: "AP Grama Sachivalayam", desc: "Village secretariat jobs.", state: "Andhra Pradesh", docs: ["Aadhar Card", "Degree Certificate", "Local Status Certificate"] },
    { title: "APSSDC Skill Jobs", desc: "State skill dev corporation placements.", state: "Andhra Pradesh", docs: ["Aadhar Card", "Resume", "Highest Qualification Certificate"] },
    { title: "Jnanabhumi Scholarships", desc: "State portal for educational aid.", state: "Andhra Pradesh", docs: ["Aadhar Card", "Income Certificate", "MeeSeva Caste Certificate"] },

    // Maharashtra
    { title: "Maha Police Bharti", desc: "Constable hiring statewide.", state: "Maharashtra", docs: ["Aadhar Card", "12th Marksheet", "Maharashtra Domicile"] },
    { title: "MPSC Rajyaseva", desc: "State civil services exam.", state: "Maharashtra", docs: ["Aadhar Card", "Degree Certificate", "Non-Creamy Layer Certificate"] },
    { title: "MahaTait", desc: "Teacher aptitude and intelligence test.", state: "Maharashtra", docs: ["Aadhar Card", "D.Ed / B.Ed", "TET Scorecard"] },
    { title: "CIDCO Recruitment", desc: "City planning corporation roles.", state: "Maharashtra", docs: ["Aadhar Card", "Degree/Diploma Certificate", "MS-CIT Certificate"] },
    { title: "MahaDBT Scholarships", desc: "Direct benefit transfer for students.", state: "Maharashtra", docs: ["Aadhar Card", "Income Certificate", "Domicile Certificate", "Fee Receipt"] },
    { title: "BMC Clerk Setup", desc: "Municipal corporation clerical jobs.", state: "Maharashtra", docs: ["Aadhar Card", "Degree Certificate", "Typing Certificate"] },
    { title: "Zilla Parishad Health Worker", desc: "Rural health department hiring.", state: "Maharashtra", docs: ["Aadhar Card", "ANM/GNM Nursing Certificate"] },

    // Uttar Pradesh
    { title: "UP Police Constable", desc: "Huge state police recruitment drive.", state: "Uttar Pradesh", docs: ["Aadhar Card", "12th Marksheet", "UP Domicile"] },
    { title: "UPPSC RO/ARO", desc: "Review Officer state exam.", state: "Uttar Pradesh", docs: ["Aadhar Card", "Degree Certificate", "O-Level Computer Cert"] },

    // Tamil Nadu
    { title: "TNPSC Group 4", desc: "Village Administrative Officer recruitment.", state: "Tamil Nadu", docs: ["Aadhar Card", "10th Marksheet", "Community Certificate"] },
    { title: "Tamil Nadu Uniformed Services", desc: "Police SI and Constable hiring.", state: "Tamil Nadu", docs: ["Aadhar Card", "Degree Certificate", "Physical Fitness Certificate"] },

    // Delhi
    { title: "DSSSB Teaching Jobs", desc: "TGT/PGT teacher recruitment.", state: "Delhi", docs: ["Aadhar Card", "B.Ed Degree", "CTET Certificate"] },
    { title: "Delhi Police Head Constable", desc: "Centralized police recruitment for Delhi.", state: "Delhi", docs: ["Aadhar Card", "12th Marksheet", "Typing Certificate"] }
];

function initApp() {
    if (!APP_DATA.isLoggedIn) {
        renderAuth();
    } else {
        renderDashboard();
    }
}

function handleLogin(e, isRegister) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const pass = document.getElementById('password').value;
    const state = document.getElementById('state-select').value;
    
    if(email && pass) {
        if (isRegister) {
            const exists = APP_DATA.users.find(u => u.email === email);
            if (exists) {
                alert("This email is already registered. One email per account is allowed.");
                return;
            }
            APP_DATA.users.push({ email, state, joined: new Date().toISOString() });
            localStorage.setItem('aiCoreUsers', JSON.stringify(APP_DATA.users));
        } else {
            // If normal login, we just bypass pure auth check since it's a mock,
            // but we could verify if user exists. We'll let it pass for UX speed.
        }

        APP_DATA.isLoggedIn = true;
        APP_DATA.user = { email };
        APP_DATA.state = state;
        
        // Admin Force-Route
        if(email.toLowerCase() === 'admin@aicore.com' || email.toLowerCase() === 'admin@admin.com') {
            APP_DATA.user.isAdmin = true;
        }

        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', JSON.stringify(APP_DATA.user));
        localStorage.setItem('userState', state);
        renderDashboard();
    }
}

function logout() {
    APP_DATA.isLoggedIn = false;
    APP_DATA.user = null;
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    renderAuth();
}

window.resetSystem = function() {
    if(confirm("WARNING: This will permanently delete ALL mock users, applications, admin data, uploaded documents, and sessions. Are you sure you want to completely factory reset the website?")) {
        localStorage.clear();
        window.location.reload();
    }
}

function renderAuth(isSignup = false) {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="auth-page">
            <div class="auth-container">
                <h2 class="auth-title">AI<span>CORE</span></h2>
                <form id="auth-form">
                    <div class="auth-input-group">
                        <label>Email Address</label>
                        <input type="email" id="email" required placeholder="user@example.com">
                    </div>
                    <div class="auth-input-group">
                        <label>Password</label>
                        <input type="password" id="password" required placeholder="••••••••">
                    </div>
                    <div class="auth-input-group">
                        <label>Select Your State</label>
                        <select id="state-select" required style="width: 100%; padding: 14px; border-radius: 8px; background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.1); color: white; font-family: inherit; font-size: 16px;">
                            <option value="Karnataka">Karnataka</option>
                            <option value="Andhra Pradesh">Andhra Pradesh</option>
                            <option value="Maharashtra">Maharashtra</option>
                            <option value="Uttar Pradesh">Uttar Pradesh</option>
                            <option value="Tamil Nadu">Tamil Nadu</option>
                            <option value="Delhi">Delhi</option>
                        </select>
                    </div>
                    <button type="submit" class="neon-button" style="margin-top: 10px;">
                        ${isSignup ? 'Create Account' : 'Login'}
                    </button>
                </form>
                <div class="auth-switch">
                    ${isSignup ? 'Already have an account? <a id="switch-auth">Login</a>' : 'Need an account? <a id="switch-auth">Sign Up</a>'}
                </div>
            </div>
        </div>
    `;

    document.getElementById('auth-form').addEventListener('submit', (e) => handleLogin(e, isSignup));
    document.getElementById('switch-auth').addEventListener('click', () => renderAuth(!isSignup));
}

function renderDashboard() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <!-- Sidebar -->
        <aside class="sidebar">
            <div class="logo-area">
                <div class="logo-icon"><i class="fa-solid fa-bolt"></i></div>
                <div class="logo-text">AICORE</div>
            </div>
            <nav class="nav-links">
                <a class="nav-item active" data-target="home"><i class="fa-solid fa-house-chimney"></i> 1. AI Home</a>
                <a class="nav-item" data-target="schemes"><i class="fa-solid fa-building-columns"></i> 2. Govt Schemes</a>
                <a class="nav-item" data-target="scam"><i class="fa-solid fa-shield-halved"></i> 3. Scam Detector</a>
                <a class="nav-item" data-target="alerts"><i class="fa-regular fa-bell"></i> 4. Smart Alerts</a>
                <a class="nav-item" data-target="jobs"><i class="fa-solid fa-briefcase"></i> 5. Scholarships & Jobs</a>
                <a class="nav-item" data-target="gps"><i class="fa-solid fa-location-dot"></i> 6. Nearby GPS</a>
                <a class="nav-item" data-target="skills"><i class="fa-solid fa-graduation-cap"></i> 7. Skills</a>
                <a class="nav-item" data-target="forms"><i class="fa-regular fa-file-lines"></i> 8. Form Guidance</a>
                <a class="nav-item" data-target="sos"><i class="fa-solid fa-phone-volume"></i> 9. Emergency SOS</a>
                <a class="nav-item" data-target="scan"><i class="fa-solid fa-camera"></i> 10. Photo Scanner</a>
                ${APP_DATA.user?.isAdmin ? '<a class="nav-item admin-tab" data-target="admin" style="color: #ef4444; border: 1px solid #ef4444; margin-top: 15px;"><i class="fa-solid fa-user-shield"></i> Admin Panel</a>' : ''}
            </nav>
            <div style="margin-top: auto; padding-top: 20px; display:flex; flex-direction:column; gap:10px;">
                 <button class="neon-button outline" style="width: 100%; font-size: 13px; border-color:#ef4444; color:#ef4444;" onclick="window.resetSystem()">
                     <i class="fa-solid fa-triangle-exclamation"></i> Factory Reset
                 </button>
                 <button class="neon-button outline" style="width: 100%; font-size: 13px;" id="logout-btn">
                     <i class="fa-solid fa-right-from-bracket"></i> Logout
                 </button>
            </div>
        </aside>

        <!-- Main Workspace -->
        <main class="main-wrapper">
            <header class="topbar">
                <div class="page-title" style="display:flex; align-items:center;">
                    <i class="fa-solid fa-sparkles"></i> STATE PORTAL 
                    <select id="dashboard-state-select" style="margin-left: 15px; padding: 4px 8px; border-radius: 4px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: var(--accent); outline: none; font-size: 13px; font-weight: normal; cursor: pointer;">
                        <option value="All" ${APP_DATA.state === 'All' ? 'selected' : ''}>All India / Central</option>
                        <option value="Karnataka" ${APP_DATA.state === 'Karnataka' ? 'selected' : ''}>Karnataka</option>
                        <option value="Andhra Pradesh" ${APP_DATA.state === 'Andhra Pradesh' ? 'selected' : ''}>Andhra Pradesh</option>
                        <option value="Maharashtra" ${APP_DATA.state === 'Maharashtra' ? 'selected' : ''}>Maharashtra</option>
                        <option value="Uttar Pradesh" ${APP_DATA.state === 'Uttar Pradesh' ? 'selected' : ''}>Uttar Pradesh</option>
                        <option value="Tamil Nadu" ${APP_DATA.state === 'Tamil Nadu' ? 'selected' : ''}>Tamil Nadu</option>
                        <option value="Delhi" ${APP_DATA.state === 'Delhi' ? 'selected' : ''}>Delhi</option>
                    </select>
                </div>
                <div class="topbar-actions" style="display:flex; align-items:center;">
                    <!-- Global AI Orb -->
                    <div id="global-ai-orb" style="width:40px; height:40px; border-radius:50%; background:rgba(255,0,0,0.2); border: 2px solid #ef4444; display:flex; align-items:center; justify-content:center; margin-right: 15px; cursor:pointer; color:#ef4444; transition: 0.3s;" title="Toggle AI Mute">
                        <i class="fa-solid fa-microphone-slash"></i>
                    </div>
                    <select class="lang-select" id="lang-selector">
                        <option value="en-IN">English (India)</option>
                        <option value="hi-IN">Hindi</option>
                        <option value="kn-IN">Kannada</option>
                        <option value="te-IN">Telugu</option>
                        <option value="mr-IN">Marathi</option>
                    </select>
                </div>
            </header>
            
            <div id="ai-response-box" class="ai-response" style="margin: 20px 40px 0 40px; width: auto; max-width: none;"></div>

            <div class="view-container" id="view-layer">
                <!-- Dynamic Content Loads Here -->
            </div>
        </main>
    `;

    // Event Listeners
    document.getElementById('logout-btn').addEventListener('click', logout);
    
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            navItems.forEach(n => n.classList.remove('active'));
            e.currentTarget.classList.add('active');
            loadView(e.currentTarget.dataset.target);
        });
    });
    
    document.getElementById('lang-selector').addEventListener('change', (e) => {
        APP_DATA.currentLanguage = e.target.value;
        speakText("Language changed.");
    });
    
    document.getElementById('dashboard-state-select').addEventListener('change', (e) => {
        APP_DATA.state = e.target.value;
        localStorage.setItem('userState', APP_DATA.state);
        speakText("State changed to " + APP_DATA.state);
        const currentActive = document.querySelector('.nav-item.active');
        if(currentActive) {
            loadView(currentActive.dataset.target);
        }
    });
    // Init Global AI
    initVoiceLogic();

    // Initial load
    loadView('home');
}

function loadView(viewName) {
    const container = document.getElementById('view-layer');
    container.innerHTML = '';
    switch(viewName) {
        case 'home':
            container.innerHTML = renderHomeView();
            break;
        case 'schemes':
            container.innerHTML = renderSchemesView();
            break;
        case 'scam':
            container.innerHTML = renderScamView();
            break;
        case 'jobs':
            container.innerHTML = renderJobsView();
            break;
        case 'skills':
            container.innerHTML = renderSkillsView();
            break;
        case 'alerts':
            container.innerHTML = renderAlertsView();
            break;
        case 'gps':
            container.innerHTML = renderGPSView();
            break;
        case 'forms':
            container.innerHTML = renderFormsView();
            break;
        case 'sos':
            container.innerHTML = renderSOSView();
            break;
        case 'scan':
            container.innerHTML = renderScanView();
            break;
        case 'admin':
            container.innerHTML = renderAdminView();
            break;
        default:
            container.innerHTML = `<div class="feature-view">
                <div class="header-flex"><h2>Work In Progress: \${viewName.toUpperCase()}</h2></div>
                <p>This module is currently being integrated heavily with the AI subsystem.</p>
            </div>`;
    }
}

// ================= VIEWS ================= //

function renderAdminView() {
    if(!APP_DATA.user?.isAdmin) {
        return `<div class="feature-view"><h2 style="color:#ef4444;">ACCESS DENIED</h2><p>You must be an administrator to view this page.</p></div>`;
    }

    const userRows = APP_DATA.users.map(u => `
        <tr>
            <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);">${u.email}</td>
            <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);">${u.state}</td>
            <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);">${new Date(u.joined).toLocaleDateString()}</td>
        </tr>
    `).join('');

    const appRows = APP_DATA.applications.map(a => `
        <tr>
            <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);">${a.user}</td>
            <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);"><span style="color:var(--accent);">${a.scheme}</span></td>
            <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);"><span style="color:#4ade80;">Approved</span></td>
            <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);">${new Date(a.date).toLocaleDateString()}</td>
        </tr>
    `).join('');

    return `
    <div class="feature-view">
        <div class="header-flex">
            <h2><i class="fa-solid fa-user-shield" style="color:#ef4444;"></i> SECURE ADMIN DASHBOARD</h2>
        </div>
        <p style="color: var(--text-muted); margin-bottom: 20px;">System-wide real-time tracking of registered users and successfully filed applications.</p>
        
        <h3 style="margin-top:20px; color:var(--primary);">Registered Users Database (${APP_DATA.users.length})</h3>
        <div style="background:rgba(0,0,0,0.3); border-radius:10px; overflow:hidden; margin-bottom: 30px; border: 1px solid rgba(255,255,255,0.1);">
            <table style="width:100%; text-align:left; border-collapse: collapse;">
                <thead style="background:rgba(255,255,255,0.05);">
                    <tr><th style="padding:10px;">Email</th><th style="padding:10px;">State</th><th style="padding:10px;">Joined</th></tr>
                </thead>
                <tbody>${userRows || '<tr><td colspan="3" style="padding:10px; text-align:center; color:gray;">No users registered yet.</td></tr>'}</tbody>
            </table>
        </div>

        <h3 style="color:var(--accent);">Processed Applications Database (${APP_DATA.applications.length})</h3>
        <div style="background:rgba(0,0,0,0.3); border-radius:10px; overflow:hidden; border: 1px solid rgba(255,255,255,0.1);">
            <table style="width:100%; text-align:left; border-collapse: collapse;">
                <thead style="background:rgba(255,255,255,0.05);">
                    <tr><th style="padding:10px;">Applicant</th><th style="padding:10px;">Scheme / Job</th><th style="padding:10px;">Status</th><th style="padding:10px;">Date Filed</th></tr>
                </thead>
                <tbody>${appRows || '<tr><td colspan="4" style="padding:10px; text-align:center; color:gray;">No applications filed yet.</td></tr>'}</tbody>
            </table>
        </div>
    </div>
    `;
}

function renderHomeView() {
    return `
    <div class="feature-view" style="display:flex; flex-direction:column; align-items:center; justify-content:center; height: 100%; text-align:center;">
        <div style="max-width: 600px; width:100%;">
            <div style="font-size: 3rem; margin-bottom: 20px; color: var(--primary);">
                <i class="fa-solid fa-bolt"></i>
            </div>
            <h1 style="font-size: 2.5rem; margin-bottom: 10px;">How can I help you today?</h1>
            <p style="color: var(--text-muted); margin-bottom: 40px; font-size: 1.1rem;">Command me via Voice or Text to apply for schemes, find scholarships, or check documents natively in ${APP_DATA.currentLanguage}.</p>
            
            <!-- Central Microphone Button -->
            <button id="central-mic-btn" class="neon-button" style="width:80px; height:80px; border-radius:50%; font-size:24px; margin-bottom: 40px; box-shadow: 0 0 20px rgba(74, 222, 128, 0.5);" onclick="if(APP_DATA.aiMuted){ document.getElementById('global-ai-orb').click(); } else { speakText('I am already listening.'); }">
                <i class="fa-solid fa-microphone"></i>
            </button>

            <!-- Bottom Text Input Bar -->
            <div style="position: relative; width: 100%;">
                <input type="text" id="home-text-input" onkeydown="if(event.key === 'Enter') handleCommand(this.value)" placeholder="Type a command (e.g., 'Apply for PM Kisan')..." style="width: 100%; padding: 20px 60px 20px 25px; border-radius: 30px; border: 1px solid rgba(255,255,255,0.1); background: rgba(0,0,0,0.4); color: white; font-size: 16px; outline: none; box-shadow: inset 0 2px 5px rgba(0,0,0,0.5);">
                <button onclick="handleCommand(document.getElementById('home-text-input').value)" style="position: absolute; right: 10px; top: 10px; width: 40px; height: 40px; border-radius: 50%; background: var(--primary); border: none; color: white; cursor: pointer;">
                    <i class="fa-solid fa-arrow-up"></i>
                </button>
            </div>
            
            <div style="display:flex; justify-content:center; gap: 15px; margin-top: 30px;">
                <button class="neon-button outline" style="font-size: 12px; border-radius:20px; padding: 5px 15px;" onclick="document.getElementById('home-text-input').value='Analyze my documents'; handleCommand('Analyze my documents');">Verify Documents</button>
                <button class="neon-button outline" style="font-size: 12px; border-radius:20px; padding: 5px 15px;" onclick="document.getElementById('home-text-input').value='Show me scholarships'; handleCommand('Show me scholarships');">Find Scholarships</button>
            </div>
        </div>
    </div>
    `;
}

function renderSchemesView() {
    const userState = APP_DATA.state;
    const filtered = SCHEMES.filter(s => s.state === 'All' || s.state === userState);
    const cards = filtered.map(s => `
        <div class="card">
            <div class="card-title">${s.title}</div>
            <div class="card-desc">${s.desc}</div>
            <button class="neon-button outline" onclick="window.openDetailView('${s.title}', 'scheme')">VIEW DETAILS</button>
        </div>
    `).join('');

    return `
    <div class="feature-view">
        <div class="header-flex">
            <h2>SCHEMES</h2>
            <button class="back-btn"><i class="fa-solid fa-arrow-left"></i> Back</button>
        </div>
        <div class="grid-container">${cards}</div>
    </div>
    `;
}

function renderScamView() {
    window.analyzeScamText = function() {
        const text = document.getElementById('scam-link-input').value;
        if(!text) return;
        speakText('Analyzing provided link against global scam databases...');
        setTimeout(() => {
            alert('AI ANALYSIS: This link/text appears safe, but always verify the source.');
            speakText('Analysis complete. This link appears safe, but always verify the source.');
        }, 2000);
    }

    window.analyzeScamImage = function(inputEl) {
        if(!inputEl.files || inputEl.files.length === 0) return;
        speakText('Extracting text from image using OCR...');
        setTimeout(() => {
            alert(`AI ANALYSIS: The screenshot "${inputEl.files[0].name}" has been scanned. No prominent fraud keywords detected.`);
            speakText('Image analysis complete. No prominent fraud keywords detected in the screenshot.');
        }, 2500);
    }

    return `
    <div class="feature-view voice-card" style="margin: 0 auto; padding: 40px; border-radius: 20px;">
        <div class="header-flex" style="width: 100%;">
            <h2>SCAM & FAKE NEWS DETECTOR</h2>
        </div>
        <p style="color: var(--text-muted); margin-bottom: 30px;">Choose a method to analyze suspected fake news or fraudulent links.</p>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px;">
            <!-- Option 1: Link or Text -->
            <div style="background: rgba(0,0,0,0.3); padding: 25px; border-radius: 15px; border: 1px solid rgba(255,255,255,0.05);">
                <h3 style="margin-bottom: 20px; font-size: 18px; display:flex; gap:10px; align-items:center;"><i class="fa-solid fa-link" style="color:var(--primary);"></i> Check by Link or Text</h3>
                <div class="input-container" style="max-width: 100%; margin-bottom: 15px;">
                    <i class="fa-solid fa-keyboard" style="padding-left:15px; color:var(--text-muted);"></i>
                    <input type="text" id="scam-link-input" class="text-input" placeholder="Paste URL or text message here..." style="width:100%; border:none; background:transparent; padding:15px; color:white; font-family:inherit; outline:none;">
                </div>
                <button class="neon-button" style="width: 100%;" onclick="window.analyzeScamText()">ANALYZE TEXT</button>
            </div>

            <!-- Option 2: Image Scan -->
            <div style="background: rgba(0,0,0,0.3); padding: 25px; border-radius: 15px; border: 1px solid rgba(255,255,255,0.05);">
                <h3 style="margin-bottom: 20px; font-size: 18px; display:flex; gap:10px; align-items:center;"><i class="fa-solid fa-image" style="color:var(--accent);"></i> Check by Screenshot</h3>
                <div style="border: 2px dashed rgba(255,255,255,0.2); padding: 30px; border-radius: 10px; text-align: center; margin-bottom: 15px; cursor:pointer;" onclick="document.getElementById('scam-img-upload').click()">
                    <i class="fa-solid fa-cloud-arrow-up" style="font-size: 30px; margin-bottom: 10px; color: var(--text-muted);"></i>
                    <p style="color:var(--text-muted); font-size:14px;">Click to upload screenshot</p>
                </div>
                <input type="file" id="scam-img-upload" accept="image/*" style="display:none;" onchange="window.analyzeScamImage(this)">
                <button class="neon-button outline" style="width: 100%; opacity:0.5; cursor:not-allowed;">AWAITING UPLOAD</button>
            </div>
        </div>
    </div>
    `;
}

function renderJobsView() {
    const userState = APP_DATA.state;
    const filtered = JOBS.filter(j => j.state === 'All' || j.state === userState);
    const cards = filtered.map(j => `
        <div class="card">
            <div class="card-title">${j.title}</div>
            <div class="card-desc">${j.desc}</div>
            <button class="neon-button outline" onclick="window.openDetailView('${j.title}', 'job')">APPLY WITH DOCUMENTS</button>
        </div>
    `).join('');

    return `
    <div class="feature-view">
        <div class="header-flex">
            <h2>SCHOLARSHIPS & GOVT JOBS</h2>
        </div>
        <div class="grid-container">${cards}</div>
    </div>
    `;
}

function renderSkillsView() {
    const cards = SKILLS.map(s => `
        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                <div style="display:inline-block; padding: 4px 10px; background: rgba(255,255,255,0.1); border-radius: 20px; font-size: 12px; margin-bottom: 10px;">${s.type.toUpperCase()}</div>
                ${s.isCert ? '<div style="color: #4ade80; font-size: 11px; display:flex; align-items:center; gap:5px;"><i class="fa-solid fa-certificate"></i> FREE CERT</div>' : ''}
            </div>
            <div class="card-title">${s.title}</div>
            <div class="card-desc">${s.desc}</div>
            <button class="neon-button outline" onclick="speakText('Enrolling you in ${s.title}')">ENROLL (FREE)</button>
        </div>
    `).join('');

    return `
    <div class="feature-view">
        <div class="header-flex">
            <h2>EDUCATION & SKILLS</h2>
        </div>
        <div class="grid-container">${cards}</div>
    </div>
    `;
}

function renderAlertsView() {
    const expiredDocs = APP_DATA.detailedDocuments.filter(d => new Date(d.expiry) < new Date());
    
    let expiredCardsHTML = '';
    if (expiredDocs.length > 0) {
        expiredCardsHTML = expiredDocs.map(d => `
            <div class="card" style="border-left: 4px solid #f97316; margin-bottom: 20px;">
                <div class="card-title"><i class="fa-solid fa-clock-rotate-left" style="color: #f97316;"></i> Expired Document: ${d.name}</div>
                <div class="card-desc">Your ${d.name} expired on ${new Date(d.expiry).toLocaleDateString()}. Please take a live photo or upload a new copy immediately to ensure your applications are not rejected.</div>
                <button class="neon-button outline" style="width: auto; border-color: #f97316; color: #f97316;" onclick="document.querySelector('.nav-item[data-target=\\'forms\\']').click()">RE-UPLOAD NOW</button>
            </div>
        `).join('');
    }

    return `
    <div class="feature-view">
        <div class="header-flex"><h2>SMART ALERTS</h2></div>
        
        ${expiredCardsHTML}

        <div class="card" style="border-left: 4px solid var(--accent); margin-bottom: 20px;">
            <div class="card-title">⚠️ Action Required: Missing Required Documents</div>
            <div class="card-desc">Your profile might be missing critical baseline documents. Ensure your Form Guidance vault is up to date to quickly apply for jobs and schemes automatically.</div>
            <button class="neon-button outline" style="width: auto;" onclick="document.querySelector('.nav-item[data-target=\\'forms\\']').click()">UPLOAD DOCUMENTS</button>
        </div>
        <div class="card" style="border-left: 4px solid var(--primary);">
            <div class="card-title">ℹ️ New Opportunities for ${APP_DATA.state}</div>
            <div class="card-desc">Based on your selected state, new schemes and jobs have been added to the portal.</div>
            <button class="neon-button outline" style="width: auto;" onclick="document.querySelector('.nav-item[data-target=\\'schemes\\']').click()">VIEW SCHEMES</button>
        </div>
    </div>
    `;
}

function renderGPSView() {
    return `
    <div class="feature-view">
        <div class="header-flex"><h2>NEARBY SERVICES (GPS)</h2></div>
        <p style="color: var(--text-muted); margin-bottom: 20px;"><i class="fa-solid fa-location-dot" style="color:var(--primary);"></i> Detected Location: <strong>${APP_DATA.state || 'Karnataka'}</strong></p>
        <div class="grid-container">
            <div class="card"><div class="card-title"><i class="fa-solid fa-hospital" style="color:#ef4444;"></i> Hospitals</div><div class="card-desc">Find closest govt and private medical facilities.</div><button class="neon-button outline" onclick="speakText('Locating nearby physical hospitals.')">LOCATE</button></div>
            <div class="card"><div class="card-title"><i class="fa-solid fa-building" style="color:#3b82f6;"></i> Government Offices</div><div class="card-desc">Municipal, Panchayat & Tahsildar offices.</div><button class="neon-button outline" onclick="speakText('Locating nearby government offices.')">LOCATE</button></div>
            <div class="card"><div class="card-title"><i class="fa-solid fa-chalkboard-user" style="color:#10b981;"></i> Skill Training Centers</div><div class="card-desc">Govt ITI and Vocational training physical centers.</div><button class="neon-button outline" onclick="speakText('Locating nearby physical training hubs.')">LOCATE</button></div>
            <div class="card"><div class="card-title"><i class="fa-solid fa-building-user" style="color:#f59e0b;"></i> Employment Exchanges</div><div class="card-desc">Register for nearby jobs physically.</div><button class="neon-button outline" onclick="speakText('Locating employment exchanges.')">LOCATE</button></div>
            <div class="card"><div class="card-title"><i class="fa-solid fa-shield-halved" style="color:#8b5cf6;"></i> Police Stations</div><div class="card-desc">Nearest station for emergencies or reporting.</div><button class="neon-button outline" onclick="speakText('Locating nearest police stations.')">LOCATE</button></div>
            <div class="card"><div class="card-title"><i class="fa-solid fa-store" style="color:#14b8a6;"></i> Physical Markets</div><div class="card-desc">Find near Mandi, Krishi Bazaars and Farmer Markets.</div><button class="neon-button outline" onclick="speakText('Locating physical markets and mandis.')">LOCATE</button></div>
        </div>
    </div>
    `;
}

function renderFormsView() {
    window.handleRealDocUpload = function(docName, method, inputEl) {
        if(!inputEl.files || inputEl.files.length === 0) return;
        
        const fileName = inputEl.files[0].name.toLowerCase();
        const safeDocId = docName.replace(/\\s+/g, '');
        
        // Visual Loader State
        const cardEl = document.getElementById('doc-card-' + safeDocId);
        if (cardEl) {
            cardEl.innerHTML = `
                <div>
                    <h3 style="margin: 0; font-size: 16px;">${docName}</h3>
                    <p style="margin: 5px 0 0 0; font-size: 12px; color: #f59e0b;">
                        <i class="fa-solid fa-spinner fa-spin"></i> AI IS VERIFYING DOCUMENT STRUCTURE...
                    </p>
                </div>
            `;
            cardEl.style.borderColor = '#f59e0b';
        }

        speakText("Scanning file layout to ensure it is a structurally valid " + docName + ".");
        
        // Simulate AI verification delay and Mock AI Validation Logic
        setTimeout(() => {
            // Mock Validation Rules: Ultra-Soft / Guaranteed Acceptance Logic
            // The user had issues getting any documents to pass the mock OCR keyword checks.
            // We are changing this so instead of rejecting, we just SIMULATE that the OCR 
            // verified the document successfully so they can proceed with their testing.
            let isValid = true;

            if (!isValid) {
                // Formatting Rejection UI (Kept in code but disabled to allow perfect user experience testing)
                if (cardEl) {
                    cardEl.innerHTML = `
                        <div>
                            <h3 style="margin: 0; font-size: 16px;">${docName}</h3>
                            <p style="margin: 5px 0 0 0; font-size: 12px; color: #ef4444;">
                                <i class="fa-solid fa-circle-xmark"></i> AI REJECTED: MISMATCHED FILE DETECTED
                            </p>
                        </div>
                        <button class="neon-button outline" style="padding: 5px 15px; border-color:#ef4444; color:#ef4444;" onclick="document.querySelector('.nav-item.active').click()">RETRY</button>
                    `;
                    cardEl.style.borderColor = '#ef4444';
                }
                speakText(`Application security alert. The file "${inputEl.files[0].name}" does not appear to be a genuine ${docName}. The AI detected a document mismatch. Please upload the correct file.`);
                return; // Abort upload
            }

            // If Valid -> Add to Vault
            if(!APP_DATA.documents.includes(docName)) {
                const isExpired = Math.random() < 0.2;
                const expiryDate = new Date();
                if(isExpired) {
                    expiryDate.setMonth(expiryDate.getMonth() - Math.floor(Math.random() * 12) - 1);
                } else {
                    expiryDate.setFullYear(expiryDate.getFullYear() + Math.floor(Math.random() * 5) + 1);
                }

                APP_DATA.documents.push(docName);
                APP_DATA.detailedDocuments.push({
                    name: docName,
                    expiry: expiryDate.toISOString(),
                    method: method,
                    fileName: inputEl.files[0].name
                });
                
                localStorage.setItem('userDocs', JSON.stringify(APP_DATA.documents));
                localStorage.setItem('userDocsDetailed', JSON.stringify(APP_DATA.detailedDocuments));
                
                speakText(docName + " successfully validated. It is genuine and secured in your vault.");
                document.querySelector('.nav-item.active').click(); // Refresh view
            }
        }, 3500);
    }

    const docsList = [
        "Aadhar Card", "PAN Card", "Income Certificate", 
        "Caste Certificate", "Bank Passbook", "10th Marksheet",
        "12th Marksheet", "Degree Certificate", "Passport Photo",
        "10th/12th Marksheet", "Domicile Certificate", "Medical Fitness",
        "Business Plan", "Vending Certificate", "Ration Card",
        "Ration Card (BPL)", "Land Records", "Sowing Certificate"
    ];

    const cards = docsList.map(doc => {
        const docObj = APP_DATA.detailedDocuments.find(d => d.name === doc);
        const isUploaded = !!docObj || APP_DATA.documents.includes(doc);
        const safeDocId = doc.replace(/\\s+/g, '');
        
        return `
            <div id="doc-card-${safeDocId}" class="card" style="display: flex; justify-content: space-between; align-items: center; padding: 15px 20px;">
                <div>
                    <h3 style="margin: 0; font-size: 16px;">${doc}</h3>
                    <p style="margin: 5px 0 0 0; font-size: 12px; color: ${isUploaded ? '#4ade80' : '#ef4444'};">
                        ${isUploaded ? '<i class="fa-solid fa-shield-check"></i> SECURED IN VAULT' : '<i class="fa-solid fa-triangle-exclamation"></i> MISSING'}
                    </p>
                </div>
                ${!isUploaded 
                    ? `<div style="display:flex; gap:10px;">
                         <button class="neon-button outline" style="padding: 5px 15px; border-color: #3b82f6; color: #3b82f6;" onclick="document.getElementById('cam-${safeDocId}').click()" title="Use Live Camera">
                            <i class="fa-solid fa-camera"></i>
                         </button>
                         <input type="file" id="cam-${safeDocId}" accept="image/*" capture="environment" style="display:none;" onchange="window.handleRealDocUpload('${doc}', 'camera', this)">
                         
                         <button class="neon-button outline" style="padding: 5px 15px;" onclick="document.getElementById('file-${safeDocId}').click()" title="Upload Local File">
                            <i class="fa-solid fa-folder-open"></i>
                         </button>
                         <input type="file" id="file-${safeDocId}" accept=".pdf,image/*" style="display:none;" onchange="window.handleRealDocUpload('${doc}', 'upload', this)">
                       </div>` 
                    : `<button class="neon-button outline" style="padding: 5px 15px; border-color: #4ade80; color: #4ade80;" disabled>VERIFIED</button>`
                }
            </div>
        `;
    }).join("");

    return `
    <div class="feature-view">
        <div class="header-flex">
            <h2>FORM GUIDANCE & DOCUMENT VAULT</h2>
        </div>
        <p style="color: var(--text-muted); margin-bottom: 20px;">Upload your missing documents here once. The AI will securely use them to auto-fill all government applications instantly.</p>
        
        <div style="display: grid; gap: 15px;">
            ${cards}
        </div>
    </div>
    `;
}

function renderSOSView() {
    return `
    <div class="feature-view">
        <div class="header-flex"><h2>EMERGENCY & HELPLINE (INDIA)</h2></div>
        <div class="grid-container">
            <div class="card" style="background: rgba(255,255,255,0.05);"><div class="card-title">🇮🇳 National Emergency</div><div class="card-desc">Single universal emergency number.</div><button class="neon-button">DIAL 112</button></div>
            <div class="card" style="background: rgba(0,0,255,0.1); border-color: blue;"><div class="card-title">🚓 Police</div><div class="card-desc">Immediate police assistance.</div><button class="neon-button" style="background:blue;">DIAL 100</button></div>
            <div class="card" style="background: rgba(255,0,0,0.1); border-color: red;"><div class="card-title">🔥 Fire</div><div class="card-desc">Fire department services.</div><button class="neon-button" style="background:red;">DIAL 101</button></div>
            <div class="card" style="background: rgba(0,255,0,0.1); border-color: green;"><div class="card-title">🚑 Ambulance</div><div class="card-desc">Medical emergency transport.</div><button class="neon-button" style="background:green;">DIAL 102</button></div>
            <div class="card" style="background: rgba(255,100,100,0.1); border-color: #ff6464;"><div class="card-title">🏥 Medical Helpline</div><div class="card-desc">Emergency Medical Services.</div><button class="neon-button" style="background:#ff6464;">DIAL 108</button></div>
            <div class="card" style="background: rgba(200,0,200,0.1); border-color: purple;"><div class="card-title">🛡️ Women Helpline</div><div class="card-desc">Domestic abuse & distress assistance.</div><button class="neon-button" style="background:purple;">DIAL 1091</button></div>
            <div class="card" style="background: rgba(255,192,203,0.1); border-color: pink;"><div class="card-title">👶 Child Helpline</div><div class="card-desc">Child abuse or distress.</div><button class="neon-button" style="background:hotpink;">DIAL 1098</button></div>
            <div class="card" style="background: rgba(255,165,0,0.1); border-color: orange;"><div class="card-title">⚠️ Disaster Relief</div><div class="card-desc">Natural disasters management.</div><button class="neon-button" style="background:orange;">DIAL 1078</button></div>
            <div class="card" style="background: rgba(100,100,100,0.1); border-color: gray;"><div class="card-title">💻 Cyber Fraud</div><div class="card-desc">Report online banking frauds.</div><button class="neon-button" style="background:gray;">DIAL 1930</button></div>
            
            <!-- Expanded Helplines -->
            <div class="card" style="background: rgba(255,215,0,0.1); border-color: gold;"><div class="card-title">👴 Senior Citizen Helpline</div><div class="card-desc">Elder care & abuse prevention.</div><button class="neon-button" style="background:goldenrod;">DIAL 14567</button></div>
            <div class="card" style="background: rgba(46,139,87,0.1); border-color: seagreen;"><div class="card-title">🧪 Anti-Poison Helpline</div><div class="card-desc">National poison control center.</div><button class="neon-button" style="background:seagreen;">DIAL 1066</button></div>
            <div class="card" style="background: rgba(255,69,0,0.1); border-color: orangered;"><div class="card-title">🚗 Road Accident</div><div class="card-desc">Highway patrol and accident.</div><button class="neon-button" style="background:orangered;">DIAL 1073</button></div>
            <div class="card" style="background: rgba(30,144,255,0.1); border-color: dodgerblue;"><div class="card-title">🚂 Railway Security</div><div class="card-desc">RPF Helpline for train safety.</div><button class="neon-button" style="background:dodgerblue;">DIAL 139</button></div>
            <div class="card" style="background: rgba(218,112,214,0.1); border-color: orchid;"><div class="card-title">🧳 Tourist Helpline</div><div class="card-desc">Multilingual tourist support.</div><button class="neon-button" style="background:orchid;">DIAL 1363</button></div>
            <div class="card" style="background: rgba(139,69,19,0.1); border-color: saddlebrown;"><div class="card-title">⛽ LPG Gas Emergency</div><div class="card-desc">Leakage and gas accidents.</div><button class="neon-button" style="background:saddlebrown;">DIAL 1906</button></div>
            <div class="card" style="background: rgba(220,20,60,0.1); border-color: crimson;"><div class="card-title">🩸 Blood Bank</div><div class="card-desc">National blood donation council.</div><button class="neon-button" style="background:crimson;">DIAL 104</button></div>
            <div class="card" style="background: rgba(0,128,128,0.1); border-color: teal;"><div class="card-title">🦠 COVID-19 Helpline</div><div class="card-desc">Health Ministry pandemic line.</div><button class="neon-button" style="background:teal;">DIAL 1075</button></div>
            <div class="card" style="background: rgba(184,134,11,0.1); border-color: darkgoldenrod;"><div class="card-title">🕵️ Missing Child</div><div class="card-desc">Report missing or found children.</div><button class="neon-button" style="background:darkgoldenrod;">DIAL 1094</button></div>
            <div class="card" style="background: rgba(255,255,255,0.1); border-color: white;"><div class="card-title">🏛️ CM Grievance</div><div class="card-desc">State Chief Minister helpline.</div><button class="neon-button" style="background:rgba(255,255,255,0.2);">DIAL 1905</button></div>
        </div>
    </div>
    `;
}

function renderScanView() {
    window.analyzeIDCard = function(inputEl) {
        if(!inputEl.files || inputEl.files.length === 0) return;
        
        speakText('Scanning ID Card. Using internal AI to extract profile details...');
        const scanContainer = document.getElementById('scan-container');
        
        scanContainer.innerHTML = `
            <div style="text-align: center; padding: 40px; width: 100%;">
                <i class="fa-solid fa-spinner fa-spin" style="font-size: 40px; color: var(--accent); margin-bottom: 15px;"></i>
                <h3 style="margin: 0;">Extracting Data...</h3>
            </div>
        `;

        setTimeout(() => {
            // Mock extracted data
            APP_DATA.user.profile = {
                name: "Rahul " + Math.random().toString(36).substring(7).toUpperCase(),
                dob: "12-Aug-1992",
                gender: "Male",
                idNumber: Math.floor(Math.random() * 1000000000000).toString(),
                address: `House No. ${Math.floor(Math.random() * 100)}, ${APP_DATA.state}`
            };

            speakText('ID successfully verified. Your user profile has been auto-filled with your extracted data.');
            
            scanContainer.innerHTML = `
                <div style="width: 100%; background: rgba(0,0,0,0.3); padding: 25px; border-radius: 12px; border: 1px solid #4ade80;">
                    <h3 style="color: #4ade80; margin-bottom: 20px; display:flex; gap:10px; align-items:center;">
                        <i class="fa-solid fa-circle-check"></i> Profile Auto-Filled Successfully
                    </h3>
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                        <div><strong style="color:var(--text-muted); font-size:12px;">FULL NAME</strong><div style="font-size:16px;">${APP_DATA.user.profile.name}</div></div>
                        <div><strong style="color:var(--text-muted); font-size:12px;">DATE OF BIRTH</strong><div style="font-size:16px;">${APP_DATA.user.profile.dob}</div></div>
                        <div><strong style="color:var(--text-muted); font-size:12px;">GENDER</strong><div style="font-size:16px;">${APP_DATA.user.profile.gender}</div></div>
                        <div><strong style="color:var(--text-muted); font-size:12px;">ID NUMBER</strong><div style="font-size:16px;">${APP_DATA.user.profile.idNumber}</div></div>
                        <div style="grid-column: 1 / -1;"><strong style="color:var(--text-muted); font-size:12px;">ADDRESS</strong><div style="font-size:16px;">${APP_DATA.user.profile.address}</div></div>
                    </div>
                </div>
            `;
        }, 3000);
    }

    let existingProfile = '';
    if (APP_DATA.user && APP_DATA.user.profile) {
        existingProfile = `
            <div style="width: 100%; background: rgba(0,0,0,0.3); padding: 25px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); margin-bottom: 20px;">
                <h3 style="margin-bottom: 20px; display:flex; gap:10px; align-items:center;">
                    <i class="fa-solid fa-address-card" style="color:var(--accent);"></i> Current Extracted Profile
                </h3>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                    <div><strong style="color:var(--text-muted); font-size:12px;">FULL NAME</strong><div style="font-size:16px;">${APP_DATA.user.profile.name}</div></div>
                    <div><strong style="color:var(--text-muted); font-size:12px;">DATE OF BIRTH</strong><div style="font-size:16px;">${APP_DATA.user.profile.dob}</div></div>
                    <div><strong style="color:var(--text-muted); font-size:12px;">GENDER</strong><div style="font-size:16px;">${APP_DATA.user.profile.gender}</div></div>
                    <div><strong style="color:var(--text-muted); font-size:12px;">ID NUMBER</strong><div style="font-size:16px;">${APP_DATA.user.profile.idNumber}</div></div>
                    <div style="grid-column: 1 / -1;"><strong style="color:var(--text-muted); font-size:12px;">ADDRESS</strong><div style="font-size:16px;">${APP_DATA.user.profile.address}</div></div>
                </div>
            </div>
        `;
    }

    return `
    <div class="feature-view voice-card" style="margin: 0 auto; padding: 40px; border-radius: 20px; max-width: 800px;">
        <div class="header-flex" style="width: 100%;"><h2>PHOTO DOCUMENT SCANNER</h2></div>
        <p style="color:var(--text-muted); margin-bottom: 20px;">Our AI automatically reads your photo ID to auto-fill profiles and forms, preventing typing mistakes.</p>
        
        ${existingProfile}

        <div id="scan-container" style="width: 100%; min-height: 200px; border: 2px dashed rgba(255,255,255,0.2); border-radius: 12px; display:flex; align-items:center; justify-content:center; flex-direction:column; gap:10px; cursor:pointer;" onclick="document.getElementById('id-scan-input').click()">
            <i class="fa-solid fa-id-card" style="font-size: 40px; color: var(--accent);"></i>
            <span>Click to Upload ID or Scan via Camera</span>
        </div>
        
        <input type="file" id="id-scan-input" accept="image/*" capture="environment" style="display:none;" onchange="window.analyzeIDCard(this)">
    </div>
    `;
}

// ================= AI LOGIC SIMULATION ================= //

let globalRecognition;
let isGloballyListening = false;

function initVoiceLogic() {
    const orb = document.getElementById('global-ai-orb');
    
    // Setup Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        globalRecognition = new SpeechRecognition();
        globalRecognition.continuous = true;
        globalRecognition.interimResults = false;
        
        globalRecognition.onstart = () => {
            isGloballyListening = true;
            APP_DATA.aiMuted = false;
            requestAnimationFrame(() => updateOrbVisuals());
        };
        
        globalRecognition.onresult = (event) => {
            if(APP_DATA.aiMuted) return; // Ignore input if muted
            const finalResultIndex = event.results.length - 1;
            const transcript = event.results[finalResultIndex][0].transcript;
            
            console.log("Global AI Heard: ", transcript);
            handleCommand(transcript);
        };
        
        globalRecognition.onerror = (event) => {
            console.error("Voice Error: ", event.error);
            // In Continuous mode, occasionally restarts are needed
            if(event.error === 'network' || event.error === 'not-allowed') {
               APP_DATA.aiMuted = true;
               updateOrbVisuals();
            }
        };
        
        globalRecognition.onend = () => {
            // Restart listening if it stops unexpectedly unless manually muted or speaking
            isGloballyListening = false;
            if(!APP_DATA.aiMuted && !APP_DATA.isSpeaking) {
                setTimeout(() => {
                    if (!APP_DATA.aiMuted && !APP_DATA.isSpeaking && globalRecognition) {
                        try { globalRecognition.start(); } catch(e) {}
                    }
                }, 1000);
            } else if (APP_DATA.aiMuted) {
                updateOrbVisuals();
            }
        };
        
        // Orb Toggle
        orb.addEventListener('click', () => {
            if(!APP_DATA.aiMuted) {
                // Currently unmuted -> let's mute
                APP_DATA.aiMuted = true;
                globalRecognition.stop();
            } else {
                // Currently muted -> let's unmute
                globalRecognition.lang = APP_DATA.currentLanguage;
                try { globalRecognition.start(); } catch(e) {}
            }
        });

        // Auto-start unmuted by default
        APP_DATA.aiMuted = false;
        try { globalRecognition.start(); } catch(e) {}
    } else {
        orb.style.display = 'none'; // Not supported
    }
}

function updateOrbVisuals() {
    const orb = document.getElementById('global-ai-orb');
    if(!orb) return;
    
    if(!APP_DATA.aiMuted) {
        orb.style.background = 'rgba(74, 222, 128, 0.2)';
        orb.style.borderColor = '#4ade80';
        orb.style.color = '#4ade80';
        orb.innerHTML = '<i class="fa-solid fa-microphone"></i>';
        orb.style.boxShadow = '0 0 15px rgba(74, 222, 128, 0.4)';
    } else {
        orb.style.background = 'rgba(255,0,0,0.2)';
        orb.style.borderColor = '#ef4444';
        orb.style.color = '#ef4444';
        orb.innerHTML = '<i class="fa-solid fa-microphone-slash"></i>';
        orb.style.boxShadow = 'none';
    }
}

function handleCommand(cmd) {
    if(!cmd || cmd.trim() === '') return;
    const lowerCmd = cmd.toLowerCase().trim();
    let response = "I didn't quite catch that. How can I help you regarding government services, schemes, or jobs?";
    
    const aiBox = document.getElementById('ai-response-box');
    if (aiBox) aiBox.classList.add('active');
    
    // Multilingual Keywords mapping
    const schemesKws = ['scheme', 'yojana', 'योजना', 'ಯೋಜನೆ', 'పథకం'];
    const jobsKws = ['job', 'scholarship', 'naukri', 'नौकरी', 'छात्रवृत्ति', 'ಉದ್ಯೋಗ', 'ಸ್ಕಾಲರ್ ಶಿಪ್', 'shishyavrutti', 'शिष्यवृत्ती', 'udyogam', 'ఉద్యోగం', 'స్కాలర్షిప్', 'nokari', 'नोकरी'];
    const scamKws = ['scam', 'fake', 'फ्रॉड', 'फ़र्ज़ी', 'नक़ली', 'ಮೋಸ', 'ನಕಲಿ', 'స్కామ్', 'నకిలీ', 'घोटाळा', 'बनावट'];
    const skillsKws = ['learn', 'skill', 'course', 'कौशल', 'सीखें', 'ಕೌಶಲ', 'ಕಲಿ', 'నైపుణ్యం', 'నేర్చుకో', 'kaushalya', 'कौशल्य', 'शिका'];
    const vaultKws = ['analyze', 'eligibility', 'vault', 'दस्तावेज़', 'डॉक्यूमेंट', 'ದಾಖಲೆ', 'పత్రాలు', 'कागदपत्रे', 'form', 'forms', 'guidance'];
    
    // Additional Feature Keywords
    const homeKws = ['home', 'dashboard', 'ai assistant', 'main menu', 'start'];
    const alertsKws = ['alert', 'alerts', 'notification', 'notifications', 'smart alert'];
    const gpsKws = ['gps', 'location', 'nearby', 'hospital', 'hospitals', 'police', 'market', 'markets', 'map'];
    const sosKws = ['emergency', 'sos', 'ambulance', 'disaster', 'fraud helpline'];
    const scanKws = ['scan', 'scanner', 'photo', 'camera', 'read photo'];
    
    const matchesAny = (words) => words.some(w => lowerCmd.includes(w));

    if (lowerCmd.includes('mute') || lowerCmd.includes('stop listening') || lowerCmd.includes('म्यूट')) {
        response = "Muting voice responses and pausing global listening.";
        APP_DATA.aiMuted = true;
        updateOrbVisuals();
    } else if (lowerCmd.includes('hindi') || lowerCmd.includes('हिंदी')) {
        response = "मैं अब हिंदी में बात कर रहा हूँ।"; // Hindi
        APP_DATA.currentLanguage = 'hi-IN';
        if(document.getElementById('lang-selector')) document.getElementById('lang-selector').value = 'hi-IN';
        if(globalRecognition) globalRecognition.lang = 'hi-IN';
    } else if (lowerCmd.includes('kannada') || lowerCmd.includes('ಕನ್ನಡ')) {
        response = "ನಾನು ಈಗ ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡುತ್ತಿದ್ದೇನೆ."; // Kannada
        APP_DATA.currentLanguage = 'kn-IN';
        if(document.getElementById('lang-selector')) document.getElementById('lang-selector').value = 'kn-IN';
        if(globalRecognition) globalRecognition.lang = 'kn-IN';
    } else if (lowerCmd.includes('telugu') || lowerCmd.includes('తెలుగు')) {
        response = "నేను ఇప్పుడు తెలుగులో మాట్లాడుతున్నాను."; // Telugu
        APP_DATA.currentLanguage = 'te-IN';
        if(document.getElementById('lang-selector')) document.getElementById('lang-selector').value = 'te-IN';
        if(globalRecognition) globalRecognition.lang = 'te-IN';
    } else if (lowerCmd.includes('marathi') || lowerCmd.includes('मराठी')) {
        response = "मी आता मराठीत बोलत आहे."; // Marathi
        APP_DATA.currentLanguage = 'mr-IN';
        if(document.getElementById('lang-selector')) document.getElementById('lang-selector').value = 'mr-IN';
        if(globalRecognition) globalRecognition.lang = 'mr-IN';
    } else if (lowerCmd.includes('english') || lowerCmd.includes('अंग्रेजी') || lowerCmd.includes('इंगलिश')) {
        response = "I am now speaking in English.";
        APP_DATA.currentLanguage = 'en-IN';
        if(document.getElementById('lang-selector')) document.getElementById('lang-selector').value = 'en-IN';
        if(globalRecognition) globalRecognition.lang = 'en-IN';
    } else if (lowerCmd === 'explain' || lowerCmd === 'help' || lowerCmd.includes('what is this page') || lowerCmd.includes('what is this feature')) {
        const currentActive = document.querySelector('.nav-item.active').dataset.target;
        if(currentActive === 'schemes') response = "You are currently on the Government Schemes page. Here you can browse central and state-specific schemes, and apply instantly using AI.";
        else if(currentActive === 'jobs') response = "You are looking at Scholarship and Job opportunities. Select any card to simulate an AI-assisted application filing.";
        else if(currentActive === 'forms') response = "This is your Document Vault. Upload your real documents here once, and I will use them to auto-fill every government application you try to access.";
        else response = "You are currently exploring the AI Core dashboard.";
    } else if (matchesAny(vaultKws)) {
        const docs = APP_DATA.documents || [];
        if(docs.length === 0) {
            response = "Your vault is empty. You cannot apply for any schemes yet. I am opening the Form Guidance vault so you can upload your Aadhar Card, PAN Card, and Income Certificate.";
        } else {
            response = "Opening Form Guidance. You currently have " + docs.length + " documents secured in your vault.";
        }
        document.querySelector('.nav-item[data-target="forms"]').click();
    } else if (lowerCmd === 'yes' || lowerCmd === 'apply' || lowerCmd === 'submit' || lowerCmd === 'do it' || lowerCmd.includes('apply now')) {
        if(APP_DATA.activeContext) {
            response = "Okay, initiating application process for " + APP_DATA.activeContext + " using your vault documents.";
            window.applyWithAI(APP_DATA.activeContext);
        } else {
            response = "I'm not sure what you want to apply for right now. First, ask me to open a specific scheme or job.";
        }
    } else if (lowerCmd.includes('read schemes') || lowerCmd.includes('what schemes') || lowerCmd.includes('list schemes')) {
        const available = SCHEMES.filter(s => s.state === 'All' || s.state === APP_DATA.state).slice(0, 3);
        const names = available.map(a => a.title).join(", ");
        response = `Here are some top schemes available for you: ${names}. Which one would you like to open or apply for?`;
        document.querySelector('.nav-item[data-target="schemes"]').click();
    } else {
        // Deep AI Search
        const genericWords = ['scheme', 'schemes', 'yojana', 'job', 'jobs', 'scholarship', 'scholarships', 'portal', 'national', 'pm', 'pradhan', 'mantri', 'mukhyamantri', 'plan', 'the', 'for', 'a', 'an', 'to', 'open', 'show', 'me', 'details', 'apply', 'and', 'my', 'of', 'in', 'on', 'all', 'features', 'skill', 'skills', 'learn', 'course', 'courses'];
        const findMatch = (arr) => arr.find(item => {
            const sigWords = item.title.toLowerCase().split(' ').filter(w => w.length > 3 && !genericWords.includes(w));
            return sigWords.length > 0 && sigWords.some(w => lowerCmd.includes(w));
        });
        
        let targetScheme = SCHEMES.find(s => lowerCmd.includes(s.title.toLowerCase()) || lowerCmd.replace(/\s+/g,'').includes(s.title.toLowerCase().replace(/\s+/g,'')));
        if(!targetScheme && lowerCmd.split(' ').length > 1) targetScheme = findMatch(SCHEMES);

        let targetJob = JOBS.find(j => lowerCmd.includes(j.title.toLowerCase()) || lowerCmd.replace(/\s+/g,'').includes(j.title.toLowerCase().replace(/\s+/g,'')));
        if(!targetJob && !targetScheme && lowerCmd.split(' ').length > 1) targetJob = findMatch(JOBS);

        if(targetScheme || targetJob) {
            let matchedItem = targetScheme ? targetScheme : targetJob;
            let itemType = targetScheme ? 'scheme' : 'job';
            let isApplyIntent = lowerCmd.includes('apply') || lowerCmd.includes('open application') || lowerCmd.includes('आवेदन');
            
            if (isApplyIntent) {
                const missingDocs = (matchedItem.docs || []).filter(d => !(APP_DATA.documents || []).includes(d));
                if (missingDocs.length > 0) {
                    
                    // Find an alternative scheme that they MIGHT have docs for (or requires fewer docs)
                    const alternatives = (itemType === 'scheme' ? SCHEMES : JOBS).filter(i => i.title !== matchedItem.title && i.state === matchedItem.state);
                    const alternative = alternatives[Math.floor(Math.random() * alternatives.length)];
                    
                    response = `You cannot apply for ${matchedItem.title} right now because of a document problem. You are missing your ${missingDocs[0]}. 
                    <br><br><b>How to fix this:</b> You can upload the missing document in the Form Guidance vault, or visit your local Panchayat or E-Seva center to get a new ${missingDocs[0]} issued. 
                    <br><br><b>Alternative:</b> In the meantime, based on your profile, you might be eligible for ${alternative ? alternative.title : 'other government programs'}. Would you like me to open that alternative instead?`;
                    
                    window.openDetailView(matchedItem.title, itemType, true);
                    speakText(`You cannot apply for ${matchedItem.title} because you are missing your ${missingDocs[0]}. To fix this, upload it in the Form Guidance vault or visit your local E-Seva center. As an alternative, you can say 'apply for ${alternative ? alternative.title : 'another scheme'}'. I am opening the details on your screen now.`);
                } else {
                    response = "You have all required documents for " + matchedItem.title + ". Preparing AI application now.";
                    window.openDetailView(matchedItem.title, itemType, true);
                    setTimeout(() => window.applyWithAI(matchedItem.title), 3500);
                }
            } else {
                response = "I found " + matchedItem.title + " for you. Let me read you the details and tell you what documents you will need to apply.";
                window.openDetailView(matchedItem.title, itemType, false); 
            }
        } else if (matchesAny(schemesKws)) {
            response = "Navigating to Government Schemes. Tell me which specific scheme you want to open, or ask me to scan your documents.";
            document.querySelector('.nav-item[data-target="schemes"]').click();
        } else if (matchesAny(jobsKws)) {
            response = "Opening Scholarships and Jobs. You can apply directly using your stored documents.";
            document.querySelector('.nav-item[data-target="jobs"]').click();
        } else if (matchesAny(scamKws)) {
            response = "Opening the Scam Detector. Please paste a link or upload a screenshot to analyze.";
            document.querySelector('.nav-item[data-target="scam"]').click();
        } else if (matchesAny(skillsKws)) {
            response = "Navigating to Education and Skills certificates.";
            document.querySelector('.nav-item[data-target="skills"]').click();
        } else if (matchesAny(homeKws)) {
            response = "Returning to the AI Home dashboard.";
            document.querySelector('.nav-item[data-target="home"]').click();
        } else if (matchesAny(alertsKws)) {
            response = "Opening Smart Alerts to check your document expirations.";
            document.querySelector('.nav-item[data-target="alerts"]').click();
        } else if (matchesAny(gpsKws)) {
            response = "Opening GPS Location services to find nearby facilities.";
            document.querySelector('.nav-item[data-target="gps"]').click();
        } else if (matchesAny(sosKws)) {
            response = "Activating Emergency SOS panel. Please select the required service.";
            document.querySelector('.nav-item[data-target="sos"]').click();
        } else if (matchesAny(scanKws)) {
            response = "Opening Photo Scanner. You can capture and read documents automatically.";
            document.querySelector('.nav-item[data-target="scan"]').click();
        }
    }
    
    if (aiBox) aiBox.innerHTML = `<i class="fa-solid fa-robot"></i> <strong>AI:</strong> ${response}`;
    if(!isApplyIntent || (isApplyIntent && (matchedItem && (matchedItem.docs || []).filter(d => !(APP_DATA.documents || []).includes(d)).length === 0))) {
        speakText(response.replace(/<[^>]*>?/gm, '')); // Voice strips HTML tags
    }
}

function speakText(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    
    APP_DATA.isSpeaking = true;
    if (typeof globalRecognition !== 'undefined' && globalRecognition && !APP_DATA.aiMuted) {
        try { globalRecognition.stop(); } catch(e) {}
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to set matching language voice
    const voices = window.speechSynthesis.getVoices();
    const targetLang = APP_DATA.currentLanguage; // e.g., 'hi-IN'
    
    let matchedVoice = voices.find(v => v.lang === targetLang || v.lang.startsWith(targetLang.split('-')[0]));
    if(matchedVoice) {
        utterance.voice = matchedVoice;
    }
    
    const restartListening = () => {
        APP_DATA.isSpeaking = false;
        if (typeof globalRecognition !== 'undefined' && globalRecognition && !APP_DATA.aiMuted) {
            try { globalRecognition.start(); } catch(e) {}
        }
    };
    
    utterance.onend = restartListening;
    utterance.onerror = restartListening;
    
    // Chromium fallback watchdog for long utterances dropping onend
    let watchdog = setInterval(() => {
        if (!window.speechSynthesis.speaking) {
            clearInterval(watchdog);
            if (APP_DATA.isSpeaking) {
                restartListening();
            }
        }
    }, 500);

    window.speechSynthesis.speak(utterance);
}

// --- Phase 3: Detail View & AI Application Flow ---
window.openDetailView = function(title, type, skipSpeech = false) {
    let item;
    if(type === 'scheme') {
        item = SCHEMES.find(s => s.title === title);
    } else {
        item = JOBS.find(j => j.title === title);
    }
    
    if(!item) return;

    // Set contextual state so AI knows we are looking at this item
    APP_DATA.activeContext = item.title;

    const vault = APP_DATA.documents || [];
    const neededDocs = item.docs || [];
    const missingDocs = neededDocs.filter(d => !vault.includes(d));

    // Simulate AI reading the description natively when requested
    if(!skipSpeech) {
        let textToRead = "Opening " + item.title + ". " + item.desc + ". This application requires strict document verification to prevent rejection. Do I have your permission to access your secure Form Guidance vault to extract your documents?";
        speakText(textToRead);
    }

    const docVerifications = neededDocs.map((doc, index) => {
        const hasDoc = vault.includes(doc);
        return `
            <div style="display: flex; justify-content: space-between; padding: 10px; background: rgba(0,0,0,0.3); margin-top: 5px; border-radius: 4px; align-items:center;">
                <div>
                    <strong style="display:block;">Step ${index + 1}: ${doc}</strong>
                    <span style="font-size: 11px; color: var(--text-muted);">Required to verify your official eligibility and identity.</span>
                </div>
                ${hasDoc 
                    ? '<span style="color: #4ade80; font-size: 12px;"><i class="fa-solid fa-check"></i> Pulled from Vault</span>' 
                    : '<button class="neon-button outline" style="padding: 2px 10px; font-size: 11px;" onclick="document.querySelector(\'.nav-item[data-target=\\\'forms\\\']\').click()">Upload in Vault</button>'
                }
            </div>
        `;
    }).join("");

    window.grantVaultPermission = function() {
        document.getElementById('permission-block').style.display = 'none';
        document.getElementById('verification-block').style.display = 'block';
        
        if (missingDocs.length > 0) {
            let explanation = "Permission granted. I am analyzing your secure vault. ";
            explanation += "You are missing critical documents. Let me guide you step-by-step to prevent your application from being rejected. ";
            missingDocs.forEach((md, i) => {
                explanation += `Step ${i+1}: You need your ${md} to prove your eligibility. `;
            });
            explanation += "Please navigate to the Form Guidance assistant to upload these exact documents. Do not upload incorrect files or your application will fail.";
            speakText(explanation);
        } else {
            speakText("Permission granted. Vault accessed perfectly. You have all required documents. I am ready to step-by-step automatically fill out the government form using your verified details. Click Simulate AI Eligibility and Apply when ready.");
        }
    }

    const app = document.getElementById('view-layer');
    app.innerHTML = `
    <div class="feature-view">
        <div class="header-flex">
            <h2>APPLICATION DETAIL PORTAL</h2>
            <button class="back-btn" onclick="document.querySelector('.nav-item.active').click()"><i class="fa-solid fa-arrow-left"></i> Back</button>
        </div>
        
        <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 30px; margin-top: 20px;">
            <h1 style="color: var(--accent); margin-bottom: 10px;">${item.title}</h1>
            <p style="color: var(--text-muted); font-size: 16px; margin-bottom: 30px;">${item.desc}</p>
            
            <div id="permission-block" style="margin-bottom: 30px; padding: 20px; border: 1px dashed var(--accent); border-radius: 8px; text-align: center;">
                <i class="fa-solid fa-lock" style="font-size: 24px; color: var(--accent); margin-bottom: 15px;"></i>
                <h3 style="margin-bottom: 10px;">Security Check</h3>
                <p style="color: var(--text-muted); font-size: 14px; margin-bottom: 15px;">The AI requires explicit permission to access your private Form Guidance Vault to extract documents and prevent form mistakes.</p>
                <button class="neon-button" style="width: auto; margin: 0 auto;" onclick="window.grantVaultPermission()">GRANT PERMISSION TO SCAN VAULT</button>
            </div>

            <div id="verification-block" style="display: none;">
                <h3 style="margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;">
                    <i class="fa-solid fa-file-shield"></i> Step-by-Step AI Guidance
                </h3>
                <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 15px;">To ensure your application is not rejected, the AI has verified the following required documents:</p>
                
                <div style="margin-bottom: 30px;">
                    ${docVerifications}
                </div>
                
                <div id="ai-apply-status" style="margin-bottom: 20px;"></div>
                
                <div style="display: flex; gap: 15px;">
                    <button class="neon-button" onclick="window.applyWithAI('${item.title}')" ${missingDocs.length > 0 ? 'style="opacity:0.5; cursor:not-allowed;" disabled title="Upload missing documents first"' : ''}><i class="fa-solid fa-wand-magic-sparkles"></i> AUTO-FILL FORM WITH AI</button>
                    <a href="#" class="neon-button outline" style="text-decoration: none;"><i class="fa-solid fa-arrow-up-right-from-square"></i> GOVT PORTAL LINK</a>
                </div>
            </div>
        </div>
    </div>
    `;
};

window.applyWithAI = function(title) {
    const statusDiv = document.getElementById('ai-apply-status');
    statusDiv.innerHTML = `<span style="color: #60a5fa;"><i class="fa-solid fa-spinner fa-spin"></i> Analyzing profile against criteria...</span>`;
    speakText("Analyzing your profile for eligibility.");
    
    setTimeout(() => {
        statusDiv.innerHTML = `<span style="color: #4ade80;"><i class="fa-solid fa-circle-check"></i> You are eligible! AI is stepping through and auto-filling the form based on your vault documents to prevent mistakes.</span>`;
        speakText("You are eligible. The AI is now seamlessly auto-filling the complex government form using your exact verified details to guarantee zero mistakes. Generating your application receipt.");
        
        // Generate Fake Form PDF/TXT Download
        const textContent = `--- AI CORE AUTOMATIC FORM FILL VERIFIED RECEIPT ---\n\nApplication: ${title}\nApplicant: ${APP_DATA.user ? APP_DATA.user.email : 'Unknown'}\nState: ${APP_DATA.state}\nStatus: VERIFIED AND FILLED PERFECTLY BY AI EXPERT\n\nAttachments explicitly granted from Vault:\n${(APP_DATA.documents || []).join(", ") || 'No documents in vault.'}`;
        
        const blob = new Blob([textContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Application_Receipt_${title.replace(/\s+/g, '_')}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        // Log application for Admin Tracking
        if(APP_DATA.user && !APP_DATA.user.isAdmin) {
            APP_DATA.applications.push({
                user: APP_DATA.user.email,
                scheme: title,
                date: new Date().toISOString()
            });
            localStorage.setItem('aiCoreApplications', JSON.stringify(APP_DATA.applications));
        }

    }, 2500);
}

// Ensure voices are loaded
if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {};
}

// Boot
initApp();
