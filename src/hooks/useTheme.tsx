import React, {createContext, useContext, useEffect, useReducer} from 'react';
import {Theme} from '../types';

interface ThemeState {
    theme: Theme;
}

type Action = { type: 'TOGGLE_THEME' };

const initialState: ThemeState = {
    theme: (localStorage.getItem('theme') as Theme) || 'light',
};

const themeReducer = (state: ThemeState, action: Action): ThemeState => {
    switch (action.type) {
        case 'TOGGLE_THEME':
            return {theme: state.theme === 'light' ? 'dark' : 'light'};
        default:
            return state;
    }
};

interface ThemeContextType extends ThemeState {
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ProviderProps {
    children: React.ReactNode;
}

export const ThemeProvider = ({children}: ProviderProps) => {
    const [state, dispatch] = useReducer(themeReducer, initialState);

    useEffect(() => {
        localStorage.setItem('theme', state.theme);
        document.body.setAttribute('data-theme', state.theme);
    }, [state.theme]);

    const toggleTheme = () => dispatch({type: 'TOGGLE_THEME'});

    return (
        <ThemeContext.Provider value={{...state, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useThemeContext must be used within ThemeProvider');
    return context;
};