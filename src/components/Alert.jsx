/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const baseAlertStyle = css`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  font-weight: bold;
  color: #333;
  font-size: 16px;
  font-family: inherit;
  box-sizing: border-box;
  min-width: 360px;
  margin-top: 20px;
`;

const errorStyle = css`
  background-color: #ffe2e2;
  border: none;
  border-radius: 8px;
`;

const warningStyle = css`
  background-color: #ffebd5;
  border: none;
  border-radius: 8px;
`;

const infoStyle = css`
  background-color: #fff8dc;
  border: none;
  border-radius: 8px;
`;

const successStyle = css`
  background-color: #d9f5e5;
  border: none;
  border-radius: 8px;
`;

const iconStyle = css`
  width: 24px;
  height: 24px;
  flex-shrink: 0;
`;

const alertMessages = {
  Error: "This is error alert box",
  Warning: "This is warning alert box",
  Info: "This is info alert box",
  Success: "This is success alert box",
};

const alertIcons = {
  Error: (
    <svg css={iconStyle} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="#dc3545" strokeWidth="2" />
      <circle cx="9" cy="10" r="1" fill="#dc3545" />
      <circle cx="15" cy="10" r="1" fill="#dc3545" />
      <path
        d="M9 15c.667.667 1.333 1 3 1s2.333-.333 3-1"
        stroke="#dc3545"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  Warning: (
    <svg css={iconStyle} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3L2 21h20L12 3z"
        stroke="#fd7e14"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 9v5"
        stroke="#fd7e14"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="17" r="1" fill="#fd7e14" />
    </svg>
  ),
  Info: (
    <svg css={iconStyle} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="#fd7e14" strokeWidth="2" />
      <path
        d="M12 8v1"
        stroke="#fd7e14"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 11v5"
        stroke="#fd7e14"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  Success: (
    <svg css={iconStyle} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="#28a745" strokeWidth="2" />
      <path
        d="M8 12l3 3 5-6"
        stroke="#28a745"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

function Alert({ className }) {
  const variantStyle =
    className === "Error"
      ? errorStyle
      : className === "Warning"
        ? warningStyle
        : className === "Info"
          ? infoStyle
          : className === "Success"
            ? successStyle
            : null;

  return (
    <div className={className} css={[baseAlertStyle, variantStyle]}>
      {alertIcons[className]}
      <span>{alertMessages[className]}</span>
    </div>
  );
}

export default Alert;
