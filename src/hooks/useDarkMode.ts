"use client";

import { useEffect, useState } from "react";

type ThemeMode = "dark" | "light" | "system";

const STORAGE_KEY = "theme";

const getSystemIsDark = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches;

const applyThemeClass = (shouldBeDark: boolean) => {
    const root = document.documentElement;
    if (shouldBeDark) root.classList.add("dark");
    else root.classList.remove("dark");
};

const useDarkMode = () => {
    const [theme, setTheme] = useState<ThemeMode>("system");
    const [isDark, setIsDark] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
        const initial: ThemeMode =
            saved === "dark" || saved === "light" || saved === "system"
                ? saved
                : "system";

        setTheme(initial);
        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready) return;

        const shouldBeDark =
            theme === "system" ? getSystemIsDark() : theme === "dark";

        setIsDark(shouldBeDark);
        applyThemeClass(shouldBeDark);
        localStorage.setItem(STORAGE_KEY, theme);
    }, [theme, ready]);

    useEffect(() => {
        if (!ready || theme !== "system") return;

        const mq = window.matchMedia("(prefers-color-scheme: dark)");

        const onChange = () => {
            const darkNow = mq.matches;
            setIsDark(darkNow);
            applyThemeClass(darkNow);
        };

        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, [theme, ready]);

    const setDarkMode = () => setTheme("dark");
    const setLightMode = () => setTheme("light");
    const setSystemMode = () => setTheme("system");

    const toggleDarkMode = () => {
        if (theme === "dark") setTheme("light");
        else if (theme === "light") setTheme("dark");
        else setTheme(getSystemIsDark() ? "light" : "dark");
    };

    return {
        isDark,
        theme,
        ready,
        setDarkMode,
        setLightMode,
        setSystemMode,
        toggleDarkMode,
    };
};

export default useDarkMode;