import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Lightbulb,
  Mountain,
  Target,
} from "lucide-react";

type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type Lesson = {
  title: string;
  description: string;
  sections: {
    heading: string;
    content: string;
    example?: string;
  }[];
  question: Question;
};

const lessons: Lesson[] = [
  {
    title: "Introduction to Map Interpretation",
    description:
      "Understand the meaning, purpose, and importance of interpreting topographical maps.",
    sections: [
      {
        heading: "What is map interpretation?",
        content:
          "Map interpretation is the process of studying a map, examining its features, and explaining the geographical information represented by its symbols, patterns, and spatial relationships.",
        example:
          "When you examine a map and identify a river flowing through a valley, you are interpreting the relationship between drainage and relief.",
      },
      {
        heading: "Why is map interpretation important?",
        content:
          "It helps geographers understand landscapes, identify human activities, examine natural environments, and make informed decisions about geographical locations.",
      },
      {
        heading: "Observation versus interpretation",
        content:
          "Observation identifies what is visible on a map, while interpretation explains what those visible features mean and how they relate to one another.",
        example:
          "Observation: Several contour lines are close together. Interpretation: The area has a steep slope.",
      },
    ],
    question: {
      question: "What is the main purpose of map interpretation?",
      options: [
        "To decorate a map",
        "To explain the geographical information shown on a map",
        "To change the map scale",
        "To remove map symbols",
      ],
      answer: 1,
      explanation:
        "Map interpretation involves explaining geographical information and relationships represented on a map.",
    },
  },
  {
    title: "Interpreting Relief and Landforms",
    description:
      "Learn how contour lines and spot heights reveal the shape and elevation of the land.",
    sections: [
      {
        heading: "Understanding relief",
        content:
          "Relief describes the differences in elevation and the shape of the Earth's surface. Topographical maps represent relief using contour lines, spot heights, and other elevation information.",
      },
      {
        heading: "Identifying common landforms",
        content:
          "Contour patterns can help identify hills, valleys, ridges, plateaus, depressions, and steep or gentle slopes.",
        example:
          "Closed contour lines with increasing elevation towards the centre generally indicate a hill.",
      },
      {
        heading: "Interpreting slope",
        content:
          "Closely spaced contour lines indicate steep slopes, while widely spaced contour lines indicate gentle slopes. Uniform spacing often suggests a fairly uniform slope.",
      },
    ],
    question: {
      question: "What do closely spaced contour lines generally indicate?",
      options: [
        "A steep slope",
        "A flat plain",
        "A large lake",
        "A gentle slope",
      ],
      answer: 0,
      explanation:
        "Closely spaced contour lines represent a rapid change in elevation over a short horizontal distance, indicating a steep slope.",
    },
  },
  {
    title: "Interpreting Drainage Patterns",
    description:
      "Explore rivers, streams, tributaries, and drainage networks on topographical maps.",
    sections: [
      {
        heading: "What is drainage?",
        content:
          "Drainage refers to the movement and collection of water through rivers, streams, and other natural channels within an area.",
      },
      {
        heading: "Common drainage patterns",
        content:
          "Dendritic drainage resembles the branches of a tree. Trellis drainage has approximately parallel main streams with tributaries joining at angles. Radial drainage flows outward from a central highland.",
        example:
          "A dendritic pattern commonly develops where underlying rock structure offers relatively uniform resistance to erosion.",
      },
      {
        heading: "Interpreting river valleys",
        content:
          "The direction, shape, and arrangement of drainage channels can provide information about slope, relief, and the structure of the surrounding landscape.",
      },
    ],
    question: {
      question: "Which drainage pattern resembles the branches of a tree?",
      options: ["Radial", "Trellis", "Dendritic", "Rectangular"],
      answer: 2,
      explanation:
        "Dendritic drainage has a branching appearance similar to the branches of a tree.",
    },
  },
  {
    title: "Interpreting Settlement and Land Use",
    description:
      "Learn how to recognise settlement patterns, transportation networks, and human activities.",
    sections: [
      {
        heading: "Settlement patterns",
        content:
          "Settlement patterns describe how houses, villages, towns, and other human structures are distributed across an area.",
      },
      {
        heading: "Types of settlement patterns",
        content:
          "Linear settlements develop along features such as roads and rivers. Nucleated settlements are concentrated around a central point. Dispersed settlements consist of buildings spread over a wider area.",
        example:
          "A row of buildings following a major road may indicate a linear settlement pattern.",
      },
      {
        heading: "Land use interpretation",
        content:
          "Map symbols and spatial arrangements can reveal agricultural activities, residential areas, commercial centres, industrial zones, and transportation infrastructure.",
      },
    ],
    question: {
      question: "A settlement arranged along a major road is likely to be:",
      options: ["Dispersed", "Linear", "Radial drainage", "Nucleated"],
      answer: 1,
      explanation:
        "Linear settlements develop in a line, commonly along roads, rivers, or coastlines.",
    },
  },
  {
    title: "Drawing Conclusions from Topographical Maps",
    description:
      "Combine map evidence to develop logical geographical explanations and conclusions.",
    sections: [
      {
        heading: "Using evidence",
        content:
          "Good map interpretation relies on visible evidence. Students should identify relevant features, examine their distribution, and explain the relationships between them.",
      },
      {
        heading: "Identifying geographical relationships",
        content:
          "Different map features can be studied together. For example, settlements may be located close to rivers, roads, fertile land, or relatively gentle slopes.",
        example:
          "If several settlements occur along a river and near a road, the pattern may suggest that water availability and accessibility influence settlement location.",
      },
      {
        heading: "Writing a geographical conclusion",
        content:
          "A strong conclusion should be clear, evidence-based, and logically connected to the map. Avoid making claims that cannot be supported by the available information.",
      },
    ],
    question: {
      question: "What should support a geographical conclusion from a map?",
      options: [
        "Personal guesses",
        "Unrelated information",
        "Visible map evidence",
        "The number of map colours",
      ],
      answer: 2,
      explanation:
        "Geographical conclusions should be supported by relevant evidence visible on the map.",
    },
  },
];

