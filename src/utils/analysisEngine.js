export const analyzeJD = (jdText, company = "", role = "") => {
    const id = Math.random().toString(36).substring(2, 11);
    const createdAt = new Date().toISOString();

    // Heuristic Score
    const baseScore = Math.floor(Math.random() * (75 - 55 + 1)) + 55;

    // Standardized Skill Buckets
    const extractedSkills = {
        coreCS: [],
        languages: [],
        web: [],
        data: [],
        cloud: [],
        testing: [],
        other: []
    };

    // Keyword matching rules
    const keywords = {
        coreCS: ['OS', 'DBMS', 'Networking', 'Computer Architecture', 'OOPS', 'DSA', 'Algorithms'],
        languages: ['Java', 'Python', 'C++', 'Javascript', 'Typescript', 'Go', 'Rust', 'Ruby'],
        web: ['React', 'Node', 'Express', 'Angular', 'Vue', 'HTML', 'CSS', 'Tailwind', 'Next.js'],
        data: ['SQL', 'NoSQL', 'MongoDB', 'PostgreSQL', 'Redis', 'Kafka', 'Spark', 'Hadoop'],
        cloud: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
        testing: ['Jest', 'Cypress', 'Selenium', 'Unit Test', 'Integration Test']
    };

    let totalExtracted = 0;
    Object.keys(keywords).forEach(category => {
        keywords[category].forEach(keyword => {
            if (jdText.toLowerCase().includes(keyword.toLowerCase())) {
                extractedSkills[category].push(keyword);
                totalExtracted++;
            }
        });
    });

    // Default behavior if no skills detected
    if (totalExtracted === 0) {
        extractedSkills.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    // Heuristic Round Mapping (Mid-size logic added here too)
    const enterpriseList = ['Amazon', 'Google', 'Meta', 'Microsoft', 'Netflix', 'Apple', 'IBM', 'Oracle', 'Salesforce', 'Adobe', 'TCS', 'Infosys', 'Wipro', 'Accenture', 'Cognizant'];
    const midSizeList = ['Zomato', 'Swiggy', 'Paytm', 'Razorpay', 'PhonePe', 'Ola', 'Uber'];

    const isEnterprise = enterpriseList.some(name => company.toLowerCase().includes(name.toLowerCase()));
    const isMidSize = !isEnterprise && midSizeList.some(name => company.toLowerCase().includes(name.toLowerCase()));
    const type = isEnterprise ? 'enterprise' : (isMidSize ? 'mid-size' : 'startup');

    const roundMapping = type === 'enterprise'
        ? [
            { roundTitle: "Online Assessment", focusAreas: ["DSA", "Aptitude"], whyItMatters: "Standard filter for large talent pools." },
            { roundTitle: "Technical Round 1", focusAreas: ["DSA", "Core CS"], whyItMatters: "Ensures technical foundation is solid." },
            { roundTitle: "Technical Round 2", focusAreas: ["System Design", "Projects"], whyItMatters: "Evaluates architectural and real-world experience." },
            { roundTitle: "HR Round", focusAreas: ["Culture", "Principles"], whyItMatters: "Long-term fit and leadeship principles check." }
        ]
        : [
            { roundTitle: "Practical Coding", focusAreas: ["Stack Depth", "Problem Solving"], whyItMatters: "Tests if you can actually ship code." },
            { roundTitle: "System Discussion", focusAreas: ["Architecture", "Scalability"], whyItMatters: "Check depth of tool understanding." },
            { roundTitle: "Culture Fit", focusAreas: ["Synergy", "Passion"], whyItMatters: "Alignment with startup speed and mission." }
        ];

    const checklist = roundMapping.map(r => ({
        roundTitle: r.roundTitle,
        items: [...r.focusAreas, "Resume Review", "Mock Questions"]
    }));

    const plan7Days = [
        { day: 1, focus: "Foundation", tasks: ["Review Jd Keywords", "Analyze weak skills"] },
        { day: 2, focus: "Deep Dive", tasks: ["Core concepts", "Flash cards"] },
        { day: 3, focus: "Hands-on", tasks: ["Solve 3 problems", "Check docs"] },
        { day: 4, focus: "Hands-on", tasks: ["Build small prototype", "Practice system design"] },
        { day: 5, focus: "Mock", tasks: ["Behavioral prep", "Mock interview"] },
        { day: 6, focus: "Final Review", tasks: ["Go through checklist", "Check company culture"] },
        { day: 7, focus: "Assessment Day", tasks: ["Stay relaxed", "Quick review"] }
    ];

    const questions = ["Explain your most complex project.", "Why this company?", "Describe a time you failed."];

    return {
        id,
        createdAt,
        company,
        role,
        jdText,
        extractedSkills,
        roundMapping,
        checklist,
        plan7Days,
        questions,
        baseScore,
        skillConfidenceMap: {},
        finalScore: baseScore,
        updatedAt: createdAt
    };
};
