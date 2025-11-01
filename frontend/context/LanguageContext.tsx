
import React, { createContext, useState, useCallback, ReactNode } from 'react';
import { Language } from '../types';
import { translations } from '../constants/translations';

type TranslationKey = keyof typeof translations.en;

interface LanguageContextType {
    language: Language;
    toggleLanguage: () => void;
    t: (key: TranslationKey) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>('en');

    const toggleLanguage = useCallback(() => {
        setLanguage(prevLang => (prevLang === 'en' ? 'hi' : 'en'));
    }, []);

    const t = useCallback((key: TranslationKey): string => {
        return translations[language][key] || translations['en'][key];
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};
