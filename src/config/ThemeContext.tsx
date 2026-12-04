import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_THEME_CONFIG,
  mergeThemeConfig,
  readShopifyInjectedTheme,
  type PartialThemeConfig,
  type PlayStaplesThemeConfig,
} from './themeConfig';

const ThemeConfigContext = createContext<PlayStaplesThemeConfig>(DEFAULT_THEME_CONFIG);

export const ThemeConfigProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [config, setConfig] = useState<PlayStaplesThemeConfig>(() =>
    mergeThemeConfig(DEFAULT_THEME_CONFIG, readShopifyInjectedTheme()),
  );

  // Listen for Shopify Theme Editor live section reloads or custom config events
  useEffect(() => {
    const syncFromDom = () => {
      setConfig(mergeThemeConfig(DEFAULT_THEME_CONFIG, readShopifyInjectedTheme()));
    };

    const handleCustomUpdate = (e: Event) => {
      const detail = (e as CustomEvent<PartialThemeConfig>).detail;
      setConfig(mergeThemeConfig(DEFAULT_THEME_CONFIG, detail ?? readShopifyInjectedTheme()));
    };

    document.addEventListener('shopify:section:load', syncFromDom);
    document.addEventListener('shopify:section:select', syncFromDom);
    window.addEventListener('playstaples:theme-update', handleCustomUpdate);

    return () => {
      document.removeEventListener('shopify:section:load', syncFromDom);
      document.removeEventListener('shopify:section:select', syncFromDom);
      window.removeEventListener('playstaples:theme-update', handleCustomUpdate);
    };
  }, []);

  // Expose editable Shopify theme colors as CSS custom properties
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--ps-paper', config.colors.paper);
    root.style.setProperty('--ps-ink', config.colors.ink);
    root.style.setProperty('--ps-accent-yellow', config.colors.accentYellow);
    root.style.setProperty('--ps-accent-red', config.colors.accentRed);
    root.style.setProperty('--ps-muted-ink', config.colors.mutedInk);
  }, [config.colors]);

  return (
    <ThemeConfigContext.Provider value={config}>
      {children}
    </ThemeConfigContext.Provider>
  );
};

export function useThemeConfig(): PlayStaplesThemeConfig {
  return useContext(ThemeConfigContext);
}
