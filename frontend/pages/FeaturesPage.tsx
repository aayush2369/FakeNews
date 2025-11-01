
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, FileText, Lightbulb, ShieldCheck } from 'lucide-react';
import { useTranslations } from '../hooks/useTranslations';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

const FeaturesPage: React.FC = () => {
    const { t } = useTranslations();

    const features = [
        {
            icon: <FileText className="h-8 w-8 text-accent" />,
            title: t('feature1Title'),
            description: t('feature1Desc'),
        },
        {
            icon: <Globe className="h-8 w-8 text-accent" />,
            title: t('feature2Title'),
            description: t('feature2Desc'),
        },
        {
            icon: <Lightbulb className="h-8 w-8 text-accent" />,
            title: t('feature3Title'),
            description: t('feature3Desc'),
        },
        {
            icon: <ShieldCheck className="h-8 w-8 text-accent" />,
            title: t('feature4Title'),
            description: t('feature4Desc'),
        },
    ];

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                duration: 0.5,
            },
        }),
    };

    return (
        <div className="max-w-5xl mx-auto py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight">{t('featuresTitle')}</h1>
                <p className="text-lg text-secondary-foreground mt-2 max-w-2xl mx-auto">{t('homeSubtitle')}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {features.map((feature, index) => (
                    <motion.div
                        key={feature.title}
                        custom={index}
                        initial="hidden"
                        animate="visible"
                        variants={cardVariants}
                    >
                        <Card className="h-full">
                            <CardHeader className="flex flex-row items-center gap-4">
                                <div className="bg-accent/10 p-3 rounded-full">{feature.icon}</div>
                                <CardTitle>{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-secondary-foreground">{feature.description}</p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default FeaturesPage;
