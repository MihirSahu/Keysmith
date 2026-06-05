import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { PropsWithChildren } from "react";

type ThemeMode = "dark" | "system" | "light";

interface AppPreferencesContextValue {
  advancedMode: boolean;
  commandPaletteOpen: boolean;
  selectedSerial?: string;
  theme: ThemeMode;
  setAdvancedMode: (enabled: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setSelectedSerial: (serial?: string) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleCommandPalette: () => void;
}

const AppPreferencesContext = createContext<AppPreferencesContextValue | undefined>(undefined);

export function AppPreferencesProvider({ children }: PropsWithChildren) {
  const [advancedMode, setAdvancedMode] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [selectedSerial, setSelectedSerial] = useState<string | undefined>();
  const [theme, setTheme] = useState<ThemeMode>("dark");

  const toggleCommandPalette = useCallback(() => {
    setCommandPaletteOpen((open) => !open);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        toggleCommandPalette();
      }
      if (event.key === "Escape") {
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleCommandPalette]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({
      advancedMode,
      commandPaletteOpen,
      selectedSerial,
      theme,
      setAdvancedMode,
      setCommandPaletteOpen,
      setSelectedSerial,
      setTheme,
      toggleCommandPalette,
    }),
    [advancedMode, commandPaletteOpen, selectedSerial, theme, toggleCommandPalette],
  );

  return (
    <AppPreferencesContext.Provider value={value}>
      {children}
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences() {
  const value = useContext(AppPreferencesContext);
  if (!value) {
    throw new Error("useAppPreferences must be used within AppPreferencesProvider");
  }
  return value;
}
