import { createContext, useContext, useState, type ReactNode } from 'react';

type SelectionType = 'workspace' | 'board' | 'folder' | 'dashboard' | null;

interface NavigationContextType {
    selectedType: SelectionType;
    selectedId: string | null;
    parentId: string | null;
    grandparentId: string | null;
    selectItem: (type: SelectionType, id: string, parentId?: string | null, grandparentId?: string | null) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
    const [selectedType, setSelectedType] = useState<SelectionType>('dashboard');
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [parentId, setParentId] = useState<string | null>(null);
    const [grandparentId, setGrandparentId] = useState<string | null>(null);

    const selectItem = (type: SelectionType, id: string, pId: string | null = null, gpId: string | null = null) => {
        setSelectedType(type);
        setSelectedId(id);
        setParentId(pId);
        setGrandparentId(gpId);
    };

    return (
        <NavigationContext.Provider value={{ selectedType, selectedId, parentId, grandparentId, selectItem }}>
            {children}
        </NavigationContext.Provider>
    );
}

export function useNavigation() {
    const context = useContext(NavigationContext);
    if (context === undefined) {
        throw new Error('useNavigation must be used within a NavigationProvider');
    }
    return context;
}
