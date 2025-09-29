import React from 'react';
import {BrowserRouter as Router, Navigate, Route, Routes} from 'react-router-dom';
import Navigation from "./components/Navigation/Navigation";
import BoardPage from "./pages/BoardPage/BoardPage";
import IssueDetailPage from "./pages/IssueDetailPage/IssueDetailPage";
import SettingsPage from "./pages/SettingsPage/SettingsPage";
import Toast from "./components/Toast/Toast";
import {usePolling} from "./hooks/usePolling";

export const App = () => {
    usePolling();

    return (
        <Router>
            <Navigation/>
            <Routes>
                <Route path="/board" element={<BoardPage/>}/>
                <Route path="/issue/:id" element={<IssueDetailPage/>}/>
                <Route path="/settings" element={<SettingsPage/>}/>
                <Route path="*" element={<Navigate to="/board"/>}/>
            </Routes>
            <Toast/>
        </Router>
    );
}