import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { cn } from "../../lib/utils";
import { Sparkles } from "lucide-react";
import { GlassCard } from "../../components/ui/GlassCard";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn(
        "flex gap-4 max-w-3xl mx-auto w-full mb-8",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {!isUser && (
        <div className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-lg bg-secondary text-secondary-foreground"
        )}>
          <Sparkles className="w-5 h-5 text-primary animate-pulse" />
        </div>
      )}

      <GlassCard className={cn(
        "p-4 flex-1 min-w-0 shadow-sm border-0",
        isUser ? "bg-primary/10 border-primary/20" : "bg-white/60 border-border"
      )}>
        <div className="prose prose-sm max-w-none break-words leading-relaxed text-foreground">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>
        <div className={cn(
          "text-[10px] mt-2 opacity-50 font-medium uppercase tracking-wider text-muted-foreground",
          isUser ? "text-right" : "text-left"
        )}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </GlassCard>
    </motion.div>
  );
};
