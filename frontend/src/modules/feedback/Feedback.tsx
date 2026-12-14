import { useState } from "react";
import {
  MessageSquare,
  Send,
  Star,
  BookOpen,
  TrendingUp,
  Lightbulb,
  CheckCircle2,
  Clock,
} from "lucide-react";

type FeedbackEntry = {
  id: number;
  subject: string;
  message: string;
  date: string;
  type: string;
};

export default function Feedback() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("Learning Question");
  const [rating, setRating] = useState(5);
  const [notice, setNotice] = useState("");

  const [entries, setEntries] = useState<FeedbackEntry[]>([
    {
      id: 1,
      subject: "Map Measurement",
      message:
        "Good progress with map scales. Continue practising distance conversion and always include the correct units.",
      date: "12 December 2026",
      type: "Teacher Feedback",
    },
    {
      id: 2,
      subject: "Map Interpretation",
      message:
        "You demonstrated a good understanding of drainage patterns and settlement distribution.",
      date: "10 December 2026",
      type: "Teacher Feedback",
    },
    {
      id: 3,
      subject: "Assessment Performance",
      message:
        "Your assessment performance is encouraging. Revise relief interpretation and continue practising geographical inference.",
      date: "8 December 2026",
      type: "Assessment Feedback",
    },
  ]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!subject.trim() || !message.trim()) {
      setNotice("Please complete both the subject and message fields.");
      return;
    }

    const newEntry: FeedbackEntry = {
      id: Date.now(),
      subject: subject.trim(),
      message: message.trim(),
      date: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      type,
    };

    setEntries((previous) => [newEntry, ...previous]);
    setSubject("");
    setMessage("");
    setType("Learning Question");
    setRating(5);
    setNotice("Your message has been added successfully.");
  };

  return (
    <div className="mx-auto max-w-7xl space-y-7 p-5 md:p-8">
      <div>
        <p className="text-sm font-semibold text-blue-600">
          Student Support Centre
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900 md:text-3xl">
          Feedback & Support
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Review learning feedback, understand your strengths, identify areas
          for improvement and communicate with your teachers.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Feedback Records
            </p>
            <MessageSquare className="text-blue-600" size={21} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {entries.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Available in this demonstration
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Learning Strengths
            </p>
            <TrendingUp className="text-emerald-600" size={21} />
          </div>
          <p className="mt-3 text-xl font-bold text-slate-900">Good Progress</p>
          <p className="mt-1 text-xs text-slate-500">
            Based on sample teacher feedback
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Learning Support
            </p>
            <Lightbulb className="text-amber-500" size={21} />
          </div>
          <p className="mt-3 text-xl font-bold text-slate-900">
            Keep Practising
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Consistency improves understanding
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <BookOpen size={22} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Learning Performance</h2>
              <p className="text-xs text-slate-500">
                Areas highlighted in sample feedback
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
                <CheckCircle2 size={17} className="text-emerald-600" />
                Strengths
              </div>
              <ul className="space-y-2 pl-7 text-sm text-slate-600">
                <li>Understanding conventional map symbols</li>
                <li>Recognising drainage patterns</li>
                <li>Identifying settlement distribution</li>
              </ul>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
                <TrendingUp size={17} className="text-amber-500" />
                Areas to Improve
              </div>
              <ul className="space-y-2 pl-7 text-sm text-slate-600">
                <li>Map scale and distance conversion</li>
                <li>Relief and slope interpretation</li>
                <li>Supporting geographical inferences with evidence</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <Send size={21} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Send a Message</h2>
              <p className="text-xs text-slate-500">
                Submit a question or learning-related feedback
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Message Category
              </label>
              <select
                value={type}
                onChange={(event) => setType(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option>Learning Question</option>
                <option>Course Feedback</option>
                <option>Technical Support</option>
                <option>General Enquiry</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Subject
              </label>
              <input
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="Enter your message subject"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Your Message
              </label>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={4}
                placeholder="Write your question or feedback here..."
                className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Rate Your Learning Experience
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} out of 5`}
                    className="rounded-md p-1"
                  >
                    <Star
                      size={23}
                      className={
                        value <= rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-300"
                      }
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs text-slate-500">{rating}/5</span>
              </div>
            </div>

            {notice && (
              <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                {notice}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Send size={17} />
              Submit Message
            </button>
          </form>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
            <Clock size={21} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">Feedback History</h2>
            <p className="text-xs text-slate-500">
              Previous feedback and submitted messages
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="rounded-xl border border-slate-100 bg-slate-50 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-slate-900">
                  {entry.subject}
                </h3>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                  {entry.type}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {entry.message}
              </p>
              <p className="mt-3 text-xs text-slate-400">{entry.date}</p>
            </div>
          ))}

          {entries.length === 0 && (
            <p className="py-8 text-center text-sm text-slate-500">
              No feedback records available yet.
            </p>
          )}
        </div>
      </section>

      <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <h3 className="font-semibold text-blue-900">
          Keep Learning. Keep Improving.
        </h3>
        <p className="mt-1 text-sm leading-6 text-blue-800">
          Feedback helps you understand your progress, identify learning gaps
          and become more confident in topographical map interpretation.
        </p>
      </div>

      <p className="text-center text-xs text-slate-400">
        Demonstration module — messages and feedback are currently stored only
        in this page's temporary state.
      </p>
    </div>
  );
}
