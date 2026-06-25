/** @jsxImportSource @emotion/react */ 
import { css } from '@emotion/react';

const icons = {
    error: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M16 16s-1.5-2-4-2-4 2-4 2"></path>
            <line x1="9" y1="9" x2="9.01" y2="9"></line>
            <line x1="15" y1="9" x2="15.01" y2="9"></line>
        </svg>
    ),
    warning: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
    ),
    info: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
        </svg>
    ),
    success: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    )
};

function Alert({ type = "info", message }) {
    
    const config = {
        error: {
            bgColor: "#FADBD8",
            textColor: "#78281F",
            iconColor: "#E74C3C"
        },
        warning: {
            bgColor: "#FDEBD0",
            textColor: "#7E5109",
            iconColor: "#E67E22"
        },
        info: {
            bgColor: "#FCF3CF",
            textColor: "#7D6608",
            iconColor: "#F1C40F"
        },
        success: {
            bgColor: "#D5F5E3",
            textColor: "#196F3D",
            iconColor: "#2ECC71"
        }
    };

    const currentTheme = config[type] || config.info;

    const alertStyle = css`
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 20px;
        margin-bottom: 16px;
        border-radius: 8px;
        width: 100%;
        max-width: 600px; /* สามารถปรับความกว้างได้ตามต้องการ */
        box-sizing: border-box;
        font-family: 'Sarabun', sans-serif;
        font-weight: 600;
        font-size: 16px;
        background-color: ${currentTheme.bgColor};
        color: ${currentTheme.textColor};

        .alert-icon {
            display: flex;
            align-items: center;
            color: ${currentTheme.iconColor};
        }

        .alert-message {
            flex-grow: 1;
        }
    `;

    return (
        <div css={alertStyle}>
            <div className="alert-icon">
                {icons[type] || icons.info}
            </div>
            <div className="alert-message">
                {message}
            </div>
        </div>
    );
}

export default Alert;