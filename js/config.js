/**
 * Portfolio Configuration File
 * ----------------------------
 * Change any values here to customize this website for your own portfolio!
 */

export const siteConfig = {
  // Personal & Header Information
  profile: {
    name: "Salman Saifi",
    role: "UX/UI & Product Designer",
    location: "New Delhi, India",
    timeZone: "Asia/Kolkata",
    statusText: "Available for projects",
    email: "uxsalman@gmail.com",
    avatar: "/images/home/avatar.webp",
    cutout: "/images/salman-cutout.webp",
    headline: {
      displayWord: "Design",
      italicWords: "that clicks"
    },
    tagline: "I believe great design makes complexity feel simple, builds trust through clarity, and creates experiences where even the hardest workflows just click."
  },

  // Highlight Facts (Top Grid)
  facts: [
    {
      label: "Role",
      value: "Product Designer\nB2B SaaS · Enterprise UX"
    },
    {
      label: "Services",
      value: "Product Design\nUX Research & Strategy\nUI & Interaction Design\nPrototyping & Design Systems"
    },
    {
      label: "Focus",
      value: "Complex Workflows\nData-rich Interfaces\nAI-powered Experiences"
    },
    {
      label: "Based in",
      value: "Greater Noida\nUttar Pradesh, India"
    }
  ],

  // Selected Work / Case Studies
  cases: [
    {
      id: "hrm",
      num: "01",
      title: "HRM Portal",
      category: "Sharda University · Enterprise UX & Design System",
      tools: "Figma · Design System · Prototyping",
      desc: "Internal talent acquisition & recruitment portal for Sharda University — unifying faculty, staff, and campus hiring in one workspace.",
      bg: "linear-gradient(180deg, #75c2ec 0%, #b9e3f9 100%)",
      type: "video",
      video: {
        webm: "/images/cases/hrm/site.webm",
        mp4: "/images/cases/hrm/site.mp4",
        poster: "/images/cases/hrm/site-poster.webp"
      },
      link: "/work/hrm"
    },
    {
      id: "birmaya",
      num: "02",
      title: "Birmaya LoanOS",
      category: "FinTech · Loan Origination · Web & Mobile",
      tools: "Figma · Design System · Prototyping",
      desc: "Multi-lender loan origination platform and WhatsApp-link borrower companion for Birmaya Fintech — unifying RM ops, AI doc checks, policy matching, and e-Sign.",
      bg: "radial-gradient(120% 90% at 50% 100%, #1E7EB8 0%, #0E5A8A 48%, #083C5D 100%)",
      type: "video",
      video: {
        webm: "/images/cases/birmaya/site.webm",
        mp4: "/images/cases/birmaya/site.mp4",
        poster: "/images/cases/birmaya/cover.png"
      },
      link: "/work/birmaya"
    },
    {
      id: "yucampus",
      num: "03",
      title: "YuCampus",
      category: "Sharda Online · Unified EdTech OS & Design System",
      tools: "Figma · Design System · Prototyping",
      desc: "One student, one login: from enrolment to job offer — unifying Student, Faculty, and Enterprise journeys across 30 screens, Razorpay, BigBlueButton, verified credentials, jobs, and wellness.",
      bg: "linear-gradient(135deg, #F4F6F9 0%, #F7F7F8 52%, #F6ECEA 100%)",
      type: "video",
      video: {
        webm: "/images/cases/yucampus/site.webm",
        mp4: "/images/cases/yucampus/site.mp4",
        poster: "/images/cases/yucampus/site-poster.png"
      },
      link: "/work/yucampus"
    },
{
      id: "trulia",
      num: "04",
      title: "Trulia",
      category: "Real estate · Mobile app",
      tools: "Figma · Miro",
      desc: "A UX/UI concept for the Trulia real estate app — discover a home and a neighbourhood you’ll love to live in.",
      bg: "linear-gradient(180deg, #01adbc 0%, #0196a3 100%)",
      type: "interactive-phones",
      cover: "/images/cases/trulia/cover.webp",
      tabs: [
        {
          label: "Listing · Layout & Documents",
          screens: [
            {
              src: "/images/cases/trulia/live/listing.webp",
              top: "/images/cases/trulia/live/listing-top.webp",
              solid: "/images/cases/trulia/live/floor-top.webp",
              bar: "/images/cases/trulia/live/bar.webp"
            },
            {
              src: "/images/cases/trulia/live/docs.webp",
              top: "/images/cases/trulia/live/docs-top.webp",
              bar: "/images/cases/trulia/live/bar.webp"
            }
          ]
        },
        {
          label: "Mortgage · Payment & Affordability",
          screens: [
            {
              src: "/images/cases/trulia/live/mort1.webp",
              top: "/images/cases/trulia/live/mort1-top.webp"
            },
            {
              src: "/images/cases/trulia/live/mort2.webp",
              top: "/images/cases/trulia/live/mort2-top.webp"
            }
          ]
        }
      ],
      link: "/work/trulia"
    }
  ],

  // Services
  services: [
    {
      num: "01",
      title: "Product & UX",
      desc: "Research-led flows that make complex products feel simple.",
      items: [
        "User research",
        "Usability testing",
        "Journey mapping",
        "Information architecture",
        "Wireframes & prototypes",
        "Product UI"
      ]
    },
    {
      num: "02",
      title: "Web & Systems",
      desc: "Responsive sites and design systems engineered for scale.",
      items: [
        "Responsive websites",
        "Mobile app UI",
        "Dashboards & portals",
        "Design systems & tokens",
        "Component libraries",
        "Developer handoff & QA"
      ]
    },
    {
      num: "03",
      title: "Turnkey websites",
      desc: "Design and code delivered together — from concept to live site.",
      items: [
        "Creative direction",
        "Information architecture",
        "UI & micro-interactions",
        "Modern web development",
        "SEO & performance",
        "Ongoing support"
      ]
    },
    {
      num: "04",
      title: "Social & Content",
      desc: "Eye-catching visuals and templates that build brand presence.",
      items: [
        "Visual content strategy",
        "Social media templates",
        "Motion & video assets",
        "Presentation decks",
        "Marketing collaterals",
        "Brand assets"
      ]
    }
  ],

  // Awards & Recognition
  awards: [
    {
      title: "CSS Design Awards",
      project: "Portfolio",
      category: "Best UI Design · Best UX Design · Best Innovation"
    },
    {
      title: "CSS Design Awards",
      project: "Portfolio",
      category: "Special Kudos"
    },
    {
      title: "Awwwards",
      project: "Portfolio",
      category: "Nominee"
    }
  ],

  // Social Links
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/me-salman-saifi/" },
    { label: "Behance", url: "https://www.behance.net/me_salmansaifi" }
  ]
};
