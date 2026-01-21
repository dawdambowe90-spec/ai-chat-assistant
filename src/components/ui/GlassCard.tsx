import type { HTMLMotionProps } from "framer-motion";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  gradient?: boolean;
}

export const GlassCard = ({ className, children, gradient, ...props }: GlassCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "glass rounded-xl overflow-hidden",
        gradient && "bg-gradient-to-br from-primary/5 to-transparent",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
