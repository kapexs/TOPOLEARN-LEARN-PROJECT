import { useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  RotateCcw,
  Target,
  XCircle,
} from "lucide-react";

type Question = {
  topic: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

const questions: Question[] = [
  {
    topic: "Map Observation",
    question: "What is a topographical map?",
    options: [
      "A map showing only political boundaries",
      "A map showing natural and human-made features of an area",
      "A map showing only road networks",
      "A map showing weather conditions",
    ],
    answer: 1,
    explanation:
      "A topographical map represents natural and human-made features, including relief, rivers, roads and settlements.",
  },
  {
    topic: "Map Observation",
    question: "What is the purpose of a map legend?",
    options: [
      "To show the age of a map",
      "To calculate the map scale",
      "To explain the symbols used on a map",
      "To identify the map publisher only",
    ],
    answer: 2,
    explanation:
      "A map legend explains the meaning of conventional signs and symbols used on a map.",
  },
  {
    topic: "Map Observation",
    question: "Which of these is a natural feature?",
    options: ["Bridge", "Road", "River", "Railway"],
    answer: 2,
    explanation:
      "A river is a natural geographical feature, while bridges, roads and railways are human-made features.",
  },
  {
    topic: "Map Measurement",
    question: "What does a map scale represent?",
    options: [
      "The relationship between map distance and ground distance",
      "The height of mountains only",
      "The direction of north",
      "The number of settlements",
    ],
    answer: 0,
    explanation:
      "A map scale expresses the relationship between a distance measured on a map and the corresponding distance on the ground.",
  },
  {
    topic: "Map Measurement",
    question:
      "A map has a scale of 1:50,000. What ground distance does 2 cm represent?",
    options: ["500 metres", "1 kilometre", "2 kilometres", "5 kilometres"],
    answer: 1,
    explanation:
      "At 1:50,000, 1 cm represents 50,000 cm or 500 metres. Therefore, 2 cm represents 1 kilometre.",
  },
  {
    topic: "Map Measurement",
    question: "Which instrument is useful for measuring curved distances?",
    options: ["Compass", "Ruler only", "String or thread", "Protractor"],
    answer: 2,
    explanation:
      "A flexible string or thread can follow a curved route. Its length can then be measured against a ruler.",
  },
  {
    topic: "Map Interpretation",
    question: "What do closely spaced contour lines indicate?",
    options: [
      "Flat land",
      "A steep slope",
      "A wide river",
      "A large settlement",
    ],
    answer: 1,
    explanation:
      "Closely spaced contour lines indicate a steep slope because elevation changes rapidly over a short horizontal distance.",
  },
  {
    topic: "Map Interpretation",
    question:
      "Which drainage pattern commonly develops on a relatively uniform rock structure?",
    options: ["Dendritic", "Radial", "Trellis", "Rectangular"],
    answer: 0,
    explanation:
      "Dendritic drainage resembles the branches of a tree and commonly develops where the underlying rock has relatively uniform resistance.",
  },
  {
    topic: "Map Inference",
    question: "What can closely spaced settlements near a major road suggest?",
    options: [
      "The area has no transport access",
      "The road may encourage settlement development",
      "The area is entirely mountainous",
      "The area has no economic activities",
    ],
    answer: 1,
    explanation:
      "Road access can encourage trade, transportation and economic activities, which may attract settlements.",
  },
  {
    topic: "Map Inference",
    question: "What is geographical inference?",
    options: [
      "Copying symbols from a map",
      "Measuring only straight-line distances",
      "Drawing logical conclusions from geographical evidence",
      "Changing the scale of a map",
    ],
    answer: 2,
    explanation:
      "Geographical inference involves using evidence from maps and geographical observations to draw logical conclusions.",
  },
];

export default function AssessmentFeedback() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const question = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];

  const score = questions.reduce(
    (total, item, index) => total + (answers[index] === item.answer ? 1 : 0),
    0,
  );

  const percentage = Math.round((score / questions.length) * 100);
  const answeredCount = Object.keys(answers).length;

  const getPerformance = () => {
    if (percentage >= 80) return "Excellent performance!";
    if (percentage >= 60) return "Good performance!";
    if (percentage >= 40) return "Fair performance";
    return "Keep practising!";
  };

  const getPerformanceMessage = () => {
    if (percentage >= 80)
      return "Outstanding work! You have demonstrated a strong understanding of topographical map skills.";
    if (percentage >= 60)
      return "Good effort! Review the questions you missed to strengthen your understanding.";
    if (percentage >= 40)
      return "You are making progress. Revisit the learning modules and practise the concepts again.";
    return "Don't give up. Review the learning materials carefully and attempt the assessment again.";
  };

  const selectAnswer = (optionIndex: number) => {
    if (submitted) return;

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: optionIndex,
    }));
  };

  const goToQuestion = (index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentQuestion(index);
    }
  };

  const restartAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-5 md:p-8">
      <div className="overflow-hidden rounded-3xl bg-linear-to-r from-indigo-700 via-blue-700 to-cyan-600 p-7 text-white shadow-lg">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-blue-100">
              <ClipboardCheck size={18} />
              TOPOMAP-LEARN ASSESSMENT CENTRE
            </div>
            <h1 className="text-3xl font-bold md:text-4xl">
              Assessment & Feedback
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 md:text-base">
              Test your knowledge of topographical maps, measurement,
              interpretation and geographical inference.
            </p>
          </div>

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/15">
            <Award size={42} />
          </div>
        </div>
      </div>

      {!submitted ? (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <BookOpen size={17} />
                Total Questions
              </div>
              <p className="mt-2 text-3xl font-bold text-slate-800">
                {questions.length}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <CheckCircle2 size={17} />
                Answered
              </div>
              <p className="mt-2 text-3xl font-bold text-emerald-600">
                {answeredCount}/{questions.length}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Target size={17} />
                Completion
              </div>
              <p className="mt-2 text-3xl font-bold text-blue-600">
                {Math.round((answeredCount / questions.length) * 100)}%
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-blue-600">
                  QUESTION {currentQuestion + 1} OF {questions.length}
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-800">
                  {question.topic}
                </h2>
              </div>

              <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
                Multiple Choice
              </span>
            </div>

            <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h3 className="mb-6 text-lg font-semibold leading-8 text-slate-800">
              {question.question}
            </h3>

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => selectAnswer(index)}
                    className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? "border-blue-600 bg-blue-50 text-blue-800"
                        : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="text-sm font-medium">{option}</span>

                    {isSelected && (
                      <CheckCircle2
                        className="ml-auto shrink-0 text-blue-600"
                        size={20}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
              <button
                type="button"
                onClick={() => goToQuestion(currentQuestion - 1)}
                disabled={currentQuestion === 0}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} />
                Previous
              </button>

              {currentQuestion < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToQuestion(currentQuestion + 1)}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Next Question
                  <ChevronRight size={18} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  disabled={answeredCount !== questions.length}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ClipboardCheck size={18} />
                  Submit Assessment
                </button>
              )}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Question Navigator
              </p>

              <div className="flex flex-wrap gap-2">
                {questions.map((item, index) => (
                  <button
                    key={item.question}
                    type="button"
                    onClick={() => goToQuestion(index)}
                    aria-label={`Go to question ${index + 1}`}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold transition ${
                      currentQuestion === index
                        ? "bg-blue-600 text-white"
                        : answers[index] !== undefined
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <CircleHelp className="mt-0.5 shrink-0" size={20} />
            <p>
              Answer all {questions.length} questions before submitting. You can
              move between questions and change your answers before submission.
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm md:p-10">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <Award size={42} />
            </div>

            <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-blue-600">
              Assessment Completed
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {getPerformance()}
            </h2>

            <div className="mx-auto my-7 flex h-36 w-36 items-center justify-center rounded-full border-8 border-blue-100">
              <div>
                <p className="text-4xl font-bold text-blue-700">
                  {percentage}%
                </p>
                <p className="mt-1 text-xs text-slate-500">Your Score</p>
              </div>
            </div>

            <p className="mx-auto max-w-xl text-sm leading-7 text-slate-600">
              {getPerformanceMessage()}
            </p>

            <div className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-4">
              <div className="rounded-2xl bg-emerald-50 p-5">
                <CheckCircle2 className="mx-auto text-emerald-600" size={25} />
                <p className="mt-2 text-2xl font-bold text-emerald-700">
                  {score}
                </p>
                <p className="text-xs text-emerald-700">Correct Answers</p>
              </div>

              <div className="rounded-2xl bg-rose-50 p-5">
                <XCircle className="mx-auto text-rose-600" size={25} />
                <p className="mt-2 text-2xl font-bold text-rose-700">
                  {questions.length - score}
                </p>
                <p className="text-xs text-rose-700">Incorrect Answers</p>
              </div>
            </div>

            <button
              type="button"
              onClick={restartAssessment}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <RotateCcw size={18} />
              Retake Assessment
            </button>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-800">
              Answer Review & Feedback
            </h3>

            {questions.map((item, index) => {
              const correct = answers[index] === item.answer;

              return (
                <div
                  key={item.question}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    {correct ? (
                      <CheckCircle2
                        className="mt-1 shrink-0 text-emerald-600"
                        size={21}
                      />
                    ) : (
                      <XCircle
                        className="mt-1 shrink-0 text-rose-600"
                        size={21}
                      />
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-blue-600">
                        QUESTION {index + 1} · {item.topic}
                      </p>

                      <h4 className="mt-2 font-semibold text-slate-800">
                        {item.question}
                      </h4>

                      <p className="mt-3 text-sm text-slate-600">
                        Your answer:{" "}
                        <span
                          className={
                            correct
                              ? "font-semibold text-emerald-700"
                              : "font-semibold text-rose-700"
                          }
                        >
                          {item.options[answers[index]]}
                        </span>
                      </p>

                      {!correct && (
                        <p className="mt-2 text-sm text-slate-600">
                          Correct answer:{" "}
                          <span className="font-semibold text-emerald-700">
                            {item.options[item.answer]}
                          </span>
                        </p>
                      )}

                      <div className="mt-3 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">
                        <strong>Explanation:</strong> {item.explanation}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
