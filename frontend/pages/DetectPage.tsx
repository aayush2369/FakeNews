import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, Link as LinkIcon, ExternalLink, RefreshCw, Loader2, BarChart2 } from 'lucide-react';
import { useTranslations } from '../hooks/useTranslations';
import { AnalysisResult, Prediction } from '../types';
import mockResults from '../data/mockResults';
import Button from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs';
import ProgressBar from '../components/ui/ProgressBar';

type InputType = 'Text' | 'URL' | 'Image';

const DetectPage: React.FC = () => {
    const { t, language } = useTranslations();
    const [activeTab, setActiveTab] = useState<InputType>('Text');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleAnalyze = useCallback(() => {
        setIsLoading(true);
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * mockResults.length);
            const result: AnalysisResult = { ...mockResults[randomIndex], inputType: activeTab };
            setAnalysisResult(result);
            setIsLoading(false);
        }, 1500);
    }, [activeTab]);

    const handleReanalyze = () => {
        setAnalysisResult(null);
        setImagePreview(null);
    };
    
    const getPredictionText = (prediction: Prediction) => {
        switch(prediction) {
            case Prediction.LikelyLegitimate: return t('likelyLegitimate');
            case Prediction.LikelyFake: return t('likelyFake');
            case Prediction.Uncertain: return t('uncertain');
            default: return prediction;
        }
    };

    const getPredictionColorClasses = (prediction: Prediction) => {
        switch (prediction) {
            case Prediction.LikelyLegitimate:
                return { text: 'text-green-600', bg: 'bg-green-100', progress: 'bg-green-500' };
            case Prediction.LikelyFake:
                return { text: 'text-red-600', bg: 'bg-red-100', progress: 'bg-red-500' };
            case Prediction.Uncertain:
                return { text: 'text-yellow-600', bg: 'bg-yellow-100', progress: 'bg-yellow-500' };
            default:
                return { text: 'text-gray-600', bg: 'bg-gray-100', progress: 'bg-gray-500' };
        }
    };

    if (analysisResult) {
        const colors = getPredictionColorClasses(analysisResult.prediction);
        return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">{t('resultTitle')}</h1>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardDescription>{t('prediction')}</CardDescription>
                                    <CardTitle className={`text-3xl ${colors.text}`}>
                                        {getPredictionText(analysisResult.prediction)}
                                    </CardTitle>
                                </div>
                                <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${colors.bg} ${colors.text}`}>
                                    {t('inputType')}: {analysisResult.inputType}
                                </span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h4 className="font-semibold mb-2">{t('confidenceScore')}</h4>
                                <div className="flex items-center gap-4">
                                    <ProgressBar value={analysisResult.confidenceScore} colorClass={colors.progress} />
                                    <span className={`font-bold text-lg ${colors.text}`}>{analysisResult.confidenceScore}%</span>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">{t('reasoning')}</h4>
                                <p className="text-sm text-secondary-foreground bg-secondary p-4 rounded-md">
                                    {language === 'hi' ? analysisResult.reasoning_hi : analysisResult.reasoning}
                                </p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-semibold mb-2">{t('supportingSources')}</h4>
                                    <ul className="space-y-2">
                                        {analysisResult.supportingSources.map((source, i) => (
                                            <li key={`sup-${i}`} className="flex items-center gap-2 text-sm">
                                                <LinkIcon className="h-4 w-4 text-green-500" />
                                                <a href={source.url} target="_blank" rel="noopener noreferrer" className="truncate hover:underline">{source.title}</a>
                                                <ExternalLink className="h-3 w-3 text-secondary-foreground" />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-2">{t('contradictingSources')}</h4>
                                    <ul className="space-y-2">
                                        {analysisResult.contradictingSources.map((source, i) => (
                                            <li key={`con-${i}`} className="flex items-center gap-2 text-sm">
                                                <LinkIcon className="h-4 w-4 text-red-500" />
                                                <a href={source.url} target="_blank" rel="noopener noreferrer" className="truncate hover:underline">{source.title}</a>
                                                <ExternalLink className="h-3 w-3 text-secondary-foreground" />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2"><BarChart2 className="h-5 w-5"/> {t('subscores')}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {Object.entries(analysisResult.subscores).map(([key, value]) => (
                                    <div key={key}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="font-medium capitalize">{t(`score${key.charAt(0).toUpperCase() + key.slice(1)}` as any)}</span>
                                            <span>{value}/100</span>
                                        </div>
                                        <ProgressBar value={value} />
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                        <Button onClick={handleReanalyze} className="w-full h-12 text-base">
                            <RefreshCw className="mr-2 h-4 w-4" /> {t('reanalyzeBtn')}
                        </Button>
                    </div>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold tracking-tight">{t('detectTitle')}</h1>
                <p className="text-secondary-foreground mt-2">{t('detectSubtitle')}</p>
            </div>

            <Card>
                <CardContent className="p-6">
                    <Tabs defaultValue="Text" className="w-full" onValueChange={(val) => setActiveTab(val as InputType)}>
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="Text">{t('tabText')}</TabsTrigger>
                            <TabsTrigger value="URL">{t('tabUrl')}</TabsTrigger>
                            <TabsTrigger value="Image">{t('tabImage')}</TabsTrigger>
                        </TabsList>
                        <TabsContent value="Text">
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="title" className="block text-sm font-medium mb-1">{t('textInputTitle')}</label>
                                    <input id="title" type="text" className="w-full px-3 py-2 border border-input rounded-md bg-transparent" />
                                </div>
                                <div>
                                    <label htmlFor="content" className="block text-sm font-medium mb-1">{t('textInputContent')}</label>
                                    <textarea id="content" rows={8} className="w-full px-3 py-2 border border-input rounded-md bg-transparent"></textarea>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="URL">
                             <div>
                                <label htmlFor="url" className="block text-sm font-medium mb-1">{t('urlInput')}</label>
                                <input id="url" type="url" className="w-full px-3 py-2 border border-input rounded-md bg-transparent" />
                            </div>
                        </TabsContent>
                        <TabsContent value="Image">
                            <div className="space-y-4">
                                <label htmlFor="image-upload" className="relative block w-full border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-accent cursor-pointer">
                                    {imagePreview ? (
                                        <img src={imagePreview} alt="Preview" className="mx-auto max-h-48 object-contain" />
                                    ) : (
                                        <>
                                            <UploadCloud className="mx-auto h-12 w-12 text-secondary-foreground" />
                                            <span className="mt-2 block text-sm font-semibold">{t('imageInput')}</span>
                                            <span className="mt-1 block text-xs text-secondary-foreground">{t('imageInputSubtext')}</span>
                                        </>
                                    )}
                                    <input id="image-upload" type="file" className="sr-only" accept="image/png, image/jpeg, image/webp" onChange={handleImageChange} />
                                </label>
                            </div>
                        </TabsContent>
                    </Tabs>
                    <div className="mt-6">
                        <Button onClick={handleAnalyze} disabled={isLoading} className="w-full h-12 text-base">
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    {t('analyzing')}
                                </>
                            ) : (
                                t('analyzeBtn')
                            )}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default DetectPage;
