import { useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Compass,
  Lightbulb,
  Map,
  Play,
  Ruler,
  Target,
  TrendingUp,
} from "lucide-react";

const learningModules = [
  {
    title: "Map Observation",
    description: "Identify map features, conventional signs and symbols.",
    icon: Map,
    color: "blue",
    lessons: 5,
    progress: 100,
  },
  {
    title: "Map Measurement",
    description: "Practise map scales, distance and area calculations.",
    icon: Ruler,
    color: "purple",
    lessons: 5,
    progress: 100,
  },
  {
    title: "Map Interpretation",
    description: "Understand relief, drainage and settlement patterns.",
    icon: Lightbulb,
    color: "amber",
    lessons: 5,
    progress: 100,
  },
  {
    title: "Map Inference",
    description: "Draw geographical conclusions from map evidence.",
    icon: Compass,
    color: "teal",
    lessons: 5,
    progress: 100,
  },
  {
    title: "Assessment & Feedback",
    description: "Test your knowledge and review your performance.",
    icon: Award,
    color: "rose",
    lessons: 1,
    progress: 0,
  },
];

const colorStyles: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700",
  purple: "bg-purple-50 text-purple-700",
  amber: "bg-amber-50 text-amber-700",
  teal: "bg-teal-50 text-teal-700",
  rose: "bg-rose-50 text-rose-700",
};

type MyLearningProps = {
  onOpenModule?: (title: string) => void;
};

export default function MyLearning({ onOpenModule }: MyLearningProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedModule, setSelectedModule] = useState("");

  const completedModules = learningModules.filter(
    (module) => module.progress === 100,
  ).length;

  const totalLessons = learningModules.reduce(
    (total, module) => total + module.lessons,
    0,
  );

  const completedLessons = learningModules.reduce(
    (total, module) =>
      total + Math.round((module.progress / 100) * module.lessons),
    0,
  );

  const overallProgress = Math.round(
    learningModules.reduce((total, module) => total + module.progress, 0) /
      learningModules.length,
  );

  const filteredModules = learningModules.filter((module) => {
    if (activeFilter === "Completed") return module.progress === 100;
    if (activeFilter === "Not Started") return module.progress === 0;
    if (activeFilter === "In Progress")
      return module.progress > 0 && module.progress < 100;
    return true;
  });

  const openModule = (title: string) => {
    setSelectedModule(title);
    onOpenModule?.(title);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <section className="overflow-hidden rounded-3xl bg-linear-to-r from-[#12365F] via-[#17618A] to-[#168B9B] p-7 text-white shadow-lg md:p-9">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan-200">
              Your personal learning centre
            </p>
            <h1 className="text-3xl font-bold md:text-4xl">My Learning</h1>
            <p className="mt-3 text-sm leading-7 text-blue-100 md:text-base">
              Continue your topographical map learning journey. Explore lessons,
              monitor your progress and strengthen your geographical skills.
            </p>
          </div>

          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-white/15">
            <BookOpen size={48} />
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Overall progress",
            value: `${overallProgress}%`,
            note: "Across all learning modules",
            icon: TrendingUp,
            color: "blue",
          },
          {
            label: "Completed modules",
            value: `${completedModules}`,
            note: "Out of 5 modules",
            icon: CheckCircle2,
            color: "emerald",
          },
          {
            label: "Lessons completed",
            value: `${completedLessons}`,
            note: `Out of ${totalLessons} lessons`,
            icon: BookOpen,
            color: "purple",
          },
          {
            label: "Learning goal",
            value: "5",
            note: "Modules in your pathway",
            icon: Target,
            color: "amber",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{stat.label}</p>
              <div
                className={`rounded-xl p-2 ${
                  stat.color === "blue"
                    ? "bg-blue-50 text-blue-600"
                    : stat.color === "emerald"
                      ? "bg-emerald-50 text-emerald-600"
                      : stat.color === "purple"
                        ? "bg-purple-50 text-purple-600"
                        : "bg-amber-50 text-amber-600"
                }`}
              >
                <stat.icon size={20} />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-800">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-slate-400">{stat.note}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Your learning pathway
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Track your progress across the TOPOMAP-LEARN curriculum.
            </p>
          </div>
          <Target className="text-blue-600" size={25} />
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-linear-to-r from-blue-600 to-cyan-500 transition-all"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between text-xs text-slate-500">
          <span>{completedModules} modules completed</span>
          <span>{overallProgress}% overall progress</span>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Your learning modules
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Select a module to continue learning.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "Completed", "In Progress", "Not Started"].map(
              (filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    activeFilter === filter
                      ? "bg-blue-600 text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {filter}
                </button>
              ),
            )}
          </div>
        </div>

        {filteredModules.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredModules.map((module) => (
              <div
                key={module.title}
                className={`rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md ${
                  selectedModule === module.title
                    ? "border-blue-400 ring-2 ring-blue-100"
                    : "border-slate-200"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`rounded-xl p-3 ${colorStyles[module.color]}`}
                  >
                    <module.icon size={24} />
                  </div>

                  {module.progress === 100 ? (
                    <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 size={14} />
                      Completed
                    </span>
                  ) : module.progress === 0 ? (
                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                      Not started
                    </span>
                  ) : (
                    <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                      In progress
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-bold text-slate-800">
                  {module.title}
                </h3>

                <p className="mt-2 min-h-10 text-sm leading-6 text-slate-500">
                  {module.description}
                </p>

                <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
                  <span>{module.lessons} learning activities</span>
                  <span className="font-semibold text-slate-700">
                    {module.progress}%
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${module.progress}%` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => openModule(module.title)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#12365F] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  {module.progress === 100 ? (
                    <>
                      Review module <BookOpen size={17} />
                    </>
                  ) : (
                    <>
                      Start learning <Play size={17} />
                    </>
                  )}
                  <ChevronRight size={17} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <BookOpen className="mx-auto text-slate-400" size={36} />
            <h3 className="mt-3 font-semibold text-slate-700">
              No modules in this category
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try selecting another filter.
            </p>
          </div>
        )}
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 text-blue-700">
              <Award size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">
                Keep building your skills
              </h3>
              <p className="text-xs text-slate-500">
                Every completed lesson brings you closer to your goal.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Review your completed modules regularly and practise the
            geographical concepts you have learned.
          </p>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-purple-50 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 text-purple-700">
              <Clock3 size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Stay consistent</h3>
              <p className="text-xs text-slate-500">
                Build a regular learning routine.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Set aside time to study maps, practise measurements and test your
            understanding through assessments.
          </p>
        </div>
      </section>
    </div>
  );
}
