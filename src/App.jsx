import { lazy, Suspense } from "react";
import NormalPortfolio from "./modes/NormalPortfolio";
import ModeToggle from "./components/ModeToggle";
import useUIMode from "./hooks/useUIMode";

// Loaded on demand so normal-mode visitors don't download the FF7 assets.
const MateriaPortfolio = lazy(() => import("./modes/materia/MateriaPortfolio"));

function App() {
  const [mode, setMode] = useUIMode();

  return (
    <>
      {mode === "materia" ? (
        <Suspense fallback={<div className="materia-loading">Loading...</div>}>
          <MateriaPortfolio onModeChange={setMode} />
        </Suspense>
      ) : (
        <NormalPortfolio />
      )}
      <ModeToggle mode={mode} onModeChange={setMode} />
    </>
  );
}

export default App;
