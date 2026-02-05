import { useLocation } from "wouter";
import { motion } from "framer-motion";
import Mascot from "./Mascot";

export default function Header() {
  const [location] = useLocation();

  const isHome = location === "/";

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-40"
    >
      <div className="container py-4 flex items-center justify-between">
        {/* Logo with Mascot */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => (window.location.href = "/")}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10">
            <Mascot size="sm" animate={false} />
          </div>
          <span className="text-xl font-bold hidden sm:inline">ASTROBET</span>
        </motion.button>

        {/* Navigation */}
        {isHome && (
          <nav className="hidden md:flex items-center gap-8">
            <motion.a
              href="#product"
              whileHover={{ color: "#f97316" }}
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              Produto
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ color: "#f97316" }}
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              Contato
            </motion.a>
          </nav>
        )}

        {/* Right side spacer */}
        <div className="w-24" />
      </div>
    </motion.header>
  );
}
