import React from 'react';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filters from '../../components/Filters/Filters';
import styles from './BoardHeader.module.css';

const BoardHeader = () => {
    return (
        <header className={styles.header}>
            <SearchBar/>
            <Filters/>
        </header>
    );
};

export default BoardHeader;