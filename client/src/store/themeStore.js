import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useThemeStore = create(
    persist(
        (set, get) => ({
            theme: 'dark',

            toggleTheme: () => {
                const newTheme = get().theme === 'dark' ? 'light' : 'dark';
                document.documentElement.setAttribute('data-theme', newTheme);
                set({ theme: newTheme });
            },

            initTheme: () => {
                const { theme } = get();
                document.documentElement.setAttribute('data-theme', theme);
            }
        }),
        {
            name: 'theme-storage'
        }
    )
);
