import { useState } from "react";
import {
  BookOpen,
  Clock3,
  Target,
  ArrowRight,
  Compass,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  Award,
  ListChecks,
} from "lucide-react";

type Lesson = {
  id: number;
  title: string;
  duration: string;
  introduction: string;
  sections: {
    heading: string;
    content: string;
    points: string[];
  }[];
};

const lessons: Lesson[] = [
  {
    id: 1,
    title: "Introduction to Topographical Maps",
    duration: "15 minutes",
    introduction:
      "A topographical map is a detailed representation of an area of land. It provides information about natural and human-made features and helps us understand the characteristics of a geographical area.",
    sections: [
      {
        heading: "What is a topographical map?",
        content:
          "A topographical map represents the physical features of an area using symbols, colours, lines and other conventional signs.",
        points: [
          "It represents natural features such as rivers, hills and valleys.",
          "It represents human-made features such as roads, bridges and settlements.",
          "It uses conventional signs and symbols to communicate geographical information.",
        ],
      },
      {
        heading: "Why do we study topographical maps?",
        content:
          "Studying topographical maps helps learners understand the arrangement and characteristics of features within a geographical area.",
        points: [
          "To identify geographical features.",
          "To understand the distribution of features.",
          "To describe the physical characteristics of an area.",
          "To develop geographical observation skills.",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Components of a Topographical Map",
    duration: "20 minutes",
    introduction:
      "A topographical map contains important components that help readers understand the information represented on it.",
    sections: [
      {
        heading: "Important map components",
        content:
          "Before interpreting a map, observe its major components and understand the information each one provides.",
        points: [
          "Title: identifies the map or geographical area represented.",
          "Scale: shows the relationship between map distance and actual ground distance.",
          "Legend or key: explains the symbols used on the map.",
          "Direction: helps establish the orientation of the map.",
          "Grid references: help locate specific positions on the map.",
          "Contour lines: represent land elevation and relief.",
        ],
      },
      {
        heading: "Careful map observation",
        content:
          "A systematic observation begins with examining the map as a whole before concentrating on individual details.",
        points: [
          "Read the map title.",
          "Examine the scale and legend.",
          "Identify the direction of north.",
          "Observe the distribution of geographical features.",
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Conventional Signs and Symbols",
    duration: "20 minutes",
    introduction:
      "Conventional signs and symbols are standard representations used on maps to communicate information about geographical features.",
    sections: [
      {
        heading: "Understanding map symbols",
        content:
          "Symbols make it possible to represent real-world features clearly on a map. Their meanings are explained in the map legend or key.",
        points: [
          "Linear symbols may represent roads, railways and rivers.",
          "Point symbols may represent buildings, schools and other locations.",
          "Area symbols may represent forests, lakes and other extensive features.",
          "Colours can distinguish different categories of geographical information.",
        ],
      },
      {
        heading: "Using the map legend",
        content:
          "Always consult the legend before deciding what a symbol represents. Symbols and colours may vary between maps.",
        points: [
          "Locate the legend or key.",
          "Identify the symbol being examined.",
          "Compare it with the explanation in the legend.",
          "Record the geographical feature represented.",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Natural and Human-made Features",
    duration: "20 minutes",
    introduction:
      "Topographical maps show both features created by nature and features constructed by people.",
    sections: [
      {
        heading: "Natural features",
        content:
          "Natural features are geographical features that occur through natural processes.",
        points: [
          "Rivers and streams.",
          "Hills and mountains.",
          "Valleys and slopes.",
          "Lakes and vegetation.",
        ],
      },
      {
        heading: "Human-made features",
        content: "Human-made features are constructed or developed by people.",
        points: [
          "Roads and bridges.",
          "Buildings and settlements.",
          "Railway lines.",
          "Schools, markets and other facilities.",
        ],
      },
    ],
  },
  {
    id: 5,
    title: "Observing and Describing Map Features",
    duration: "25 minutes",
    introduction:
      "Effective map observation involves examining geographical information carefully and describing what the map shows.",
    sections: [
      {
        heading: "A systematic observation process",
        content:
          "Use a structured approach when examining a topographical map.",
        points: [
          "Observe the entire map to understand its general characteristics.",
          "Identify the major natural features.",
          "Identify the major human-made features.",
          "Examine the distribution and arrangement of features.",
          "Use the legend to confirm the meaning of symbols.",
          "Describe your observations using clear geographical language.",
        ],
      },
      {
        heading: "Recording observations",
        content:
          "A good geographical description should be based on visible evidence from the map.",
        points: [
          "State the feature being observed.",
          "Describe its location or distribution.",
          "Mention relevant relationships with other features.",
          "Avoid making unsupported assumptions.",
        ],
      },
    ],
  },
];

function MapObservation() {
  const [started, setStarted] = useState(false);
  const [activeLesson, setActiveLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);

  const currentLesson = lessons[activeLesson];
  const progress = Math.round((completedLessons.length / lessons.length) * 100);

  const markComplete = () => {
    if (!completedLessons.includes(currentLesson.id)) {
      setCompletedLessons((previous) => [...previous, currentLesson.id]);
    }
  };

  const nextLesson = () => {
    if (activeLesson < lessons.length - 1) {
      setActiveLesson((previous) => previous + 1);
    }
  };

  const previousLesson = () => {
    if (activeLesson > 0) {
      setActiveLesson((previous) => previous - 1);
    }
  };

  return (
    <div className="space-y-7">
      {/* Module banner */}
      <section className="rounded-3xl bg-linear-to-r from-blue-950 via-blue-800 to-cyan-600 p-7 text-white md:p-9">
        <p className="text-xs font-bold tracking-[2px] text-cyan-200">
          TOPOMAP-LEARN / LEARNING MODULE 01
        </p>

        <h1 className="mt-4 text-3xl font-bold md:text-4xl">Map Observation</h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 md:text-base">
          Learn how to examine topographical maps, recognise their components
          and identify geographical features.
        </p>

        {!started && (
          <button
            onClick={() => setStarted(true)}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-900 transition hover:bg-cyan-100"
          >
            <PlayCircle size={19} />
            Begin Learning
            <ArrowRight size={17} />
          </button>
        )}

        {started && (
          <div className="mt-6 max-w-md">
            <div className="flex justify-between text-xs font-semibold">
              <span>Module progress</span>
              <span>{progress}% completed</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-cyan-300 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </section>

      {/* Overview cards */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <BookOpen className="text-blue-600" size={26} />
          <h3 className="mt-3 font-bold">5 Learning lessons</h3>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Structured learning content covering map observation.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Clock3 className="text-teal-600" size={26} />
          <h3 className="mt-3 font-bold">Self-paced learning</h3>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Move through the learning materials at your own pace.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Target className="text-purple-600" size={26} />
          <h3 className="mt-3 font-bold">Practical development</h3>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Develop geographical observation and description skills.
          </p>
        </div>
      </section>

      {/* Learning objectives */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <Compass className="text-blue-600" size={24} />
          <h2 className="text-lg font-bold">Learning objectives</h2>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            "Explain the meaning of a topographical map.",
            "Identify the components of a topographical map.",
            "Recognise conventional signs and symbols.",
            "Distinguish natural and human-made features.",
            "Observe and describe geographical information.",
          ].map((objective) => (
            <div key={objective} className="flex items-start gap-2">
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-emerald-600"
              />
              <p className="text-sm text-slate-600">{objective}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive learning workspace */}
      {started && (
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Student learning workspace
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-800">
                Your lessons
              </h2>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
              {completedLessons.length}/{lessons.length} completed
            </span>
          </div>

          {/* Lesson navigation */}
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {lessons.map((lesson, index) => {
              const isCompleted = completedLessons.includes(lesson.id);
              const isActive = activeLesson === index;

              return (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLesson(index)}
                  className={`rounded-xl border p-4 text-left transition ${
                    isActive
                      ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                      : "border-slate-200 bg-white hover:border-blue-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400">
                      LESSON {String(lesson.id).padStart(2, "0")}
                    </span>
                    {isCompleted && (
                      <CheckCircle2 size={19} className="text-emerald-600" />
                    )}
                  </div>

                  <h3 className="mt-3 text-sm font-bold text-slate-800">
                    {lesson.title}
                  </h3>

                  <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                    <Clock3 size={13} />
                    {lesson.duration}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Current lesson content */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="border-b border-slate-100 bg-slate-50 p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-lg bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-700">
                  LESSON {currentLesson.id}
                </span>
                <span className="text-xs text-slate-400">
                  {currentLesson.duration}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-slate-800 md:text-2xl">
                {currentLesson.title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {currentLesson.introduction}
              </p>
            </div>

            <div className="space-y-7 p-6">
              {currentLesson.sections.map((section, index) => (
                <article key={section.heading}>
                  <h3 className="flex items-center gap-2 font-bold text-slate-800">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700">
                      {index + 1}
                    </span>
                    {section.heading}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {section.content}
                  </p>

                  <ul className="mt-4 space-y-3">
                    {section.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-1 shrink-0 text-teal-600"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Lesson controls */}
            <div className="flex flex-col justify-between gap-4 border-t border-slate-100 bg-slate-50 p-5 sm:flex-row">
              <button
                onClick={previousLesson}
                disabled={activeLesson === 0}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} />
                Previous lesson
              </button>

              <button
                onClick={markComplete}
                disabled={completedLessons.includes(currentLesson.id)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-100 disabled:text-emerald-700"
              >
                <CheckCircle2 size={18} />
                {completedLessons.includes(currentLesson.id)
                  ? "Lesson completed"
                  : "Mark as completed"}
              </button>

              <button
                onClick={nextLesson}
                disabled={activeLesson === lessons.length - 1}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#12365F] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next lesson
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Completion message */}
          {completedLessons.length === lessons.length && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <div className="flex items-center gap-3">
                <Award size={30} className="text-emerald-600" />
                <div>
                  <h3 className="font-bold text-emerald-900">
                    Module lessons completed!
                  </h3>
                  <p className="mt-1 text-sm text-emerald-700">
                    You have completed all five Map Observation lessons.
                    Continue to practical exercises when they become available.
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Initial learning guidance */}
      {!started && (
        <section className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
          <div className="flex items-center gap-3">
            <ListChecks className="text-blue-700" size={24} />
            <div>
              <h3 className="font-bold text-blue-900">Ready to begin?</h3>
              <p className="mt-1 text-sm leading-6 text-blue-700">
                Select Begin Learning to access your five lessons and track your
                progress through this module.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default MapObservation;
