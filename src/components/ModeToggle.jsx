const OPTIONS = [
  { value: "normal", label: "Normal" },
  { value: "materia", label: "Materia" },
];

export default function ModeToggle({ mode, onModeChange }) {
  const isMateria = mode === "materia";

  return (
    <div
      role="radiogroup"
      aria-label="UI mode"
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 md:left-auto md:right-4 md:translate-x-0 z-[100] flex gap-1 p-1 rounded-full text-sm shadow-lg ${
        isMateria
          ? "bg-[#000050] border-2 border-[#eceef2] text-[#f0f0f4]"
          : "bg-white border border-gray-200 text-[#212529]"
      }`}
    >
      <span className="self-center pl-3 pr-1 text-xs opacity-70 hidden sm:inline">
        UI
      </span>
      {OPTIONS.map((option) => {
        const selected = option.value === mode;
        return (
          <button
            key={option.value}
            role="radio"
            aria-checked={selected}
            onClick={() => onModeChange(option.value)}
            className={`px-3 py-1 rounded-full font-semibold transition-colors ${
              selected
                ? isMateria
                  ? "bg-[#0000b0] text-[#f0e442]"
                  : "bg-orange1 text-white"
                : "opacity-70 hover:opacity-100"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
