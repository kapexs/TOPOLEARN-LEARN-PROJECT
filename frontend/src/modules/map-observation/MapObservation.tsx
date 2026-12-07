import {
  BookOpen,
  Clock,
  Target,
  Map,
  ArrowRight,
  Compass,
  CheckCircle2,
} from "lucide-react";

function MapObservation() {
  return (
    <div className="space-y-8">
      {/* Module heading */}
      <section className="rounded-3xl bg-linear-to-r from-blue-900 via-blue-700 to-cyan-600 p-8 text-white">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-wider text-cyan-200">
            TOPOMAP-LEARN / LEARNING MODULE 01
          </p>

          <h1 className="mt-4 text-3xl font-bold md:text-4xl">
            Map Observation
          </h1>

          <p className="mt-4 text-sm leading-7 text-blue-100 md:text-base">
            Develop the ability to carefully examine topographical maps,
            recognise their components and identify geographical features.
          </p>

          <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-900 transition hover:bg-cyan-100">
            Begin Learning
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Learning information */}
      <section className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <BookOpen className="text-blue-600" size={28} />
          <h3 className="mt-4 font-bold text-slate-800">Learning content</h3>
          <p className="mt-2 text-sm text-slate-500">
            Understand topographical maps and their essential components.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Clock className="text-teal-600" size={28} />
          <h3 className="mt-4 font-bold text-slate-800">Study at your pace</h3>
          <p className="mt-2 text-sm text-slate-500">
            Explore the learning materials at a comfortable pace.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Target className="text-purple-600" size={28} />
          <h3 className="mt-4 font-bold text-slate-800">Practical learning</h3>
          <p className="mt-2 text-sm text-slate-500">
            Build observation skills through practical map exercises.
          </p>
        </div>
      </section>

      {/* Learning objectives */}
      <section className="rounded-2xl border border-slate-200 bg-white p-7">
        <div className="flex items-center gap-3">
          <Compass className="text-blue-600" size={25} />
          <h2 className="text-xl font-bold text-slate-800">
            What you will learn
          </h2>
        </div>

        <div className="mt-6 space-y-4">
          {[
            "Understand the meaning of a topographical map.",
            "Identify the major components of a topographical map.",
            "Recognise conventional signs and symbols.",
            "Distinguish natural and human-made features.",
            "Observe and describe geographical information.",
          ].map((objective) => (
            <div key={objective} className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 shrink-0 text-green-600"
                size={19}
              />
              <p className="text-sm text-slate-600">{objective}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Module status */}
      <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <div className="flex items-center gap-3">
          <Map className="text-blue-700" size={22} />
          <div>
            <p className="font-semibold text-blue-900">
              Your learning journey starts here
            </p>
            <p className="mt-1 text-sm text-blue-700">
              Complete each learning section to build your map observation
              skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MapObservation;
