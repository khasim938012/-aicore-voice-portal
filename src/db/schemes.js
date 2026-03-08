export const SCHEMES = [
    // Central Schemes
    { 
        id: "pm-kisan",
        title: "PM Kisan Samman Nidhi", 
        desc: "Direct income support of ₹6000/year for farmers.", 
        fullDesc: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) is a Central Sector scheme with 100% funding from Government of India. Under the scheme an income support of 6000/- per year in three equal installments will be provided to small and marginal farmer families having combined land holding/ownership of upto 2 hectares.",
        state: "All", 
        docs: ["Aadhar Card", "Bank Passbook", "Land Records"],
        eligibility: { occupation: ["Farmer"], incomeLimit: 500000 },
        formFields: ["Full Name", "Aadhar Number", "Bank Account No", "IFSC Code", "Land Area (Hectares)"],
        applyLink: "https://pmkisan.gov.in/"
    },
    { 
        id: "pm-awas",
        title: "Pradhan Mantri Awas Yojana", 
        desc: "Housing for All initiative by Govt of India.", 
        fullDesc: "Pradhan Mantri Awas Yojana (Urban) Mission launched on 25th June 2015 which intends to provide housing for all in urban areas. The Mission provides Central Assistance to the implementing agencies through States/Union Territories for providing houses to all eligible families/ beneficiaries.",
        state: "All", 
        docs: ["Aadhar Card", "Income Certificate", "Passport Photo"],
        eligibility: { incomeLimit: 300000, ownHouse: false },
        formFields: ["Full Name", "Aadhar Number", "Annual Income", "Current Address"],
        applyLink: "https://pmaymis.gov.in/"
    },
    { 
        id: "ayushman",
        title: "Ayushman Bharat (PM-JAY)", 
        desc: "Health cover up to ₹5 lakh per family.", 
        fullDesc: "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) provides a health cover of Rs. 5 lakhs per family per year for secondary and tertiary care hospitalization to over 12 crores poor and vulnerable families.",
        state: "All", 
        docs: ["Aadhar Card", "Ration Card"],
        eligibility: { incomeCategory: ["BPL"], age: "Any" },
        formFields: ["Full Name", "Aadhar Number", "Ration Card Number", "Family Member Count"],
        applyLink: "https://mera.pmjay.gov.in/"
    },
    { 
        id: "sukanya",
        title: "Sukanya Samriddhi Yojana", 
        desc: "Savings scheme for girl child education and marriage.", 
        fullDesc: "A small deposit scheme for the girl child launched as a part of the 'Beti Bachao Beti Padhao' campaign. It currently provides an interest rate of 8.2% and tax benefits. The account can be opened anytime between the birth of a girl child and the time she attains 10 years age.",
        state: "All", 
        docs: ["Birth Certificate", "Aadhar Card (Parent)"],
        eligibility: { gender: ["Female"], maxAge: 10 },
        formFields: ["Girl Child Name", "Parent Name", "Aadhar Number (Parent)", "Birth Certificate Number"],
        applyLink: "https://www.indiapost.gov.in/"
    },
    { 
        id: "atal-pension",
        title: "Atal Pension Yojana", 
        desc: "Pension scheme for unorganized sector workers.", 
        fullDesc: "APY is aimed to provide universal social security system for all Indians, specially the poor, the under-privileged and the workers in the unorganised sector. It provides a guaranteed minimum pension of Rs. 1000 to Rs. 5000 per month.",
        state: "All", 
        docs: ["Aadhar Card", "Bank Passbook"],
        eligibility: { ageMin: 18, ageMax: 40, sector: ["Unorganized"] },
        formFields: ["Full Name", "Date of Birth", "Aadhar Number", "Bank Account No", "Preferred Pension Amount"],
        applyLink: "https://npscra.nsdl.co.in/scheme-details.php"
    },
    { 
        id: "pm-mudra",
        title: "PM Mudra Yojana", 
        desc: "Loans for non-corporate, non-farm small/micro enterprises.", 
        fullDesc: "Pradhan Mantri MUDRA Yojana (PMMY) is a scheme set up by the Government of India for providing loans up to 10 lakh to the non-corporate, non-farm small/micro enterprises.",
        state: "All", 
        docs: ["Aadhar Card", "PAN Card", "Business Plan"],
        eligibility: { occupation: ["Business", "Self Employed"] },
        formFields: ["Full Name", "PAN Number", "Business Category", "Loan Amount Required"],
        applyLink: "https://www.mudra.org.in/"
    },
    { 
        id: "nmms",
        title: "National Means cum Merit Scholarship", 
        desc: "For economically weaker sections to prevent dropouts.", 
        fullDesc: "The objective of the scheme is to award scholarships to meritorious students of economically weaker sections to arrest their drop out at class VIII and encourage them to continue the study at secondary stage.",
        state: "All", 
        docs: ["Aadhar Card", "Income Certificate", "Mark Sheet"],
        eligibility: { studentClass: ["IX", "X", "XI", "XII"], incomeLimit: 350000 },
        formFields: ["Student Name", "School Name", "Class", "Last Year Marks (%)", "Parent Income"],
        applyLink: "https://scholarships.gov.in/"
    },
    { 
        id: "pragati",
        title: "Pragati Scholarship for Girls", 
        desc: "Technical education support for girl students.", 
        fullDesc: "Scheme being implemented by AICTE aimed at providing assistance for Advancement of Girls pursuing Technical Education. Education is one of the most important means of empowering women.",
        state: "All", 
        docs: ["Aadhar Card", "Income Certificate", "College ID"],
        eligibility: { gender: ["Female"], degreeType: ["Degree", "Diploma"], maxFamilyGirls: 2 },
        formFields: ["Full Name", "College Name", "Course Detail", "Family Income"],
        applyLink: "https://www.aicte-india.org/"
    },
    { 
        id: "jan-dhan",
        title: "PM Jan Dhan Yojana", 
        desc: "Financial inclusion program.", 
        fullDesc: "Pradhan Mantri Jan-Dhan Yojana (PMJDY) is National Mission for Financial Inclusion to ensure access to financial services, namely, basic savings & deposit accounts, remittance, credit, insurance, pension in an affordable manner.",
        state: "All", 
        docs: ["Aadhar Card", "Passport Photo"],
        eligibility: { ageMin: 10 },
        formFields: ["Full Name", "Aadhar Number", "Address", "Mobile Number"],
        applyLink: "https://pmjdy.gov.in/"
    },
    { 
        id: "stand-up",
        title: "Stand Up India", 
        desc: "Loans for SC/ST and women entrepreneurs.", 
        fullDesc: "Stand Up India Scheme facilitates bank loans between 10 lakh and 1 Crore to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower and at least one woman borrower per bank branch for setting up a greenfield enterprise.",
        state: "All", 
        docs: ["Aadhar Card", "Caste Certificate", "Project Report"],
        eligibility: { genderOrCaste: ["SC", "ST", "Female"] },
        formFields: ["Full Name", "Category", "Business Idea", "Loan Requirement"],
        applyLink: "https://www.standupmitra.in/"
    },
    { 
        id: "svanidhi",
        title: "PM SVANidhi", 
        desc: "Micro-credit facility for street vendors.", 
        fullDesc: "A special micro-credit facility scheme for providing affordable loan to street vendors. The scheme aims to facilitate working capital loan up to Rs. 10,000.",
        state: "All", 
        docs: ["Aadhar Card", "Vending Certificate"],
        eligibility: { occupation: ["Street Vendor"] },
        formFields: ["Full Name", "Vending Location", "Vending Certificate ID"],
        applyLink: "https://pmsvanidhi.mohua.gov.in/"
    },
    { 
        id: "ujjwala",
        title: "Ujjwala Yojana", 
        desc: "LPG connections for BPL households.", 
        fullDesc: "Pradhan Mantri Ujjwala Yojana (PMUY) aims to safeguard the health of women & children by providing them with a clean cooking fuel – LPG, so that they don't have to compromise their health.",
        state: "All", 
        docs: ["Aadhar Card", "Ration Card (BPL)"],
        eligibility: { gender: ["Female"], incomeCategory: ["BPL"] },
        formFields: ["Applicant Name", "Aadhar Number", "BPL Ration Card No"],
        applyLink: "https://www.pmuy.gov.in/"
    },
    { 
        id: "fasal-bima",
        title: "PM Fasal Bima Yojana", 
        desc: "Crop insurance scheme for farmers.", 
        fullDesc: "Pradhan Mantri Fasal Bima Yojana (PMFBY) aims at supporting sustainable production in agriculture sector by way of providing financial support to farmers suffering crop loss/damage arising out of unforeseen events.",
        state: "All", 
        docs: ["Aadhar Card", "Land Records", "Sowing Certificate"],
        eligibility: { occupation: ["Farmer"] },
        formFields: ["Farmer Name", "Crop Details", "Land Area", "Survey Number"],
        applyLink: "https://pmfby.gov.in/"
    },
    { 
        id: "make-in-india",
        title: "Make In India Support", 
        desc: "Incentives for domestic manufacturing.", 
        fullDesc: "Make in India is a major national programme of the Government of India designed to facilitate investment, foster innovation, enhance skill development, protect intellectual property and build best in class manufacturing infrastructure.",
        state: "All", 
        docs: ["PAN Card", "Company Registration", "GST Certificate"],
        eligibility: { sector: ["Manufacturing"] },
        formFields: ["Company Name", "GST Number", "Manufacturing Sector"],
        applyLink: "https://www.makeinindia.com/"
    },
    { 
        id: "digital-intern",
        title: "Digital India Internship", 
        desc: "Internships for college students.", 
        fullDesc: "An opportunity for a student to secure first hand and practical work experience under the guidance of a qualified and experienced Supervisor/Mentor.",
        state: "All", 
        docs: ["Aadhar Card", "College Bonafide Certificate"],
        eligibility: { status: ["Student"] },
        formFields: ["Student Name", "College Name", "Degree/Course", "Year of Study"],
        applyLink: "https://meity.gov.in/"
    },
    
    // Karnataka Schemes
    { 
        id: "gruha-lakshmi",
        title: "Gruha Lakshmi Scheme", 
        desc: "Financial aid (₹2000) for female heads of family.", 
        fullDesc: "The Karnataka Government offers ₹2000 per month to the woman head of a family under the Gruha Lakshmi Scheme. This initiative aims to provide financial support and empowerment to women.",
        state: "Karnataka", 
        docs: ["Aadhar Card", "Ration Card", "Bank Passbook"],
        eligibility: { gender: ["Female"], role: ["Head of Family"] },
        formFields: ["Full Name", "Aadhar Number", "Ration Card Number", "Bank Account No"],
        applyLink: "https://sevasindhuservices.karnataka.gov.in/"
    },
    { 
        id: "anna-bhagya",
        title: "Anna Bhagya Yojana", 
        desc: "Free rice distribution for BPL families.", 
        fullDesc: "The government offers 10 kg of free rice per person per month to BPL cardholders in Karnataka under the Anna Bhagya scheme.",
        state: "Karnataka", 
        docs: ["Aadhar Card", "Ration Card (BPL)"],
        eligibility: { incomeCategory: ["BPL", "Antyodaya"] },
        formFields: ["Head of Family Name", "Ration Card Number", "Number of Family Members"],
        applyLink: "https://ahara.kar.nic.in/"
    },
    { 
        id: "shakti",
        title: "Shakti Scheme", 
        desc: "Free bus travel for women.", 
        fullDesc: "The Shakti scheme offers free travel for women in non-premium state-run buses across Karnataka. Women must carry a valid ID card issued by the state or central government.",
        state: "Karnataka", 
        docs: ["Aadhar Card", "Karnataka Domicile"],
        eligibility: { gender: ["Female", "Transgender"] },
        formFields: ["Full Name", "Aadhar Number", "Date of Birth"],
        applyLink: "https://sevasindhu.karnataka.gov.in/"
    },
    { 
        id: "yuva-nidhi",
        title: "Yuva Nidhi Scheme", 
        desc: "Unemployment allowance for graduates.", 
        fullDesc: "Provides an unemployment allowance of ₹3,000 per month for unemployed graduates and ₹1,500 per month for unemployed diploma holders who passed in standard 2022-2023.",
        state: "Karnataka", 
        docs: ["Aadhar Card", "Degree Certificate", "Bank Passbook"],
        eligibility: { status: ["Unemployed"], degreeType: ["Degree", "Diploma"] },
        formFields: ["Full Name", "Degree Name", "Year of Passing", "University Roll No"],
        applyLink: "https://sevasindhu.karnataka.gov.in/"
    },
    { 
        id: "gruha-jyothi",
        title: "Gruha Jyothi", 
        desc: "Free electricity up to 200 units.", 
        fullDesc: "The scheme provides a subsidy on electricity bills up to 200 units per month for residential households in Karnataka.",
        state: "Karnataka", 
        docs: ["Aadhar Card", "Electricity Bill", "Tenancy Agreement (if applicable)"],
        eligibility: { maxUnits: 200 },
        formFields: ["Consumer Name", "Account ID/Meter No", "Aadhar Number"],
        applyLink: "https://sevasindhugs.karnataka.gov.in/"
    },

    // Andhra Pradesh Schemes
    { 
        id: "ntr-bharosa",
        title: "NTR Bharosa Pension", 
        desc: "Monthly pension for eligible beneficiaries.", 
        fullDesc: "Provides financial assistance to the most vulnerable sections of society including old age persons, widows, handloom workers, and disabled persons.",
        state: "Andhra Pradesh", 
        docs: ["Aadhar Card", "Age Proof", "Income Certificate"],
        eligibility: { incomeCategory: ["BPL"] },
        formFields: ["Applicant Name", "Pension Category", "Aadhar Number"],
        applyLink: "https://sspensions.ap.gov.in/"
    },
    { 
        id: "amma-vodi",
        title: "Amma Vodi", 
        desc: "Financial assistance to mothers for sending children to school.", 
        fullDesc: "Provides financial assistance of ₹15,000 per annum to each mother or recognized guardian living below the poverty line, to enable her to educate her child/children from Class I to XII.",
        state: "Andhra Pradesh", 
        docs: ["Aadhar Card", "White Ration Card", "School Bonafide"],
        eligibility: { relation: ["Mother", "Guardian"], incomeCategory: ["BPL"] },
        formFields: ["Mother Name", "Child Name", "School Name", "Ration Card Number"],
        applyLink: "https://jaganannaammavodi.ap.gov.in/"
    },
    { 
        id: "ysr-rythu-bharosa",
        title: "YSR Rythu Bharosa", 
        desc: "Investment support for farmers.", 
        fullDesc: "Under this scheme, farmers will get financial assistance of ₹13,500 per year jointly by the State Government and the PM KISAN scheme.",
        state: "Andhra Pradesh", 
        docs: ["Aadhar Card", "Land Pattadar Passbook"],
        eligibility: { occupation: ["Farmer"] },
        formFields: ["Farmer Name", "Pattadar Passbook No", "Aadhar Number"],
        applyLink: "https://ysrrythubharosa.ap.gov.in/"
    },

    // Maharashtra Schemes
    { 
        id: "ladki-bahin",
        title: "Mukhyamantri Majhi Ladki Bahin", 
        desc: "Financial aid for women.", 
        fullDesc: "Provides a monthly financial assistance of ₹1,500 to eligible women of Maharashtra aged between 21 to 65 years to ensure their economic independence and health.",
        state: "Maharashtra", 
        docs: ["Aadhar Card", "Maharashtra Domicile", "Income Certificate"],
        eligibility: { gender: ["Female"], ageMin: 21, ageMax: 65, incomeLimit: 250000 },
        formFields: ["Full Name", "Aadhar Number", "Date of Birth", "Bank details"],
        applyLink: "https://ladkibahin.maharashtra.gov.in/"
    },
    
    // Uttar Pradesh Schemes
    { 
        id: "kanya-sumangala",
        title: "UP Kanya Sumangala Yojana", 
        desc: "Financial aid for girl child education.", 
        fullDesc: "This scheme provides financial support to families having a girl child, directly depositing money into the account at various stages of the girl's education, up to a total of ₹15,000.",
        state: "Uttar Pradesh", 
        docs: ["Aadhar Card", "Birth Certificate", "Income Certificate"],
        eligibility: { gender: ["Female"], incomeLimit: 300000 },
        formFields: ["Girl Name", "Parent Name", "Stage of Study", "Aadhar Number"],
        applyLink: "https://mksy.up.gov.in/"
    },
    
    // Tamil Nadu Schemes
    { 
        id: "magalir-urimai",
        title: "Kalaignar Magalir Urimai Thittam", 
        desc: "Monthly assistance of ₹1000 to women heads of families.", 
        fullDesc: "A flagship scheme of the Tamil Nadu government providing a monthly honorarium of ₹1,000 to eligible women recognized as heads of their families.",
        state: "Tamil Nadu", 
        docs: ["Aadhar Card", "Ration Card", "Bank Passbook"],
        eligibility: { gender: ["Female"], role: ["Head of Family"], incomeLimit: 250000 },
        formFields: ["Women Name", "Ration Card Number", "Aadhar Number", "Bank Name"],
        applyLink: "https://kmut.tn.gov.in/"
    },

    // Add a few more to reach close to 30
    { 
        id: "poshan-abhiyaan",
        title: "PM Poshan Abhiyaan", 
        desc: "Nutritional support for children.", 
        fullDesc: "The Prime Minister's Overarching Scheme for Holistic Nutrition or POSHAN Abhiyaan is Government of India's flagship programme to improve nutritional outcomes for children, pregnant women and lactating mothers.",
        state: "All", 
        docs: ["Aadhar Card", "Anganwadi Reg Card"],
        eligibility: { type: ["Child", "Pregnant Woman"] },
        formFields: ["Beneficiary Name", "Age/Month of pregnancy", "Anganwadi Center"],
        applyLink: "https://poshanabhiyaan.gov.in/"
    },
    { 
        id: "jal-jeevan",
        title: "Jal Jeevan Mission", 
        desc: "Tap water connection for rural households.", 
        fullDesc: "JJM aims at providing Functional Household Tap Connection (FHTC) to every rural household with service level at the rate of 55 litres per capita per day.",
        state: "All", 
        docs: ["Aadhar Card", "Residence Proof"],
        eligibility: { area: ["Rural"] },
        formFields: ["Applicant Name", "Village Name", "Panchayat", "Aadhar Number"],
        applyLink: "https://jaljeevanmission.gov.in/"
    },
    { 
        id: "kisan-credit",
        title: "Kisan Credit Card", 
        desc: "Credit support for farmers.", 
        fullDesc: "The Kisan Credit Card scheme aims to provide adequate and timely credit support from the banking system under a single window to the farmers for their overall credit requirements.",
        state: "All", 
        docs: ["Aadhar Card", "Land Records", "Crop Details"],
        eligibility: { occupation: ["Farmer"] },
        formFields: ["Farmer Name", "Land Holding", "Bank Name", "Aadhar Number"],
        applyLink: "https://sbi.co.in/web/agri-rural/agriculture-banking/crop-loan/kisan-credit-card"
    },
    { 
        id: "garib-kalyan",
        title: "PM Garib Kalyan Rojgar Abhiyaan", 
        desc: "Employment scheme for migrant workers.", 
        fullDesc: "A massive rural public works scheme of Government of India to empower and provide livelihood opportunities to the returnee migrant workers and rural citizens.",
        state: "All", 
        docs: ["Aadhar Card", "Job Card", "Bank Passbook"],
        eligibility: { status: ["Migrant Worker", "Unemployed Rural"] },
        formFields: ["Worker Name", "Job Card No", "Village Name"],
        applyLink: "https://pmgky.gov.in/"
    },
    // Adding 9 more to strictly meet the 30 minimum requirement
    {
        id: "pm-vaya-vandana",
        title: "PM Vaya Vandana Yojana",
        desc: "Pension scheme exclusively for senior citizens.",
        fullDesc: "Pradhan Mantri Vaya Vandana Yojana (PMVVY) is a Pension Scheme announced by the Government of India exclusively for the senior citizens aged 60 years and above.",
        state: "All",
        docs: ["Aadhar Card", "Age Proof", "Bank Passbook"],
        eligibility: { ageMin: 60 },
        formFields: ["Senior Citizen Name", "Date of Birth", "Investment Amount", "Aadhar No"],
        applyLink: "https://licindia.in/"
    },
    {
        id: "swachh-bharat",
        title: "Swachh Bharat Mission (Gramin)",
        desc: "Financial assistance for toilet construction.",
        fullDesc: "To accelerate the efforts to achieve universal sanitation coverage and to put focus on sanitation, providing Rs 12000 for construction of individual household latrines.",
        state: "All",
        docs: ["Aadhar Card", "BPL Ration Card"],
        eligibility: { area: ["Rural"], incomeCategory: ["BPL"] },
        formFields: ["Head of Family", "Village Name", "Aadhar Number"],
        applyLink: "https://sbm.gov.in/"
    },
    {
        id: "pm-shram-yogi",
        title: "PM Shram Yogi Maandhan",
        desc: "Pension scheme for unorganized workers.",
        fullDesc: "A voluntary and contributory pension scheme for unorganized workers for entry age of 18 to 40 years with monthly income of Rs.15000 or less.",
        state: "All",
        docs: ["Aadhar Card", "Savings Bank Account"],
        eligibility: { sector: ["Unorganized"], ageMin: 18, ageMax: 40 },
        formFields: ["Worker Name", "Occupation", "Date of Birth", "Bank IFSC"],
        applyLink: "https://maandhan.in/"
    },
    {
        id: "mudra-shishu",
        title: "Mudra Loan (Shishu)",
        desc: "Start-up loan up to Rs 50,000 for micro enterprises.",
        fullDesc: "Loans given up to Rs 50,000 for individuals starting a new business or expanding an existing micro business.",
        state: "All",
        docs: ["Aadhar Card", "PAN Card", "Business Registration"],
        eligibility: { occupation: ["Self Employed"] },
        formFields: ["Proprietor Name", "Business Type", "Required Loan Amount"],
        applyLink: "https://www.mudra.org.in/"
    },
    {
        id: "kisan-mandhan",
        title: "PM Kisan Maan-Dhan Yojana",
        desc: "Old age pension for small and marginal farmers.",
        fullDesc: "Provides a guaranteed monthly pension of Rs. 3000 to all small and marginal farmers after the age of 60 years.",
        state: "All",
        docs: ["Aadhar Card", "PM-KISAN ID", "Bank Passbook"],
        eligibility: { occupation: ["Farmer"], ageMin: 18, ageMax: 40 },
        formFields: ["Farmer Name", "Land Holding", "PM-KISAN ID", "Aadhar No"],
        applyLink: "https://pmkmy.gov.in/"
    },
    {
        id: "bhavantar",
        title: "Bhavantar Bhugtan Yojana",
        desc: "Price deficit financing scheme for farmers.",
        fullDesc: "Aimed at ensuring that farmers receive the minimum support price (MSP) for their pulses and oilseeds crops.",
        state: "Madhya Pradesh",
        docs: ["Aadhar Card", "Land Records (Khasra)"],
        eligibility: { occupation: ["Farmer"] },
        formFields: ["Farmer Name", "Crop Cultivated", "Total Yield", "Bank Acc No"],
        applyLink: "http://mpeuparjan.nic.in/"
    },
    {
        id: "kalia-scheme",
        title: "KALIA Scheme",
        desc: "Krushak Assistance for Livelihood and Income Augmentation.",
        fullDesc: "Financial assistance to cultivators and landless agricultural laborers in Odisha.",
        state: "Odisha",
        docs: ["Aadhar Card", "Residence Certificate", "Land Document"],
        eligibility: { occupation: ["Farmer", "Agricultural Laborer"] },
        formFields: ["Applicant Name", "Category", "Village Name"],
        applyLink: "https://kalia.odisha.gov.in/"
    },
    {
        id: "rythu-bandhu",
        title: "Rythu Bandhu Scheme",
        desc: "Agriculture Investment Support Scheme.",
        fullDesc: "Provides investment support agriculture and horticulture crops to farmers in Telangana at Rs 5000 per acre per season.",
        state: "Telangana",
        docs: ["Aadhar Card", "Pattadar Passbook"],
        eligibility: { occupation: ["Farmer"] },
        formFields: ["Farmer Name", "Total Acres", "Bank Account Details"],
        applyLink: "http://rythubandhu.telangana.gov.in/"
    },
    {
        id: "pm-daksh",
        title: "PM DAKSH Yojana",
        desc: "Skill development training for marginalized groups.",
        fullDesc: "National Action Plan for Skill Development of Scheduled Castes, Backward Classes, and Safai Karamcharis.",
        state: "All",
        docs: ["Aadhar Card", "Caste Certificate", "Education Proof"],
        eligibility: { category: ["SC", "OBC", "Safai Karamchari"] },
        formFields: ["Candidate Name", "Education Level", "Preferred Skill Course", "Caste Category"],
        applyLink: "https://pmdaksh.dosje.gov.in/"
    }
];
