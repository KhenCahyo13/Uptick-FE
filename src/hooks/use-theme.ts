import { useCallback, useState } from 'react';

import { useIsomorphicLayoutEffect } from './use-isomorphic-layout-effect';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'uptick-theme';

const getInitialTheme = (): Theme => {
    if (typeof window === 'undefined') return 'light';

    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;

    const prefersDark = window.matchMedia?.(
        '(prefers-color-scheme: dark)'
    ).matches;
    return prefersDark ? 'dark' : 'light';
};

export function useTheme() {
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    const applyTheme = useCallback((nextTheme: Theme) => {
        const root = document.documentElement;
        root.classList.remove(nextTheme === 'dark' ? 'light' : 'dark');
        root.classList.add(nextTheme);
        root.style.colorScheme = nextTheme;
        window.localStorage.setItem(STORAGE_KEY, nextTheme);
    }, []);

    useIsomorphicLayoutEffect(() => {
        applyTheme(theme);
    }, [applyTheme, theme]);

    const toggleTheme = useCallback(() => {
        setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
    }, []);

    return { theme, setTheme, toggleTheme } as const;
}
