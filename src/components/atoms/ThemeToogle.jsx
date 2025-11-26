import { useState, useEffect } from "react";

export default function ThemeToogle() {
    const [dark, setDark] = useState(
        localStorage.getItem("theme") === "dark"
    );

    useEffect(() => {
        if (dark) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [dark]);

    return (
        <button
            onClick={() => setDark(!dark)}
            className="px-4 py-2 bg-neutralDark text-white rounded-lg"
        >
            {dark? "☀️ Light" : "🌑 Dark"}
        </button>
    )
}