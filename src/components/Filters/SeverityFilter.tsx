import React from 'react';
import styles from './Filters.module.css';
import {useIssues} from "../../hooks/useIssues";

const SeverityFilter = () => {
    const {issues, filterSeverity, setFilterSeverity} = useIssues();
    const severities = Array.from(new Set(issues.map(i => i.severity)));


    return (
        <select
            value={filterSeverity ?? ''}
            onChange={(e) => setFilterSeverity(e.target.value ? Number(e.target.value) : null)}
            className={`${styles.select} select`}
        >
            <option value="">All Severities</option>
            {severities.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
    );
};

export default SeverityFilter;