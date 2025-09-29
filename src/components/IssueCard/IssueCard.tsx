import React from 'react';
import {Link} from 'react-router-dom';
import {Issue} from '../../types';
import styles from './IssueCard.module.css';
import {useIssues} from "../../hooks/useIssues";
import {useUser} from "../../hooks/useUser";

interface IssueCardProps {
    issue: Issue;
}

const IssueCard: React.FC<IssueCardProps> = ({issue}) => {
    const {addRecentIssue, updateIssue} = useIssues();
    const {user} = useUser();

    const handleClick = () => addRecentIssue(issue.id);
    const handleMove = (newStatus: Issue['status']) => {
        if (user.role === 'admin' && newStatus !== issue.status) {
            updateIssue({...issue, status: newStatus});
        }
    };

    return (
        <div className={styles.card} onClick={handleClick} role="button" tabIndex={0}
             aria-label={`View details for ${issue.title}`}>
            <Link to={`/issue/${issue.id}`} className={styles.link}>
                <div className={styles.cardHeader}>
                    <h3 className={styles.cardTitle}>{issue.title}</h3>
                    <span className={styles.severity}
                          style={{backgroundColor: `hsl(${issue.severity * 30}, 70%, 40%)`}}>
            {issue.severity}
          </span>
                </div>
                <p className={styles.assignee}>Assignee: {issue.assignee}</p>
                <p className={styles.tags}>Tags: {issue.tags.join(', ')}</p>
            </Link>
            {user.role === 'admin' && (
                <div className={styles.moveButtons}>
                    {issue.status !== 'backlog' && (
                        <button onClick={() => handleMove('backlog')} className="button button-primary"
                                aria-label={`Move ${issue.title} to Backlog`}>
                            To Backlog
                        </button>
                    )}
                    {issue.status !== 'in_progress' && (
                        <button
                            onClick={() => handleMove('in_progress')}
                            className="button button-primary"
                            aria-label={`Move ${issue.title} to In Progress`}
                        >
                            To In Progress
                        </button>
                    )}
                    {issue.status !== 'done' && (
                        <button
                            onClick={() => handleMove('done')}
                            className="button button-primary"
                            aria-label={`Move ${issue.title} to Done`}
                        >
                            To Done
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default IssueCard;