import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
    apiKey: string;
    setApiKey: (key: string) => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [apiKey, setApiKeyState] = useState<string>('');

    useEffect(() => {
        const storedKey = localStorage.getItem('infinity_api_key');
        const envKey = import.meta.env.VITE_INFINITY_API_KEY;

        if (storedKey) {
            setApiKeyState(storedKey);
        } else if (envKey) {
            setApiKeyState(envKey);
            localStorage.setItem('infinity_api_key', envKey);
        }
    }, []);

    const setApiKey = (key: string) => {
        setApiKeyState(key);
        if (key) {
            localStorage.setItem('infinity_api_key', key);
        } else {
            localStorage.removeItem('infinity_api_key');
        }
    };

    return (
        <AuthContext.Provider value={{ apiKey, setApiKey, isAuthenticated: !!apiKey }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
