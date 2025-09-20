import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export function DarkModeDebug() {
  const { isDarkMode } = useTheme();

  return (
    <div className="fixed top-20 right-4 z-50 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-lg">
      <div className="text-sm">
        <div className="font-semibold text-gray-900 dark:text-white mb-2">Dark Mode Debug</div>
        <div className="space-y-1 text-gray-600 dark:text-gray-300">
          <div>Mode: {isDarkMode ? 'Dark' : 'Light'}</div>
          <div>Document Class: {document.documentElement.classList.contains('dark') ? 'dark' : 'light'}</div>
          <div>Theme: {isDarkMode ? '🌙' : '☀️'}</div>
        </div>
      </div>
    </div>
  );
}
