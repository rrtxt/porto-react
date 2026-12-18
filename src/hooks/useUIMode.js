import { useCallback, useEffect, useState } from "react";

export const UI_MODES = ["normal", "materia"];
const STORAGE_KEY = "porto-ui-mode";

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // storage can be unavailable (private mode); the mode just won't persist
  }
}

// A `?ui=materia` link wins over the saved choice so the mode can be shared.
function initialMode() {
  const fromUrl = new URLSearchParams(window.location.search).get("ui");
  if (UI_MODES.includes(fromUrl)) return fromUrl;
  const saved = readStorage(STORAGE_KEY);
  return UI_MODES.includes(saved) ? saved : "normal";
}

export default function useUIMode() {
  const [mode, setModeState] = useState(initialMode);

  useEffect(() => {
    document.documentElement.dataset.uiMode = mode;
    writeStorage(STORAGE_KEY, mode);
  }, [mode]);

  const setMode = useCallback((next) => {
    setModeState(next);
    window.scrollTo({ top: 0 });
  }, []);

  return [mode, setMode];
}

export { readStorage, writeStorage };
