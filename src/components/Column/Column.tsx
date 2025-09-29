import React, {useMemo} from 'react';
import {filterIssues, sortIssues} from '../../utils/helpers';
import IssueCard from '../IssueCard/IssueCard';
import styles from './Column.module.css';
import {Issue} from "../../types";
import {useIssues} from "../../hooks/useIssues";

interface ColumnProps {
    title: string;
    status: Issue['status'];
}

const Column = ({title, status}: ColumnProps) => {
    const {issues, searchQuery, filterAssignee, filterSeverity, isLoading} = useIssues();
    const filtered = filterIssues(issues, searchQuery, filterAssignee, filterSeverity);
    const columnIssues = filtered.filter(i => i.status === status);
    const sorted = useMemo(() => sortIssues(columnIssues), [columnIssues]);

    return (
        <div className={styles.column}>
            <h2 className={styles.columnTitle}>{title} ({sorted.length})</h2>
            <div className={styles.lane}>
                {isLoading ? (
                    <div className={styles.spinnerContainer}><span className="spinner"/></div>
                ) : sorted.length === 0 ? (
                    <p className={styles.noIssues}>No issues found.</p>
                ) : (
                    sorted.map(issue => (
                        <IssueCard key={issue.id} issue={issue}/>
                    ))
                )}
            </div>
        </div>
    );
};

export default Column;