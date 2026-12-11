import { useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Lightbulb,
  RotateCcw,
  Target,
} from "lucide-react";

const lessons = [
  {
    title: "Introduction to Map Inference",
    duration: "10–15 minutes",
    introduction:
      "Map inference is the process of using information shown on a topographical map to make reasonable deductions about places, people, activities, and environmental conditions. An inference goes beyond simply describing what is visible.",
    objectives: [
      "Explain the meaning of inference in topographical map study.",
      "Distinguish between observation, interpretation, and inference.",
      "Support an inference with evidence from a map.",
    ],
    sections: [
      {
        heading: "Observation, Interpretation, and Inference",
        body: "Observation identifies what is directly shown on the map. Interpretation explains the meaning or relationship between those features. Inference uses the available evidence to reach a reasonable conclusion about something that may not be directly stated.",
        example:
          "Observation: several streams join a larger river. Interpretation: the area has a connected drainage network. Inference: the river may provide water for nearby communities.",
      },
      {
        heading: "Evidence-Based Reasoning",
        body: "A sound inference must be linked to one or more map clues. Look for contour lines, rivers, roads, settlements, vegetation, and land-use symbols. Avoid conclusions that cannot reasonably be supported by the map.",
      },
      {
        heading: "The Evidence–Inference Method",
        body: "First identify the map evidence. Next explain what the evidence suggests. Finally state the inference carefully, using words such as may, likely, suggests, or probably when the map does not provide certainty.",
        example:
          "Evidence: a settlement is located beside a river and connected to other settlements by roads. Inference: the location may support access to water and transport.",
      },
    ],
    question: {
      prompt: "What makes an inference reliable?",
      options: [
        "It is based on evidence visible on the map.",
        "It is based only on personal opinion.",
        "It describes every symbol on the map.",
        "It assumes that all places are the same.",
      ],
      answer: 0,
      explanation:
        "A reliable inference is supported by relevant map evidence and avoids claiming more than the evidence can show.",
    },
  },
  {
    title: "Inferring Relief, Slope, and Accessibility",
    duration: "12–15 minutes",
    introduction:
      "Relief features and contour patterns can help you infer how the shape of the land may affect movement, settlement, farming, and other human activities.",
    objectives: [
      "Use contour spacing to identify steep and gentle slopes.",
      "Infer how relief may influence accessibility.",
      "Relate landform evidence to possible human activities.",
    ],
    sections: [
      {
        heading: "What Contour Patterns Suggest",
        body: "Closely spaced contour lines indicate a steep slope, while widely spaced contour lines indicate a gentle slope. Closed contours may represent hills or depressions depending on the height pattern and map conventions.",
        example:
          "Evidence: contour lines are very close together across a hillside. Inference: movement across that slope may be difficult and construction may require more effort.",
      },
      {
        heading: "Relief and Settlement",
        body: "Broad, gently sloping or relatively level land may be more suitable for building and transport routes than very steep land. Other factors such as water supply, soil, hazards, and access to services also matter.",
      },
      {
        heading: "Relief and Land Use",
        body: "Steep slopes may limit some forms of cultivation or construction, while flatter areas may allow a wider range of activities. Do not assume an activity is taking place unless the map provides supporting evidence.",
        example:
          "Evidence: a road follows a broad valley rather than crossing nearby steep slopes. Inference: the route may have been selected to reduce the difficulty of crossing high ground.",
      },
    ],
    question: {
      prompt:
        "A map shows very closely spaced contour lines across a hillside. Which inference is most reasonable?",
      options: [
        "The hillside has a very gentle slope.",
        "The hillside is steep and may be difficult to cross.",
        "The area must be a large settlement.",
        "The area has no elevation differences.",
      ],
      answer: 1,
      explanation:
        "Closely spaced contours indicate a steep slope, which can make movement and construction more difficult.",
    },
  },
  {
    title: "Inferring Drainage and Water Availability",
    duration: "12–15 minutes",
    introduction:
      "Rivers, streams, lakes, valleys, and drainage patterns provide clues about the movement and possible availability of water in an area.",
    objectives: [
      "Recognize drainage evidence on a topographical map.",
      "Infer possible relationships between water and settlement.",
      "Avoid unsupported conclusions about water quality or supply.",
    ],
    sections: [
      {
        heading: "Reading Drainage Evidence",
        body: "Trace streams and rivers, note where tributaries join, and observe the relationship between watercourses and relief. Contour lines that form V-shapes across a valley generally point upstream.",
      },
      {
        heading: "Water and Human Activity",
        body: "Settlements close to rivers or other water bodies may have easier access to water. Nearby low-lying land may also be useful for some agricultural activities, but it may be exposed to flooding.",
        example:
          "Evidence: farms and a settlement are shown close to a river. Inference: the river may be an important local water resource. The map alone does not establish whether the water is safe to drink.",
      },
      {
        heading: "Drainage and Environmental Conditions",
        body: "A dense network of streams may suggest that watercourses are numerous in the mapped area. A settlement on a floodplain may face flood risk, but a reliable conclusion should consider relief, river position, and any flood-related information available.",
      },
    ],
    question: {
      prompt:
        "A settlement is shown beside a river. What is the most careful inference?",
      options: [
        "Every household uses river water for drinking.",
        "The river is certainly free from pollution.",
        "The river may provide a useful water resource for the settlement.",
        "The settlement cannot experience flooding.",
      ],
      answer: 2,
      explanation:
        "The river may be a useful resource, but the map alone cannot confirm household use, water quality, or flood safety.",
    },
  },
  {
    title: "Inferring Settlement Patterns and Land Use",
    duration: "12–15 minutes",
    introduction:
      "The distribution of buildings, roads, vegetation, and land-use symbols can help you infer why people may have settled in particular locations and how different parts of an area are used.",
    objectives: [
      "Identify clustered, linear, and dispersed settlement patterns.",
      "Use map evidence to infer possible reasons for settlement location.",
      "Relate land-use features to likely human activities.",
    ],
    sections: [
      {
        heading: "Settlement Patterns",
        body: "A clustered settlement has buildings grouped close together. A linear settlement follows a feature such as a road, river, or valley. A dispersed settlement has buildings spread over a wider area.",
        example:
          "Evidence: buildings form a long line along a major road. Inference: the road may influence the shape and growth of the settlement.",
      },
      {
        heading: "Why Settlements Develop in Certain Places",
        body: "Access to roads, water, relatively level land, services, and employment opportunities may influence settlement location. Use several clues together rather than relying on a single feature.",
      },
      {
        heading: "Inferring Land Use",
        body: "Cultivated land, woodland, industrial symbols, public buildings, and transport facilities indicate different uses of space. The map may suggest the dominant activity in an area, but it may not show every activity taking place.",
        example:
          "Evidence: extensive cultivated plots and scattered buildings appear outside a compact settlement. Inference: the surrounding area may have a rural or agricultural character.",
      },
    ],
    question: {
      prompt:
        "Buildings are arranged in a narrow line along a road. Which settlement pattern does this suggest?",
      options: ["Dispersed", "Linear", "Circular", "Random relief"],
      answer: 1,
      explanation:
        "A linear settlement develops in a line, often following a road, river, valley, or other route.",
    },
  },
  {
    title: "Making and Supporting Geographical Inferences",
    duration: "15–20 minutes",
    introduction:
      "Good geographical inference combines several map clues to develop a balanced conclusion. This lesson brings together relief, drainage, settlement, land use, and transport evidence.",
    objectives: [
      "Combine evidence from more than one map feature.",
      "Write clear inferences with supporting reasons.",
      "Recognize the limits of what a topographical map can prove.",
    ],
    sections: [
      {
        heading: "Combining Map Evidence",
        body: "A single feature may have several possible explanations. Stronger inferences are made when different clues support the same conclusion. Consider how relief, drainage, roads, settlements, and land use relate to one another.",
        example:
          "Evidence: a settlement lies on gently sloping ground, near a river, and beside a road. Inference: the location may be favourable for settlement because it offers relatively accessible land, possible water access, and a transport connection.",
      },
      {
        heading: "Writing a Supported Inference",
        body: "Use a simple structure: state the evidence, explain what it suggests, and then give the inference. Keep the conclusion focused and avoid absolute statements unless the map provides definite proof.",
        example:
          "The area may support farming because the map shows cultivated land on relatively gentle slopes and near a river. This links the conclusion to visible evidence.",
      },
      {
        heading: "Recognizing Limitations",
        body: "A topographical map is a representation of an area at a particular scale and time. It may not show current conditions, ownership, population figures, water quality, exact economic output, or the reasons people made particular decisions. State these limits when relevant.",
      },
    ],
    question: {
      prompt: "Which answer is the best example of a well-supported inference?",
      options: [
        "The town is wealthy because it looks large.",
        "Everyone in the area works in farming.",
        "The settlement may have good transport access because several roads connect it to nearby places.",
        "The river is definitely clean because it is drawn in blue.",
      ],
      answer: 2,
      explanation:
        "This inference identifies relevant road evidence and uses cautious wording. The other options make claims that the map cannot establish.",
    },
  },
];

