import { useState } from 'react';
import { APP_SCREENS, type AppScreen } from '../config/release';
import { PhoneFrame } from './PhoneFrame';

export function InteractiveShowcase() {
  const [activeId, setActiveId] = useState<AppScreen['id']>('home');
  const activeScreen = APP_SCREENS.find((s) => s.id === activeId) ?? APP_SCREENS[0];

  return (
    <div className="flex flex-col items-center">
      {/* Interactive screen switcher */}
      <div
        className="mb-6 inline-flex items-center gap-1 rounded-full bg-white/70 p-1 ring-1 ring-black/8 backdrop-blur-md dark:bg-white/[0.08] dark:ring-white/[0.12]"
        role="tablist"
        aria-label="Preview ES27 app screens"
      >
        {APP_SCREENS.map((screen) => {
          const isActive = screen.id === activeId;
          return (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(screen.id)}
              className={`min-h-[38px] cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] dark:focus-visible:outline-white ${
                isActive
                  ? 'bg-[#060606] text-white dark:bg-white dark:text-[#060606]'
                  : 'text-[#272727] hover:bg-black/5 hover:text-[#060606] dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white'
              }`}
            >
              {screen.label}
            </button>
          );
        })}
      </div>

      {/* Layered realistic phone preview stage */}
      <div className="relative flex w-full max-w-[420px] items-center justify-center py-2">
        {/* Background flanking screen hints on larger viewports */}
        <div
          className="pointer-events-none absolute left-0 top-10 hidden w-[195px] -rotate-6 opacity-80 transition-transform duration-200 sm:block dark:opacity-70"
          aria-hidden="true"
        >
          <PhoneFrame
            src={APP_SCREENS[activeId === 'editor' ? 2 : 1].src}
            alt=""
          />
        </div>
        <div
          className="pointer-events-none absolute right-0 top-14 hidden w-[195px] rotate-6 opacity-75 transition-transform duration-200 sm:block dark:opacity-65"
          aria-hidden="true"
        >
          <PhoneFrame
            src={APP_SCREENS[activeId === 'terminal' ? 0 : 2].src}
            alt=""
          />
        </div>

        {/* Active focal device */}
        <div className="relative z-10 w-[264px] sm:w-[278px]">
          <div
            key={activeScreen.id}
            className="transition-all duration-200 ease-out"
          >
            <PhoneFrame
              src={activeScreen.src}
              alt={activeScreen.alt}
              priority
            />
          </div>
        </div>
      </div>

      <p className="mt-5 max-w-[340px] text-center text-sm leading-relaxed text-[#383838] dark:text-white/75">
        {activeScreen.caption}
      </p>
    </div>
  );
}
