import React from 'react';
import styles from './Filters.module.css';
import {useIssues} from "../../hooks/useIssues";

const AssigneeFilter = () => {
    const {issues, filterAssignee, setFilterAssignee} = useIssues();
    const assignees = Array.from(new Set(issues.map(i => i.assignee)));

    return (
        <select
            value={filterAssignee || ''}
            onChange={(e) => setFilterAssignee(e.target.value || null)}
            className={`${styles.select} select`}
        >
            <option value="">All Assignees</option>
            {assignees.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
    );
};

export default AssigneeFilter;