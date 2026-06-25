// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

const baseAlertStyle = css`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid;
  font-weight: bold;
  font-size: 16px;
`;

const variantStyles = {
  error: css`
    background-color: #fde8e8;
    border-color: #f5b5b5;
    color: #7f1d1d;
  `,
  warning: css`
    background-color: #fff4e5;
    border-color: #f5c48a;
    color: #9a3412;
  `,
  info: css`
    background-color: #fefce8;
    border-color: #f5e08a;
    color: #854d0e;
  `,
  success: css`
    background-color: #ecfdf5;
    border-color: #86efac;
    color: #065f46;
  `,
};

const icons = {
  error: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <circle cx="9" cy="10" r="1" fill="currentColor" />
      <circle cx="15" cy="10" r="1" fill="currentColor" />
      <path d="M9 15c1 1 2 1.5 3 1.5s2-.5 3-1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  warning: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3L2 21h20L12 3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 9v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1" fill="currentColor" />
    </svg>
  ),
  info: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path d="M12 10v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="7" r="1" fill="currentColor" />
    </svg>
  ),
  success: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path d="M8 12l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export default function Alert({ variant = 'info', children, ...props }) {
  return (
    <div css={[baseAlertStyle, variantStyles[variant]]} role="alert" {...props}>
      {icons[variant]}
      <span>{children}</span>
    </div>
  );
}