export default function MapInference() {
  const [activeLesson, setActiveLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [checkedAnswers, setCheckedAnswers] = useState<number[]>([]);

  const lesson = lessons[activeLesson];
  const progress = Math.round((completedLessons.length / lessons.length) * 100);
  const isCompleted = completedLessons.includes(activeLesson);
  const answerSelected = selectedAnswers[activeLesson] !== undefined;
  const answerChecked = checkedAnswers.includes(activeLesson);
  const isCorrect = selectedAnswers[activeLesson] === lesson.question.answer;

  const markComplete = () => {
    setCompletedLessons((current) =>
      current.includes(activeLesson) ? current : [...current, activeLesson],
    );
  };

  const chooseAnswer = (answerIndex: number) => {
    setSelectedAnswers((current) => ({
      ...current,
      [activeLesson]: answerIndex,
    }));
    setCheckedAnswers((current) =>
      current.filter((index) => index !== activeLesson),
    );
  };

  const checkAnswer = () => {
    if (!answerSelected) return;

    setCheckedAnswers((current) =>
      current.includes(activeLesson) ? current : [...current, activeLesson],
    );
  };

  const resetLesson = () => {
    setSelectedAnswers((current) => {
      const next = { ...current };
      delete next[activeLesson];
      return next;
    });

    setCheckedAnswers((current) =>
      current.filter((index) => index !== activeLesson),
    );
  };

  const goToLesson = (index: number) => {
    if (index >= 0 && index < lessons.length) {
      setActiveLesson(index);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-7">
      <section className="overflow-hidden rounded-3xl bg-linear-to-br from-indigo-950 via-blue-900 to-cyan-800 p-6 text-white shadow-lg md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-cyan-100">
              <Lightbulb size={15} />
              TOPOMAP-LEARN · MODULE 4
            </div>

            <h1 className="text-2xl font-bold md:text-3xl">Map Inference</h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 md:text-base">
              Develop the skill of drawing logical, evidence-based conclusions
              from topographical maps.
            </p>
          </div>

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
            <Target size={38} />
          </div>
        </div>

        <div className="mt-7">
          <div className="mb-2 flex items-center justify-between text-sm text-blue-100">
            <span>Module progress</span>
            <span className="font-semibold text-white">
              {completedLessons.length}/{lessons.length} lessons · {progress}%
            </span>
          </div>

          <div className="h-2.5 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-cyan-300 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-slate-800">Module lessons</h2>
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
              {lessons.length} lessons
            </span>
          </div>

          <div className="space-y-2">
            {lessons.map((item, index) => {
              const active = activeLesson === index;
              const complete = completedLessons.includes(index);

              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => goToLesson(index)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                    active
                      ? "border-indigo-200 bg-indigo-50"
                      : "border-transparent bg-slate-50 hover:border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      complete
                        ? "bg-emerald-100 text-emerald-700"
                        : active
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {complete ? <CheckCircle2 size={16} /> : index + 1}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold leading-5 text-slate-800">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs text-slate-500">
                      {item.duration}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <main className="min-w-0 space-y-5">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800">
                LESSON {activeLesson + 1} OF {lessons.length}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {lesson.duration}
              </span>
            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-900 md:text-2xl">
              {lesson.title}
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600 md:text-base">
              {lesson.introduction}
            </p>

            <div className="mt-6 rounded-xl bg-indigo-50 p-4">
              <h3 className="flex items-center gap-2 text-sm font-bold text-indigo-900">
                <Target size={17} />
                Learning objectives
              </h3>

              <ul className="mt-3 space-y-2">
                {lesson.objectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex gap-2 text-sm leading-6 text-indigo-900"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-indigo-600"
                    />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 space-y-6">
              {lesson.sections.map((section, index) => (
                <article key={section.heading}>
                  <h3 className="text-base font-bold text-slate-900">
                    {index + 1}. {section.heading}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {section.body}
                  </p>

                  {section.example && (
                    <div className="mt-3 rounded-xl border-l-4 border-cyan-500 bg-cyan-50 p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-cyan-900">
                        Map example
                      </p>
                      <p className="mt-1 text-sm leading-6 text-cyan-950">
                        {section.example}
                      </p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="flex items-center gap-2">
              <CircleHelp className="text-indigo-600" size={21} />
              <h3 className="text-lg font-bold text-slate-900">
                Knowledge check
              </h3>
            </div>

            <p className="mt-4 text-sm font-semibold leading-6 text-slate-800">
              {lesson.question.prompt}
            </p>

            <div className="mt-4 space-y-2">
              {lesson.question.options.map((option, index) => {
                const selected = selectedAnswers[activeLesson] === index;
                const correct = lesson.question.answer === index;

                let optionStyle = selected
                  ? "border-indigo-400 bg-indigo-50 text-indigo-900"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50";

                if (answerChecked && correct) {
                  optionStyle =
                    "border-emerald-300 bg-emerald-50 text-emerald-900";
                } else if (answerChecked && selected && !correct) {
                  optionStyle = "border-rose-300 bg-rose-50 text-rose-900";
                }

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => chooseAnswer(index)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition ${optionStyle}`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current/20 text-xs font-bold">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="flex-1">{option}</span>

                    {answerChecked && correct && (
                      <CheckCircle2
                        size={18}
                        className="shrink-0 text-emerald-600"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={checkAnswer}
                disabled={!answerSelected}
                className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Check answer
              </button>

              <button
                type="button"
                onClick={resetLesson}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw size={15} />
                Try again
              </button>
            </div>

            {answerChecked && (
              <div
                className={`mt-4 rounded-xl p-4 ${
                  isCorrect
                    ? "bg-emerald-50 text-emerald-900"
                    : "bg-amber-50 text-amber-900"
                }`}
              >
                <p className="text-sm font-bold">
                  {isCorrect
                    ? "Correct answer!"
                    : "Not quite — review the explanation."}
                </p>
                <p className="mt-1 text-sm leading-6">
                  {lesson.question.explanation}
                </p>
              </div>
            )}
          </section>

          <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => goToLesson(activeLesson - 1)}
              disabled={activeLesson === 0}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
              Previous lesson
            </button>

            <button
              type="button"
              onClick={markComplete}
              disabled={isCompleted}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-300"
            >
              <CheckCircle2 size={17} />
              {isCompleted ? "Lesson completed" : "Mark as complete"}
            </button>

            <button
              type="button"
              onClick={() => goToLesson(activeLesson + 1)}
              disabled={activeLesson === lessons.length - 1}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next lesson
              <ChevronRight size={17} />
            </button>
          </section>

          {completedLessons.length === lessons.length && (
            <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Award size={30} />
              </div>

              <h3 className="mt-3 text-xl font-bold text-emerald-900">
                Map Inference module completed!
              </h3>

              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-emerald-800">
                Excellent work. You have completed all five lessons in this
                module. You can revisit any lesson to review the concepts.
              </p>
            </section>
          )}
        </main>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500">
        <BookOpen size={15} />
        <span>TOPOMAP-LEARN · Learn from evidence. Think geographically.</span>
      </div>
    </div>
  );
}