export default function MapInterpretation() {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const lesson = lessons[currentLesson];
  const progress = Math.round((completedLessons.length / lessons.length) * 100);
  const isCompleted = completedLessons.includes(currentLesson);
  const isLastLesson = currentLesson === lessons.length - 1;
  const allCompleted = completedLessons.length === lessons.length;

  const selectLesson = (index: number) => {
    setCurrentLesson(index);
    setSelectedAnswer(null);
    setSubmitted(false);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    setSubmitted(true);
  };

  const markComplete = () => {
    if (!isCompleted) {
      setCompletedLessons((previous) => [...previous, currentLesson]);
    }
  };

  const goNext = () => {
    if (currentLesson < lessons.length - 1) {
      selectLesson(currentLesson + 1);
    }
  };

  const goPrevious = () => {
    if (currentLesson > 0) {
      selectLesson(currentLesson - 1);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-5 md:p-8">
      <div className="rounded-2xl bg-linear-to-r from-indigo-700 to-blue-600 p-6 text-white shadow-lg md:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl bg-white/15 p-3">
            <Compass size={30} />
          </div>
          <div>
            <p className="text-sm font-medium text-indigo-100">
              TOPOMAP-LEARN • MODULE 03
            </p>
            <h1 className="text-2xl font-bold md:text-3xl">
              Map Interpretation
            </h1>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-indigo-50 md:text-base">
          Develop the skills to analyse topographical maps, understand
          geographical patterns, and draw meaningful conclusions from map
          evidence.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
          <div className="rounded-xl bg-white/10 p-4">
            <BookOpen size={20} />
            <p className="mt-2 text-2xl font-bold">{lessons.length}</p>
            <p className="text-xs text-indigo-100">Lessons</p>
          </div>
          <div className="rounded-xl bg-white/10 p-4">
            <CheckCircle2 size={20} />
            <p className="mt-2 text-2xl font-bold">{completedLessons.length}</p>
            <p className="text-xs text-indigo-100">Completed</p>
          </div>
          <div className="col-span-2 rounded-xl bg-white/10 p-4 md:col-span-1">
            <Target size={20} />
            <p className="mt-2 text-2xl font-bold">{progress}%</p>
            <p className="text-xs text-indigo-100">Progress</p>
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs font-medium">
            <span>Module progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-white transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 font-bold text-slate-800">
            <BookOpen size={19} className="text-indigo-600" />
            Lesson Contents
          </h2>

          <div className="space-y-2">
            {lessons.map((item, index) => {
              const active = currentLesson === index;
              const completed = completedLessons.includes(index);

              return (
                <button
                  key={item.title}
                  onClick={() => selectLesson(index)}
                  className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition ${
                    active
                      ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      completed
                        ? "bg-green-100 text-green-700"
                        : active
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {completed ? <CheckCircle2 size={16} /> : index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold leading-5">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs text-slate-400">
                      {completed ? "Completed" : `Lesson ${index + 1}`}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <main className="min-w-0 space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                LESSON {currentLesson + 1} OF {lessons.length}
              </span>
              {isCompleted && (
                <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                  <CheckCircle2 size={15} /> Completed
                </span>
              )}
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              {lesson.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {lesson.description}
            </p>

            <div className="mt-7 space-y-5">
              {lesson.sections.map((section) => (
                <article
                  key={section.heading}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4 md:p-5"
                >
                  <h3 className="flex items-center gap-2 font-bold text-slate-800">
                    <Lightbulb size={19} className="shrink-0 text-amber-500" />
                    {section.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {section.content}
                  </p>
                  {section.example && (
                    <div className="mt-4 rounded-lg border-l-4 border-indigo-400 bg-indigo-50 p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-indigo-700">
                        Practical example
                      </p>
                      <p className="mt-2 text-sm leading-6 text-indigo-900">
                        {section.example}
                      </p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <Target size={23} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Knowledge Check</h3>
                <p className="text-xs text-slate-500">
                  Test your understanding of this lesson.
                </p>
              </div>
            </div>

            <p className="mt-5 font-semibold text-slate-800">
              {lesson.question.question}
            </p>

            <div className="mt-4 space-y-3">
              {lesson.question.options.map((option, index) => {
                const selected = selectedAnswer === index;
                const correct = lesson.question.answer === index;

                let optionStyle =
                  "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50";

                if (submitted && correct) {
                  optionStyle = "border-green-400 bg-green-50 text-green-800";
                } else if (submitted && selected && !correct) {
                  optionStyle = "border-red-400 bg-red-50 text-red-800";
                } else if (selected) {
                  optionStyle =
                    "border-indigo-500 bg-indigo-50 text-indigo-800";
                }

                return (
                  <button
                    key={option}
                    disabled={submitted}
                    onClick={() => setSelectedAnswer(index)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition ${optionStyle}`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1">{option}</span>
                    {submitted && correct && (
                      <CheckCircle2 size={19} className="text-green-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div
                className={`mt-4 rounded-xl p-4 ${
                  selectedAnswer === lesson.question.answer
                    ? "bg-green-50 text-green-800"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                <p className="font-bold">
                  {selectedAnswer === lesson.question.answer
                    ? "Correct answer!"
                    : "Not quite. Review the correct answer."}
                </p>
                <p className="mt-1 text-sm leading-6">
                  {lesson.question.explanation}
                </p>
              </div>
            )}

            {!submitted ? (
              <button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={() => {
                  setSelectedAnswer(null);
                  setSubmitted(false);
                }}
                className="mt-5 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Try Again
              </button>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Lesson completion
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Mark this lesson complete when you have finished studying.
                </p>
              </div>
              <button
                onClick={markComplete}
                disabled={isCompleted}
                className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-green-100 disabled:text-green-700"
              >
                <CheckCircle2 size={17} />
                {isCompleted ? "Lesson Completed" : "Mark as Complete"}
              </button>
            </div>
          </section>

          {allCompleted && (
            <section className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
                <Mountain size={29} />
              </div>
              <h3 className="mt-4 text-xl font-bold text-green-900">
                Module Completed!
              </h3>
              <p className="mt-2 text-sm leading-6 text-green-800">
                Excellent work! You have completed all five Map Interpretation
                lessons. You can now apply these skills when analysing
                topographical maps.
              </p>
            </section>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={goPrevious}
              disabled={currentLesson === 0}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
              Previous Lesson
            </button>

            <button
              onClick={goNext}
              disabled={isLastLesson}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next Lesson
              <ChevronRight size={18} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
