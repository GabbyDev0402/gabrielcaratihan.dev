import { PanelsTopLeft, Workflow, Globe, MessagesSquare } from "lucide-react";

const services = [
  {
    title: "Custom web portals",
    icon: PanelsTopLeft,
    text: "Give staff one place to manage records, track attendance or check inventory. Each person sees the tools they need for their role.",
  },
  {
    title: "Workflow automation",
    icon: Workflow,
    text: "Turn a form submission into an approval request, notify the right person and update a shared report without copying data between tools.",
  },
  {
    title: "Web development",
    icon: Globe,
    text: "Launch a mobile-friendly business website or improve an existing one with clearer service pages, inquiry forms and booking integrations.",
  },
  {
    title: "AI integration",
    icon: MessagesSquare,
    text: "Add AI to an existing tool to sort inquiries, summarize documents or draft replies. Your team reviews the output before it goes out.",
  },
];

export default function Services() {
  return (
    <section id="problems" className="bg-white py-16 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <p className="uppercase tracking-widest text-xs font-bold text-indigo-700">Services</p>
        <h2 className="mt-3 mb-9 text-3xl sm:text-4xl font-bold tracking-tight">What I can build for you</h2>
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, icon: Icon, text }) => (
            <article key={title} className="border-t border-indigo-200 pt-6">
              <Icon aria-hidden="true" className="text-indigo-600 size-7" />
              <h3 className="mt-4 mb-2 font-bold text-xl">{title}</h3>
              <p className="text-slate-600 leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
        <a href="#contact" className="inline-block mt-8 text-indigo-700 font-bold hover:underline">Discuss your project &rarr;</a>
      </div>
    </section>
  );
}
