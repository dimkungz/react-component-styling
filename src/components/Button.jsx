/** @jsxImportSource @emotion/react */ 
import { css } from '@emotion/react';

function Button({ type: buttonType, message }) {
    
    let bgColor = "#6B7280"; // ปรับจากคลาส Tailwind เป็นรหัสสีปกติเพื่อให้ปลอดภัยกับ Emotion

    if (buttonType === "Primary") {
        bgColor = "#074EE8";
    } else if (buttonType === "Secondary") {
        bgColor = "#07A4E8";
    }

    const buttonStyle = css`
        /* ❌ ลบ position: absolute, top, left ออกเพื่อให้ปุ่มไม่ทับกัน */
        width: 330.96px;
        height: 50px;
        border-radius: 4px;
        font-family: 'Sarabun', sans-serif;
        font-weight: 400;
        font-size: 16px;
        line-height: 18px;
        color: #FFFFFF;
        border: none;
        cursor: pointer;
        background-color: ${bgColor}; 
    `;

    return (
        <button css={buttonStyle}>
            {message}
        </button>
    );
}

export default Button;