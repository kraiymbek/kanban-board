import React from 'react';

import styles from './BoardPage.module.css';
import BoardHeader from "../../components/Board/BoardHeader";
import BoardColumns from "../../components/Board/BoardColumns";
import BoardSidebar from "../../components/Board/BoardSidebar";


const BoardPage = () => {

    return (
        <div className={styles.board}>
            <BoardHeader/>
            <div className={styles.main}>
                <BoardColumns/>
                <BoardSidebar/>
            </div>
        </div>
    );
};

export default BoardPage;