import React from 'react';
import ReactDOM from "react-dom/client";

import './index.css';
import reportWebVitals from './reportWebVitals';
import {App} from "./App";
import {ThemeProvider} from "./hooks/useTheme";
import {IssueProvider} from "./hooks/useIssues";
import {UserProvider} from "./hooks/useUser";

const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);
root.render(
    <React.StrictMode>
        <ThemeProvider>
            <UserProvider>
                <IssueProvider>
                    <App/>
                </IssueProvider>
            </UserProvider>
        </ThemeProvider>
    </React.StrictMode>
);
reportWebVitals();


