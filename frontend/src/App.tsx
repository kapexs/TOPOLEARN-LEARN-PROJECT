import { useState } from "react";
import WorkspacePage from "./pages/WorkspacePage";
import MapObservation from "./modules/map-observation/MapObservation";
import MapMeasurement from "./modules/map-measurement/MapMeasurement";
import MapInterpretation from "./modules/map-interpretation/MapInterpretation";
import MapInference from "./modules/map-inference/MapInference";
import AssessmentFeedback from "./modules/assessment-feedback/AssessmentFeedback";
import MyLearning from "./modules/my-learning/MyLearning";
import Feedback from "./modules/feedback/Feedback";
import {
  LayoutDashboard,
  BookOpen,
  Map,
  Ruler,
  Lightbulb,
  ClipboardCheck,
  MessageSquare,
  Settings,
  Bell,
  Search,
  ChevronDown,
  Play,
  Clock3,
  Trophy,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Menu,
  X,
  GraduationCap,
  Target,
  CalendarDays,
  Compass,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "My Learning", icon: BookOpen },
  { label: "Map Observation", icon: Map },
  { label: "Map Measurement", icon: Ruler },
  { label: "Map Interpretation", icon: Lightbulb },
  { label: "Map Inference", icon: Compass },
  { label: "Assessments", icon: ClipboardCheck },
  { label: "Feedback", icon: MessageSquare },
];

