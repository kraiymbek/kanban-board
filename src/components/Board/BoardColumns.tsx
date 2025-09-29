import React from 'react';
import Column from '../../components/Column/Column';
import styles from './BoardColumns.module.css';

const BoardColumns = () => {
    return (
        <div className={styles.columns}>
            <Column title="Backlog" status="backlog"/>
            <Column title="In Progress" status="in_progress"/>
            <Column title="Done" status="done"/>
        </div>
    );
};

export default BoardColumns;