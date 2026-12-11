import { useState } from "react";
import {
  BookOpen,
  Clock3,
  Target,
  Ruler,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  Award,
  ListChecks,
  Calculator,
  Route,
  Lightbulb,
} from "lucide-react";

type Lesson = {
  id: number;
  title: string;
  duration: string;
  description: string;
  objective: string;
  content: string[];
  example: string;
  exercise: string;
  answer: string;
  explanation: string;
};

const lessons: Lesson[] = [
  {
    id: 1,
    title: "Introduction to Map Measurement",
    duration: "15 minutes",
    description:
      "Understand the importance of measuring distances and areas on topographical maps.",
    objective:
      "Explain why measurements are important when studying topographical maps.",
    content: [
      "Map measurement is the process of determining distances, lengths and areas represented on a map.",
      "Measurements help geographers understand the size, location and spatial relationships of geographical features.",
      "Common measurements include straight-line distance, curved distance and area.",
      "The accuracy of a map measurement depends on the map scale and the measuring method used.",
    ],
    example:
      "A student can use a topographical map to estimate the distance between a school and a river.",
    exercise: "Which of the following is a common purpose of map measurement?",
    answer: "Determining distances and areas",
    explanation:
      "Map measurement helps us determine distances, lengths and areas represented on a map.",
  },
  {
    id: 2,
    title: "Understanding Map Scales",
    duration: "20 minutes",
    description:
      "Learn how map scales connect distances on paper to actual ground distances.",
    objective:
      "Identify different types of map scales and use a representative fraction.",
    content: [
      "A map scale shows the relationship between a distance on a map and the corresponding distance on the ground.",
      "A statement scale expresses this relationship in words, such as 1 centimetre represents 1 kilometre.",
      "A representative fraction (RF) expresses the scale as a ratio, such as 1:50,000.",
      "A linear scale uses a graduated line to represent actual ground distances.",
      "Always use consistent units when calculating distances.",
    ],
    example:
      "At a scale of 1:50,000, 1 cm on the map represents 50,000 cm on the ground, which equals 500 metres.",
    exercise:
      "On a map with a scale of 1:50,000, what ground distance does 2 cm represent?",
    answer: "1 kilometre",
    explanation:
      "2 × 50,000 = 100,000 cm. Converting to kilometres gives 1 km.",
  },
  {
    id: 3,
    title: "Measuring Straight-Line Distances",
    duration: "20 minutes",
    description:
      "Measure the distance between two points using a ruler and map scale.",
    objective: "Calculate actual ground distance from a measured map distance.",
    content: [
      "A straight-line distance is the shortest distance between two points.",
      "Use a ruler to measure the distance between the two points on the map.",
      "Multiply the measured map distance by the scale denominator when using a representative fraction.",
      "Convert the answer into an appropriate ground unit, such as metres or kilometres.",
      "Ensure that the units used in the calculation are consistent.",
    ],
    example:
      "If two settlements are 4 cm apart on a map with a scale of 1:50,000, the ground distance is 4 × 50,000 = 200,000 cm, or 2 km.",
    exercise:
      "Two villages are 3 cm apart on a map with a scale of 1:100,000. What is their actual straight-line distance?",
    answer: "3 kilometres",
    explanation: "3 × 100,000 = 300,000 cm. This equals 3 kilometres.",
  },
  {
    id: 4,
    title: "Measuring Curved Distances",
    duration: "20 minutes",
    description:
      "Learn how to measure winding roads, rivers and other curved features.",
    objective: "Describe and apply a method for measuring curved distances.",
    content: [
      "Curved distances follow features that do not form a straight line.",
      "Examples include winding roads, rivers, railway lines and irregular paths.",
      "A piece of string can be placed carefully along a curved feature and then straightened against a ruler.",
      "A map measurer or opisometer can also be used to trace curved routes.",
      "Convert the measured map distance into ground distance using the map scale.",
    ],
    example:
      "A winding road measures 6 cm using a string on a map with a scale of 1:50,000. Its actual length is 3 km.",
    exercise: "Which tool can be used to measure a winding river on a map?",
    answer: "A piece of string",
    explanation:
      "A flexible piece of string follows the river's curves and can then be measured against a ruler.",
  },
  {
    id: 5,
    title: "Measuring Area on Topographical Maps",
    duration: "25 minutes",
    description:
      "Understand how to estimate the area occupied by geographical features.",
    objective: "Explain methods of estimating area on a topographical map.",
    content: [
      "Area measurement determines the amount of surface occupied by a geographical feature.",
      "Regular shapes can be measured using mathematical formulas, such as length multiplied by width for a rectangle.",
      "Irregular areas can be estimated using grid squares or a suitable transparent grid.",
      "Count complete grid squares and estimate the partial squares to obtain an approximate area.",
      "Remember that map scale must be considered when converting map area into ground area.",
    ],
    example:
      "If a rectangular area measures 3 cm by 2 cm on a map, its map area is 6 square centimetres. Ground area must then be calculated using the map scale.",
    exercise:
      "Which method is commonly used to estimate an irregular area on a map?",
    answer: "Grid square counting",
    explanation:
      "Grid square counting estimates irregular areas by adding complete squares and approximating partial squares.",
  },
];

