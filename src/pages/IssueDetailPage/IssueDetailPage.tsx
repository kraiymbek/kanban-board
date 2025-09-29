import React, {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import styles from './IssueDetail.module.css';
import {useIssues} from '../../hooks/useIssues';
import {toast} from 'react-toastify';
import {useUser} from '../../hooks/useUser';

const IssueDetail = () => {
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();
    const {issues, updateIssue, isLoading} = useIssues();
    const {user} = useUser();
    const issue = issues.find(i => i.id === id);
    const [rankInput, setRankInput] = useState(issue?.rank || '');

    useEffect(() => {
        if (id && !isNaN(+id) && !issues.find(i => i.id === id) && !isLoading) {
            navigate('/board');
        }
    }, [issue, id, navigate, issues, isLoading]);

    if (!id || isNaN(Number(id)) || !issue) {
        return (
            <div className={styles.detail}>
                {isLoading ? (
                    <div className={styles.loadingOverlay}>
                        <span className={styles.spinner}/>
                    </div>
                ) : (
                    <div className={styles.notFound}>Issue not found</div>
                )}
            </div>
        );
    }

    const handleResolve = () => {
        if (user.role === 'admin' && issue.status !== 'done' && !isLoading) {
            updateIssue({...issue, status: 'done'});
        }
    };

    const handleBack = () => {
        navigate('/board');
    };

    const handleRankChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setRankInput(e.target.value);
    };

    const handleUpdateRank = () => {
        if (user.role === 'admin' && !isLoading) {
            const newRank = +rankInput;
            if (!isNaN(newRank) && newRank >= 0) {
                updateIssue({...issue, rank: newRank});
                setRankInput(newRank);
            } else {
                toast.error('Please enter a valid positive number for rank.');
            }
        }
    };

    return (
        <div className={styles.detail}>
            <h1 className={styles.detailTitle}>{issue.title}</h1>
            <div className={styles.detailSection}>
                <p><strong>Status:</strong> {issue.status}</p>
                <p><strong>Severity:</strong> {issue.severity}</p>
                <p><strong>Assignee:</strong> {issue.assignee}</p>
                <p><strong>Tags:</strong> {issue.tags.join(', ')}</p>
                <p><strong>Created:</strong> {new Date(issue.createdAt).toLocaleDateString()}</p>
                <p><strong>Current Rank:</strong> {issue.rank}</p>
            </div>
            {user.role === 'admin' && (
                <div className={styles.rankSection}>
                    <label htmlFor="rankInput" className={styles.rankLabel}>
                        Update Rank:
                        <input
                            id="rankInput"
                            type="number"
                            value={rankInput}
                            onChange={handleRankChange}
                            className={`${styles.input} input`}
                            min="0"
                            disabled={isLoading}
                            aria-label="Enter new rank for issue"
                        />
                    </label>
                    <button
                        onClick={handleUpdateRank}
                        className={`${styles.button} button button-success`}
                        disabled={isLoading || rankInput === issue.rank}
                        aria-label="Update issue rank"
                    >
                        Update Rank
                    </button>
                </div>
            )}
            {user.role === 'admin' && issue.status !== 'done' && (
                <button
                    onClick={handleResolve}
                    className={`${styles.button} button button-success`}
                    aria-label="Mark issue as resolved"
                    disabled={isLoading}
                >
                    Mark as Resolved
                </button>
            )}
            <button
                onClick={handleBack}
                className={`${styles.button} button button-primary`}
                aria-label="Go back to board"
                disabled={isLoading}
            >
                Back
            </button>
        </div>
    );
};

export default IssueDetail;