import { createContext, useContext, useEffect, useState, useRef } from 'react';

type Theme = 'light' | 'dark';

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
};

type ThemeProviderState = {
  theme: Theme;
  toggleTheme: (x: number, y: number) => void;
};

const ThemeProviderContext = createContext<ThemeProviderState | undefined>(undefined);

export function ThemeProvider({ children, defaultTheme = 'dark' }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const [isAnimating, setIsAnimating] = useState(false);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  const toggleTheme = (x: number, y: number) => {
    if (isAnimating) return;

    setIsAnimating(true);
    const newTheme = theme === 'light' ? 'dark' : 'light';
    const ripple = rippleRef.current;
    if (!ripple) return;

    // 🔹 Batas radius di mobile (maks 1000px)
    const maxRadius = Math.min(
      Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      ),
      500 // biar ga kebesaran di mobile
    );

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.width = `${maxRadius * 2}px`;
    ripple.style.height = `${maxRadius * 2}px`;
    ripple.style.background =
      newTheme === 'dark'
        ? 'rgba(20, 21, 27, 0.9)'
        : 'rgba(255, 255, 255, 0.9)';

    // Reset animasi
    ripple.classList.remove('ripple-animate');
    void ripple.offsetWidth;

    ripple.classList.add('ripple-animate');

    // 🕒 Ganti tema setelah sedikit delay
    setTimeout(() => {
      setTheme(newTheme);
      setTimeout(() => {
        ripple.classList.remove('ripple-animate');
        setIsAnimating(false);
      }, 700);
    }, 150);
  };

  return (
    <ThemeProviderContext.Provider value={{ theme, toggleTheme }}>
      {children}
      <div
        ref={rippleRef}
        className="fixed pointer-events-none z-[9999] rounded-full scale-0"
        style={{
          willChange: 'transform, opacity',
          transform: 'translate(-50%, -50%) scale(0)',
          transition: 'none',
        }}
      />
      <style>{`
        .ripple-animate {
          animation: rippleExpand 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes rippleExpand {
          from {
            transform: translate(-50%, -50%) scale(0.1);
            opacity: 1;
          }
          to {
            transform: translate(-50%, -50%) scale(5);
            opacity: 0;
          }
        }

        html, body {
          transition: background-color 0.5s ease, color 0.5s ease;
          will-change: background-color, color;
        }
      `}</style>
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
