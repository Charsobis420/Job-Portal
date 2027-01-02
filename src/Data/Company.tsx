const companyData = {
    Name: "Google",
    Overview: "Google is a global leader in technology, specializing in internet-related services and products. Our mission is to organize the world's information and make it universally accessible and useful.",
    Industry: "Internet, Software & Technology Services",
    Website: "https://www.google.com",
    Size: "100,000+ Employees",
    Headquarters: "Mountain View, California, USA",
    Specialties: ["Search", "Cloud Computing", "AI & Machine Learning", "Android", "Advertising", "Developer Tools"]
};

const COMPANY_DETAILS: Record<string, any> = {
    google: companyData,
    microsoft: {
        Name: "Microsoft",
        Overview: "Microsoft empowers every person and every organization on the planet to achieve more through cloud computing, developer tools, productivity software, and AI platforms.",
        Industry: "Cloud, Software & Enterprise Technology",
        Website: "https://www.microsoft.com",
        Size: "220,000+ Employees",
        Headquarters: "Redmond, Washington, USA",
        Specialties: ["Azure Cloud", "TypeScript", "AI", "Microsoft 365", "Gaming", "Developer Tools"]
    },
    amazon: {
        Name: "Amazon",
        Overview: "Amazon is guided by customer obsession, invention, and long-term thinking across e-commerce, cloud infrastructure (AWS), devices, and digital entertainment.",
        Industry: "E-Commerce & Cloud Infrastructure",
        Website: "https://www.amazon.com",
        Size: "1,500,000+ Employees",
        Headquarters: "Seattle, Washington, USA",
        Specialties: ["AWS", "Distributed Systems", "Logistics", "AI & ML", "Retail Tech"]
    },
    meta: {
        Name: "Meta",
        Overview: "Meta builds technologies that help people connect, find communities, and grow businesses across social platforms, messaging, open-source AI, and spatial computing.",
        Industry: "Social Technology & AI",
        Website: "https://about.meta.com",
        Size: "65,000+ Employees",
        Headquarters: "Menlo Park, California, USA",
        Specialties: ["React", "AI Research", "VR/AR", "Distributed Infrastructure", "Mobile Apps"]
    },
    netflix: {
        Name: "Netflix",
        Overview: "Netflix is one of the world's leading entertainment services, delivering streaming films, series, and games powered by high-scale cloud engineering.",
        Industry: "Entertainment & Streaming Technology",
        Website: "https://www.netflix.com",
        Size: "13,000+ Employees",
        Headquarters: "Los Gatos, California, USA",
        Specialties: ["Streaming Systems", "Microservices", "Data Science", "CDN Engineering", "Personalization"]
    },
    adobe: {
        Name: "Adobe",
        Overview: "Adobe creates digital media and digital experience products that help creators, designers, and enterprises design and deliver standout experiences.",
        Industry: "Creative Software & Digital Experience",
        Website: "https://www.adobe.com",
        Size: "29,000+ Employees",
        Headquarters: "San Jose, California, USA",
        Specialties: ["Creative Cloud", "Generative AI", "Document Cloud", "Design Systems", "Analytics"]
    },
    apple: {
        Name: "Apple",
        Overview: "Apple designs hardware, software, and services that work together seamlessly to deliver intuitive user experiences focused on performance and privacy.",
        Industry: "Consumer Hardware, Software & Services",
        Website: "https://www.apple.com",
        Size: "160,000+ Employees",
        Headquarters: "Cupertino, California, USA",
        Specialties: ["Silicon Engineering", "iOS & macOS", "Privacy", "AI & ML", "Industrial Design"]
    },
    spotify: {
        Name: "Spotify",
        Overview: "Spotify is an audio streaming and media services platform connecting listeners with music, podcasts, and audiobooks worldwide.",
        Industry: "Audio Streaming & Media Technology",
        Website: "https://www.spotify.com",
        Size: "8,000+ Employees",
        Headquarters: "Stockholm, Sweden",
        Specialties: ["Audio Streaming", "Recommendation ML", "Backend Systems", "Product Design", "Data Analytics"]
    }
};

const getCompanyDetails = (name: string) => {
    const key = (name || "google").trim().toLowerCase();
    if (COMPANY_DETAILS[key]) return COMPANY_DETAILS[key];
    return {
        Name: name,
        Overview: `${name} is a global technology company featured on JobHook. Explore open roles, team culture, and engineering opportunities.`,
        Industry: "Technology & Software",
        Website: `https://www.${key.replace(/[^a-z0-9]/g, "")}.com`,
        Size: "10,000+ Employees",
        Headquarters: "Worldwide",
        Specialties: ["Engineering", "Cloud", "Product Design", "Data & AI"]
    };
};

const similar = [
    { name: "Meta", employees: 65000 },
    { name: "Netflix", employees: 13000 },
    { name: "Microsoft", employees: 220000 },
    { name: "Adobe", employees: 29000 },
    { name: "Google", employees: 180000 },
    { name: "Spotify", employees: 8000 },
    { name: "Amazon", employees: 1500000 },
    { name: "Apple", employees: 160000 }
];

export { companyData, COMPANY_DETAILS, getCompanyDetails, similar };
