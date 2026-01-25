import React, { useEffect, useRef } from "react";
import Dialog from "./dialog";

export default function FeedbackDialog({
  onDismiss,
  onSubmit,
}: {
  onDismiss: () => void;
  onSubmit: () => void;
}) {
  const [feedbackOptions, setFeedbackOptions] = React.useState({
    harmful: false,
    incomplete: false,
    inaccurate: false,
    other: false,
  });
  const [feedbackText, setFeedbackText] = React.useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    triggerRef.current = document.activeElement as HTMLElement;
    dialogRef.current?.focus();
    return () => {
      triggerRef.current?.focus();
    };
  }, [dialogRef]);

  const selectOption = (option: string, checked: boolean) =>
    setFeedbackOptions({ ...feedbackOptions, [option]: checked });

  const isFeedbackOptionSelected = Object.values(feedbackOptions).some(
    (val) => !!val
  );
  const isSubmittable = isFeedbackOptionSelected || feedbackText.length > 0;

  const submitFeedback = () => {
    if (!isSubmittable) {
      return;
    }
    onSubmit();
  };

  return (
    <Dialog
      ariaLabel="Feedback dialog"
      ref={dialogRef}
      onDismiss={onDismiss}
      footer={
        <div
          style={{ display: "flex", flexDirection: "row-reverse", gap: "4px" }}
        >
          <button
            data-testid="feedback-submit-button"
            onClick={submitFeedback}
            aria-label="Submit form"
            disabled={!isSubmittable}
            style={{
              padding: "8px 16px",
              border: "none",
              borderRadius: "4px",
              backgroundColor: "#0066cc",
              color: "#fff",
              cursor: isSubmittable ? "pointer" : "not-allowed",
              opacity: isSubmittable ? 1 : 0.5,
            }}
          >
            Submit
          </button>

          <button
            onClick={onDismiss}
            aria-label="Close dialog"
            data-testid="feedback-close-button"
            style={{
              padding: "8px 16px",
              border: "none",
              borderRadius: "4px",
              backgroundColor: "transparent",
              color: "#0066cc",
              cursor: "pointer",
            }}
          >
            Close
          </button>
        </div>
      }
    >
      <div>
        <div
          style={{
            fontSize: "18px",
            fontWeight: "bold",
            marginBottom: "16px",
          }}
        >
          Tell us more - <i>optional</i>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              What did you dislike about the response?
            </label>
            <div
              style={{
                display: "flex",
                gap: "16px",
                flexDirection: "row",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  data-testid="feedback-checkbox-harmful"
                  checked={feedbackOptions.harmful}
                  onChange={(e) => selectOption("harmful", e.target.checked)}
                />
                Harmful
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={feedbackOptions.incomplete}
                  onChange={(e) => selectOption("incomplete", e.target.checked)}
                />
                Incomplete
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={feedbackOptions.inaccurate}
                  onChange={(e) => selectOption("inaccurate", e.target.checked)}
                />
                Inaccurate
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={feedbackOptions.other}
                  onChange={(e) => selectOption("other", e.target.checked)}
                />
                Other
              </label>
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              Additional notes
            </label>
            <textarea
              rows={3}
              onChange={(e) => setFeedbackText(e.target.value)}
              value={feedbackText}
              placeholder={"Additional feedback"}
              style={{
                width: "100%",
                padding: "8px",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                fontSize: "14px",
                fontFamily: "inherit",
              }}
            />
          </div>
        </div>
      </div>
    </Dialog>
  );
}
