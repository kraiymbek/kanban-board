import React from 'react';
import {Link} from 'react-router-dom';
import styles from './Navigation.module.css';
import {useIssues} from "../../hooks/useIssues";
import {useUser} from "../../hooks/useUser";

const Navbar = () => {
    const {lastSync, isLoading} = useIssues();
    const {user} = useUser();

    return (
        <nav className={styles.navbar}>
            <div className={styles.navLeft}>
                <Link to="/board" className={`${styles.link} ${styles.logo}`}>Issue Board</Link>
            </div>
            <div className={styles.navRight}>
                <span className={styles.userInfo}>Welcome, {user.name} ({user.role})</span>
                <span className={styles.syncInfo}>
                    <span>Last Sync: </span>
                    {isLoading ?
                        <span className={styles.spinner}/> : (lastSync ? lastSync.toLocaleTimeString() : 'N/A')}
                </span>
                <Link to="/settings" className={`${styles.settingsLink} button button-primary`}>Settings</Link>
            </div>
        </nav>
    );
};

export default Navbar;