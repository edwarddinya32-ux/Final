import { Module } from "@/lib/types";

// Module 1 is the course's front matter (brief Section 8). Copyright,
// disclaimer, and dedication text are used verbatim as provided. The bio
// content draws only on facts already established about Edward Dinya and
// Digital Profit Lab elsewhere in this project — nothing here invents
// specific personal history, dates, or achievements.

export const module1: Module = {
  id: "module-1",
  number: 1,
  slug: "module-1",
  title: "Meet Your Author & The Journey Ahead",
  description:
    "The course front matter: what this course is, how to use it, and what a digital product actually is before you build one.",
  objectives: [
    "Understand how the course is structured and how to move through it",
    "Know what to expect from the course, and what it expects from you",
    "Define what a digital product is and the mindset it takes to create one",
  ],
  lessons: [
    {
      id: "m1-l1",
      number: 1,
      slug: "lesson-1",
      title: "Welcome to the Course",
      estimatedMinutes: 3,
      content:
        "Welcome to How to Create and Sell Your Own eBook. This course exists to take you from an idea to a finished, sellable digital product, one deliberate stage at a time: idea, audience, research, planning, writing, editing, design, publishing, selling, marketing, and growth. Module 1 covers the front matter — the context you need before starting Module 2.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [
        "This course follows a fixed, ordered process from idea to a live product.",
      ],
    },
    {
      id: "m1-l2",
      number: 2,
      slug: "lesson-2",
      title: "About Edward Dinya",
      estimatedMinutes: 3,
      content:
        "Edward Dinya is the founder of Digital Profit Lab, where he teaches people how to turn what they already know into a finished, sellable digital product. This course walks through the same idea-to-sale process he uses to plan, write, design, and publish his own eBooks and digital products.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [],
    },
    {
      id: "m1-l3",
      number: 3,
      slug: "lesson-3",
      title: "Introduction",
      estimatedMinutes: 4,
      content:
        "Most people who could write a useful eBook never do, not because they lack knowledge, but because they lack a process. This course is that process, broken into 13 modules and a final project. Each module builds directly on the one before it, so working through them in order matters more than moving quickly.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [
        "The course is designed to be followed in order, module by module.",
      ],
    },
    {
      id: "m1-l4",
      number: 4,
      slug: "lesson-4",
      title: "Copyright",
      estimatedMinutes: 2,
      content: "Copyright © 2026 Edward Dinya. All rights reserved.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [],
    },
    {
      id: "m1-l5",
      number: 5,
      slug: "lesson-5",
      title: "Disclaimer",
      estimatedMinutes: 2,
      content:
        "This course is educational and informational. It does not guarantee income, sales, customers, business growth, or any specific financial result. Results vary depending on many factors. Students should independently verify current platform, legal, tax, financial, and business information and seek professional advice where appropriate.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [],
    },
    {
      id: "m1-l6",
      number: 6,
      slug: "lesson-6",
      title: "Dedication",
      estimatedMinutes: 1,
      content:
        "To every dreamer who has an idea but has not yet taken the first step. To every beginner who believes they have something valuable to share but does not know where to begin. And to every creator who chooses to stop waiting for perfection and starts building. This course is for you.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [],
    },
    {
      id: "m1-l7",
      number: 7,
      slug: "lesson-7",
      title: "Foreword",
      estimatedMinutes: 3,
      content:
        "Every useful product begins as knowledge trapped inside one person's head. The gap between having that knowledge and turning it into something others can buy and use isn't usually talent — it's a missing process. Digital products have made that gap smaller than ever: no printer, no warehouse, no gatekeeper standing between an idea and a reader. What's still required is the discipline to move an idea through every stage, from a rough concept to a finished, professional product. That discipline is what this course is built to teach.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [],
    },
    {
      id: "m1-l8",
      number: 8,
      slug: "lesson-8",
      title: "Preface",
      estimatedMinutes: 3,
      content:
        "This course was created to give beginners a structured, honest path from idea to a real, sellable digital product — without skipping the unglamorous steps that most guides leave out, like researching an audience or actually finalizing a publishing plan. Learning by doing is central to how it's built: every module pairs a lesson with an exercise, so what you produce by the end isn't just notes, it's your own product plan.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [],
    },
    {
      id: "m1-l9",
      number: 9,
      slug: "lesson-9",
      title: "How to Use This Course",
      estimatedMinutes: 4,
      content:
        "Work through the modules in order — later modules assume you've completed the exercises in earlier ones. Each lesson includes key concepts, a practical exercise, and sometimes an AI prompt to help you move faster. Mark each lesson complete as you finish it so your progress is tracked, and use the Resources page any time you want a checklist or worksheet on its own.",
      keyConcepts: [
        "Follow the modules in sequence",
        "Complete every exercise, not just the reading",
        "Use Mark Complete to track your progress",
      ],
      examples: [],
      keyTakeaways: [
        "The exercises are the actual work of the course — reading alone won't produce a finished product.",
      ],
    },
    {
      id: "m1-l10",
      number: 10,
      slug: "lesson-10",
      title: "Course Roadmap",
      estimatedMinutes: 3,
      content:
        "The course follows one continuous path: Idea → Audience → Research → Planning → Writing → Editing → Design → Publishing → Selling → Marketing → Growth. Modules 2–13 each correspond to one or more of these stages, and the Final Project asks you to apply all of them to one real eBook, start to finish.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [],
    },
    {
      id: "m1-l11",
      number: 11,
      slug: "lesson-11",
      title: "Author's Story",
      estimatedMinutes: 3,
      content:
        "This is where Edward's own story belongs — how he got into building and selling digital products, and what led him to put this course together. It's kept short here deliberately: that story is his to tell in his own words, not something to assume on his behalf. The chapters that follow don't depend on it — they get straight into the process.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [],
    },
    {
      id: "m1-l12",
      number: 12,
      slug: "lesson-12",
      title: "Why I Created This Course",
      estimatedMinutes: 3,
      content:
        "Too many beginners have a real idea worth publishing and stall out for the same reasons: no clear process, no sense of what order things happen in, and no one telling them what actually matters versus what can wait. This course exists to close that gap with a fixed, practical sequence anyone can follow.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [],
    },
    {
      id: "m1-l13",
      number: 13,
      slug: "lesson-13",
      title: "What Students Can Expect",
      estimatedMinutes: 3,
      content:
        "Expect a clear next step at every stage — no vague advice to 'just start writing.' Expect exercises that build directly toward a finished product, not busywork. Expect honesty about what this course can and can't promise: it teaches a process, not a guaranteed outcome.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [],
    },
    {
      id: "m1-l14",
      number: 14,
      slug: "lesson-14",
      title: "What I Expect From Students",
      estimatedMinutes: 2,
      content:
        "Show up to do the exercises, not just read the lessons. Finish modules in order rather than skipping ahead. Treat the final project as the real point of the course — a finished digital product, not just completed lessons.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [],
    },
    {
      id: "m1-l15",
      number: 15,
      slug: "lesson-15",
      title: "What Is a Digital Product?",
      estimatedMinutes: 4,
      content:
        "A digital product is something you create once and sell repeatedly without shipping a physical item — an eBook, a template, a course, a worksheet pack. Its economics are different from physical goods: the hard cost is in the creation, not in producing each additional copy. That's what makes it possible for one person, working alone, to build something that keeps selling long after it's finished.",
      keyConcepts: [
        "Created once, sold repeatedly",
        "Low marginal cost per additional sale",
      ],
      examples: ["eBooks", "Templates", "Worksheet packs", "Mini-courses"],
      keyTakeaways: [],
    },
    {
      id: "m1-l16",
      number: 16,
      slug: "lesson-16",
      title: "Digital Product Creator Mindset",
      estimatedMinutes: 3,
      content:
        "The biggest shift is treating your first product as a learning project, not a masterpiece. A finished, imperfect eBook that ships teaches you more — and earns more — than a perfect one that never does. This course is built around finishing, not perfecting.",
      keyConcepts: [],
      examples: [],
      keyTakeaways: [
        "Finished and imperfect beats unfinished and perfect.",
      ],
    },
    {
      id: "m1-l17",
      number: 17,
      slug: "lesson-17",
      title: "Student Starting Point",
      estimatedMinutes: 5,
      content:
        "Before Module 2, take stock of where you're starting from — what you already know, what you're unsure about, and what's stopped you from finishing something like this before. There's no right answer; this is just a marker to look back on once you've completed the final project.",
      keyConcepts: [],
      examples: [],
      exercise: {
        id: "m1-starting-point",
        title: "My Starting Point",
        description: "A short reflection to look back on later.",
        fields: [
          {
            id: "knowledge",
            label: "What do you already know that could become a digital product?",
            type: "textarea",
          },
          {
            id: "blocker",
            label: "What's stopped you from finishing something like this before?",
            type: "textarea",
          },
          {
            id: "goal",
            label: "What does finishing this course successfully look like for you?",
            type: "textarea",
          },
        ],
      },
      keyTakeaways: [],
    },
  ],
  quiz: {
    id: "module-1-quiz",
    moduleId: "module-1",
    questions: [
      {
        id: "m1-q1",
        type: "true_false",
        prompt: "This course guarantees a specific income result if you complete it.",
        options: ["True", "False"],
        correctIndex: 1,
        explanation:
          "The course disclaimer is explicit: it's educational, and results vary. No income or sales outcome is guaranteed.",
      },
      {
        id: "m1-q2",
        type: "multiple_choice",
        prompt: "What is the recommended way to work through the modules?",
        options: [
          "In any order, based on interest",
          "In sequence, starting with Module 2",
          "In sequence, since later modules build on earlier exercises",
          "Skip straight to the final project",
        ],
        correctIndex: 2,
        explanation:
          "Later modules assume you've completed the exercises in earlier ones.",
      },
      {
        id: "m1-q3",
        type: "multiple_choice",
        prompt: "What best defines a digital product, as used in this course?",
        options: [
          "A physical book sold online",
          "Something created once and sold repeatedly without shipping a physical item",
          "Any product sold through social media",
          "A free resource used to build an email list",
        ],
        correctIndex: 1,
        explanation:
          "The defining trait is low marginal cost per additional sale — you build it once.",
      },
      {
        id: "m1-q4",
        type: "scenario",
        prompt:
          "A student has a solid eBook idea but keeps delaying because it isn't perfect yet. What does this course recommend?",
        options: [
          "Keep refining the idea until it feels perfect",
          "Abandon the idea and find an easier one",
          "Finish an imperfect version rather than stay stuck",
          "Wait until you have more free time",
        ],
        correctIndex: 2,
        explanation:
          "The course's core mindset is that finished and imperfect beats unfinished and perfect.",
      },
      {
        id: "m1-q5",
        type: "true_false",
        prompt: "The course expects students to only read the lessons, not complete the exercises.",
        options: ["True", "False"],
        correctIndex: 1,
        explanation:
          "Exercises are the actual work of the course — the point is to produce a real product plan, not just notes.",
      },
    ],
  },
  resources: [
    {
      id: "m1-r1",
      title: "Student Starting Point Worksheet",
      kind: "worksheet",
      status: "available",
    },
    {
      id: "m1-r2",
      title: "Course Roadmap (PDF)",
      kind: "pdf",
      status: "coming_soon",
    },
  ],
};
