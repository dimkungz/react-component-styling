// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

// 1. กำหนดสไตล์ร่วมกันที่ปุ่มทุกแบบต้องมี
const baseButtonStyle = css`
  padding: 12px 36px; /* ขนาด Large */
  font-size: 16px;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;
`;

// 2. กำหนดสไตล์เฉพาะของแต่ละ Variant
const variantStyles = {
  primary: css`
    background-color: #0b57d0;
  `,
  secondary: css`
    background-color: #10a5e5;
  `,
};

// 3. สร้าง Component และนำสไตล์มาประกอบกันผ่าน css prop
export default function Button({ variant = 'primary', children, ...props }) {
  return (
    <button
      // นำ base style มารวมกับ variant style ที่ส่งเข้ามา
      css={[baseButtonStyle, variantStyles[variant]]}
      {...props}
    >
      {children}
    </button>
  );
}
