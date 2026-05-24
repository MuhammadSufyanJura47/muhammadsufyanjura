"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { chatbotQuestions } from "@/data/portfolio";

const firstMessage = {
  from: "bot",
  text: "Hi, I am Sufyan's portfolio assistant. Choose a question below."
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([firstMessage]);
  const messagesRef = useRef(null);

  useEffect(() => {
    if (!open || !messagesRef.current) return;
    messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
  }, [messages, open]);

  const askQuestion = (item) => {
    setMessages((current) => [
      ...current,
      { from: "user", text: item.question },
      { from: "bot", text: item.answer }
    ]);
  };

  const resetChat = () => {
    setMessages([firstMessage]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open ? (
          <motion.aside
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="flex h-[min(80vh,38rem)] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-lg border border-sky-100 bg-white shadow-soft"
            aria-label="Portfolio chatbot"
          >
            <div className="flex shrink-0 items-center justify-between bg-gradient-to-r from-sky-600 to-cyan-500 px-4 py-4 text-white">
              <div>
                <p className="text-sm font-extrabold">Portfolio Chatbot</p>
                <p className="text-xs font-medium text-sky-50">Quick answers about my services and experience</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chatbot"
                className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-white hover:bg-white/25"
              >
                <X size={18} />
              </button>
            </div>

            <div ref={messagesRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-sky-50/60 p-4">
              {messages.map((message, index) => (
                <div
                  key={`${message.from}-${index}`}
                  className={`flex ${message.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-6 shadow-card ${
                      message.from === "user" ? "bg-sky-600 text-white" : "bg-white text-ink"
                    }`}
                  >
                    {message.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="shrink-0 border-t border-sky-100 bg-white p-4">
              <div className="grid max-h-40 gap-2 overflow-y-auto pr-1">
                {chatbotQuestions.map((item) => (
                  <button
                    key={item.question}
                    type="button"
                    onClick={() => askQuestion(item)}
                    className="focus-ring rounded-lg border border-sky-100 bg-white px-3 py-2 text-left text-sm font-semibold text-ink transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
                  >
                    {item.question}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={resetChat}
                className="focus-ring mt-3 w-full rounded-lg bg-sky-50 px-3 py-2 text-sm font-bold text-sky-700 transition hover:bg-cyan-50"
              >
                Reset Chat
              </button>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Hide chatbot" : "Show chatbot"}
        className="focus-ring inline-flex h-14 w-14 items-center justify-center rounded-lg bg-ink text-white shadow-soft transition hover:-translate-y-1 hover:bg-sky-700"
      >
        <MessageCircle size={24} />
      </button>
    </div>
  );
}
