"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import AvatarPreview from "@/components/AvatarPreview";
import CustomizerPanel from "@/components/CustomizerPanel";
import { faceOptions } from "@/assets/face";
import { hairOptions } from "@/assets/hair";
import { eyesOptions } from "@/assets/eyes";
import { outfitOptions } from "@/assets/outfit";
import { accessoriesOptions } from "@/assets/accessories";
import { randomizeAvatar } from "@/utils/randomizeAvatar";
import { downloadAvatar } from "@/utils/downloadAvatar";

const STORAGE_KEY = "cartoon-avatar-generator-state";

const defaultAvatar = {
  face: "face-1",
  hair: "hair-1",
  eyes: "eyes-1",
  outfit: "outfit-1",
  accessories: "accessory-1",
};

export default function Home() {
  const previewRef = useRef(null);
  const [avatar, setAvatar] = useState(defaultAvatar);
  const [avatarName, setAvatarName] = useState("");
  const [theme, setTheme] = useState("light");
  const [gender, setGender] = useState("female");
  const [isHydrated, setIsHydrated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const options = useMemo(
    () => ({
      face: faceOptions,
      hair: hairOptions,
      eyes: eyesOptions,
      outfit: outfitOptions,
      accessories: accessoriesOptions,
    }),
    []
  );

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (parsed.avatar) setAvatar({ ...defaultAvatar, ...parsed.avatar });
        if (typeof parsed.avatarName === "string") setAvatarName(parsed.avatarName);
        if (parsed.theme === "light" || parsed.theme === "dark") setTheme(parsed.theme);
        if (parsed.gender === "male" || parsed.gender === "female") setGender(parsed.gender);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        avatar,
        avatarName,
        theme,
        gender,
      })
    );
  }, [avatar, avatarName, theme, gender, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;

    document.documentElement.setAttribute("data-theme", theme);
  }, [theme, isHydrated]);

  const updatePart = (part, value) => {
    setAvatar((previous) => ({
      ...previous,
      [part]: value,
    }));
  };

  const handleRandomize = () => {
    setIsLoading(true);
    window.setTimeout(() => {
      setAvatar(randomizeAvatar(options));
      setIsLoading(false);
    }, 450);
  };

  const handleDownload = async () => {
    await downloadAvatar(previewRef.current, avatarName || "cartoon-avatar");
  };

  const handleReset = () => {
    setAvatar(defaultAvatar);
    setAvatarName("");
    setTheme("light");
    setGender("female");
    setSaveMessage("Reset complete.");
    window.setTimeout(() => setSaveMessage(""), 1800);
  };

  const handleSave = () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        avatar,
        avatarName,
        theme,
        gender,
      })
    );

    setSaveMessage("Avatar saved to browser storage.");
    window.setTimeout(() => setSaveMessage(""), 1800);
  };

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  if (!isHydrated) {
    return (
      <main className="grid min-h-screen place-items-center bg-gradient-to-br from-[#fdf4ff] via-[#fce7f3] to-[#ede9fe] p-6">
        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-purple-700 shadow-md ring-2 ring-purple-100">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-pink-200 border-t-purple-500" />
          Loading your studio ✨
        </div>
      </main>
    );
  }

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${
        theme === "light"
          ? "bg-gradient-to-br from-[#fdf4ff] via-[#fce7f3] to-[#ede9fe]"
          : "bg-gradient-to-br from-[#0f0a1e] via-[#1a0a2e] to-[#0f0a1e]"
      }`}
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <p
            className={`text-xs font-semibold uppercase tracking-[0.32em] ${
              theme === "light" ? "text-purple-400" : "text-purple-300"
            }`}
          >
            🎨 Cartoon Studio
          </p>
          <h1
            className={`mt-2 text-4xl font-bold sm:text-5xl ${
              theme === "light"
                ? "bg-gradient-to-r from-purple-600 via-pink-500 to-amber-400 bg-clip-text text-transparent"
                : "bg-gradient-to-r from-purple-300 via-pink-300 to-amber-300 bg-clip-text text-transparent"
            }`}
          >
            Cartoon Avatar Generator
          </h1>
          <p
            className={`mx-auto mt-2 max-w-2xl text-sm sm:text-base ${
              theme === "light" ? "text-purple-700/70" : "text-purple-200/70"
            }`}
          >
            Mix and match face, eyes, hair, outfits, and accessories to design your perfect cartoon character.
          </p>
        </motion.header>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <AvatarPreview
            avatar={avatar}
            avatarName={avatarName}
            previewRef={previewRef}
            isLoading={isLoading}
            theme={theme}
            gender={gender}
          />

          <CustomizerPanel
            avatar={avatar}
            avatarName={avatarName}
            setAvatarName={setAvatarName}
            options={options}
            onSelectPart={updatePart}
            onRandomize={handleRandomize}
            onReset={handleReset}
            onDownload={handleDownload}
            onSave={handleSave}
            theme={theme}
            onToggleTheme={toggleTheme}
            saveMessage={saveMessage}
            gender={gender}
            onToggleGender={() => setGender((g) => (g === "female" ? "male" : "female"))}
          />
        </div>
      </div>
    </main>
  );
}
