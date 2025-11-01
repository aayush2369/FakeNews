export type Language = 'en' | 'hi';

export enum Prediction {
    LikelyLegitimate = 'Likely Legitimate',
    LikelyFake = 'Likely Fake',
    Uncertain = 'Uncertain'
}

export interface AnalysisResult {
    id: number;
    prediction: Prediction;
    confidenceScore: number;
    subscores: {
        language: number;
        emotional: number;
        factual: number;
        source: number;
    };
    reasoning: string;
    reasoning_hi: string;
    supportingSources: { title: string; url: string; }[];
    contradictingSources: { title: string; url: string; }[];
    inputType?: 'Text' | 'URL' | 'Image';
}
