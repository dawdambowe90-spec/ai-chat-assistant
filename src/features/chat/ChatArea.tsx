import { Send, Mic } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";
import { useChat } from "../../hooks/useChat";
import { useState, type KeyboardEvent } from "react";
import { cn } from "../../lib/utils";

export const ChatArea = () => {
  const { messages, isLoading, sendMessage, scrollRef } = useChat();
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      sendMessage(input);
      setInput("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full relative z-10">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar space-y-6">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={scrollRef} className="h-4" />
      </div>

      {/* Input Area */}
      <div className="p-4 md:p-6 bg-gradient-to-t from-background via-background/80 to-transparent">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <div className="relative flex-1">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isListening ? "Listening..." : "Type your message..."}
              className={cn(
                "pr-12 py-3 h-12 bg-white/70 border-border focus:bg-white/90 backdrop-blur-md transition-all shadow-lg",
                isListening && "ring-2 ring-primary/20 border-primary"
              )}
              disabled={isLoading}
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsListening(!isListening)}
              className={cn(
                "absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 transition-colors",
                isListening ? "text-primary bg-primary/10 hover:bg-primary/20" : "text-muted-foreground hover:text-foreground"
              )}
              title={isListening ? "Stop listening" : "Dictate message"}
            >
              {isListening ? <Mic className="w-4 h-4 animate-pulse" /> : <Mic className="w-4 h-4" />}
            </Button>
          </div>
          
          <Button
            size="icon"
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="h-12 w-12 shrink-0 rounded-xl bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all active:scale-95"
          >
            <Send className="w-5 h-5 text-white" />
          </Button>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-3 font-medium opacity-50">
          Dawda AI can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
};
