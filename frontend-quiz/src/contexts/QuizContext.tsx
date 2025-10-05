"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import type { QuizState } from '@shared/schema';

interface QuizContextType {
    state: QuizState;
    updateState: (updates: Partial<QuizState>) => void;
    resetState: () => void;
}

const initialState: QuizState = {
    oczekiwanaEmerytura: null,
    wojewodztwo: null,
    plec: null,
    wiek: null,
    formaZatrudnienia: null,
    podstawaSkladek: null,
    salaryMode: 'brutto',
    enteredNetto: null,
    wiekRozpoczeciaPracy: null,
    wiekZakonczeniaPracy: null,
    pracowalPrzed1999: false,
    czyUwzgledniacL4: false,
    liczbaDzieci: 0,
    czyOszczedzaWPPK: false,
    prywatnaKwotaMiesieczna: 0,
    prywatnaStopaZwrotu: 0,
};

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export function QuizProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<QuizState>(initialState);

    const updateState = (updates: Partial<QuizState>) => {
        setState((prev) => ({ ...prev, ...updates }));
    };

    const resetState = () => {
        setState(initialState);
    };

    return (
        <QuizContext.Provider value={{ state, updateState, resetState }}>
            {children}
        </QuizContext.Provider>
    );
}

export function useQuiz() {
    const context = useContext(QuizContext);
    if (!context) {
        throw new Error('useQuiz must be used within QuizProvider');
    }
    return context;
}
