import React from 'react';
import styles from './Toast.module.css';
import {useIssues} from "../../hooks/useIssues";

const Toast = () => {
    const {undoActions, undoLastAction, error, dismissError} = useIssues();

    if (error.visible) {
        return (
            <div className={styles.toast} role="alert">
                <span>{error.message}</span>
                <button onClick={dismissError} className={`${styles.dismissButton} button button-danger`}
                        aria-label="Dismiss error">
                    Dismiss
                </button>
            </div>
        );
    }

    if (undoActions.length === 0) return null;

    return (
        <div className={styles.toast} role="alert">
            <span>Update applied.</span>
            <button onClick={undoLastAction} className={`${styles.undoButton} button button-danger`}
                    aria-label="Undo last action">
                Undo
            </button>
        </div>
    );
};

export default Toast;