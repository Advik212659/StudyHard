export const SITE_URL = "https://stud-bud-prime.base44.app";

export const SITE_TITLE = "StudyHard – AI Study Planner, Focus Timer & Homework Helper";

export const SITE_DESCRIPTION =
  "StudyHard is a free AI study planner for Indian school students in Classes 1 to 12. Plan your syllabus class-wise, focus with a 25-minute Pomodoro timer, revise with notes and flashcards, practise chapter-wise mock tests, and get step-by-step homework help from an AI study assistant. Built for CBSE, ICSE, State Board, IB and IGCSE.";

export const LOGO_URL =
  "https://media.base44.com/images/public/6b01222f910fcf5137693c91/74ddd8216c6f4e95d0aee9863c87cbb8_studyhard-logo.png";
export const LOGO_WIDTH = 591;
export const LOGO_HEIGHT = 594;

// WebApplication structured data for the public landing page.
export const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "StudyHard",
  url: `${SITE_URL}/`,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  description: SITE_DESCRIPTION,
  inLanguage: "en-IN",
  image: LOGO_URL,
  featureList: [
    "Class-wise study planner and timetable",
    "25-minute Pomodoro focus timer with streaks",
    "Revision notes and flashcards",
    "Chapter-wise mock tests with instant scoring",
    "AI study assistant for step-by-step homework help",
    "Support for CBSE, ICSE, State Board, IB and IGCSE",
  ],
  offers: {
    "@type": "Offer",
    price: "300",
    priceCurrency: "INR",
    description: "StudyHard Pro, billed monthly. A free plan is also available.",
  },
};