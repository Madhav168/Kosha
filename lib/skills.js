const masterSkillsList = [
  // --- Information Technology & Software Development ---
  "Agile Methodology", "Android Development", "Angular", "API Design", "ASP.NET", 
  "Backend Development", "Bootstrap", "C", "C#", "C++", "CI/CD", "Cloud Computing", 
  "CSS", "Cybersecurity", "DevOps", "Django", "Docker", "Express.js", "Firebase", 
  "Flask", "Flutter", "Frontend Development", "Full-Stack Development", "Git", 
  "GitHub", "Go", "GraphQL", "HTML", "iOS Development", "Java", "JavaScript", 
  "jQuery", "JSON", "Kotlin", "Kubernetes", "Laravel", "Linux", "Microservices", 
  "MongoDB", "MySQL", "Next.js", "Node.js", "NoSQL", "Object-Oriented Programming (OOP)", 
  "PHP", "Penetration Testing", "PostgreSQL", "PowerShell", "Prisma", "Python", 
  "React", "React Native", "Redux", "REST APIs", "Ruby", "Ruby on Rails", "Rust", 
  "Scrum", "Shell Scripting", "Software Testing", "Spring Boot", "Swift", "SwiftUI", 
  "Svelte", "Tailwind CSS", "Terraform", "Troubleshooting", "TypeScript", 
  "Version Control", "Vue.js", "XML",

  // --- Data Science & Analytics ---
  "AI", "AWS SageMaker", "Apache Spark", "Big Data", "Business Intelligence", 
  "Computer Vision", "Data Analysis", "Data Cleaning", "Data Engineering", 
  "Data Mining", "Data Modeling", "Data Visualization", "Data Warehousing", 
  "Deep Learning", "ETL", "Exploratory Data Analysis (EDA)", "Generative AI", 
  "Hugging Face Transformers", "Image Processing", "Keras", "LLM", "Machine Learning", 
  "Machine Learning Research", "MATLAB", "Natural Language Processing (NLP)", 
  "Neural Networks", "NumPy", "OpenCV", "Pandas", "Power BI", "PyTorch", 
  "Quantitative Analysis", "R", "Reinforcement Learning", "Scikit-learn", 
  "SQL", "Statistics", "Tableau", "TensorFlow",

  // --- Finance, Banking & Insurance ---
  "Accounting", "Actuarial Science", "Auditing", "Blockchain", "Budgeting", 
  "Corporate Finance", "Credit Analysis", "Derivatives", "Due Diligence", 
  "Economics", "Equity Research", "Financial Analysis", "Financial Modeling", 
  "Financial Reporting", "Investment Banking", "Portfolio Management", "Risk Management", 
  "Taxation", "Valuation", "Venture Capital",

  // --- Marketing & Sales ---
  "A/B Testing", "Affiliate Marketing", "Brand Management", "Cold Calling", 
  "Content Marketing", "Copywriting", "CRM", "Digital Marketing", "Email Marketing", 
  "Google Ads", "Google Analytics", "Lead Generation", "Market Research", 
  "Marketing Analytics", "Marketing Strategy", "Negotiation", "Product Marketing", 
  "Public Relations (PR)", "Sales", "Salesforce", "SEM", "SEO", "Social Media Marketing",

  // --- Human Resources (HR) ---
  "Campus Recruitment", "Compensation & Benefits", "Employee Engagement", "HR Analytics", 
  "HR Strategy", "HRIS", "Human Resources (HR)", "Onboarding", "Payroll", 
  "Performance Management", "Recruitment", "Talent Acquisition", "Talent Management",

  // --- Operations & Supply Chain ---
  "Agribusiness Management", "ERP Systems", "Inventory Management", "Lean Manufacturing", 
  "Logistics", "Operations Management", "Procurement", "Production Planning", 
  "Quality Control", "SAP", "Sourcing", "Supply Chain Management (SCM)", 
  "Vendor Management", "Warehouse Management",

  // --- Healthcare & Pharmaceuticals ---
  "Bioinformatics", "Biotechnology", "Clinical Research", "Epidemiology", 
  "Genomics", "Healthcare Management", "Medical Terminology", "Medical Writing", 
  "Pharmacovigilance", "Public Health",

  // --- Government & Public Policy ---
  "Constitutional Law", "Environmental Compliance", "Geopolitics", "Grant Writing", 
  "International Relations", "Jurisprudence", "Legal Research", "Legal Writing", 
  "Legislative Analysis", "Monitoring & Evaluation (M&E)", "Policy Analysis", 
  "Public Policy", "Urban Planning",

  // --- Media, Entertainment & Journalism ---
  "3D Modeling", "AP Style", "Adobe After Effects", "Adobe Audition", 
  "Adobe Creative Suite", "Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop", 
  "Adobe Premiere Pro", "Adobe XD", "Animation", "Audio Editing", "Blender", 
  "Blogging", "Canva", "Content Creation", "Content Editing", "Content Strategy", 
  "Fact-Checking", "Figma", "Film Production", "Game Design", "Graphic Design", 
  "Journalism", "Logo Design", "Media Relations", "Photography", "Podcast Production", 
  "Prototyping", "Sketch", "Storytelling", "Typography", "UI Design", "UX Design", 
  "User Research", "Video Editing", "Video Production", "Wireframing", "Writing",

  // --- Core Engineering (Mechanical, Civil, Electrical) ---
  "Ansys", "AutoCAD", "AutoCAD Electrical", "CATIA", "Circuit Design", 
  "Civil Engineering", "Control Systems", "Electrical Engineering", "Embedded Systems", 
  "ETABS", "Fluid Mechanics", "GD&T", "Geotechnical Engineering", "GIS", "HVAC Design", 
  "Industrial Automation", "LabVIEW", "Manufacturing Processes", "Mechanical Design", 
  "Mechatronics", "PCB Design", "PLC Programming", "Primavera", "Process Simulation", 
  "Revit", "Robotics", "SCADA", "Site Supervision", "SolidWorks", "STAAD.Pro", 
  "Structural Analysis", "Surveying", "Thermodynamics", "VHDL",

  // --- Education & Ed-Tech ---
  "Academic Writing", "Articulate Storyline", "Classroom Management", 
  "Curriculum Development", "E-Learning", "Instructional Design", "Mentorship", 
  "Pedagogy", "Teaching", "Training & Development",

  // --- Other (Business, Soft Skills & Niche) ---
  "Attention to Detail", "Business Analysis", "Client Relationship Management", 
  "Communication", "Community Engagement", "Compliance", "Contract Management", 
  "Creative Thinking", "Critical Thinking", "Customer Service", "Data Entry", 
  "Documentation", "Editing", "Empathy", "English Proficiency", "Event Coordination", 
  "Event Management", "Food Technology", "Fundraising", "Gantt Charts", 
  "Interpersonal Skills", "Interviewing", "Keyword Research", "Leadership", 
  "Microsoft Office", "MS Excel", "MS PowerPoint", "MS Project", "MS Visio", 
  "Partnership Management", "Presentation Skills", "Problem Solving", "Proofreading", 
  "Project Management", "Public Speaking", "Quantum Computing", "Renewable Energy", 
  "Research", "Social Sector", "Sustainability", "Teamwork", "Technical Writing", 
  "Time Management", "Transcription", "Translation"
];

export const skillOptions = masterSkillsList.map(skill => ({
  value: skill,
  label: skill
}));