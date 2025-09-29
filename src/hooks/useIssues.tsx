import React, {createContext, useCallback, useContext, useReducer} from 'react';
import {ErrorState, Issue} from '../types';
import {mockFetchIssues, mockUpdateIssue} from '../utils/api';

interface UndoAction {
    previousIssue: Issue;
    timeoutId: NodeJS.Timeout;
}

interface IssueState {
    issues: Issue[];
    searchQuery: string;
    filterAssignee: string | null;
    filterSeverity: number | null;
    recentIssues: string[];
    lastSync: Date | null;
    undoActions: UndoAction[];
    isLoading: boolean;
    error: ErrorState;
}

type Action =
    | { type: 'SET_ISSUES'; payload: Issue[] }
    | { type: 'SET_SEARCH_QUERY'; payload: string }
    | { type: 'SET_FILTER_ASSIGNEE'; payload: string | null }
    | { type: 'SET_FILTER_SEVERITY'; payload: number | null }
    | { type: 'ADD_RECENT_ISSUE'; payload: string }
    | { type: 'SET_LAST_SYNC'; payload: Date }
    | { type: 'ADD_UNDO_ACTION'; payload: UndoAction }
    | { type: 'REMOVE_UNDO_ACTION'; payload: NodeJS.Timeout }
    | { type: 'UNDO_LAST_ACTION' }
    | { type: 'SET_LOADING'; payload: boolean }
    | { type: 'SET_ERROR'; payload: ErrorState };

const initialState: IssueState = {
    issues: [],
    searchQuery: '',
    filterAssignee: null,
    filterSeverity: null,
    recentIssues: JSON.parse(localStorage.getItem('recentIssues') || '[]'),
    lastSync: null,
    undoActions: [],
    isLoading: true,
    error: {message: null, visible: false},
};

const issueReducer = (state: IssueState, action: Action): IssueState => {
    switch (action.type) {
        case 'SET_ISSUES':
            return {...state, issues: action.payload, isLoading: false};
        case 'SET_SEARCH_QUERY':
            return {...state, searchQuery: action.payload};
        case 'SET_FILTER_ASSIGNEE':
            return {...state, filterAssignee: action.payload};
        case 'SET_FILTER_SEVERITY':
            return {...state, filterSeverity: action.payload};
        case 'ADD_RECENT_ISSUE': {
            let recent = [...state.recentIssues].filter(r => r !== action.payload);
            recent.unshift(action.payload);
            if (recent.length > 5) recent.pop();
            localStorage.setItem('recentIssues', JSON.stringify(recent));
            return {...state, recentIssues: recent};
        }
        case 'SET_LAST_SYNC':
            return {...state, lastSync: action.payload};
        case 'ADD_UNDO_ACTION':
            return {...state, undoActions: [...state.undoActions, action.payload]};
        case 'REMOVE_UNDO_ACTION':
            return {...state, undoActions: state.undoActions.filter(a => a.timeoutId !== action.payload)};
        case 'UNDO_LAST_ACTION': {
            if (state.undoActions.length === 0) return state;
            const lastAction = state.undoActions[state.undoActions.length - 1];
            clearTimeout(lastAction.timeoutId);
            const newIssues = state.issues.map(i => i.id === lastAction.previousIssue.id ? lastAction.previousIssue : i);
            return {...state, issues: newIssues, undoActions: state.undoActions.slice(0, -1)};
        }
        case 'SET_LOADING':
            return {...state, isLoading: action.payload};
        case 'SET_ERROR':
            return {...state, error: action.payload};
        default:
            return state;
    }
};

interface IssueContextType extends IssueState {
    dispatch: React.Dispatch<Action>;
    fetchIssues: () => Promise<void>;
    updateIssue: (updatedIssue: Issue) => void;
    addRecentIssue: (id: string) => void;
    setSearchQuery: (query: string) => void;
    setFilterAssignee: (assignee: string | null) => void;
    setFilterSeverity: (severity: number | null) => void;
    undoLastAction: () => void;
    clearUndo: (timeoutId: NodeJS.Timeout) => void;
    dismissError: () => void;
}

const IssueContext = createContext<IssueContextType | undefined>(undefined);

export const IssueProvider: React.FC<{ children: React.ReactNode }> = ({children}) => {
    const [state, dispatch] = useReducer(issueReducer, initialState);

    const fetchIssues = useCallback(async () => {
        try {
            const data = await mockFetchIssues();
            dispatch({type: 'SET_ISSUES', payload: data as Issue[]});
            dispatch({type: 'SET_LAST_SYNC', payload: new Date()});
            dispatch({type: 'SET_ERROR', payload: {message: null, visible: false}});
        } catch (error) {
            dispatch({
                type: 'SET_ERROR',
                payload: {message: error instanceof Error ? error.message : 'Unknown error', visible: true}
            });
        } finally {
            dispatch({type: 'SET_LOADING', payload: false});
        }
    }, []);

    const updateIssue = useCallback((updatedIssue: Issue) => {
        const prevIssue = state.issues.find(i => i.id === updatedIssue.id);
        if (!prevIssue) return;
        dispatch({type: 'SET_LOADING', payload: true});
        const newIssues = state.issues.map(i => (i.id === updatedIssue.id ? updatedIssue : i));
        dispatch({type: 'SET_ISSUES', payload: newIssues});
        const timeoutId = setTimeout(() => {
            clearUndo(timeoutId);
            dispatch({type: 'SET_LOADING', payload: false});
        }, 5000);
        dispatch({type: 'ADD_UNDO_ACTION', payload: {previousIssue: prevIssue, timeoutId}});
        mockUpdateIssue(updatedIssue.id.toString(), updatedIssue).catch((error) => {
            const rollbackIssues = state.issues.map(i => (i.id === prevIssue.id ? prevIssue : i));
            dispatch({type: 'SET_ISSUES', payload: rollbackIssues});
            dispatch({
                type: 'SET_ERROR',
                payload: {message: error instanceof Error ? error.message : 'Update failed', visible: true}
            });
            clearTimeout(timeoutId);
            clearUndo(timeoutId);
            dispatch({type: 'SET_LOADING', payload: false});
        });
    }, [state.issues]);

    const addRecentIssue = (id: string) => dispatch({type: 'ADD_RECENT_ISSUE', payload: id});
    const setSearchQuery = (query: string) => dispatch({type: 'SET_SEARCH_QUERY', payload: query});
    const setFilterAssignee = (assignee: string | null) => dispatch({type: 'SET_FILTER_ASSIGNEE', payload: assignee});
    const setFilterSeverity = (severity: number | null) => dispatch({type: 'SET_FILTER_SEVERITY', payload: severity});
    const undoLastAction = () => dispatch({type: 'UNDO_LAST_ACTION'});
    const clearUndo = (timeoutId: NodeJS.Timeout) => dispatch({type: 'REMOVE_UNDO_ACTION', payload: timeoutId});
    const dismissError = () => dispatch({type: 'SET_ERROR', payload: {...state.error, visible: false}});

    return (
        <IssueContext.Provider value={{
            ...state,
            dispatch,
            fetchIssues,
            updateIssue,
            addRecentIssue,
            setSearchQuery,
            setFilterAssignee,
            setFilterSeverity,
            undoLastAction,
            clearUndo,
            dismissError,
        }}>
            {children}
        </IssueContext.Provider>
    );
};

export const useIssues = () => {
    const context = useContext(IssueContext);
    if (!context) throw new Error('useIssues must be used within IssueProvider');
    return context;
};