const objectives = [
  "Understand the meaning and importance of map measurement.",
  "Interpret representative fractions and linear scales.",
  "Calculate straight-line ground distances.",
  "Measure curved distances along geographical features.",
  "Estimate the area occupied by geographical features.",
];

export default function MapMeasurement() {
  const [started, setStarted] = useState(false);
  const [activeLesson, setActiveLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);

  const lesson = lessons[activeLesson];
  const progress = Math.round((completedLessons.length / lessons.length) * 100);

  const answerOptions = [
    lesson.answer,
    "Identifying map colours",
    "Finding the map title",
    "Locating the north direction",
  ].sort((a, b) => a.localeCompare(b));

  const markComplete = () => {
    if (!completedLessons.includes(lesson.id)) {
      setCompletedLessons((previous) => [...previous, lesson.id]);
    }
  };

  const goToLesson = (index: number) => {
    if (index >= 0 && index < lessons.length) {
      setActiveLesson(index);
      setSelectedAnswer("");
      setShowFeedback(false);
    }
  };

  const checkAnswer = () => {
    if (selectedAnswer) {
      setShowFeedback(true);
    }
  };

  const isCorrect = selectedAnswer === lesson.answer;

  return (
    <div className="mx-auto max-w-7xl space-y-7 p-5 md:p-8">
      {/* Module Header */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-blue-700 via-blue-800 to-slate-950 p-7 text-white md:p-10">
        <div className="absolute -right-10 -top-12 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Ruler size={30} />
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">
            TOPOMAP-LEARN / STUDENT MODULE
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">Map Measurement</h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100 md:text-base">
            Develop practical skills in measuring distances and estimating areas
            using topographical maps and their scales.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm">
              <BookOpen className="mr-2 inline" size={16} />5 Lessons
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm">
              <Clock3 className="mr-2 inline" size={16} />
              100 Minutes
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm">
              <Target className="mr-2 inline" size={16} />
              Practical Learning
            </span>
          </div>
        </div>
      </section>

      {/* Overview Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Lessons",
            value: "05",
            icon: BookOpen,
            color: "bg-blue-100 text-blue-700",
          },
          {
            label: "Completed",
            value: String(completedLessons.length).padStart(2, "0"),
            icon: CheckCircle2,
            color: "bg-green-100 text-green-700",
          },
          {
            label: "Learning Duration",
            value: "100 min",
            icon: Clock3,
            color: "bg-purple-100 text-purple-700",
          },
          {
            label: "Progress",
            value: `${progress}%`,
            icon: Award,
            color: "bg-orange-100 text-orange-700",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon size={22} />
              </div>
              <p className="text-sm text-slate-500">{item.label}</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900">
                {item.value}
              </h3>
            </div>
          );
        })}
      </div>

      {/* Learning Objectives */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
            <Target size={23} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Learning Objectives
            </h2>
            <p className="text-sm text-slate-500">
              By the end of this module, you should be able to:
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {objectives.map((objective, _index) => (
            <div key={objective} className="flex gap-3 text-sm text-slate-700">
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-green-600"
              />
              <span>{objective}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Progress */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">Learning Progress</h2>
          <span className="text-sm font-bold text-blue-700">{progress}%</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 text-sm text-slate-500">
          {completedLessons.length} of {lessons.length} lessons completed
        </p>
      </section>

      {/* Lesson Workspace */}
      {!started ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <Calculator size={32} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Ready to Start Learning?
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Explore map scales, calculate ground distances, measure curved
              routes and estimate geographical areas through guided lessons and
              practical exercises.
            </p>

            <button
              onClick={() => setStarted(true)}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              <PlayCircle size={19} />
              Begin Learning
              <ArrowRight size={18} />
            </button>
          </div>
        </section>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Lesson Sidebar */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <ListChecks className="text-blue-700" size={21} />
              <h2 className="font-bold text-slate-900">Lesson Contents</h2>
            </div>

            <div className="space-y-2">
              {lessons.map((item, index) => {
                const isActive = activeLesson === index;
                const isDone = completedLessons.includes(item.id);

                return (
                  <button
                    key={item.id}
                    onClick={() => goToLesson(index)}
                    className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition ${
                      isActive
                        ? "bg-blue-50 text-blue-800 ring-1 ring-blue-200"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        isDone
                          ? "bg-green-100 text-green-700"
                          : isActive
                            ? "bg-blue-700 text-white"
                            : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {isDone ? <CheckCircle2 size={17} /> : index + 1}
                    </span>

                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-5">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-xs text-slate-400">
                        {item.duration}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Lesson Content */}
          <section className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-700">
                  LESSON {activeLesson + 1} OF {lessons.length}
                </span>

                <span className="flex items-center gap-2 text-sm text-slate-500">
                  <Clock3 size={16} />
                  {lesson.duration}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-slate-900">
                {lesson.title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {lesson.description}
              </p>

              <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
                <div className="mb-2 flex items-center gap-2 font-bold text-blue-800">
                  <Target size={18} />
                  Lesson Objective
                </div>
                <p className="text-sm leading-6 text-blue-900">
                  {lesson.objective}
                </p>
              </div>

              <div className="mt-7 space-y-5">
                <h3 className="text-lg font-bold text-slate-900">
                  Lesson Notes
                </h3>

                {lesson.content.map((paragraph, index) => (
                  <div key={index} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-7 text-slate-700">
                      {paragraph}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-5">
                <div className="mb-2 flex items-center gap-2 font-bold text-amber-900">
                  <Lightbulb size={19} />
                  Practical Example
                </div>
                <p className="text-sm leading-7 text-amber-900">
                  {lesson.example}
                </p>
              </div>

              <div className="mt-7 rounded-xl border border-slate-200 p-5">
                <div className="mb-4 flex items-center gap-2">
                  <Target className="text-blue-700" size={20} />
                  <h3 className="font-bold text-slate-900">Knowledge Check</h3>
                </div>

                <p className="mb-4 text-sm font-medium leading-6 text-slate-800">
                  {lesson.exercise}
                </p>

                <div className="space-y-2">
                  {answerOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedAnswer(option);
                        setShowFeedback(false);
                      }}
                      className={`w-full rounded-xl border p-3 text-left text-sm transition ${
                        selectedAnswer === option
                          ? "border-blue-500 bg-blue-50 text-blue-800"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <button
                  onClick={checkAnswer}
                  disabled={!selectedAnswer}
                  className="mt-4 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Check Answer
                </button>

                {showFeedback && (
                  <div
                    className={`mt-4 rounded-xl p-4 ${
                      isCorrect
                        ? "bg-green-50 text-green-800"
                        : "bg-red-50 text-red-800"
                    }`}
                  >
                    <p className="font-bold">
                      {isCorrect ? "Correct answer!" : "Not quite. Try again."}
                    </p>
                    <p className="mt-1 text-sm leading-6">
                      {isCorrect
                        ? lesson.explanation
                        : "Review the lesson notes and select another answer."}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
                <button
                  onClick={() => goToLesson(activeLesson - 1)}
                  disabled={activeLesson === 0}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>

                <button
                  onClick={markComplete}
                  disabled={completedLessons.includes(lesson.id)}
                  className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-green-300"
                >
                  <CheckCircle2 size={18} />
                  {completedLessons.includes(lesson.id)
                    ? "Completed"
                    : "Mark as Complete"}
                </button>

                <button
                  onClick={() => goToLesson(activeLesson + 1)}
                  disabled={activeLesson === lessons.length - 1}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {completedLessons.length === lessons.length && (
              <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
                <Award className="mx-auto mb-3 text-green-700" size={38} />
                <h3 className="text-xl font-bold text-green-900">
                  Module Completed!
                </h3>
                <p className="mt-2 text-sm text-green-800">
                  Congratulations! You have completed all five Map Measurement
                  lessons.
                </p>
              </div>
            )}
          </section>
        </div>
      )}

      {/* Module Reminder */}
      <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
          <Route size={21} />
        </div>
        <div>
          <h3 className="font-bold text-slate-900">
            Practical Learning Reminder
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Always use the scale printed on the topographical map. Remember that
            measurements taken from a map are estimates and may be affected by
            map quality and measurement accuracy.
          </p>
        </div>
      </div>
    </div>
  );
}
