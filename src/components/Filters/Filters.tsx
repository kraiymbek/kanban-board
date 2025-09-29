import React from 'react';
import AssigneeFilter from './AssigneeFilter';
import SeverityFilter from './SeverityFilter';
import styles from './Filters.module.css';

const Filters = () => {
    return (
        <div className={styles.filtersContainer} role="region" aria-label="Issue filters">
            <AssigneeFilter/>
            <SeverityFilter/>
        </div>
    );
};

export default Filters;