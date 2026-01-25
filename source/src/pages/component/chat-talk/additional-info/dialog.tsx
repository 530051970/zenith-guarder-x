import React from "react";
import "./dialog.scss";

const Dialog = React.forwardRef(
  (
    {
      children,
      footer,
      onDismiss,
      ariaLabel,
    }: {
      children: React.ReactNode;
      footer: React.ReactNode;
      onDismiss: () => void;
      ariaLabel: string;
    },
    ref: React.Ref<HTMLDivElement>
  ) => {
    return (
      <div
        ref={ref}
        className="dialog"
        role="dialog"
        aria-label={ariaLabel}
        aria-modal="false"
        tabIndex={-1}
      >
        <div className="content">
          <div className="dismiss">
            <button
              onClick={onDismiss}
              aria-label="Close dialog"
              data-testid="dialog-dismiss-button"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "20px",
                padding: "4px",
                color: "#545b64",
              }}
            >
              ×
            </button>
          </div>

          <div className="inner-content">{children}</div>
        </div>

        <div className="footer">{footer}</div>
      </div>
    );
  }
);

Dialog.displayName = "Dialog";

export default Dialog;
