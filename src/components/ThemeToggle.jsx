import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ className = '' }) {
  const { isDay, toggleMode } = useTheme();
  const nextLabel = isDay ? 'Switch to night mode' : 'Switch to day mode';

  return (
    <button
      type="button"
      className={`mode-icon-btn${className ? ` ${className}` : ''}`}
      onClick={toggleMode}
      aria-label={nextLabel}
      title={nextLabel}
    >
      {isDay ? (
        <Moon size={14} strokeWidth={2.2} aria-hidden="true" />
      ) : (
        <Sun size={14} strokeWidth={2.2} aria-hidden="true" />
      )}
    </button>
  );
}
