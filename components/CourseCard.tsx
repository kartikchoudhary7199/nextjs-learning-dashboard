"use client";

import { motion } from "framer-motion";

interface CourseCardProps {
  title: string;
  progress: number;
}

export default function CourseCard({
  title,
  progress,
}: CourseCardProps) {
  return (
    <motion.article
      whileHover={{
        scale: 1.02,
        y: -4,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 p-6"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-violet-500/0 to-cyan-500/0 opacity-0 transition-opacity duration-300 group-hover:opacity-20" />

      <div className="relative z-10">
        <h3 className="text-lg font-semibold text-white">
          {title}
        </h3>

        <p className="mt-4 text-zinc-400">
          {progress}% Complete
        </p>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
            className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
          />
        </div>
      </div>
    </motion.article>
  );
}