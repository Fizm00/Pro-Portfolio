import React, { useState, useRef, useEffect } from "react";
import MIcon from "./MIcon";
import FadeUp from "./FadeUp";

interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
}

const SEED_MESSAGES: Message[] = [
  {
    id: "seed-1",
    sender: "assistant",
    text: "Hi! I'm Firza's virtual assistant. I can help you check his availability, learn about his technical stack, or help you contact him. What would you like to know?",
  },
  {
    id: "seed-2",
    sender: "user",
    text: "I want to know if he is currently available for freelance frontend developer roles.",
  },
  {
    id: "seed-3",
    sender: "assistant",
    text: "Yes! Firza is currently open for freelance projects, contract roles, and full-time inquiries. He specializes in React, TypeScript, and high-performance UI engineering.",
  },
];

const CANNED_RESPONSES = [
  "You can drop him an email directly at contact@fizm.dev and he will get back to you within 24 hours.",
  "He is based in Jakarta, Indonesia but works remotely with teams globally.",
  "His core tech stack includes React, Next.js, TypeScript, Tailwind CSS, Node.js, and Framer Motion.",
  "Let me know if you would like me to summarize his recent projects or experience!",
];

interface ChatPanelProps {
  initialScroll?: "top" | "bottom";
  animateMessagesIn?: boolean;
}

export default function ChatPanel({
  initialScroll = "top",
  animateMessagesIn = true,
}: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>(SEED_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [cannedIndex, setCannedIndex] = useState(0);

  // Initial scroll positioning
  useEffect(() => {
    if (scrollContainerRef.current) {
      if (initialScroll === "bottom") {
        scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
      } else {
        scrollContainerRef.current.scrollTop = 0;
      }
    }
  }, [initialScroll]);

  // Scroll to bottom on message update (only for new messages post-seed)
  useEffect(() => {
    if (messages.length > SEED_MESSAGES.length && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsgId = `user-${Date.now()}`;
    const newMsg: Message = {
      id: userMsgId,
      sender: "user",
      text: inputValue.trim(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputValue("");

    // Canned assistant reply
    setTimeout(() => {
      const assistantMsgId = `assistant-${Date.now()}`;
      const replyText = CANNED_RESPONSES[cannedIndex % CANNED_RESPONSES.length];
      setCannedIndex((prev) => prev + 1);

      setMessages((prev) => [
        ...prev,
        {
          id: assistantMsgId,
          sender: "assistant",
          text: replyText,
        },
      ]);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className="flex flex-col h-full rounded-2xl border border-white/10"
      style={{
        background: "rgba(8, 8, 10, 0.6)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
      }}
    >
      {/* Header Row */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
        <div className="flex items-center justify-center w-7 h-7 rounded-full bg-white/5 text-white/80 shrink-0">
          <MIcon name="auto_awesome" size={14} />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-medium text-white truncate">
            Fizm Chat Assistant
          </span>
          <span className="text-[11px] text-white/40 truncate">
            Online · Ask about my availability
          </span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto scrollbar-hide space-y-4 px-4 py-5"
      >
        {messages.map((msg, index) => {
          const isUser = msg.sender === "user";
          const bubble = (
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                isUser
                  ? "ml-auto bg-white/15 text-white/90 text-right"
                  : "bg-white/5 text-white/70 border border-white/5 text-left"
              }`}
            >
              {msg.text}
            </div>
          );

          if (animateMessagesIn && index < SEED_MESSAGES.length) {
            return (
              <FadeUp key={msg.id} delay={index * 0.12} y={16}>
                {bubble}
              </FadeUp>
            );
          }

          return <div key={msg.id}>{bubble}</div>;
        })}
      </div>

      {/* Input Row */}
      <div className="p-3 border-t border-white/5">
        <div className="liquid-glass rounded-2xl flex items-end gap-2 px-3 py-2">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about my skills or availability..."
            rows={1}
            className="flex-1 resize-none bg-transparent py-1.5 text-sm text-white placeholder-white/30 focus:outline-none min-h-[24px] max-h-[100px] scrollbar-hide"
          />
          <button
            onClick={handleSend}
            className="flex items-center justify-center bg-white text-black rounded-xl p-2 shrink-0 transition-transform duration-200 active:scale-95 hover:bg-white/90"
          >
            <MIcon name="arrow_upward" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
