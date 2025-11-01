
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Languages } from 'lucide-react';
import { useTranslations } from '../hooks/useTranslations';

const Navbar: React.FC = () => {
    const { t, language, toggleLanguage } = useTranslations();

    const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `text-sm font-medium transition-colors hover:text-accent ${isActive ? 'text-accent' : 'text-secondary-foreground'}`;

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
            <div className="container flex h-14 items-center mx-auto px-4">
                <div className="mr-4 md:flex">
                    <a className="mr-6 flex items-center space-x-2" href="#/">
                         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-accent"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
                        <span className="font-bold">TruthTeller</span>
                    </a>
                    <nav className="flex items-center space-x-6">
                        <NavLink to="/" className={navLinkClasses}>
                            {t('navHome')}
                        </NavLink>
                        <NavLink to="/detect" className={navLinkClasses}>
                            {t('navDetect')}
                        </NavLink>
                        <NavLink to="/features" className={navLinkClasses}>
                            {t('navFeatures')}
                        </NavLink>
                    </nav>
                </div>
                <div className="flex flex-1 items-center justify-end">
                    <button
                        onClick={toggleLanguage}
                        className="flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-secondary hover:text-accent-foreground h-10 px-4 py-2"
                    >
                        <Languages className="h-5 w-5 mr-2" />
                        <span className="font-bold">{language === 'en' ? 'EN' : 'हिं'}</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
