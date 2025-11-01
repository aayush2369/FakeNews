import React, { useState, createContext, useContext } from 'react';

interface TabsContextType {
    activeTab: string;
    setActiveTab: (value: string) => void;
}

const TabsContext = createContext<TabsContextType | null>(null);

// FIX: Added onValueChange prop to handle tab changes and callback to parent component.
const Tabs: React.FC<{ defaultValue: string, children: React.ReactNode, className?: string, onValueChange?: (value: string) => void }> = ({ defaultValue, children, className, onValueChange }) => {
    const [activeTab, setActiveTabState] = useState(defaultValue);

    const setActiveTab = (value: string) => {
        setActiveTabState(value);
        if (onValueChange) {
            onValueChange(value);
        }
    };

    return (
        <TabsContext.Provider value={{ activeTab, setActiveTab }}>
            <div className={className}>{children}</div>
        </TabsContext.Provider>
    );
};

const TabsList: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
    <div className={`inline-flex h-10 items-center justify-center rounded-md bg-secondary p-1 text-secondary-foreground ${className}`}>
        {children}
    </div>
);

const TabsTrigger: React.FC<{ value: string, children: React.ReactNode }> = ({ value, children }) => {
    const context = useContext(TabsContext);
    if (!context) throw new Error("TabsTrigger must be used within a Tabs component");

    const isActive = context.activeTab === value;
    const activeClasses = "bg-card text-card-foreground shadow-sm";
    const inactiveClasses = "text-secondary-foreground";

    return (
        <button
            onClick={() => context.setActiveTab(value)}
            className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${isActive ? activeClasses : inactiveClasses}`}
        >
            {children}
        </button>
    );
};

const TabsContent: React.FC<{ value: string, children: React.ReactNode, className?: string }> = ({ value, children, className }) => {
    const context = useContext(TabsContext);
    if (!context) throw new Error("TabsContent must be used within a Tabs component");

    return context.activeTab === value ? (
        <div className={`mt-4 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${className}`}>
            {children}
        </div>
    ) : null;
};

export { Tabs, TabsList, TabsTrigger, TabsContent };