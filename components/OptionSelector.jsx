"use client";

import { motion } from "framer-motion";

export default function OptionSelector({
  title,
  options,
  selected,
  onSelect,
  index = 0,
  theme = "light",
}) {
  const isDark = theme === "dark";

  return (
    <motion.section
      className={`rounded-3xl p-4 shadow-md ring-2 backdrop-blur ${
        isDark ? "bg-[#1a0a2e]/90 ring-purple-800/40" : "bg-white/90 ring-purple-100"
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.04 * index, duration: 0.28 }}
    >
      <div className="mb-3 flex items-center justify-between">
        <h3
          className={`text-sm font-bold tracking-wide ${
            isDark ? "text-purple-100" : "text-purple-700"
          }`}
        >
          {title}
        </h3>
        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
          isDark ? "bg-purple-900/60 text-purple-300" : "bg-purple-100 text-purple-500"
        }`}>
          {options.length} styles
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const active = selected === option.id;

          return (
            <motion.button
              key={option.id}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(option.id)}
              className={`group relative overflow-hidden rounded-2xl border-2 px-3 py-2 text-left transition-all ${
                active
                  ? isDark
                    ? "border-pink-500/80 bg-gradient-to-br from-purple-900/60 to-pink-900/40 shadow-md shadow-pink-900/30"
                    : "border-purple-400 bg-gradient-to-br from-purple-50 to-pink-50 shadow-md shadow-purple-100"
                  : isDark
                    ? "border-purple-800/60 bg-purple-900/30 hover:border-purple-600 hover:bg-purple-800/40"
                    : "border-purple-100 bg-white hover:border-purple-300 hover:bg-purple-50"
              }`}
              title={option.tooltip}
            >
              <span
                className="mb-2 block h-7 w-full rounded-lg ring-1 ring-white/30"
                style={{ background: option.swatch }}
                aria-hidden
              />
              <span
                className={`block truncate text-xs font-semibold ${
                  active
                    ? isDark ? "text-pink-200" : "text-purple-700"
                    : isDark ? "text-purple-200" : "text-purple-600"
                }`}
              >
                {option.label}
              </span>

              {active && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-pink-400" />
              )}

              <span className="pointer-events-none absolute -top-1 left-1/2 z-10 w-max -translate-x-1/2 -translate-y-full rounded-lg bg-purple-800 px-2 py-1 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                {option.tooltip}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.section>
  );
}
