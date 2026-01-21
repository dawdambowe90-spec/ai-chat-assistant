import { Plus, MessageSquare, Settings, LogOut, PanelLeftClose } from "lucide-react";
import { Button } from "../ui/Button";
import { cn } from "../../lib/utils";
import { GlassCard } from "../ui/GlassCard";

interface SidebarProps {
  className?: string; // Add className prop
  onToggle?: () => void; // Add onToggle prop
}

export const Sidebar = ({ className, onToggle }: SidebarProps) => { 
  return (
    <GlassCard className={cn("h-full flex flex-col p-4 border-r border-border rounded-none", className)}> 
      <div className="mb-8 px-2 pt-2">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shadow-[0_0_15px_rgba(14,165,233,0.3)]">
              <div className="w-4 h-4 bg-primary rounded-full animate-pulse-slow" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">Dawda AI</span>
          </div>
          {onToggle && (
            <Button variant="ghost" size="icon" onClick={onToggle} className="h-8 w-8 text-muted-foreground hover:text-foreground md:flex hidden">
              <PanelLeftClose className="w-4 h-4" />
            </Button>
          )}
        </div>
        
        <Button className="w-full justify-start gap-2 shadow-lg shadow-primary/20" size="md">
          <Plus className="w-4 h-4" />
          New Chat
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0 space-y-2 pr-2 custom-scrollbar">
        <p className="text-xs font-medium text-muted-foreground px-4 py-2 uppercase tracking-widest">
          Recent
        </p>
        {[1, 2, 3].map((i) => (
          <button
            key={i}
            className="w-full text-left px-4 py-3 rounded-lg text-sm text-muted-foreground hover:bg-primary/5 hover:text-primary hover:shadow-sm transition-all duration-200 truncate group flex items-center gap-3"
          >
            <MessageSquare className="w-4 h-4 opacity-50 group-hover:opacity-100" />
            <span className="truncate">Conversation {i} with AI...</span>
          </button>
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-border space-y-2">
        <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-primary/5" size="sm">
          <Settings className="w-4 h-4" />
          Settings
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50" size="sm">
          <LogOut className="w-4 h-4" />
          Log out
        </Button>
      </div>
    </GlassCard>
  );
};
