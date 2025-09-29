import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import styles from './SettingsPage.module.css';
import {useTheme} from '../../hooks/useTheme';
import {useUser} from "../../hooks/useUser";
import {User} from "../../types";

const SettingsPage = () => {
    const {setUserRole, user} = useUser();
    const navigate = useNavigate();
    const {theme, toggleTheme} = useTheme();
    const [selectedRole, setSelectedRole] = useState(user.role);

    const handleRoleChange = (newRole: User['role']) => {
        setSelectedRole(newRole);
    };

    const handleSave = () => {
        if (selectedRole !== user.role) {
            setUserRole(selectedRole)
        }
    };

    const handleBack = () => {
        navigate(-1);
    };

    return (
        <div className={styles.settings}>
            <h1 className={styles.settingsTitle}>Settings</h1>
            <div className={styles.settingsSection}>
                <h2 className={styles.sectionTitle}>User Role</h2>
                <select
                    value={selectedRole}
                    onChange={(e) => handleRoleChange(e.target.value as 'admin' | 'contributor')}
                    className="input"
                    aria-label="Select user role"
                >
                    <option value="admin">Admin</option>
                    <option value="contributor">Contributor</option>
                </select>
                <div className={styles.roleDescription}>
                    <p><strong>Admin:</strong> Full access to move issues, update status, and edit ranks.</p>
                    <p><strong>Contributor:</strong> Read-only view; cannot modify issues.</p>
                </div>
                <div className={styles.buttonGroup}>
                    <button
                        onClick={handleSave}
                        className="button button-success"
                        disabled={selectedRole === user.role}
                        aria-label="Save settings"
                    >
                        Save
                    </button>
                </div>
            </div>
            <div className={styles.settingsSection}>
                <h2 className={styles.sectionTitle}>Theme</h2>
                <button
                    onClick={toggleTheme}
                    className="button button-primary"
                    aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                >
                    Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
                </button>
            </div>
            <button
                onClick={handleBack}
                className="button button-primary"
                aria-label="Go back to previous page"
            >
                Back
            </button>
        </div>
    );
};

export default SettingsPage;