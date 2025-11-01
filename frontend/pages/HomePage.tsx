
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useTranslations } from '../hooks/useTranslations';
import { motion } from 'framer-motion';

const HomePage: React.FC = () => {
    const navigate = useNavigate();
    const { t } = useTranslations();

    return (
        <div className="flex flex-col items-center justify-center text-center py-16 md:py-24">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 max-w-4xl mx-auto">
                    {t('homeTitle')}
                </h1>
                <p className="text-lg md:text-xl text-secondary-foreground max-w-2xl mx-auto mb-8">
                    {t('homeSubtitle')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button onClick={() => navigate('/detect')} className="text-lg px-8 py-6">
                        {t('homeBtnDetect')}
                    </Button>
                    <Button onClick={() => navigate('/features')} variant="secondary" className="text-lg px-8 py-6">
                        {t('homeBtnLearn')}
                    </Button>
                </div>
            </motion.div>
        </div>
    );
};

export default HomePage;
