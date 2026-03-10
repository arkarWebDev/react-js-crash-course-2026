import { useRef } from "react";
import { useTheme } from "../context/ThemeContext";

export function RefHook() {
  const inputRef = useRef<HTMLInputElement>(null);
  const { theme } = useTheme();

  const handleButtonClick = () => {
    inputRef.current?.focus();
    inputRef.current?.select();
  };

  return (
    <div>
      {theme}
      <input ref={inputRef} type="text" placeholder="Search..." />
      <button onClick={handleButtonClick}>Focus Input</button>
    </div>
  );
}
