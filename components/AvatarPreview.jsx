"use client";

import { motion } from "framer-motion";
import { FaceLayer } from "@/assets/face";
import { HairLayer } from "@/assets/hair";
import { EyesLayer } from "@/assets/eyes";
import { OutfitLayer } from "@/assets/outfit";
import { AccessoriesLayer } from "@/assets/accessories";

export default function AvatarPreview({
  avatar,
  avatarName,
  previewRef,
  isLoading,
  theme = "light",
  gender = "female",
}) {
  const isDark = theme === "dark";

  return (
    <motion.section
      initial={{ opacity: 0, x: -18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className={`relative overflow-hidden rounded-[2rem] p-5 shadow-2xl ring-2 ${
        isDark
          ? "bg-gradient-to-br from-[#1a0a2e] via-[#2d1b4e] to-[#1a0a2e] ring-purple-800/50"
          : "bg-gradient-to-br from-[#fdf4ff] via-[#fce7f3] to-[#ede9fe] ring-purple-200"
      }`}
    >
      <div className="pointer-events-none absolute -left-8 top-4 h-28 w-28 rounded-full bg-pink-300/40 blur-2xl" />
      <div className="pointer-events-none absolute -right-8 bottom-6 h-28 w-28 rounded-full bg-purple-300/50 blur-2xl" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-16 w-16 -translate-x-1/2 rounded-full bg-amber-200/40 blur-xl" />

      <div className="mb-4 text-center">
        <p
          className={`text-xs font-semibold uppercase tracking-[0.26em] ${
            isDark ? "text-purple-300" : "text-purple-500"
          }`}
        >
          ✨ Live Preview
        </p>
        <h2 className={`text-xl font-bold ${isDark ? "text-purple-100" : "text-purple-800"}`}>
          {avatarName ? avatarName : "Untitled Avatar"}
        </h2>
      </div>

      <motion.div
        ref={previewRef}
        layout
        className={`relative mx-auto h-[340px] w-[340px] max-w-full overflow-hidden rounded-[2rem] border-4 shadow-inner ${
          isDark
            ? "border-purple-700/60 bg-[radial-gradient(circle_at_20%_20%,#2d1b4e_0%,#1a0a2e_52%,#0f0a1e_100%)]"
            : "border-purple-200 bg-[radial-gradient(circle_at_20%_20%,#fdf4ff_0%,#fce7f3_48%,#ede9fe_100%)]"
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(236,72,153,0.25),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.25),transparent_40%)]" />

        <motion.svg
          key={avatar.outfit + gender}
          initial={{ opacity: 0.7, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 300 300"
          aria-label="Avatar outfit layer"
        >
          <OutfitLayer id={avatar.outfit} gender={gender} />
        </motion.svg>

        <motion.svg
          key={avatar.face + gender}
          initial={{ opacity: 0.7, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 300 300"
          aria-label="Avatar face layer"
        >
          <FaceLayer id={avatar.face} gender={gender} />
        </motion.svg>

        <motion.svg
          key={avatar.eyes + gender}
          initial={{ opacity: 0.7, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 300 300"
          aria-label="Avatar eyes layer"
        >
          <EyesLayer id={avatar.eyes} gender={gender} />
        </motion.svg>

        <motion.svg
          key={avatar.hair + gender}
          initial={{ opacity: 0.7, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 300 300"
          aria-label="Avatar hair layer"
        >
          <HairLayer id={avatar.hair} gender={gender} />
        </motion.svg>

        <motion.svg
          key={avatar.accessories + gender}
          initial={{ opacity: 0.7, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 300 300"
          aria-label="Avatar accessory layer"
        >
          <AccessoriesLayer id={avatar.accessories} gender={gender} />
        </motion.svg>

        {isLoading && (
          <div
            className={`absolute inset-0 grid place-items-center backdrop-blur-[2px] ${
              isDark ? "bg-[#0f0a1e]/60" : "bg-purple-50/60"
            }`}
          >
            <div className="h-11 w-11 animate-spin rounded-full border-4 border-pink-200 border-t-purple-500" />
          </div>
        )}
      </motion.div>
    </motion.section>
  );
}
