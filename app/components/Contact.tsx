"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";

const email = "gabrielcaratihan.dev@gmail.com";
const linkedin = "https://www.linkedin.com/in/gabriel-caratihan/";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [meeting, setMeeting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = new FormData(event.currentTarget);
    const body = new URLSearchParams();
    fields.forEach((value, key) => body.set(key, String(value)));
    setStatus("sending");
    try {
      const result = await fetch("/inquiry.html", {
        method: "POST", body, headers: {"Content-Type":"application/x-www-form-urlencoded"},
        signal: AbortSignal.timeout(20000),
      });
      setStatus(result.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-white border-t border-slate-200 py-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-10">
        <div className="space-y-5">
          <p className="uppercase tracking-widest text-indigo-700 text-xs font-bold">Get in touch</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">What would you like to build?</h2>
          <p className="text-lg text-slate-600 leading-relaxed">Tell me what takes up your team’s time and what you want to change. I’ll reply by email with questions and a suggested next step.</p>
          <a className="block text-indigo-700 font-semibold break-all hover:underline" href={"mailto:" + email}>{email}</a>
          <a className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:underline" href={linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight size={17} /></a>
        </div>
        {status === "sent" ? (
          <div role="status" className="space-y-4 p-6 bg-indigo-50 rounded-2xl">
            <h3 className="text-xl font-bold">Thanks for getting in touch.</h3>
            <p>Your inquiry was submitted. {meeting && "I’ll confirm a time by email before we meet."}</p>
            <button className="underline" onClick={() => {setMeeting(false);setStatus("idle")}}>Send another inquiry</button>
          </div>
        ) : (
          <form name="project-inquiry" method="POST" action="/inquiry.html" onSubmit={submit} className="inquiry space-y-5">
            <input type="hidden" name="form-name" value="project-inquiry" />
            <input hidden name="bot-field" autoComplete="off" tabIndex={-1} />
            <div className="grid sm:grid-cols-2 gap-4">
              <label>Your name<input name="name" autoComplete="name" required maxLength={120} /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            </div>
            <label>Project details<textarea name="message" rows={5} required maxLength={4000} placeholder="What should the website or tool do? Who will use it?" /></label>
            <label className="flex items-center gap-2"><input type="checkbox" name="meeting" checked={meeting} onChange={e => setMeeting(e.target.checked)} value="Requested" /> Request an introductory call</label>
            {meeting && <label>Preferred times and time zone<input required name="availability" maxLength={200} placeholder="Tuesdays, 2–4 pm Manila time" /><small className="font-normal">We’ll agree on a time by email.</small></label>}
            {status === "error" && <p role="alert" className="text-red-800">I couldn’t confirm delivery. Please retry or <a className="underline" href={"mailto:" + email}>email me directly</a>.</p>}
            <button type="submit" disabled={status === "sending"} className="bg-indigo-600 text-white inline-flex gap-2 items-center rounded-xl px-6 py-3 font-semibold hover:bg-indigo-700 disabled:opacity-60"><Send size={18} /> {status === "sending" ? "Sending…" : "Send inquiry"}</button>
          </form>
        )}
      </div>
    </section>
  );
}
