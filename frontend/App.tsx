
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DetectPage from './pages/DetectPage';
import FeaturesPage from './pages/FeaturesPage';

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="flex-grow"
    >
        {children}
    </motion.div>
);

const App: React.FC = () => {
    return (
        <LanguageProvider>
            <HashRouter>
                <div className="min-h-screen bg-secondary flex flex-col font-sans text-primary">
                    <Navbar />
                    <main className="flex-grow container mx-auto px-4 py-8">
                        <AnimatePresence mode="wait">
                            <Routes>
                                <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
                                <Route path="/detect" element={<PageWrapper><DetectPage /></PageWrapper>} />
                                <Route path="/features" element={<PageWrapper><FeaturesPage /></PageWrapper>} />
                            </Routes>
                        </AnimatePresence>
                    </main>
                    <Footer />
                </div>
            </HashRouter>
        </LanguageProvider>
    );
};

export default App;
