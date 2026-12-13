"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { studies, type CaseStudy } from "./studies";

const asset = (id: string) => "/images/showcase/" + id + ".webp";

function CaseDialog({study, close}: { study: CaseStudy; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const start = useRef<[number,number] | null>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const steps = study.steps;
  const current = steps[index];

  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);

  function advance(delta: number) {
    setZoom(false);
    setIndex(i => (i + steps.length + delta) % steps.length);
  }

  return (
    <dialog ref={dialog} className="case-dialog" aria-labelledby="case-heading"
      onClick={e => { if (e.target === dialog.current) close(); }}
      onCancel={e => { if (e.target === dialog.current) {e.preventDefault();close();} }}>
      <div>
        <header className="sticky top-0 z-10 bg-white border-b border-slate-200 px-5 py-3 flex items-center justify-between gap-3">
          <h2 id="case-heading" className="font-bold text-lg">{study.title}</h2>
          <button className="case-icon" aria-label="Close case study" onClick={close}><X /></button>
        </header>
        <div className="p-5 sm:p-9 space-y-9">
          <div className="space-y-3">
            <p className="text-xs text-indigo-700 font-bold tracking-widest uppercase">The challenge</p>
            <p className="text-slate-600 leading-relaxed">{study.problem}</p>
            <p className="font-medium leading-relaxed">{study.result}</p>
          </div>
          {steps.map((step,i) => (
            <section key={step.image} className="space-y-3">
              <h3 className="font-bold text-xl sm:text-2xl tracking-tight">
                <span className="text-indigo-600 mr-3">0{i+1}</span>{step.title}
              </h3>
              <p className="text-slate-700 leading-relaxed">{step.body}</p>
              {step.image === "attendance" && <img src={asset("roll-controls")} alt="Roll call options: Present, Late, Excused and Absent" className="max-w-full rounded-lg" width={365} height={52} />}
              <figure>
                <button type="button" aria-label={"Enlarge screenshot: " + step.title}
                  className="w-full block relative rounded-xl overflow-hidden border border-slate-200 hover:border-indigo-500 cursor-zoom-in"
                  onClick={() => {setIndex(i);setZoom(false);viewer.current?.showModal();}}>
                  <img src={asset(step.image)} alt={step.title} className="w-full" loading={i === 0 ? "eager" : "lazy"} decoding="async" />
                  <span className="absolute right-1 bottom-1 rounded-lg p-2 bg-slate-950/80 text-white"><Maximize2 size={16}/></span>
                </button>
                <figcaption className="mt-2 text-sm text-slate-600">{step.caption}</figcaption>
              </figure>
            </section>
          ))}
          <div className="border-t border-slate-200 pt-5 flex flex-wrap gap-2">
            {study.stack.map(item=><span className="text-xs font-semibold bg-slate-100 rounded-full px-3 py-1.5" key={item}>{item}</span>)}
          </div>
          <div className="flex gap-5 items-center flex-wrap text-sm font-bold text-indigo-700">
            <a href={study.live} target="_blank" rel="noopener noreferrer">Visit portal ↗</a>
            <a href={study.source} target="_blank" rel="noopener noreferrer">Source code ↗</a>
            {study.video && <a href={study.video} target="_blank" rel="noopener noreferrer">Watch walkthrough ↗</a>}
            <a className="bg-indigo-600 text-white rounded-xl px-4 py-3 sm:ml-auto" href="#contact" onClick={close}>Discuss a similar project</a>
          </div>
        </div>
      </div>
      <dialog ref={viewer} className="viewer" aria-label="Screenshot viewer"
        onKeyDown={e=>{if(e.key==="ArrowLeft")advance(-1);if(e.key==="ArrowRight")advance(1);}}>
        <div className="viewer-layout">
          <div className="flex justify-between items-center gap-3">
            <p className="font-semibold" aria-live="polite">{index+1} / {steps.length} · {current.title}</p>
            <button className="case-icon" aria-label="Close screenshot" onClick={()=>viewer.current?.close()}><X/></button>
          </div>
          <div key={current.image} className={"viewer-image" + (zoom ? " enlarged" : "")}
            onTouchStart={e=>{const t=e.touches[0];start.current=e.touches.length===1?[t.clientX,t.clientY]:null;}}
            onTouchEnd={e=>{if(zoom || !start.current)return;const t=e.changedTouches[0],dx=t.clientX-start.current[0],dy=t.clientY-start.current[1];start.current=null;if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy))advance(dx<0?1:-1);}}>
            <img alt={current.title} src={asset(current.image)} />
          </div>
          <p className="text-sm text-slate-200">{current.caption}</p>
          <div className="flex items-center justify-center gap-5">
            <button className="case-icon" aria-label="Previous screenshot" onClick={()=>advance(-1)}><ChevronLeft /></button>
            <button className="min-w-24 py-3 font-medium" aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom ? "Fit to screen" : "Zoom in"}</button>
            <button className="case-icon" aria-label="Next screenshot" onClick={()=>advance(1)}><ChevronRight /></button>
          </div>
        </div>
      </dialog>
    </dialog>
  );
}

export default function Projects() {
  const [active,setActive] = useState<CaseStudy | null>(null);
  return (
    <section id="projects" className="py-12 bg-slate-100/70 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-9">
        <div className="text-center space-y-3">
          <p className="text-xs font-bold tracking-widest text-indigo-700 uppercase">Selected work</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Three portals for Washington School</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {studies.map(study=>(
            <article key={study.id} className="flex flex-col rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
              <button onClick={()=>setActive(study)} aria-label={"Preview "+study.title}>
                <img src={asset(study.cover+"-thumb")} width="720" height="405" loading="lazy" alt="" className="w-full border-b border-slate-200"/>
              </button>
              <div className="p-6 flex flex-col flex-1 gap-3">
                <p className="uppercase tracking-wider text-xs text-indigo-700 font-semibold">{study.category}</p>
                <h3 className="font-bold text-xl">{study.title}</h3>
                <p className="text-slate-600 leading-relaxed">{study.description}</p>
                <button onClick={()=>setActive(study)} aria-label={"Read case study: "+study.title}
                  className="mt-auto pt-3 inline-flex items-center gap-2 text-indigo-700 hover:underline font-bold">Read case study <ArrowRight size={17}/></button>
                {study.video && <a className="text-sm text-indigo-700 hover:underline" href={study.video} target="_blank" rel="noopener noreferrer">Watch walkthrough ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
      {active && <CaseDialog study={active} close={()=>setActive(null)} />}
    </section>
  );
}
