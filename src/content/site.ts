export const siteContent = {
  businessName: "Dietitian Health Consult",
  slogan: "Better health with foods you love",
  location: "Edmonton, Alberta, Canada",
  bookingUrl: "https://www.colib.io/Booking/dietitian-health-consult",
  contact: {
    email: "info@dietitianhealthconsult.com",
    phone: null as string | null,
    socials: [
      {
        name: "Instagram",
        url: "https://www.instagram.com/dietitianhealthconsult?rpxt=eDRmNmdmNWw1cHBt",
      },
      { name: "TikTok", url: "https://tiktok.com/@dietitianhealthconsult" },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/grace-kanu-459a46157?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  },
  practitioner: {
    name: "Grace Kanu",
    displayName: "Grace",
    title: "Registered Dietitian",
    credentials: ["Certified Diabetes Educator", "Certified Craving Change expert"],
    experience: "Over 8 years of experience",
    bio: "Grace is a registered dietitian who works with people from diverse cultural backgrounds to make sense of nutrition and chronic health conditions. Her guidance is grounded in evidence and shaped around each person’s goals, routines, culture, and the foods they love.",
  },
  about: {
    eyebrow: "Your dietitian",
    title: "Guidance that fits your health, culture, and everyday life.",
    imageAlt: "Grace Kanu smiling among flowering shrubs in a garden",
    approachTitle: "What working together can look like",
  },
  hero: {
    eyebrow: "Nutrition care, shaped around you",
    title: "Better health,",
    titleAccent: "with the foods you love.",
    description:
      "Support for diabetes and other chronic health concerns, shaped around your culture, routines, preferences, and goals—not rigid food rules.",
    imageAlt: "Grace Kanu, Registered Dietitian, smiling in her office",
    primaryCta: "Request a free discovery call",
    secondaryCta: "Explore nutrition support",
  },
  conditions: [
    "Type 1, type 2 & gestational diabetes",
    "Weight management",
    "High blood pressure",
    "High cholesterol",
    "Fatty liver disease",
    "Chronic kidney disease",
    "PCOS",
    "Menopause & metabolic health",
  ],
  services: {
    eyebrow: "How I can help",
    title: "Nutrition support for the health concerns you’re navigating",
    description:
      "Get clear, practical nutrition guidance for chronic health concerns and changing needs—shaped around your goals, culture, routines, and the foods you enjoy.",
    areas: [
      {
        title: "Diabetes & blood sugar",
        description:
          "Personalized support for making sense of nutrition and blood sugar in everyday life.",
        concerns: ["Type 1 diabetes", "Type 2 diabetes", "Gestational diabetes"],
      },
      {
        title: "Heart health",
        description:
          "Evidence-informed guidance for nutrition habits related to heart health.",
        concerns: ["High blood pressure", "High cholesterol"],
      },
      {
        title: "Liver & kidney health",
        description:
          "Nutrition care tailored to your needs when navigating liver or kidney conditions.",
        concerns: ["Fatty liver disease", "Chronic kidney disease"],
      },
      {
        title: "Weight & women’s metabolic health",
        description:
          "Support that considers your health, preferences, and life stage—not one-size-fits-all rules.",
        concerns: ["Weight management", "PCOS", "Menopause & metabolic health"],
      },
    ],
  },
  approach: [
    {
      number: "01",
      title: "Understand your whole picture",
      description:
        "Start with a thoughtful conversation about your health, food preferences, culture, routines, and goals.",
    },
    {
      number: "02",
      title: "Get clear, practical guidance",
      description:
        "Make sense of nutrition information and turn it into recommendations that fit your real life.",
    },
    {
      number: "03",
      title: "Build habits at your pace",
      description:
        "Choose sustainable next steps and get support as you put them into practice.",
    },
  ],
  packageSection: {
    eyebrow: "Nutrition support programs",
    title: "Choose support that fits your goals and your life.",
    description:
      "From a focused starting point to longer-term guidance, each virtual program brings together evidence-informed nutrition care and practical support.",
    bookingNote: "Booking and payment are completed through the Colib client portal.",
  },
  packages: [
    {
      name: "Starter",
      price: "$145 CAD",
      duration: "3 weeks",
      description:
        "Get professional guidance and a practical way forward, while keeping the flexibility to put recommendations into practice on your own.",
      bestFor:
        "People with a specific nutrition concern or who are ready to get started without ongoing follow-up consultations or a meal plan.",
      includes: [
        "One 60-minute comprehensive nutrition assessment",
        "Review of health history, eating habits, and nutrition concerns",
        "Personalized recommendations and collaborative goal setting",
        "Practical action steps tailored to your health goals",
        "Nutrition education resources and handouts",
        "Personalized tracking tools where appropriate",
        "Evidence-supported supplement information, if needed",
        "Three weeks of secure messaging support",
        "Personalized 7-day meal plan for $155 CAD (38% off the standalone price)",
      ],
    },
    {
      name: "Thrive",
      price: "$380 CAD",
      duration: "2 months",
      description:
        "A personalized meal plan, food skills, and accountability to help turn nutrition guidance into habits that work in real life.",
      bestFor:
        "People who want a meal plan alongside practical education and support for many chronic conditions or weight-management goals.",
      featured: true,
      includes: [
        "One 60-minute comprehensive nutrition assessment",
        "Review of health history, eating habits, and nutrition concerns",
        "Personalized nutrition recommendations and collaborative goal setting",
        "Personalized 7-day meal plan and grocery list",
        "One 45-minute follow-up consultation",
        "One 45-minute meal-planning and food-skills session",
        "Evidence-supported supplement information, if needed",
        "Nutrition education resources and tracking tools where appropriate",
        "Two months of secure messaging support",
        "Progress review and adjustments to recommendations",
      ],
    },
    {
      name: "Nourish",
      price: "$580 CAD",
      duration: "4 months",
      description:
        "Build a stronger foundation for lasting nutrition habits with extended guidance, accountability, and a plan for maintaining progress.",
      bestFor:
        "People with several health or nutrition goals, or who would benefit from more time and support to build sustainable habits.",
      includes: [
        "One 60-minute comprehensive nutrition assessment",
        "Review of health history, eating habits, and nutrition concerns",
        "Personalized nutrition recommendations and collaborative goal setting",
        "Personalized 7-day meal plan and grocery list",
        "Two 45-minute follow-up consultations",
        "One 45-minute meal-planning and food-skills session",
        "Evidence-supported supplement information, if needed",
        "Nutrition education resources and tracking tools where appropriate",
        "Four months of secure messaging support",
        "Ongoing progress reviews and adjustments",
        "Long-term maintenance and sustainability strategies",
      ],
    },
  ],
  standaloneMealPlan: {
    eyebrow: "A focused, standalone service",
    title: "Just looking for a personalized meal plan?",
    description:
      "If you have a clear nutrition goal and do not need ongoing nutrition counselling, get a practical 7-day plan shaped around your preferences, lifestyle, and nutrition needs.",
    price: "$250 CAD",
    duration: "30-minute virtual consultation",
    includes: [
      "A brief consultation with a Registered Dietitian",
      "Personalized 7-day meal plan and adaptable grocery list",
      "One week of secure messaging support after receiving your plan",
    ],
    addOn:
      "Already on a Starter package? Add the personalized 7-day meal plan, grocery list, and one extra week of secure messaging for $155 CAD — 38% off the standalone price.",
    suitability:
      "This standalone service may not be the right fit for complex health conditions, multiple nutrition concerns, or goals that need ongoing guidance. Starter, Thrive, or Nourish may be a better fit.",
  },
  packageComparison: {
    title: "Compare your options",
    description:
      "See what is included in each option. The meal plan is available on its own, as a Starter add-on, or as part of Thrive and Nourish.",
    rows: [
      {
        label: "Support period",
        values: ["1 week", "3 weeks", "2 months", "4 months"],
      },
      {
        label: "Initial virtual consultation",
        values: ["30 minutes", "60 minutes", "60 minutes", "60 minutes"],
      },
      {
        label: "Personalized 7-day meal plan",
        values: ["Included", "Optional add-on: 38% off ($155 CAD)", "Included", "Included"],
      },
      {
        label: "Grocery list",
        values: ["Included", "With meal-plan add-on", "Included", "Included"],
      },
      {
        label: "Meal-planning and food-skills session",
        values: ["Not included", "Not included", "1 session (45 minutes)", "1 session (45 minutes)"],
      },
      {
        label: "Follow-up consultations",
        values: ["Not included", "Not included", "1 session (45 minutes)", "2 sessions (45 minutes)"],
      },
      {
        label: "Secure messaging",
        values: [
          "1 week after receiving your plan",
          "3 weeks; add-on includes 1 extra week",
          "2 months",
          "4 months",
        ],
      },
      {
        label: "Progress reviews and adjustments",
        values: ["Not included", "Not included", "Included", "Ongoing"],
      },
      {
        label: "Long-term maintenance strategies",
        values: ["Not included", "Not included", "Not included", "Included"],
      },
    ],
  },
  oneOffSection: {
    eyebrow: "One-time nutrition support",
    title: "Looking for one-time nutrition support?",
    description:
      "Choose a focused consultation or personalized 7-day meal plan for practical support without committing to a multi-week program.",
  },
  discoveryCall: {
    eyebrow: "A free 15-minute introduction",
    title: "Let’s find a helpful place to start.",
    description:
      "Share a few contact details and what you’d like to learn about. Dietitian Health Consult will be in touch to arrange a free discovery call.",
    topics: [
      "Packages and fees",
      "What to expect at an initial consultation",
      "Appointment format and availability",
      "General questions about nutrition services",
    ],
    callbackWindows: [
      {
        value: "sat_2_4",
        label: "Saturday, 2-4 p.m. (Edmonton time)",
        dayOfWeek: 6,
        startHour: 14,
        endHour: 16,
      },
      {
        value: "sat_7_9",
        label: "Saturday, 7-9 p.m. (Edmonton time)",
        dayOfWeek: 6,
        startHour: 19,
        endHour: 21,
      },
      {
        value: "sun_5_7",
        label: "Sunday, 5-7 p.m. (Edmonton time)",
        dayOfWeek: 0,
        startHour: 17,
        endHour: 19,
      },
    ],
  },
  oneOffServices: [
    {
      name: "Initial nutrition consultation",
      duration: "60 minutes",
      price: "$170 CAD",
      description:
        "A comprehensive conversation about your nutrition needs, with personalized strategies and goals to guide your next steps.",
      note: "A standalone appointment; no follow-up sessions are included.",
    },
    {
      name: "Follow-up consultation",
      duration: "45 minutes",
      price: "$110 CAD",
      description:
        "A focused follow-up for people who have already completed an initial consultation with Grace.",
      note: "For returning clients after an initial session.",
    },
    {
      name: "Personalized 7-day meal plan",
      duration: "30-minute virtual consultation",
      price: "$250 CAD",
      description:
        "A personalized plan shaped around your food preferences, lifestyle, goals, and nutrition needs, with an adaptable grocery list.",
      note:
        "Includes one week of secure messaging after you receive your plan. This is a standalone service, not ongoing nutrition counselling.",
    },
  ],
  quickCheckIn: {
    name: "Quick check-in",
    duration: "45 minutes",
    price: "$95 CAD",
    eligibility: "Available to previous clients only",
    description:
      "A lower-cost, 45-minute option for returning clients whose package has ended and who need brief follow-up support. This is not an initial appointment; it is reserved for people who have worked with Grace before.",
  },
  faqSection: {
    eyebrow: "A few helpful details",
    title: "Questions before you get started?",
    description:
      "Find answers about nutrition support, choosing an appointment, and booking through the Colib client portal.",
  },
  faqs: [
    {
      question: "What kinds of concerns can Dietitian Health Consult support?",
      answer:
        "Dietitian Health Consult offers nutrition support for people navigating type 1, type 2, and gestational diabetes, weight management, high blood pressure, high cholesterol, fatty liver disease, chronic kidney disease, PCOS, and metabolic health during menopause.",
    },
    {
      question: "Do I need to choose a package?",
      answer:
        "No. You can choose a package for ongoing support, book a one-off consultation, or select a personalized 7-day meal plan through the booking portal.",
    },
    {
      question: "What is the difference between Thrive and Nourish?",
      answer:
        "Both include a personalized 7-day meal plan and grocery list, a meal-planning and food-skills session, and secure messaging. Thrive provides two months of support and one follow-up consultation; Nourish extends support to four months, includes two follow-up consultations, and adds ongoing progress reviews and long-term maintenance strategies.",
    },
    {
      question: "Can I book a single appointment?",
      answer:
        "Yes. The booking portal offers an initial nutrition consultation, a follow-up consultation for people who have already had an initial session, and a personalized 7-day meal plan.",
    },
    {
      question: "What is a quick check-in?",
      answer:
        "It is a 45-minute, $95 appointment for returning clients who have worked with Grace before and need brief support after a package ends. It is intended for previous clients, not as a first appointment.",
    },
    {
      question: "Are appointments virtual or in person?",
      answer:
        "All appointments are virtual. The Colib booking page provides the details for the appointment or package you choose.",
    },
    {
      question: "How do I book?",
      answer:
        "Select any Book button to open the Colib booking page. You can choose a package or one-off service there and continue with booking and payment.",
    },
    {
      question: "Where should I share personal health information?",
      answer:
        "Please use the Colib booking and client portal for forms or health information. This website does not collect health information.",
    },
    {
      question: "How can I contact the practice?",
      answer:
        "Email Dietitian Health Consult at info@dietitianhealthconsult.com or connect through the social links on this page.",
    },
  ],
} as const;
