export const JOBS = [
    // Central/All India Level Jobs & Scholarships
    { 
        id: "ssc-cgl",
        title: "SSC CGL (Staff Selection Commission)", 
        desc: "Group B & C posts in various Ministries.", 
        fullDesc: "The SSC Combined Graduate Level Examination is conducted to recruit staff for various posts in ministries, departments, and organizations of the Government of India. It's one of the most prestigious exams for graduates.",
        state: "All",
        docs: ["Aadhar Card", "Graduation Degree", "Passport Photo"],
        eligibility: { ageMin: 18, ageMax: 32, education: ["Graduate"] },
        formFields: ["Full Name", "Aadhar Number", "University Name", "Graduation Percentage", "Preferred Center"],
        applyLink: "https://ssc.nic.in/" 
    },
    { 
        id: "upsc-cse",
        title: "UPSC Civil Services", 
        desc: "IAS, IPS, IFS and other central services.", 
        fullDesc: "The Civil Services Examination is a nationwide competitive examination conducted by the Union Public Service Commission for recruitment to various Civil Services of the Government of India, including IAS, IFS, and IPS.",
        state: "All",
        docs: ["Aadhar Card", "Graduation Degree", "Caste Certificate (if applicable)"],
        eligibility: { ageMin: 21, ageMax: 32, education: ["Graduate"] },
        formFields: ["Candidate Name", "Age", "Optional Subject", "Graduation Details"],
        applyLink: "https://upsc.gov.in/" 
    },
    { 
        id: "ibps-po",
        title: "IBPS Probationary Officer", 
        desc: "PO positions in nationalized banks.", 
        fullDesc: "The Institute of Banking Personnel Selection conducts the PO exam for the recruitment of Probationary Officers/Management Trainees in participating public sector banks.",
        state: "All",
        docs: ["Aadhar Card", "Graduation Degree", "Signature Image"],
        eligibility: { ageMin: 20, ageMax: 30, education: ["Graduate"] },
        formFields: ["Applicant Name", "Aadhar No", "Graduation %", "Bank Preference"],
        applyLink: "https://www.ibps.in/" 
    },
    { 
        id: "indian-army-rally",
        title: "Indian Army Agniveer Rally", 
        desc: "General Duty, Technical, and Clerk positions.", 
        fullDesc: "Recruitment rallies are conducted across the country for the selection of Agniveers under the Agnipath scheme for various trades in the Indian Army.",
        state: "All",
        docs: ["Aadhar Card", "10th/12th Marksheet", "Domicile Certificate", "Medical Certificate"],
        eligibility: { ageMin: 17.5, ageMax: 21, education: ["10th Pass", "12th Pass"] },
        formFields: ["Candidate Name", "Height (cm)", "Weight (kg)", "Trade Preference", "Aadhar Number"],
        applyLink: "https://joinindianarmy.nic.in/" 
    },
    { 
        id: "rrb-ntpc",
        title: "RRB NTPC", 
        desc: "Non-Technical Popular Categories in Railways.", 
        fullDesc: "Railway Recruitment Board conducts the NTPC exam for recruiting Station Master, Ticket Clerk, Goods Guard, and other non-technical posts.",
        state: "All",
        docs: ["Aadhar Card", "12th/Graduation Degree"],
        eligibility: { ageMin: 18, ageMax: 33, education: ["12th Pass", "Graduate"] },
        formFields: ["Name", "Aadhar Number", "RRB Zone Preference", "Highest Qualification"],
        applyLink: "https://indianrailways.gov.in/" 
    },
    { 
        id: "inspire-scholarship",
        title: "INSPIRE Scholarship", 
        desc: "Scholarship for Higher Education in Sciences.", 
        fullDesc: "Innovation in Science Pursuit for Inspired Research (INSPIRE) is a program sponsored by the Department of Science & Technology to attract talent to the study of science at an early age.",
        state: "All",
        docs: ["Aadhar Card", "12th Marksheet", "College Admission Proof"],
        eligibility: { education: ["12th Pass"], field: ["Science"], marks: "Top 1%" },
        formFields: ["Student Name", "12th Board", "Percentage", "College/University Name", "Aadhar Number"],
        applyLink: "https://online-inspire.gov.in/" 
    },
    { 
        id: "post-matric-scholarship",
        title: "Post-Matric Scholarship for SC/ST/OBC", 
        desc: "Financial assistance for post-matriculation studies.", 
        fullDesc: "Provides financial assistance to SC/ST/OBC students studying at post-matriculation or post-secondary stage to enable them to complete their education.",
        state: "All",
        docs: ["Aadhar Card", "Caste Certificate", "Income Certificate", "Fee Receipt"],
        eligibility: { category: ["SC", "ST", "OBC"], incomeLimit: 250000 },
        formFields: ["Student Name", "Caste Category", "Annual Family Income", "Course Name", "Bank A/C No"],
        applyLink: "https://scholarships.gov.in/" 
    },
    {
        id: "nda-exam",
        title: "NDA & NA Examination",
        desc: "National Defence Academy & Naval Academy entry.",
        fullDesc: "The UPSC conducts the NDA exam twice a year for admission to the Army, Navy and Air Force wings of the NDA and for the Indian Naval Academy Course.",
        state: "All",
        docs: ["Aadhar Card", "12th Marksheet"],
        eligibility: { ageMin: 16.5, ageMax: 19.5, education: ["12th Pass"] },
        formFields: ["Candidate Name", "Date of Birth", "Preference (Army/Navy/Air Force)"],
        applyLink: "https://upsc.gov.in/"
    },
    {
        id: "sbi-clerk",
        title: "SBI Junior Associates (Clerk)",
        desc: "Clerical cadre roles in SBI branches.",
        fullDesc: "State Bank of India recruits Junior Associates (Customer Support & Sales) across its branches nationwide.",
        state: "All",
        docs: ["Aadhar Card", "Graduation Degree"],
        eligibility: { ageMin: 20, ageMax: 28, education: ["Graduate"] },
        formFields: ["Full Name", "State Applied For", "Local Language Proficiency", "Graduation %"],
        applyLink: "https://sbi.co.in/web/careers"
    },
    {
        id: "lic-aao",
        title: "LIC Assistant Administrative Officer",
        desc: "Administrative roles in Life Insurance Corp.",
        fullDesc: "LIC conducts exams for the recruitment of Assistant Administrative Officers (Generalist/IT/Chartered Accountant/Actuarial/Rajbhasha).",
        state: "All",
        docs: ["Aadhar Card", "Graduation Degree"],
        eligibility: { ageMin: 21, ageMax: 30, education: ["Graduate"] },
        formFields: ["Name", "Post Applied For", "Graduation Degree"],
        applyLink: "https://licindia.in/Bottom-Links/careers"
    },
    {
        id: "drdo-ceptam",
        title: "DRDO CEPTAM Entry",
        desc: "Technical and Administrative posts in DRDO.",
        fullDesc: "Centre for Personnel Talent Management (CEPTAM) conducts exams for Senior Technical Assistant-B (STA-B) and Technician-A (Tech-A) in DRDO.",
        state: "All",
        docs: ["Aadhar Card", "Diploma/ITI Certificate"],
        eligibility: { education: ["Diploma", "ITI"] },
        formFields: ["Name", "Trade/Discipline", "Diploma/ITI %"],
        applyLink: "https://www.drdo.gov.in/careers"
    },
    {
        id: "isro-scientist",
        title: "ISRO Scientist/Engineer 'SC'",
        desc: "Engineering roles in Space Research.",
        fullDesc: "ISRO Centralised Recruitment Board (ICRB) conducts exams for Scientists/Engineers in Electronics, Mechanical, and Computer Science disciplines.",
        state: "All",
        docs: ["Aadhar Card", "B.E./B.Tech Degree"],
        eligibility: { ageMax: 28, education: ["B.E.", "B.Tech"], marksMin: 65 },
        formFields: ["Name", "Engineering Branch", "CGPA/Percentage", "GATE Score (Optional)"],
        applyLink: "https://www.isro.gov.in/careers"
    },
    {
        id: "ugc-net",
        title: "UGC NET / JRF",
        desc: "Eligibility for Assistant Professor & Fellowship.",
        fullDesc: "National Eligibility Test (NET) is conducted by NTA on behalf of UGC to determine eligibility for Assistant Professor and Junior Research Fellowship (JRF).",
        state: "All",
        docs: ["Aadhar Card", "Master's Degree Marksheet"],
        eligibility: { education: ["Master's Degree"], marksMin: 55 },
        formFields: ["Name", "Subject Subject", "Post Graduation %"],
        applyLink: "https://ugcnet.nta.nic.in/"
    },
    {
        id: "cbse-single-girl-child",
        title: "CBSE Single Girl Child Scholarship",
        desc: "Scholarship for single girl children who passed Class 10.",
        fullDesc: "Provides scholarships to meritorious Single Girl Students, who are the only child of their parents, and have passed the CBSE Class X Examination with 60% or more marks.",
        state: "All",
        docs: ["Aadhar Card", "Class 10 Marksheet", "Affidavit of Single Child"],
        eligibility: { gender: ["Female"], education: ["10th Pass"], marksMin: 60, singleChild: true },
        formFields: ["Student Name", "Class 10 Roll No", "School Name (Class 11)"],
        applyLink: "https://cbse.gov.in/cbsenew/scholarships.html"
    },

    // Karnataka specific
    { 
        id: "kpsc-kas",
        title: "KPSC KAS Examination", 
        desc: "Karnataka Administrative Services.", 
        fullDesc: "The Karnataka Public Service Commission conducts the Gazetted Probationers exam for recruitment to KAS, KPS, and other Group A & B posts in the state government.",
        state: "Karnataka",
        docs: ["Aadhar Card", "Graduation Degree", "Karnataka Domicile"],
        eligibility: { ageMin: 21, ageMax: 38, education: ["Graduate"], domicile: "Karnataka" },
        formFields: ["Candidate Name", "Degree Name", "Kannada Literacy Info", "Category"],
        applyLink: "https://kpsc.kar.nic.in/" 
    },
    { 
        id: "kar-police-constable",
        title: "Karnataka State Police Constable", 
        desc: "Civil and Armed Police Constable recruitment.", 
        fullDesc: "Recruitment for Civil Police Constable, Armed Police Constable, and KSRP posts across Karnataka state.",
        state: "Karnataka",
        docs: ["Aadhar Card", "12th/PUC Marksheet", "Physical Fitness Certificate"],
        eligibility: { ageMin: 19, ageMax: 27, education: ["12th Pass", "PUC"] },
        formFields: ["Name", "Height (cm)", "PUC Percentage", "District Preference"],
        applyLink: "https://ksp.karnataka.gov.in/" 
    },
    { 
        id: "vidyasiri",
        title: "Vidyasiri Scholarship (Karnataka)", 
        desc: "Food and accommodation scholarship for OBC/SC/ST.", 
        fullDesc: "Provides financial assistance for food and accommodation to students from backward classes studying in post-matric courses who are not accommodated in departmental hostels.",
        state: "Karnataka",
        docs: ["Aadhar Card", "Income Certificate", "Caste Certificate", "College Fee Receipt"],
        eligibility: { category: ["OBC", "SC", "ST"], incomeLimit: 250000 },
        formFields: ["Student Name", "Caste", "Family Income", "College Name", "Hostel Detail"],
        applyLink: "https://ssp.postmatric.karnataka.gov.in/" 
    },
    {
        id: "kar-tet",
        title: "Karnataka TET (Teacher Eligibility Test)",
        desc: "Eligibility test for teaching roles in Govt schools.",
        fullDesc: "Mandatory qualification for appointment as teachers for Classes I to VIII in schools of Karnataka.",
        state: "Karnataka",
        docs: ["Aadhar Card", "B.Ed/D.Ed Certificate"],
        eligibility: { education: ["B.Ed", "D.Ed", "Degree"] },
        formFields: ["Name", "Degree Mode", "Paper Applying For (I/II)"],
        applyLink: "https://schooleducation.kar.nic.in/"
    },

    // Andhra Pradesh specific
    { 
        id: "appsc-group1",
        title: "APPSC Group 1 Services", 
        desc: "Premium state administrative jobs in AP.", 
        fullDesc: "Andhra Pradesh Public Service Commission conducts the Group 1 exam for high-ranking administrative posts like Deputy Collector, DSP, and RTO.",
        state: "Andhra Pradesh",
        docs: ["Aadhar Card", "Graduation Degree", "AP Domicile"],
        eligibility: { ageMin: 18, ageMax: 42, education: ["Graduate"] },
        formFields: ["Candidate Name", "Degree", "AP Domicile Status", "Category"],
        applyLink: "https://psc.ap.gov.in/" 
    },
    { 
        id: "ap-grama-sachivalayam",
        title: "AP Grama Sachivalayam", 
        desc: "Panchayat Secretary and Village Revenue Officer roles.", 
        fullDesc: "Massive recruitment drive for various posts in Village and Ward Secretariats across Andhra Pradesh to deliver decentralized governance.",
        state: "Andhra Pradesh",
        docs: ["Aadhar Card", "Degree/Diploma Certificate"],
        eligibility: { ageMin: 18, ageMax: 42 },
        formFields: ["Full Name", "Aadhar No", "Post Applied", "Local District"],
        applyLink: "https://gramasachivalayam.ap.gov.in/" 
    },
    { 
        id: "jagananna-vidya-deevena",
        title: "Jagananna Vidya Deevena", 
        desc: "Full fee reimbursement for higher education.", 
        fullDesc: "The scheme provides full fee reimbursement for eligible poor students pursuing diploma, degree, engineering, and medicine courses.",
        state: "Andhra Pradesh",
        docs: ["Aadhar Card", "Income Certificate", "CET Rank Card", "College Allotment Order"],
        eligibility: { incomeLimit: 250000, attendanceMin: 75 },
        formFields: ["Student Name", "Aadhar No", "Course", "College Name", "Rank"],
        applyLink: "https://jnanabhumi.ap.gov.in/" 
    },
    {
        id: "ap-police-si",
        title: "AP Police Sub-Inspector",
        desc: "Recruitment for SI (Civil/AR/APSP) posts.",
        fullDesc: "Andhra Pradesh State Level Police Recruitment Board (APSLPRB) conducts exams for SI roles.",
        state: "Andhra Pradesh",
        docs: ["Aadhar Card", "Graduation Degree", "Physical Measurement Document"],
        eligibility: { ageMin: 21, ageMax: 27, education: ["Graduate"] },
        formFields: ["Name", "Height", "Chest", "Category"],
        applyLink: "https://slprb.ap.gov.in/"
    },

    // Maharashtra Specific
    { 
        id: "mpsc-rajyaseva",
        title: "MPSC State Services Examination", 
        desc: "Deputy Collector, DSP, Tahsildar posts in Maharashtra.", 
        fullDesc: "Maharashtra Public Service Commission conducts the Rajyaseva exam for Group A and Group B posts in the state government.",
        state: "Maharashtra",
        docs: ["Aadhar Card", "Graduation Degree", "Maharashtra Domicile"],
        eligibility: { ageMin: 19, ageMax: 38, education: ["Graduate"], language: ["Marathi"] },
        formFields: ["Name", "Degree", "Marathi Fluency", "Category"],
        applyLink: "https://mpsc.gov.in/" 
    },
    {
        id: "maha-talathi",
        title: "Maharashtra Talathi Recruitment",
        desc: "Revenue department jobs at village level.",
        fullDesc: "Recruitment for the post of Talathi under the Revenue and Forest Department of the Government of Maharashtra.",
        state: "Maharashtra",
        docs: ["Aadhar Card", "Graduation Degree", "MSCIT Certificate"],
        eligibility: { education: ["Graduate"], techSkills: ["MSCIT"] },
        formFields: ["Full Name", "Graduation %", "MSCIT Status", "District Preference"],
        applyLink: "https://mahabhumi.gov.in/"
    },
    { 
        id: "maha-dbt-scholarship",
        title: "MahaDBT Post-Matric Scholarship", 
        desc: "Various scholarships managed centrally for Maharashtra students.", 
        fullDesc: "A centralized portal providing various post-matric scholarships offered by different departments of the Government of Maharashtra.",
        state: "Maharashtra",
        docs: ["Aadhar Card", "Income Certificate", "Caste Certificate", "Fee Receipt"],
        eligibility: { category: ["SC", "ST", "VJNT", "OBC", "SBC", "EBC"] },
        formFields: ["Student Name", "Category", "Course Enrolled", "College Name"],
        applyLink: "https://mahadbtmahait.gov.in/" 
    },

    // Uttar Pradesh Specific
    { 
        id: "uppsc-pcs",
        title: "UPPSC PCS Examination", 
        desc: "Provincial Civil Services in Uttar Pradesh.", 
        fullDesc: "Uttar Pradesh Public Service Commission conducts the Combined State/Upper Subordinate Services exam for SDM, DSP, and other premium state posts.",
        state: "Uttar Pradesh",
        docs: ["Aadhar Card", "Graduation Degree"],
        eligibility: { ageMin: 21, ageMax: 40, education: ["Graduate"] },
        formFields: ["Name", "Age", "Graduation Subject", "Category"],
        applyLink: "https://uppsc.up.nic.in/" 
    },
    {
        id: "up-police-constable",
        title: "UP Police Constable Recruitment",
        desc: "Massive recruitment for police constables.",
        fullDesc: "Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB) recruits thousands of constables for civil police and PAC.",
        state: "Uttar Pradesh",
        docs: ["Aadhar Card", "12th Marksheet", "Physical Standard Document"],
        eligibility: { ageMin: 18, ageMax: 25, education: ["12th Pass"] },
        formFields: ["Name", "12th %", "Height", "Category"],
        applyLink: "https://uppbpb.gov.in/"
    },
    { 
        id: "up-scholarship",
        title: "UP Scholarship System", 
        desc: "Pre & Post Matric Scholarships for all categories.", 
        fullDesc: "Provides financial aid to students from Pre-Matric (9th, 10th) to Post-Matric (11th, 12th, Degree, Post Graduate) levels.",
        state: "Uttar Pradesh",
        docs: ["Aadhar Card", "Income Certificate", "Caste Certificate", "Bank Passbook"],
        eligibility: { incomeLimit: 200000 },
        formFields: ["Student Name", "Class/Course", "Family Income", "Bank Account No"],
        applyLink: "https://scholarship.up.gov.in/" 
    },

    // Delhi & Central Others
    {
        id: "dsssb-teachers",
        title: "DSSSB Teacher Recruitment",
        desc: "PGT, TGT, PRT roles in Delhi Govt Schools.",
        fullDesc: "Delhi Subordinate Services Selection Board conducts exams for hiring teachers in various Directorate of Education (DoE) schools.",
        state: "Delhi",
        docs: ["Aadhar Card", "B.Ed Degree", "CTET Marksheet"],
        eligibility: { education: ["B.Ed", "Degree"], certification: ["CTET"] },
        formFields: ["Name", "Post Applied (PGT/TGT/PRT)", "Subject", "CTET Score"],
        applyLink: "https://dsssb.delhi.gov.in/"
    },
    {
        id: "pm-research-fellows",
        title: "PM Research Fellowship (PMRF)",
        desc: "Prestigious fellowship for Ph.D. at IITs/IISc.",
        fullDesc: "Aims to attract the best talent into research, offering high fellowships for completing Ph.D. programs at premier institutions.",
        state: "All",
        docs: ["Aadhar Card", "B.Tech/M.Tech Transcripts", "GATE Score"],
        eligibility: { education: ["B.Tech", "M.Tech"], marksMin: 8.0, exam: ["GATE"] },
        formFields: ["Name", "Institute Output Name", "CGPA", "GATE Score"],
    },
    
    // Additional Jobs & Scholarships to reach 30+
    {
        id: "indian-navy-mr",
        title: "Indian Navy Agniveer (MR/SSR)",
        desc: "Matric Recruit and Senior Secondary Recruit in Navy.",
        fullDesc: "Recruitment of unmarried male & unmarried female candidates as Agniveers in the Indian Navy under the Agnipath scheme.",
        state: "All",
        docs: ["Aadhar Card", "10th/12th Marksheet", "NCC Certificate (if any)"],
        eligibility: { ageMin: 17.5, ageMax: 21, education: ["10th Pass", "12th Pass"] },
        formFields: ["Name", "Gender", "10th/12th %", "Swimming Known (Yes/No)"],
        applyLink: "https://www.joinindiannavy.gov.in/"
    },
    {
        id: "indian-airforce-x-y",
        title: "Indian Air Force Group X & Y",
        desc: "Airmen in Technical and Non-Technical trades.",
        fullDesc: "Recruitment of Agniveer Vayu in the Indian Air Force. Group X is for technical trades, and Group Y is for non-technical trades.",
        state: "All",
        docs: ["Aadhar Card", "12th Marksheet (Sci/Arts)", "Passport Photo"],
        eligibility: { ageMin: 17.5, ageMax: 21, education: ["12th Pass"] },
        formFields: ["Name", "Group Preference (X/Y)", "Physics/Math %"],
        applyLink: "https://agnipathvayu.cdac.in/"
    },
    {
        id: "ssc-gd",
        title: "SSC GD Constable",
        desc: "General Duty Constable in CAPFs, NIA, SSF.",
        fullDesc: "Staff Selection Commission conducts the GD Constable exam to recruit candidates for BSF, CISF, CRPF, SSB, ITBP, AR, and SSF.",
        state: "All",
        docs: ["Aadhar Card", "10th Marksheet", "Physical Standard Certificate"],
        eligibility: { ageMin: 18, ageMax: 23, education: ["10th Pass"] },
        formFields: ["Applicant Name", "Force Preference", "Height (cm)"],
        applyLink: "https://ssc.nic.in/"
    },
    {
        id: "postal-gds",
        title: "India Post GDS (Gramin Dak Sevak)",
        desc: "Branch Postmaster & Assistant Branch Postmaster.",
        fullDesc: "Direct recruitment based on Class 10th marks for Gramin Dak Sevaks across various postal circles in India.",
        state: "All",
        docs: ["Aadhar Card", "10th Marksheet", "Computer Certificate"],
        eligibility: { ageMin: 18, ageMax: 40, education: ["10th Pass"] },
        formFields: ["Name", "Local Language", "10th %", "Circle Preference"],
        applyLink: "https://indiapostgdsonline.gov.in/"
    },
    {
        id: "rbi-grade-b",
        title: "RBI Grade B Officer",
        desc: "Managerial positions in the Reserve Bank of India.",
        fullDesc: "One of the most reputed banking sector exams targeting postgraduates and graduates for general, economic policies, and statistical roles.",
        state: "All",
        docs: ["Aadhar Card", "Graduation/PG Degree"],
        eligibility: { ageMin: 21, ageMax: 30, education: ["Graduate", "Post Graduate"] },
        formFields: ["Name", "Highest Degree", "Percentage", "Category"],
        applyLink: "https://opportunities.rbi.org.in/"
    },
    {
        id: "fci-manager",
        title: "FCI Manager/Assistant",
        desc: "Food Corporation of India recruitment.",
        fullDesc: "Recruitment of Junior Engineers, Assistants, and Managers in different zones of the Food Corporation of India.",
        state: "All",
        docs: ["Aadhar Card", "Graduation Degree"],
        eligibility: { ageMax: 28, education: ["Graduate"] },
        formFields: ["Name", "Zone Preference", "Post Applied"],
        applyLink: "https://fci.gov.in/"
    },
    {
        id: "nvs-teachers",
        title: "Navodaya Vidyalaya Teachers (NVS)",
        desc: "TGT, PGT, and Principal posts across India.",
        fullDesc: "Recruitment drive by Navodaya Vidyalaya Samiti for teaching positions in residential schools nationwide.",
        state: "All",
        docs: ["Aadhar Card", "B.Ed Degree", "CTET Marksheet"],
        eligibility: { education: ["B.Ed", "Degree"], certification: ["CTET"] },
        formFields: ["Name", "Subject Applied", "CTET Year"],
        applyLink: "https://navodaya.gov.in/"
    },
    {
        id: "icms-scholarship",
        title: "Minority Pre/Post Matric Scholarship",
        desc: "Financial aid for minority communities.",
        fullDesc: "Scholarship scheme by the Ministry of Minority Affairs for students belonging to Jain, Parsi, Sikh, Christian, Buddhist, and Muslim communities.",
        state: "All",
        docs: ["Aadhar Card", "Community Certificate", "Income Certificate"],
        eligibility: { category: ["Minority"], incomeLimit: 200000 },
        formFields: ["Student Name", "Minority Community", "Course Name", "Family Income"],
        applyLink: "https://scholarships.gov.in/"
    },
    {
        id: "aicte-swanath",
        title: "AICTE Swanath Scholarship",
        desc: "Scholarship for orphans and wards of armed forces.",
        fullDesc: "Provide encouragement and support to orphans, wards of parents died due to Covid-19, wards of Armed Forces and Central Paramilitary Forces martyred in action.",
        state: "All",
        docs: ["Aadhar Card", "Death Certificate/Martyr Proof", "College ID"],
        eligibility: { status: ["Orphan", "Martyr Ward"] },
        formFields: ["Student Name", "Category (Orphan/Martyr)", "Course details"],
        applyLink: "https://www.aicte-india.org/"
    },
    {
        id: "ntse-scholarship",
        title: "NTSE (National Talent Search Exam)",
        desc: "Scholarship for high school students up to Ph.D.",
        fullDesc: "A national-level scholarship program by NCERT to identify and nurture talented students, providing financial assistance up to the doctoral level.",
        state: "All",
        docs: ["Aadhar Card", "Class 9 Marksheet", "School Bonafide"],
        eligibility: { education: ["10th Class"] },
        formFields: ["Student Name", "Class 9 %", "State/UT"],
        applyLink: "https://ncert.nic.in/"
    },
    {
        id: "forest-guard",
        title: "State Forest Guard Recruitment",
        desc: "Guards and Rangers in State Forest Departments.",
        fullDesc: "Recruitment for protecting forests and wildlife across various state government departments.",
        state: "Karnataka",
        docs: ["Aadhar Card", "12th Marksheet", "Physical Fitness Proof"],
        eligibility: { ageMin: 18, ageMax: 27, education: ["12th Pass"] },
        formFields: ["Name", "Circle Preference", "Height Constraint"],
        applyLink: "https://aranya.gov.in/"
    },
    {
        id: "lic-hfl",
        title: "LIC HFL Assistant/Manager",
        desc: "Housing Finance recruitment by LIC.",
        fullDesc: "Recruitment for Assistants and Assistant Managers in LIC Housing Finance Limited.",
        state: "All",
        docs: ["Aadhar Card", "Graduation Degree"],
        eligibility: { ageMin: 21, ageMax: 28, education: ["Graduate"], marksMin: 50 },
        formFields: ["Name", "Post Applied", "Region Preference"],
        applyLink: "https://www.lichousing.com/"
    },
    {
        id: "niacl-ao",
        title: "NIACL Administrative Officer",
        desc: "Insurance sector PO equivalent.",
        fullDesc: "New India Assurance Co. Ltd recruits Administrative Officers (Generalists & Specialists) in scale I cadre.",
        state: "All",
        docs: ["Aadhar Card", "Graduation Degree"],
        eligibility: { ageMin: 21, ageMax: 30, education: ["Graduate"], marksMin: 60 },
        formFields: ["Name", "Specialization", "Percentage"],
        applyLink: "https://www.newindia.co.in/"
    },
    {
        id: "central-silk-board",
        title: "Central Silk Board Recruitment",
        desc: "Scientists, Assistants, and Technical staff.",
        fullDesc: "Recruitment for various scientific, technical, and administrative positions under the Ministry of Textiles.",
        state: "All",
        docs: ["Aadhar Card", "Degree/PG Degree"],
        eligibility: { education: ["Graduate", "PG"] },
        formFields: ["Name", "Discipline", "Post Code"],
        applyLink: "https://csb.gov.in/"
    },
    {
        id: "begum-hazrat",
        title: "Begum Hazrat Mahal National Scholarship",
        desc: "Scholarship for minority girl students.",
        fullDesc: "Provided by Maulana Azad Education Foundation to recognize, promote, and assist girl students belonging to National Minorities who cannot continue their education due to lack of financial support.",
        state: "All",
        docs: ["Aadhar Card", "School Bonafide", "Income Certificate"],
        eligibility: { gender: ["Female"], category: ["Minority"] },
        formFields: ["Student Name", "Class (9 to 12)", "Minority Status"],
        applyLink: "https://scholarships.gov.in/"
    }
];
