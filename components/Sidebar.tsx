"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  BookOpen,
  User,
  BarChart3,
} from "lucide-react";

const items = [
  { id: "home", icon: Home },
  { id: "courses", icon: BookOpen },
  { id: "analytics", icon: BarChart3 },
  { id: "profile", icon: User },
];

export default function Sidebar() {
  const [active, setActive] = useState("home");

  return (
    <aside className="h-screen w-20 border-r border-zinc-800 bg-[#0D0D0F]">
      <nav className="flex h-full flex-col items-center gap-4 pt-8">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className="relative flex h-12 w-12 items-center justify-center"
            >
              {active === item.id && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-2xl bg-violet-500/20 border border-violet-500/20"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                />
              )}

              <Icon
                className={`relative z-10 ${
                  active === item.id
                    ? "text-violet-400"
                    : "text-zinc-500"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}