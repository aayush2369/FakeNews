
import React from 'react';

interface ProgressBarProps {
    value: number;
    colorClass?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value, colorClass = 'bg-accent' }) => {
    const clampedValue = Math.max(0, Math.min(100, value));

    return (
        <div className="relative h-4 w-full overflow-hidden rounded-full bg-secondary">
            <div
                className={`h-full w-full flex-1 ${colorClass} transition-all`}
                style={{ transform: `translateX(-${100 - clampedValue}%)` }}
            />
        </div>
    );
};

export default ProgressBar;
