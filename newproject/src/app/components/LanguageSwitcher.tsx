import { useLocalization } from '../contexts/LocalizationContext';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLocalization();

  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value as 'en' | 'te' | 'hi' | 'ta')}
      className="h-8 rounded border border-gray-300 bg-white px-2 text-xs dark:border-gray-600 dark:bg-gray-900"
      aria-label="Select language"
    >
      <option value="en">English</option>
      <option value="te">Telugu</option>
      <option value="hi">Hindi</option>
      <option value="ta">Tamil</option>
    </select>
  );
}
