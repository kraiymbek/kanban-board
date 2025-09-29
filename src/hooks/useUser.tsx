import React, {createContext, useContext, useReducer} from 'react';
import {User} from '../types';
import {currentUser} from '../constants/currentUser';

interface UserState {
    user: User;
}

type Action = { type: 'SET_USER_ROLE'; payload: User['role'] };

const initialState: UserState = {
    user: {
        ...currentUser,
        role: localStorage.getItem('currentUserRole') || require('../constants/currentUser').role
    },
};

const userReducer = (state: UserState, action: Action): UserState => {
    switch (action.type) {
        case 'SET_USER_ROLE':
            const newUser = {...state.user, role: action.payload};
            localStorage.setItem('currentUserRole', action.payload);
            return {...state, user: newUser};
        default:
            return state;
    }
};

interface UserContextType extends UserState {
    setUserRole: (role: User['role']) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({children}) => {
    const [state, dispatch] = useReducer(userReducer, initialState);

    const setUserRole = (role: User['role']) => dispatch({type: 'SET_USER_ROLE', payload: role});

    return (
        <UserContext.Provider value={{...state, setUserRole}}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) throw new Error('useUser must be used within UserProvider');
    return context;
};