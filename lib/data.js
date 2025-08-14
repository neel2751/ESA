// Seed categories
export const categories = [
  {
    name: "Construction",
    description:
      "Learn the fundamentals of construction and project management",
    icon: "🏗️",
    color: "bg-blue-500",
  },
  {
    name: "Green Energy",
    description: "Explore renewable energy sources and sustainable practices",
    icon: "🌱",
    color: "bg-green-800",
  },
  {
    name: "Digital",
    description: "Master digital skills for the modern workforce",
    icon: "💻",
    color: "bg-purple-500",
  },
  {
    name: "Healthcare",
    description: "Advance your career in healthcare and medical fields",
    icon: "🏥",
    color: "bg-pink-500",
  },
  {
    name: "Business",
    description: "Develop essential business and management skills",
    icon: "💼",
    color: "bg-orange-500",
  },
  {
    name: "Cybersecurity",
    description: "Protect systems and data from threats",
    icon: "🔒",
    courseCount: 5,
    color: "bg-red-500",
  },
];

// Seed courses
export const courses = [
  {
    slug: "construction-site-safety",
    title: "Construction Site Safety Essentials (CSCS Preparation)",
    description:
      "Prepare for the CSCS exam with our comprehensive course on construction site safety",
    category: "Construction",
    duration: "1 weeks",
    level: "Beginner",
    funded: true,
    price: 199,
    originalPrice: 299,
    rating: 4.8,
    studentsCount: 2847,
    image:
      "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=250&fit=crop",
    features: [
      "CSCS exam preparation",
      "Health and safety regulations",
      "Risk assessment techniques",
      "Site safety management",
      "Practical assessments",
    ],
    curriculum: [
      {
        module: "Introduction to CSCS",
        lessons: [
          "CSCS Overview",
          "Health and Safety Legislation",
          "Roles and Responsibilities",
        ],
      },
      {
        module: "Site Safety Practices",
        lessons: [
          "Risk Assessment",
          "Personal Protective Equipment (PPE)",
          "Emergency Procedures",
        ],
      },
      {
        module: "Practical Skills",
        lessons: [
          "Site Inspections",
          "Incident Reporting",
          "Safe Work Practices",
        ],
      },
    ],
    isFeatured: true,
    isPopular: true,
  },
  {
    slug: "retrofit-and-insulation",
    title: "Retrofit and Insulation Installer Training",
    description:
      "Learn how to install energy-efficient insulation and retrofit systems",
    category: "Green Energy",
    duration: "2 weeks",
    level: "Intermediate",
    price: 249,
    originalPrice: 349,
    rating: 4.9,
    funded: true,
    studentsCount: 1923,
    image:
      "https://images.unsplash.com/photo-1560185127-6c8f0b1d2c3f?w=400&h=250&fit=crop",
    features: [
      "Energy efficiency techniques",
      "Insulation materials",
      "Retrofit installation methods",
      "Building regulations",
      "Practical workshops",
    ],
    curriculum: [
      {
        module: "Energy Efficiency Basics",
        lessons: [
          "Introduction to Retrofit",
          "Insulation Types",
          "Building Envelope",
        ],
      },
      {
        module: "Installation Techniques",
        lessons: [
          "Insulation Installation",
          "Air Sealing",
          "Ventilation Systems",
        ],
      },
      {
        module: "Regulations and Standards",
        lessons: [
          "Building Codes",
          "Energy Performance Certificates",
          "Quality Assurance",
        ],
      },
    ],
    isFeatured: true,
    isPopular: true,
  },
  {
    slug: "digital-marketing-essentials",
    title: "Digital Marketing Essentials",
    description:
      "Learn the fundamentals of digital marketing, including SEO, social media, and content marketing",
    category: "Digital",
    duration: "1 weeks",
    level: "Beginner",
    price: 179,
    funded: false,
    originalPrice: 249,
    rating: 4.7,
    studentsCount: 1456,
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=250&fit=crop",
    features: [
      "SEO basics",
      "Social media marketing",
      "Content creation",
      "Email marketing",
      "Analytics and reporting",
    ],
    curriculum: [
      {
        module: "Introduction to Digital Marketing",
        lessons: ["Digital Marketing Overview", "Key Channels", "Trends"],
      },
      {
        module: "SEO Fundamentals",
        lessons: ["Keyword Research", "On-page SEO", "Link Building"],
      },
      {
        module: "Social Media Strategies",
        lessons: ["Platform Selection", "Content Strategy", "Engagement"],
      },
    ],
    isFeatured: true,
  },
  {
    slug: "digital-marketing-strategy",
    title: "Digital Marketing Strategy",
    description: "Master SEO, social media, content marketing, and analytics",
    category: "Digital",
    instructor: "David Thompson",
    duration: "6 weeks",
    level: "Beginner to Intermediate",
    price: 129,
    originalPrice: 179,
    rating: 4.5,
    studentsCount: 3421,
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=250&fit=crop",
    features: [
      "SEO optimization",
      "Social media strategy",
      "Content creation",
      "Analytics and reporting",
      "Campaign management",
    ],
    curriculum: [
      {
        module: "SEO Fundamentals",
        lessons: [
          "Keyword Research",
          "On-page SEO",
          "Link Building",
          "Technical SEO",
        ],
      },
      {
        module: "Social Media",
        lessons: [
          "Platform Strategy",
          "Content Planning",
          "Engagement",
          "Advertising",
        ],
      },
      {
        module: "Analytics",
        lessons: ["Google Analytics", "Performance Metrics", "ROI Tracking"],
      },
    ],
    isFeatured: true,
  },
  {
    slug: "healthcare-support-worker",
    title: "Healthcare Support Worker Training",
    description:
      "Prepare for a career in healthcare with essential skills and knowledge",
    category: "Healthcare",
    instructor: "Sarah Johnson",
    duration: "2 weeks",
    level: "Beginner",
    price: 199,
    originalPrice: 299,
    funded: true,
    rating: 4.6,
    studentsCount: 2150,
    image:
      "https://images.unsplash.com/photo-1552058544-8b2f6d5e0c3a?w=400&h=250&fit=crop",
    features: [
      "Patient care techniques",
      "Communication skills",
      "Basic medical knowledge",
      "Health and safety regulations",
      "Practical assessments",
    ],
    curriculum: [
      {
        module: "Introduction to Healthcare",
        lessons: ["Healthcare Systems", "Roles and Responsibilities", "Ethics"],
      },
      {
        module: "Patient Care Skills",
        lessons: [
          "Basic First Aid",
          "Communication with Patients",
          "Hygiene Practices",
        ],
      },
      {
        module: "Health and Safety",
        lessons: ["Infection Control", "Emergency Procedures", "Documentation"],
      },
    ],
    isPopular: true,
  },
  {
    slug: "cybersecurity-essentials",
    title: "Cybersecurity Essentials",
    description:
      "Learn to protect systems, networks, and data from cyber threats",
    category: "Cybersecurity",
    instructor: "Jennifer Lee",
    duration: "14 weeks",
    level: "Intermediate",
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    studentsCount: 987,
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop",
    features: [
      "Hands-on labs",
      "Industry certifications",
      "Threat analysis",
      "Security tools",
      "Career support",
    ],
    curriculum: [
      {
        module: "Security Fundamentals",
        lessons: [
          "CIA Triad",
          "Risk Assessment",
          "Threat Modeling",
          "Compliance",
        ],
      },
      {
        module: "Network Security",
        lessons: ["Firewalls", "VPNs", "Intrusion Detection", "Monitoring"],
      },
      {
        module: "Incident Response",
        lessons: ["Forensics", "Recovery", "Documentation", "Prevention"],
      },
    ],
    isPopular: true,
  },
];
