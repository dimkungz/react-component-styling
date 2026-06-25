/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const baseButtonStyle = css`
  padding: 12px 24px;
  min-width: 200px;
  border: none;
  border-radius: 4px;
  color: white;
  font-size: 16px;
  font-weight: 400;
  cursor: pointer;
  font-family: inherit;
  margin-left: 20px;
  margin-right: 20px;
`;

const primaryStyle = css`
  background-color: #2f80ed;
`;

const secondaryStyle = css`
  background-color: #22b8cf;
`;

function Button({ className, children }) {
  const variantStyle =
    className === "Primary"
      ? primaryStyle
      : className === "Secondary"
        ? secondaryStyle
        : null;

  return (
    <button className={className} css={[baseButtonStyle, variantStyle]}>
      {children}
    </button>
  );
}

export default Button;
