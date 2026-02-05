import Mascot from "./Mascot";
import { motion } from "framer-motion";

interface HeroMascotProps {
  title: string;
  subtitle: string;
  showMascot?: boolean;
}

export default function HeroMascot({
  title,
  subtitle,
  showMascot = true,
}: HeroMascotProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-background via-background to-[#1a0f3d] z-0" />

      {/* Decorative elements */}
      <div className="absolute top-10 left-5 w-40 h-40 border-2 border-primary/10 rotate-45 rounded-3xl" />
      <div className="absolute bottom-20 right-10 w-32 h-32 border-2 border-accent/10 -rotate-12 rounded-2xl" />

      <div className="relative z-10 container text-center px-6 py-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[clamp(2rem,4vw,3.5rem)] font-bold mb-4"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12"
        >
          {subtitle}
        </motion.p>

        {showMascot && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <Mascot size="xl" animate={true} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
