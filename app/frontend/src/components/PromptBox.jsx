import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { registerPath, MAX_PROMPT_LENGTH } from '../lib/links';
import { trackEvent } from '../lib/analytics';
import { useI18n } from '../lib/i18n';

export default function PromptBox({ id, initialValue = '', showSuggestions = false, dark = false }) {
  const { locale, t } = useI18n();
  const [value, setValue] = useState(initialValue);
  const navigate = useNavigate();

  const submit = (event) => {
    event.preventDefault();
    trackEvent('prompt_submit', { source: id, length: value.trim().length });
    navigate(registerPath(value, locale));
  };

  return (
    <div className="w-full">
      <form
        onSubmit={submit}
        className={`relative rounded-3xl border p-3 text-left shadow-[0_20px_60px_-30px_rgba(66,103,255,0.45)] soft-focus-within ${
          dark ? 'border-white/15 bg-white/5' : 'border-ink-900/10 bg-surface'
        }`}
      >
        <label htmlFor={id} className="sr-only">
          {t.prompt.label}
        </label>
        <textarea
          id={id}
          value={value}
          maxLength={MAX_PROMPT_LENGTH}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) submit(event);
          }}
          rows={3}
          placeholder={t.hero.placeholder}
          className={`block w-full resize-none bg-transparent px-2 py-1 text-base leading-relaxed outline-none placeholder:text-ink-300 ${
            dark ? 'text-white' : 'text-ink-900'
          }`}
        />
        <div className="mt-2 flex items-center justify-between gap-3 px-1">
          <span className={`hidden text-xs sm:inline ${dark ? 'text-white/50' : 'text-ink-500'}`}>{t.prompt.hint}</span>
          <button type="submit" className="btn-brand ml-auto px-4" aria-label={t.prompt.submitAria}>
            {t.prompt.submit}
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
      {showSuggestions && (
        <ul className="mt-4 flex flex-wrap justify-center gap-2" aria-label={t.prompt.suggestionsLabel}>
          {t.hero.suggestions.map((text) => (
            <li key={text}>
              <button
                type="button"
                onClick={() => setValue(text)}
                className="rounded-full border border-ink-900/10 bg-surface px-3 py-1.5 text-xs text-ink-700 transition hover:border-brand-500 hover:text-brand-600 sm:text-sm"
              >
                {text}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
