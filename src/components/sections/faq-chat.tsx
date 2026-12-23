"use client";

import { ArrowUp, Mail, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Faq } from "@/data/faqs";
import { mailtoHref } from "@/lib/config";

type Message = { id: number; from: "us" | "you"; text: string; action?: { label: string; href: string } };

const HELLO: Message[] = [
  { id: 0, from: "us", text: "Hi, welcome to PixelWebers." },
  { id: 1, from: "us", text: "Ask about cost, timing, revisions or anything else. These replies are automatic; for a person, email us any time." },
];

/** Long answers arrive the way people text: a couple of sentences at a time. */
function bubbles(text: string) {
  const out: string[] = [];
  for (const s of text.match(/[^.!?]+[.!?]+/g) ?? [text]) {
    const last = out.length - 1;
    if (last >= 0 && out[last].length < 90) out[last] += s;
    else out.push(s.trim());
  }
  return out;
}

/** The FAQ whose keywords best match what was typed, or null when none do. */
function match(text: string, faqs: Faq[]) {
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  let best: Faq | null = null;
  let top = 0;
  for (const f of faqs) {
    const score = f.keywords.filter((k) => words.some((w) => w.startsWith(k))).length;
    if (score > top) [best, top] = [f, score];
  }
  return best;
}

/**
 * The FAQ as a chat app. Everything runs in the page: nothing typed here is sent anywhere, and a
 * question without a ready answer becomes a pre-written email instead of a made-up reply.
 */
export function FaqChat({ faqs, canEmail }: { faqs: Faq[]; canEmail: boolean }) {
  const [messages, setMessages] = useState<Message[]>(HELLO);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const nextId = useRef(HELLO.length);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  // Follow the conversation inside the window, never the page.
  useEffect(() => {
    if (messages.length > HELLO.length) log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, typing]);

  const say = (m: Omit<Message, "id">) => setMessages((all) => [...all, { ...m, id: nextId.current++ }]);

  function reply(parts: Omit<Message, "id" | "from">[]) {
    const quick = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTyping(true);
    let at = 0;
    parts.forEach((p, i) => {
      at += quick ? 0 : 750 + Math.min(500, p.text.length * 3);
      timers.current.push(
        window.setTimeout(() => {
          say({ from: "us", ...p });
          if (i === parts.length - 1) setTyping(false);
        }, at),
      );
    });
  }

  function answer(f: Faq) {
    const parts: Omit<Message, "id" | "from">[] = bubbles(f.answer).map((text) => ({ text }));
    // After a second question, one nudge towards a real conversation.
    if (asked.length === 1) {
      parts.push({ text: "Would you rather talk about your own project?", action: { label: "Start a project", href: "#contact" } });
    }
    setAsked((a) => (a.includes(f.question) ? a : [...a, f.question]));
    reply(parts);
  }

  function pick(f: Faq) {
    if (typing) return;
    say({ from: "you", text: f.question });
    answer(f);
  }

  function send(e: FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || typing) return;
    setDraft("");
    say({ from: "you", text });
    const found = match(text, faqs);
    if (found) return answer(found);
    if (/^(hi+|hello|hey|namaste|good (morning|afternoon|evening))\b/i.test(text)) {
      return reply([{ text: "Hello! What would you like to know?" }]);
    }
    if (/^(thanks|thank you|thx|ok|okay|great|cool)\b/i.test(text)) {
      return reply([{ text: "Any time. We're here when you're ready.", action: { label: "Start a project", href: "#contact" } }]);
    }
    const mail = canEmail ? mailtoHref("A question for PixelWebers", text) : null;
    reply([
      { text: "I don't have a ready answer for that one, and I'd rather not guess." },
      mail
        ? { text: "Send it to us and one of the two partners will reply.", action: { label: "Email this question", href: mail } }
        : { text: "Send it through the form and one of the two partners will reply.", action: { label: "Go to the form", href: "#contact" } },
    ]);
  }

  function restart() {
    clear();
    setTyping(false);
    setAsked([]);
    setMessages(HELLO);
  }

  return (
    <div className="chat" data-reveal="up">
      <div className="chat-list">
        <p className="t-label hidden px-5 pb-3 pt-6 text-fg-muted md:block" id="chat-questions">
          Questions people ask
        </p>
        <ul aria-labelledby="chat-questions">
          {faqs.map((f) => (
            <li key={f.question}>
              <button type="button" className="chat-pick" onClick={() => pick(f)} aria-disabled={typing} data-asked={asked.includes(f.question) || undefined}>
                <span className="block font-medium">{f.question}</span>
                <span className="chat-preview">{f.answer}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="chat-window">
        <div className="chat-head">
          <span className="chat-avatar" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-medium leading-tight">PixelWebers</p>
            <p className="text-[0.8125rem] text-fg-muted">{typing ? "typing…" : "Automatic answers, written by us"}</p>
          </div>
          <button type="button" onClick={restart} className="grid size-11 place-items-center rounded-full" aria-label="Start the chat again" disabled={messages.length === HELLO.length && !typing}>
            <RotateCcw className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div ref={log} className="chat-log" role="log" aria-label="Conversation" tabIndex={0}>
          <div className="mt-auto" />
          {messages.map((m, i) => (
            <div key={m.id} className="chat-msg" data-from={m.from} data-tail={messages[i + 1]?.from !== m.from || undefined}>
              <span className="sr-only">{m.from === "you" ? "You: " : "PixelWebers: "}</span>
              {m.text}
              {m.action ? (
                <a href={m.action.href} className="chat-action">
                  {m.action.href.startsWith("mailto:") ? <Mail className="size-4" strokeWidth={1.75} aria-hidden="true" /> : null}
                  {m.action.label}
                </a>
              ) : null}
            </div>
          ))}
          {typing ? (
            <div className="chat-msg chat-typing" data-from="us" data-tail aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          ) : null}
        </div>

        <form className="chat-compose" onSubmit={send}>
          <label htmlFor="chat-input" className="sr-only">
            Type your question
          </label>
          <input id="chat-input" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type your question…" autoComplete="off" maxLength={300} enterKeyHint="send" />
          <button type="submit" aria-label="Send" disabled={!draft.trim() || typing}>
            <ArrowUp className="size-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
