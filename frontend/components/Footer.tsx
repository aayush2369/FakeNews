
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslations } from '../hooks/useTranslations';

const Footer: React.FC = () => {
    const { t } = useTranslations();

    return (
        <footer className="border-t border-border bg-card">
            <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between">
                <p className="text-sm text-secondary-foreground mb-4 md:mb-0">
                    &copy; {new Date().getFullYear()} TruthTeller. All rights reserved.
                </p>
                <nav className="flex items-center space-x-6 text-sm font-medium">
                    <NavLink to="/" className="text-secondary-foreground hover:text-accent transition-colors">
                        {t('navHome')}
                    </NavLink>
                    <NavLink to="/detect" className="text-secondary-foreground hover:text-accent transition-colors">
                        {t('navDetect')}
                    </NavLink>
                    <NavLink to="/features" className="text-secondary-foreground hover:text-accent transition-colors">
                        {t('navFeatures')}
                    </NavLink>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;
