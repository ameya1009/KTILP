export const COURSES = [
  {
    id: "01",
    title: "English Speaking Course",
    topics: ["Beginner to Advance", "Hindi to English", "Fluency Building", "Grammar Essentials"],
    url: "https://www.udemy.com/course/english-speaking-course-beginner-advance-hindi-to-english/",
    color: "from-[--color-brand-blue] to-[#0088aa]"
  },
  {
    id: "02",
    title: "Mindfulness & Self-Awareness",
    topics: ["Counselling in Hindi", "Stress Management", "Self Discovery", "Mental Well-being"],
    url: "https://www.udemy.com/course/mindfulness-self-awareness-counselling-course-in-hindi/",
    color: "from-[--color-brand-orange] to-[#e05610]"
  },
  {
    id: "03",
    title: "Communication Skills",
    topics: ["Storytelling", "Communication Tips", "Public Speaking", "Confidence Building"],
    url: "https://www.udemy.com/course/communication-skills-storytelling-communication-tips/",
    color: "from-[--color-brand-yellow] to-[#e6a300]"
  },
  {
    id: "04",
    title: "Mobile & Web App Security",
    topics: ["Security Pinning", "Interview Prep", "Vulnerability Testing", "Cybersecurity Basics"],
    url: "https://www.udemy.com/course/mobile-app-security-web-app-security-pinning-interview-nishant-shukla/",
    color: "from-[--color-brand-blue] to-[--color-brand-orange]"
  },
  {
    id: "05",
    title: "The Art of Being Productive",
    topics: ["Planning", "Effective Execution", "Time Management", "Goal Setting"],
    url: "https://www.udemy.com/course/the-art-of-being-productive-planning-effective-execution/",
    color: "from-[#0088aa] to-[--color-brand-blue]"
  },
  {
    id: "06",
    title: "Business Storytelling",
    topics: ["Storytelling for Beginners", "Corporate Communication", "Pitching Ideas", "Leadership Narratives"],
    url: "https://www.udemy.com/course/storytelling-business-storytelling-for-beginners/",
    color: "from-[--color-brand-orange] to-[--color-brand-yellow]"
  },
  {
    id: "07",
    title: "Emotional Intelligence",
    topics: ["Life Psychology", "End Procrastination", "Self Regulation", "Empathy & Social Skills"],
    url: "https://www.udemy.com/course/emotional-intelligence-life-psychology-end-procrastination/",
    color: "from-[--color-brand-blue] to-[#0088aa]"
  }
];

export const FAQS = [
  {
    question: "Do I get lifetime access to the courses?",
    answer: "Yes! Once you enroll in any of our courses on Udemy, you get lifetime access to the materials and any future updates."
  },
  {
    question: "Are these courses suitable for beginners?",
    answer: "Absolutely. Most of our courses, including English Speaking and Storytelling, are designed from the ground up, starting from absolute basics and moving to advanced concepts."
  },
  {
    question: "Is there a refund policy?",
    answer: "Yes, Udemy provides a 30-day money-back guarantee. If you are not satisfied with the course content, you can easily request a refund directly through their platform."
  },
  {
    question: "Do I get a certificate after completion?",
    answer: "Yes, upon completing 100% of the videos and assignments in a course, you will receive a verifiable Certificate of Completion from Udemy."
  }
];

export function validateCourses(courseList) {
  if (!Array.isArray(courseList) || courseList.length === 0) {
    return { valid: false, error: "Course catalog cannot be empty" };
  }

  const ids = new Set();
  for (const course of courseList) {
    if (!course.id || !course.title || !String(course.title).trim()) {
      return { valid: false, error: "Every course must have an id and title" };
    }
    if (ids.has(course.id)) {
      return { valid: false, error: `Duplicate course id: ${course.id}` };
    }
    ids.add(course.id);

    if (!Array.isArray(course.topics) || course.topics.length === 0) {
      return { valid: false, error: `Course ${course.id} must have at least one topic` };
    }

    let parsed;
    try {
      parsed = new URL(course.url);
    } catch {
      return { valid: false, error: `Course ${course.id} has an invalid URL` };
    }
    if (parsed.protocol !== "https:" || !parsed.hostname.endsWith("udemy.com")) {
      return { valid: false, error: `Course ${course.id} URL must target https://*.udemy.com` };
    }
  }

  return { valid: true };
}

export function validateFaqs(faqList) {
  if (!Array.isArray(faqList) || faqList.length === 0) {
    return { valid: false, error: "FAQ list cannot be empty" };
  }

  for (const item of faqList) {
    if (!item.question || !String(item.question).trim() || !item.answer || !String(item.answer).trim()) {
      return { valid: false, error: "Every FAQ item must have a non-empty question and answer" };
    }
  }

  return { valid: true };
}
