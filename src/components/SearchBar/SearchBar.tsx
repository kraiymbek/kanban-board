import React from 'react';
import styles from './SearchBar.module.css';
import {useIssues} from "../../hooks/useIssues";

const SearchBar = () => {
    const {searchQuery, setSearchQuery} = useIssues();

    return (
        <div className={styles.searchContainer}>
            <input
                type="text"
                placeholder="Search by title or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`${styles.searchInput} input`}
                aria-label="Search issues by title or tags"
            />
        </div>
    );
};

export default SearchBar;