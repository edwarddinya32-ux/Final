import { Module } from "@/lib/types";

export const module2: Module = {
  id: "module-2",
  number: 2,
  slug: "module-2",
  title: "Finding Your Digital Product Idea",
  description: "Turn what you already know into a workable eBook idea.",
  objectives: [
    "List the knowledge and experience you could turn into a product",
    "Narrow a broad topic into a specific, useful eBook idea",
    "Sanity-check an idea before investing time in it",
  ],
  lessons: [
    {
      id: "m2-l1",
      number: 1,
      slug: "lesson-1",
      title: "Where Ideas Actually Come From",
      estimatedMinutes: 6,
      content:
        "A good eBook idea rarely arrives as a lightning bolt. It comes from three places: things you already know how to do that others struggle with, questions you've been asked repeatedly, and problems you've personally solved. Start there instead of trying to invent something entirely new.",
      keyConcepts: [
        "Skills you have that others lack",
        "Questions people ask you repeatedly",
        "Problems you've already solved for yourself",
      ],
      examples: [
        "A home cook who's repeatedly asked for meal-prep advice",
        "A freelancer who's figured out how to price their own work",
      ],
      keyTakeaways: [
        "The best first idea is usually something you've already half-proven works.",
      ],
    },
    {
      id: "m2-l2",
      number: 2,
      slug: "lesson-2",
      title: "Narrowing a Broad Topic",
      estimatedMinutes: 7,
      content:
        "\"Fitness\" is not an eBook idea. \"A 4-week strength routine for people who sit at a desk all day\" is. The narrower and more specific an idea is, the easier it is to write and the easier it is to sell — a specific promise to a specific person beats a general topic every time.",
      keyConcepts: ["Specificity over breadth"],
      examples: [
        "Broad: Cooking → Narrow: 20-minute dinners for people who hate meal planning",
        "Broad: Productivity → Narrow: A focus system for people who work from home with kids around",
      ],
      keyTakeaways: [
        "Narrow the topic until it describes one specific person's specific problem.",
      ],
      exercise: {
        id: "m2-idea-worksheet",
        title: "My Digital Product Idea",
        description: "Narrow your idea to one audience and one problem.",
        fields: [
          { id: "topic", label: "Broad topic or area of knowledge", type: "text" },
          { id: "audience", label: "Specific person this is for", type: "text" },
          { id: "problem", label: "Specific problem it solves for them", type: "textarea" },
          { id: "narrowed", label: "Your narrowed one-sentence idea", type: "textarea" },
        ],
      },
      aiPrompt: {
        id: "m2-prompt-brainstorm",
        purpose: "Brainstorm eBook ideas from your own experience",
        prompt:
          "I want to create an eBook based on things I know how to do well. Here's what I know: [list your skills, experience, or things people ask you for help with]. Suggest 10 specific eBook ideas, each narrowed to one clear audience and one clear problem it solves. For each idea, state the audience and the problem in one sentence.",
      },
    },
    {
      id: "m2-l3",
      number: 3,
      slug: "lesson-3",
      title: "Sanity-Checking an Idea",
      estimatedMinutes: 6,
      content:
        "Before committing, ask three questions: Would you have wanted this eBook a year ago? Can you picture a specific person who'd buy it? Is there any evidence — forum posts, questions in comment sections, existing products — that people are already looking for this? You don't need certainty, just enough signal to move forward.",
      keyConcepts: [
        "Would past-you have bought this?",
        "Can you name one real person who'd want it?",
        "Is there any existing evidence of demand?",
      ],
      examples: [],
      keyTakeaways: [
        "A quick sanity check now saves wasted writing later — but it isn't the full research pass (that's Module 4).",
      ],
    },
  ],
  quiz: {
    id: "module-2-quiz",
    moduleId: "module-2",
    questions: [
      {
        id: "m2-q1",
        type: "multiple_choice",
        prompt: "Which is the strongest starting point for an eBook idea?",
        options: [
          "A completely new topic you've never explored",
          "Something you already know how to do that others struggle with",
          "Whatever is currently trending online",
          "The most technically complex topic you can think of",
        ],
        correctIndex: 1,
        explanation:
          "Ideas rooted in what you already know and have proven out are easier to write and more credible to sell.",
      },
      {
        id: "m2-q2",
        type: "true_false",
        prompt: "A broader topic is always easier to write and sell than a narrow one.",
        options: ["True", "False"],
        correctIndex: 1,
        explanation:
          "Narrower, specific ideas are usually easier to write and sell because they make a clear promise to a clear audience.",
      },
      {
        id: "m2-q3",
        type: "scenario",
        prompt:
          "A student has narrowed their idea to \"a 4-week strength routine for people who sit at a desk all day.\" What should they do next, according to this module?",
        options: [
          "Start writing immediately",
          "Sanity-check the idea before committing further",
          "Broaden it back out to reach more people",
          "Skip ahead to designing the cover",
        ],
        correctIndex: 1,
        explanation:
          "The sanity-check step comes before writing — it's a quick gut-check, not the full research pass in Module 4.",
      },
      {
        id: "m2-q4",
        type: "multiple_choice",
        prompt: "Which is NOT one of the three sanity-check questions from this module?",
        options: [
          "Would past-you have wanted this?",
          "Can you picture a specific person who'd buy it?",
          "Is there any evidence people are already looking for this?",
          "Will this idea appeal to absolutely everyone?",
        ],
        correctIndex: 3,
        explanation:
          "Appealing to everyone isn't a goal here — specificity to one real audience is what the module recommends.",
      },
      {
        id: "m2-q5",
        type: "true_false",
        prompt: "The sanity-check in this module replaces the full research process.",
        options: ["True", "False"],
        correctIndex: 1,
        explanation:
          "It's a quick early check, not a substitute for the full research covered in Module 4.",
      },
    ],
  },
  resources: [
    {
      id: "m2-r1",
      title: "My Digital Product Idea Worksheet",
      kind: "worksheet",
      status: "available",
    },
  ],
};
