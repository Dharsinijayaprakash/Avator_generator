"use client";

import { motion } from "framer-motion";
import OptionSelector from "@/components/OptionSelector";

export default function CustomizerPanel({
  avatar,
  avatarName,
  setAvatarName,
  options,
  onSelectPart,
  onRandomize,
  onReset,
  onDownload,
  onSave,
  theme,
  onToggleTheme,
  saveMessage,
  gender,
  onToggleGender,
}) {
  const isDark = theme === "dark";

  return (
    <motion.section
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <div
        className={`rounded-[1.75rem] p-4 shadow-xl ring-2 backdrop-blur ${
          isDark ? "bg-[#1a0a2e]/90 ring-purple-800/50" : "bg-white/90 ring-purple-100"
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className={`text-lg font-bold ${isDark ? "text-purple-100" : "text-purple-800"}`}>
            🎨 Customizer Panel
          </h2>
          <button
            type="button"
            onClick={onToggleTheme}
            className={`rounded-full border-2 px-4 py-1.5 text-xs font-bold transition hover:-translate-y-0.5 ${
              isDark
                ? "border-purple-600 bg-purple-900/60 text-purple-200 hover:border-purple-400"
                : "border-purple-200 bg-purple-50 text-purple-700 hover:border-purple-400"
            }`}
            title="Toggle light or dark mode"
          >
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>
        </div>

        {/* Gender Toggle */}
        <div className="mb-4">
          <p className={`mb-2 text-xs font-bold uppercase tracking-[0.2em] ${
            isDark ? "text-purple-300" : "text-purple-500"
          }`}>
            Avatar Gender
          </p>
          <div className={`flex rounded-2xl p-1 ${
            isDark ? "bg-purple-900/50" : "bg-purple-100"
          }`}>
            <button
              type="button"
              onClick={() => gender !== "female" && onToggleGender()}
              className={`flex-1 rounded-xl py-2 text-sm font-bold transition-all ${
                gender === "female"
                  ? "bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-md"
                  : isDark ? "text-purple-300 hover:text-purple-100" : "text-purple-500 hover:text-purple-700"
              }`}
            >
              👩 Female
            </button>
            <button
              type="button"
              onClick={() => gender !== "male" && onToggleGender()}
              className={`flex-1 rounded-xl py-2 text-sm font-bold transition-all ${
                gender === "male"
                  ? "bg-gradient-to-r from-blue-400 to-indigo-400 text-white shadow-md"
                  : isDark ? "text-purple-300 hover:text-purple-100" : "text-purple-500 hover:text-purple-700"
              }`}
            >
              👨 Male
            </button>
          </div>
        </div>

        <label
          className={`mb-2 block text-xs font-bold uppercase tracking-[0.2em] ${
            isDark ? "text-purple-300" : "text-purple-500"
          }`}
        >
          📝 Name Your Avatar
        </label>
        <input
          type="text"
          value={avatarName}
          onChange={(event) => setAvatarName(event.target.value.slice(0, 24))}
          placeholder="Ex: Pixel Pals"
          className={`w-full rounded-xl border-2 px-3 py-2 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100 ${
            isDark
              ? "border-purple-700 bg-purple-900/40 text-purple-50 placeholder:text-purple-400"
              : "border-purple-200 bg-white text-purple-800 placeholder:text-purple-300"
          }`}
        />

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            onClick={onRandomize}
            className="rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-pink-200"
            title="Generate a random avatar"
          >
            🎲 Randomize
          </button>
          <button
            onClick={onReset}
            className={`rounded-xl border-2 px-4 py-2 text-sm font-bold transition hover:-translate-y-0.5 ${
              isDark
                ? "border-purple-700 bg-purple-900/40 text-purple-200"
                : "border-purple-200 bg-purple-50 text-purple-700"
            }`}
            title="Reset avatar to defaults"
          >
            🔄 Reset
          </button>
          <button
            onClick={onDownload}
            className="rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 px-4 py-2 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-amber-200"
            title="Download avatar as PNG"
          >
            ⬇️ Download PNG
          </button>
          <button
            onClick={onSave}
            className={`rounded-xl border-2 px-4 py-2 text-sm font-bold transition hover:-translate-y-0.5 ${
              isDark
                ? "border-pink-700 bg-pink-900/30 text-pink-200"
                : "border-pink-200 bg-pink-50 text-pink-700"
            }`}
            title="Save avatar in browser storage"
          >
            💾 Save
          </button>
        </div>

        <p className="mt-3 min-h-5 text-xs font-semibold text-pink-500">{saveMessage}</p>
      </div>

      <OptionSelector
        index={0}
        theme={theme}
        title="Face"
        options={options.face}
        selected={avatar.face}
        onSelect={(id) => onSelectPart("face", id)}
      />
      <OptionSelector
        index={1}
        theme={theme}
        title="Eyes"
        options={options.eyes}
        selected={avatar.eyes}
        onSelect={(id) => onSelectPart("eyes", id)}
      />
      <OptionSelector
        index={2}
        theme={theme}
        title="Hair"
        options={options.hair}
        selected={avatar.hair}
        onSelect={(id) => onSelectPart("hair", id)}
      />
      <OptionSelector
        index={3}
        theme={theme}
        title="Outfit"
        options={options.outfit}
        selected={avatar.outfit}
        onSelect={(id) => onSelectPart("outfit", id)}
      />
      <OptionSelector
        index={4}
        theme={theme}
        title="Accessories"
        options={options.accessories}
        selected={avatar.accessories}
        onSelect={(id) => onSelectPart("accessories", id)}
      />
    </motion.section>
  );
}
