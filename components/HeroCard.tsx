"use client";

import { motion } from "framer-motion";

export default function HeroCard() {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
      className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/80 p-8"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-cyan-500/5 to-transparent" />

      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="absolute -bottom-20 left-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-bold tracking-tight"
        >
          Welcome Back, Kartik 👋
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-3 text-lg text-zinc-400"
        >
          Ready to continue your learning journey?
        </motion.p>

        <motion.div
          initial={{
            scale: 0.8,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            delay: 0.6,
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-5 py-2 text-sm font-medium"
        >
          🔥 15 Day Learning Streak
        </motion.div>
      </div>
    </motion.article>
  );
}