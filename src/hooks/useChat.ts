import { useState, useRef, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { geminiService } from "../lib/gemini";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const INITIAL_MESSAGE: Message = {
  id: "init-1",
  role: "assistant",
  content: "# DAWDA AI v2.0 READY 🚀\n\nI have been updated! The human icon is gone, the mic is added, and I am now powered by your Gemini API keys.\n\nHow can I help you, Dawda?",
  timestamp: new Date(),
};

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: uuidv4(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Format history for Gemini SDK
      // We exclude the very last message (v0_bash_agent_multi.py) because it's current message
      // and history shouldn't include it yet. 
      // Also INITIAL_MESSAGE is usually role 'assistant'.
      const history = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      const aiResponse = await geminiService.sendMessage(history, content);
      
      const aiMessage: Message = {
        id: uuidv4(),
        role: "assistant",
        content: aiResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMessage: Message = {
        id: uuidv4(),
        role: "assistant",
        content: "I encountered an error processing your request. Please check your connection or try again later.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    messages,
    isLoading,
    sendMessage,
    scrollRef,
  };
};
