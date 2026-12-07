import {
  BookOpen,
  Map,
  Ruler,
  Lightbulb,
  Compass,
  ClipboardCheck,
  MessageSquare,
  Settings,
  Construction,
} from 'lucide-react'

type WorkspacePageProps = {
  page: string
}

const pageDetails: Record<string, { description: string; icon: typeof Map }> = {
  'My Learning': {
    description: 'Access your lessons, learning pathway and study materials.',
    icon: BookOpen,
  },
  'Map Observation': {
    description: 'Learn to identify topographical map features, symbols and elements.',
    icon: Map,
  },
  'Map Measurement': {
    description: 'Practise measuring distance, area and calculating map scale.',
    icon: Ruler,
  },
  'Map Interpretation': {
    description: 'Explore relief, drainage, settlement patterns and geographical features.',
    icon: Lightbulb,
  },
  'Map Inference': {
    description: 'Develop the ability to draw geographical conclusions from map evidence.',
    icon: Compass,
  },
  'Assessments': {
    description: 'Access practical exercises, quizzes and learning assessments.',
    icon: ClipboardCheck,
  },
  'Feedback': {
    description: 'Review your learning feedback, corrections and performance.',
    icon: MessageSquare,
  },
  'Settings': {
    description: 'Manage your student account and application preferences.',
    icon: Settings,
  },
}

function WorkspacePage({ page }: WorkspacePageProps) {
  const details = pageDetails[page] ?? {
    description: 'Explore this section of your learning workspace.',
    icon: Construction,
  }

  const PageIcon = details.icon

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-600">
          Student workspace / {page}
        </p>
        <h2 className="mt-2 text-3xl font-bold text-slate-800">
          {page}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          {details.description}
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
        <div className="mx-auto flex max-w-lg flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
            <PageIcon size={38} />
          </div>

          <span className="mt-6 rounded-full bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-700">
            DEVELOPMENT IN PROGRESS
          </span>

          <h3 className="mt-5 text-xl font-bold text-slate-800">
            {page} workspace
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            This section has been connected to the TOPOMAP-LEARN navigation.
            Its learning activities and interactive features will be developed
            in the next development stages.
          </p>
        </div>
      </div>
    </section>
  )
}

export default WorkspacePage
