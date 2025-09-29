import React from 'react';
import styles from './BoardSidebar.module.css';
import {useIssues} from "../../hooks/useIssues";
import {Issue} from "../../types";
import {Link} from "react-router-dom";

const BoardSidebar = () => {
    const {issues, recentIssues, isLoading} = useIssues();
    const recentSet = new Set(recentIssues);
    const recent: Issue[] = issues.filter(i => recentSet.has(i.id));

    return (
        <aside className={styles.sidebar} aria-label="Recently accessed issues">
            <h2 className={styles.sidebarTitle}>Recently Accessed</h2>
            {isLoading ? (
                <div className={styles.spinnerContainer}><span className="spinner"/></div>
            ) : recent.length === 0 ? (
                <p className={styles.noRecent}>No recent issues.</p>
            ) : (
                <ul className={styles.list}>
                    {recent.map(issue => <li key={issue.id} className={styles.item}>
                        <Link to={`/issue/${issue.id}`} className="link">{issue.title}</Link>
                    </li>)}
                </ul>
            )}
        </aside>
    );
};

export default BoardSidebar;