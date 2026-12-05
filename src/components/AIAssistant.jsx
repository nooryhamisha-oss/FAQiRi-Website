import { useState } from "react";
import {
  Send,
  Sparkles,
  Search,
  GitCompareArrows,
  ShoppingBag,
  Sun,
  Moon,
  Globe2,
} from "lucide-react";
import robotDark from "../assets/faqiri-robot-dark.png";
import robotLight from "../assets/faqiri-robot-light.png";
import "./AIAssistant.css";

export default function AIAssistant() {
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("en");
  const [message, setMessage] = useState("");

  const isDark = theme === "dark";
  const isDari = language === "fa";
  const robot = isDark ? robotDark : robotLight;

  const copy = isDari
    ? {
        title: "دستیار هوشمند FAQiRi",
        subtitle: "همراه هوشمند خرید شما",
        greeting: "سلام! چطور می‌توانم کمکتان کنم؟",
        description:
          "برای پیدا کردن محصول، مقایسه و راهنمایی خرید از من بپرسید.",
        search: "پیدا کردن محصول",
        compare: "مقایسه محصولات",
        orders: "راهنمایی سفارش",
        placeholder: "پیام خود را بنویسید...",
        note: "دستیار نمایشی؛ اتصال هوش مصنوعی بعداً فعال می‌شود.",
      }
    : {
        title: "FAQiRi AI Assistant",
        subtitle: "Your smart shopping companion",
        greeting: "Hello! How can I help you today?",
        description:
          "Ask me to discover products, compare options, or get shopping guidance.",
        search: "Find products",
        compare: "Compare products",
        orders: "Order help",
        placeholder: "Type your message...",
        note: "Preview interface — AI connection will be added later.",
      };

  const quickActions = [
    { label: copy.search, icon: Search },
    { label: copy.compare, icon: GitCompareArrows },
    { label: copy.orders, icon: ShoppingBag },
  ];

  function handleSubmit(event) {
    event.preventDefault();
    if (!message.trim()) return;
    // UI-only for now. Connect this handler to a secure backend later.
    setMessage("");
  }

  return (
    <section
      className="ai-assistant faqiri-container page"
      lang={isDari ? "fa" : "en"} dir={isDari ? "rtl" : "ltr"}
    >
        <div className="ai-assistant-panel mx-auto w-full max-w-2xl">
          <section
          data-theme={theme}
          className={`flex min-h-[min(690px,calc(100dvh-180px))] w-full flex-col overflow-hidden rounded-[26px] border shadow-2xl ${
            isDark
              ? "border-[#294238] bg-[#0B1714] text-[#F3F0E8]"
              : "border-[#dce6dc] bg-[#F5F2E9] text-[#17352B]"
          }`}
        >
          <header
            className={`flex items-center justify-between px-5 py-4 ${isDark ? "bg-[#12231E]" : "bg-[#EBF0E8]"}`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white/70">
                <img
                  src={robot}
                  alt="FAQiRi assistant robot"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold">{copy.title}</h2>
                <p
                  className={`truncate text-xs ${isDark ? "text-[#A7B5AD]" : "text-[#65766D]"}`}
                >
                  {copy.subtitle}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setLanguage(isDari ? "en" : "fa")}
                aria-label="Switch language"
                className="rounded-full p-2 hover:bg-black/5"
              >
                <Globe2 size={17} />
              </button>
              <button
                type="button"
                onClick={() => setTheme(isDark ? "light" : "dark")}
                aria-label="Switch theme"
                className="rounded-full p-2 hover:bg-black/5"
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-5 py-5">
            <div className="mb-4 flex justify-center">
              <img
                src={robot}
                alt="FAQiRi AI robot"
                className="h-40 w-40 object-contain drop-shadow-xl"
              />
            </div>
            <div
              className={`rounded-2xl p-4 ${isDari ? "rounded-tr-md" : "rounded-tl-md"} ${isDark ? "bg-[#1B3029]" : "bg-[#DFE9DF]"}`}
            >
              <div className="mb-2 flex items-center gap-2 text-sm font-bold">
                <Sparkles size={16} className="text-[#D98243]" />
                {copy.greeting}
              </div>
              <p
                className={`text-sm leading-6 ${isDark ? "text-[#A7B5AD]" : "text-[#65766D]"}`}
              >
                {copy.description}
              </p>
            </div>
            <div className="mt-5">
              <p
                className={`mb-3 text-xs font-semibold uppercase tracking-wider ${isDark ? "text-[#A7B5AD]" : "text-[#65766D]"}`}
              >
                {isDari ? "چطور کمک کنم؟" : "Quick actions"}
              </p>
              <div className="grid gap-2">
                {quickActions.map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setMessage(label)}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-start text-sm transition hover:-translate-y-0.5 ${isDark ? "border-[#294238] bg-[#12231E] hover:border-[#1E8A67]" : "border-[#dce6dc] bg-white/70 hover:border-[#176B50]"}`}
                  >
                    <Icon size={17} className="text-[#D98243]" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`border-t p-4 ${isDark ? "border-[#294238] bg-[#12231E]" : "border-[#dce6dc] bg-[#EBF0E8]"}`}
          >
            <form
              onSubmit={handleSubmit}
              className={`flex items-center gap-2 rounded-2xl border p-2 ${isDark ? "border-[#355347] bg-[#0B1714]" : "border-[#d5e0d5] bg-white"}`}
            >
              <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={copy.placeholder}
                className={`min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:opacity-60 ${isDark ? "text-[#F3F0E8]" : "text-[#17352B]"}`}
              />
              <button
                type="submit"
                aria-label="Send message"
                className="rounded-xl bg-[#176B50] p-3 text-white transition hover:bg-[#1E8A67]"
              >
                <Send size={16} />
              </button>
            </form>
            <p
              className={`mt-2 text-center text-[10px] ${isDark ? "text-[#A7B5AD]" : "text-[#65766D]"}`}
            >
              {copy.note}
            </p>
          </div>
          </section>
        </div>
    </section>
  );
}
