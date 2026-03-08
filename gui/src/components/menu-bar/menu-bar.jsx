/**
 * DuckyMod - MenuBar Component
 * Based on PenguinMod-Gui MenuBar
 * Primary color: #FFD700 (Golden Yellow)
 */

import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import styles from './menu-bar.css';

// DuckyMod Logo SVG inline
const DuckyLogo = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Duck body */}
        <ellipse cx="20" cy="26" rx="13" ry="10" fill="#FFD700"/>
        {/* Duck head */}
        <circle cx="28" cy="16" r="8" fill="#FFD700"/>
        {/* Duck eye */}
        <circle cx="30" cy="14" r="1.5" fill="#333"/>
        {/* Duck beak */}
        <path d="M35 16 L40 15 L40 17 Z" fill="#FFA500"/>
        {/* Duck wing */}
        <ellipse cx="18" cy="25" rx="6" ry="4" fill="#FFC200" transform="rotate(-15 18 25)"/>
        {/* Water ripples */}
        <path d="M8 35 Q14 32 20 35 Q26 38 32 35" stroke="#5CB1D6" strokeWidth="1.5" fill="none"/>
    </svg>
);

const MenuBar = ({
    projectTitle,
    onProjectTitleChange,
    onClickNew,
    onClickSave,
    onClickLoad,
    onClickShare,
    isFullScreen,
    username,
}) => (
    <div className={styles.menuBar}>
        {/* Logo + Brand */}
        <div className={styles.logoSection}>
            <DuckyLogo />
            <span className={styles.brandName}>DuckyMod</span>
        </div>

        {/* Nav Menus */}
        <div className={styles.navSection}>
            <div className={styles.menuGroup}>
                <button className={styles.menuItem} onClick={onClickNew}>
                    🆕 New
                </button>
                <button className={styles.menuItem} onClick={onClickLoad}>
                    📂 Load
                </button>
                <button className={styles.menuItem} onClick={onClickSave}>
                    💾 Save
                </button>
            </div>

            {/* Project Title */}
            <input
                className={styles.projectTitle}
                type="text"
                value={projectTitle}
                onChange={onProjectTitleChange}
                placeholder="DuckyMod Project"
                spellCheck={false}
            />
        </div>

        {/* Right side */}
        <div className={styles.rightSection}>
            <button
                className={classNames(styles.shareButton)}
                onClick={onClickShare}
            >
                🦆 Share
            </button>
            {username && (
                <div className={styles.userSection}>
                    <span className={styles.username}>{username}</span>
                </div>
            )}
        </div>
    </div>
);

MenuBar.propTypes = {
    projectTitle:         PropTypes.string,
    onProjectTitleChange: PropTypes.func,
    onClickNew:           PropTypes.func,
    onClickSave:          PropTypes.func,
    onClickLoad:          PropTypes.func,
    onClickShare:         PropTypes.func,
    isFullScreen:         PropTypes.bool,
    username:             PropTypes.string,
};

MenuBar.defaultProps = {
    projectTitle: 'DuckyMod Project',
    isFullScreen: false,
};

export default MenuBar;