const modules = [
  {
    title: "Map Observation",
    description: "Identify features, symbols and map elements.",
    icon: Map,
    color: "blue",
    progress: 85,
  },
  {
    title: "Map Measurement",
    description: "Practise distance, area and scale calculations.",
    icon: Ruler,
    color: "purple",
    progress: 60,
  },
  {
    title: "Map Interpretation",
    description: "Understand relief, drainage and settlement patterns.",
    icon: Lightbulb,
    color: "amber",
    progress: 40,
  },
  {
    title: "Map Inference",
    description: "Draw geographical conclusions from map evidence.",
    icon: Compass,
    color: "teal",
    progress: 20,
  },
  {
    title: "Assessment & Feedback",
    description: "Test your knowledge and review your results.",
    icon: ClipboardCheck,
    color: "rose",
    progress: 0,
  },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [activeModule, setActiveModule] = useState("Map Interpretation");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const selectPage = (label: string) => {
    setActivePage(label);
    setMenuOpen(false);
    setNotice(
      `${label} workspace selected. Full functionality will be developed in the next stages.`,
    );
  };

  const startModule = (title: string) => {
    setActiveModule(title);
    setActivePage(title);
    setMenuOpen(false);
    setNotice("");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {menuOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-[#102D50] text-white transition-transform duration-300 lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-[#102D50]">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-wide">TOPOMAP-LEARN</h1>
              <p className="text-[10px] tracking-[2px] text-blue-200">
                LEARN • EXPLORE • DISCOVER
              </p>
            </div>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            className="lg:hidden"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-5 py-6">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-blue-300">
            Learning workspace
          </p>
          <nav className="space-y-1">
            {navigation.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => selectPage(label)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${activePage === label ? "bg-cyan-400 font-semibold text-[#102D50] shadow-lg shadow-cyan-950/20" : "text-blue-100 hover:bg-white/10"}`}
              >
                <Icon size={19} />
                <span>{label}</span>
                {activePage === label && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-[#102D50]" />
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-5">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mb-2 flex items-center gap-2 text-cyan-300">
              <Target size={18} />
              <span className="text-xs font-semibold">Your learning goal</span>
            </div>
            <p className="text-sm leading-6 text-blue-100">
              Complete all five learning modules and become confident in
              topographical map analysis.
            </p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[48%] rounded-full bg-cyan-400" />
            </div>
            <p className="mt-2 text-xs text-blue-200">48% overall progress</p>
          </div>

          <button
            onClick={() => selectPage("Settings")}
            className="mt-4 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-blue-100 hover:bg-white/10"
          >
            <Settings size={18} /> Settings
          </button>
          <div className="mt-4 border-t border-white/10 pt-4 text-[11px] text-blue-300">
            POWERED BY KAPEXS TECHNOLOGIES
          </div>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-72">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={23} />
            </button>
            <div>
              <p className="text-xs text-slate-400">
                Student workspace / {activePage}
              </p>
              <h2 className="text-lg font-bold text-slate-800">
                {activePage === "Dashboard" ? "Learning Dashboard" : activePage}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 md:flex">
              <Search size={17} className="text-slate-400" />
              <input
                aria-label="Search"
                placeholder="Search learning..."
                className="w-36 bg-transparent text-sm outline-none"
              />
            </div>
            <button
              onClick={() =>
                setNotice("You are all caught up with notifications.")
              }
              className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" />
            </button>
            <div className="hidden items-center gap-2 border-l border-slate-200 pl-4 sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                SA
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-semibold">Student Account</p>
                <p className="text-xs text-slate-400">Learner</p>
              </div>
              <ChevronDown size={16} className="text-slate-400" />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl space-y-7 p-5 md:p-8">
          {activePage === "Dashboard" ? (
            <>
              <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#12365F] via-[#17618A] to-[#168B9B] p-7 text-white md:p-10">
                <div className="relative z-10 max-w-2xl">
                  <p className="mb-3 text-sm font-medium text-cyan-200">
                    MONDAY • YOUR LEARNING JOURNEY CONTINUES
                  </p>
                  <h2 className="text-3xl font-bold leading-tight md:text-4xl">
                    Welcome back, Student!{" "}
                    <span className="inline-block">👋</span>
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100 md:text-base">
                    Every map tells a story. Keep learning how to observe,
                    measure and interpret the world around you.
                  </p>
                  <button
                    onClick={() => startModule("Map Interpretation")}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-bold text-[#102D50] transition hover:bg-white"
                  >
                    Continue learning <ArrowRight size={17} />
                  </button>
                </div>
                <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full border-35px border-white/10" />
                <div className="pointer-events-none absolute -bottom-36 right-24 h-72 w-72 rounded-full border-30px border-cyan-200/10" />
                <Compass
                  className="absolute bottom-8 right-12 hidden text-white/20 md:block"
                  size={150}
                  strokeWidth={1}
                />
              </section>

              {notice && (
                <div
                  role="status"
                  className="flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800"
                >
                  <span>{notice}</span>
                  <button
                    onClick={() => setNotice("")}
                    aria-label="Dismiss message"
                  >
                    <X size={17} />
                  </button>
                </div>
              )}

              <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  {
                    label: "Learning progress",
                    value: "48%",
                    note: "+8% this week",
                    icon: TrendingUp,
                    color: "blue",
                  },
                  {
                    label: "Lessons completed",
                    value: "12",
                    note: "Out of 25 lessons",
                    icon: BookOpen,
                    color: "purple",
                  },
                  {
                    label: "Study time",
                    value: "8.5 hrs",
                    note: "This month",
                    icon: Clock3,
                    color: "teal",
                  },
                  {
                    label: "Achievements",
                    value: "6",
                    note: "Keep it up!",
                    icon: Trophy,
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
                        className={`rounded-xl p-2 ${stat.color === "blue" ? "bg-blue-50 text-blue-600" : stat.color === "purple" ? "bg-purple-50 text-purple-600" : stat.color === "teal" ? "bg-teal-50 text-teal-600" : "bg-amber-50 text-amber-600"}`}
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

              <section className="grid gap-6 xl:grid-cols-3">
                <div className="space-y-5 xl:col-span-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold">
                        Your learning modules
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        Build your topographical map skills step by step.
                      </p>
                    </div>
                    <button
                      onClick={() => selectPage("My Learning")}
                      className="hidden items-center gap-1 text-sm font-semibold text-blue-700 sm:flex"
                    >
                      View all <ArrowRight size={16} />
                    </button>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {modules.map((module) => (
                      <button
                        key={module.title}
                        onClick={() => startModule(module.title)}
                        className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md ${activeModule === module.title ? "border-blue-400 ring-2 ring-blue-100" : "border-slate-200"}`}
                      >
                        <div className="flex items-start justify-between">
                          <div
                            className={`rounded-xl p-3 ${module.color === "blue" ? "bg-blue-50 text-blue-700" : module.color === "purple" ? "bg-purple-50 text-purple-700" : module.color === "amber" ? "bg-amber-50 text-amber-700" : module.color === "teal" ? "bg-teal-50 text-teal-700" : "bg-rose-50 text-rose-700"}`}
                          >
                            <module.icon size={22} />
                          </div>
                          {module.progress === 100 ? (
                            <CheckCircle2
                              className="text-emerald-500"
                              size={20}
                            />
                          ) : (
                            <span className="text-xs font-semibold text-slate-400">
                              {module.progress}%
                            </span>
                          )}
                        </div>
                        <h4 className="mt-4 font-bold text-slate-800">
                          {module.title}
                        </h4>
                        <p className="mt-1 min-h-10 text-xs leading-5 text-slate-500">
                          {module.description}
                        </p>
                        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${module.color === "purple" ? "bg-purple-500" : module.color === "amber" ? "bg-amber-500" : module.color === "teal" ? "bg-teal-500" : module.color === "rose" ? "bg-rose-500" : "bg-blue-500"}`}
                            style={{ width: `${module.progress}%` }}
                          />
                        </div>
                        <p className="mt-2 text-xs font-medium text-slate-400">
                          {module.progress === 0
                            ? "Not started"
                            : "Learning in progress"}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold">Continue learning</h3>
                      <Play size={18} className="text-blue-600" />
                    </div>
                    <div className="mt-4 flex h-32 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-blue-100 via-cyan-100 to-teal-100">
                      <div className="text-center text-blue-800">
                        <Map size={42} className="mx-auto" />
                        <p className="mt-2 text-xs font-semibold">
                          TOPographical MAP STUDY
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-blue-600">
                      Current lesson
                    </p>
                    <h4 className="mt-1 font-bold">
                      Understanding Contour Lines
                    </h4>
                    <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                      <Clock3 size={14} /> 15 minutes remaining
                    </p>
                    <button
                      onClick={() => startModule("Map Interpretation")}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#12365F] py-3 text-sm font-semibold text-white hover:bg-blue-800"
                    >
                      Resume lesson <ArrowRight size={16} />
                    </button>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={19} className="text-purple-600" />
                      <h3 className="font-bold">Upcoming assessment</h3>
                    </div>
                    <div className="mt-4 rounded-xl bg-purple-50 p-4">
                      <p className="text-xs font-semibold text-purple-700">
                        PRACTICAL EXERCISE
                      </p>
                      <h4 className="mt-2 font-bold text-slate-800">
                        Map Observation Quiz
                      </h4>
                      <p className="mt-2 text-xs text-slate-500">
                        Test your ability to identify map features and symbols.
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-xs text-purple-700">
                        <Clock3 size={14} /> Scheduled assessment
                      </div>
                    </div>
                    <button
                      onClick={() => selectPage("Assessments")}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold hover:bg-slate-50"
                    >
                      View assessments <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold">Recent learning activity</h3>
                    <p className="mt-1 text-xs text-slate-500">
                      A snapshot of your learning journey.
                    </p>
                  </div>
                  <button
                    onClick={() => selectPage("My Learning")}
                    className="text-xs font-semibold text-blue-700"
                  >
                    View history
                  </button>
                </div>
                <div className="mt-5 space-y-4">
                  {[
                    {
                      title: "Introduction to Topographical Maps",
                      detail: "Lesson completed",
                      time: "Recently",
                      icon: CheckCircle2,
                    },
                    {
                      title: "Understanding Map Symbols",
                      detail: "Learning activity",
                      time: "Earlier",
                      icon: BookOpen,
                    },
                    {
                      title: "Contour Lines and Relief",
                      detail: "Lesson in progress",
                      time: "In progress",
                      icon: Map,
                    },
                  ].map((activity) => (
                    <div
                      key={activity.title}
                      className="flex items-center gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="rounded-xl bg-slate-100 p-2.5 text-slate-600">
                        <activity.icon size={19} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {activity.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {activity.detail}
                        </p>
                      </div>
                      <span className="text-xs text-slate-400">
                        {activity.time}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <footer className="flex flex-col justify-between gap-2 border-t border-slate-200 py-5 text-xs text-slate-400 sm:flex-row">
                <p>© 2026 TOPOMAP-LEARN. All rights reserved.</p>
                <p>Developed by KAPEXS TECHNOLOGIES</p>
              </footer>
            </>
          ) : activePage === "My Learning" ? (
            <MyLearning
              onOpenModule={(title) =>
                startModule(
                  title === "Assessment & Feedback" ? "Assessments" : title,
                )
              }
            />
          ) : activePage === "Map Observation" ? (
            <MapObservation />
          ) : activePage === "Map Measurement" ? (
            <MapMeasurement />
          ) : activePage === "Map Interpretation" ? (
            <MapInterpretation />
          ) : activePage === "Map Inference" ? (
            <MapInference />
          ) : activePage === "Assessments" ? (
            <AssessmentFeedback />
          ) : activePage === "Feedback" ? (
            <Feedback />
          ) : (
            <WorkspacePage page={activePage} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
