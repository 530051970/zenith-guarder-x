import React from "react";
import { AUTHORS, Message, supportPromptItems } from "./config";
import "./chat.scss";
import FeedbackDialog from "./additional-info/feedback-dialog";

const ChatBubble = ({
  avatar,
  ariaLabel,
  type,
  hideAvatar,
  actions,
  children,
}: {
  avatar?: React.ReactNode;
  ariaLabel?: string;
  type?: "incoming" | "outgoing";
  hideAvatar?: boolean;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) => {
  return (
    <div
      className="chat-bubble"
      style={{
        padding: "8px",
        borderRadius: "8px",
      }}
      aria-label={ariaLabel}
    >
      <div
        style={{
          display: "flex",
          gap: "4px",
          flexDirection: "row",
        }}
      >
        {!hideAvatar && avatar && <div>{avatar}</div>}
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            {children}
            {actions && <div>{actions}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

const ChatBubbleAvatar = ({
  type,
  name,
  initials,
  loading,
}: {
  type: "user" | "gen-ai";
  name: string;
  initials?: string;
  loading?: boolean;
}) => {
  return (
    <div
      style={{
        width: "2rem",
        height: "2rem",
        borderRadius: "50%",
        backgroundColor: type === "gen-ai" ? "#0073bb" : "#f9fafb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: type === "gen-ai" ? "#fff" : "#000",
        fontSize: "12px",
        fontWeight: "bold",
        flexShrink: 0,
      }}
    >
      {loading ? (
        <span style={{ fontSize: "12px" }}>...</span>
      ) : (
        <span style={{ fontSize: "12px", fontWeight: "bold" }}>
          {initials || name.charAt(0)}
        </span>
      )}
    </div>
  );
};

const CodeViewActions = ({ contentToCopy }: { contentToCopy: string }) => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contentToCopy);
    } catch (err) {
      // Handle error
    }
  };
  return (
    <div>
      <button
        onClick={handleCopy}
        style={{
          padding: "4px 8px",
          fontSize: "12px",
          border: "1px solid #d1d5db",
          borderRadius: "4px",
          backgroundColor: "#fff",
          cursor: "pointer",
        }}
      >
        Copy code
      </button>
    </div>
  );
};

const FeedbackActions = ({
  contentToCopy,
  onNotHelpfulFeedback,
}: {
  contentToCopy: string;
  onNotHelpfulFeedback: () => void;
}) => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contentToCopy);
    } catch (err) {
      // Handle error
    }
  };
  return (
    <div
      style={{
        display: "flex",
        gap: "4px",
        flexDirection: "row",
      }}
    >
      <button
        onClick={handleCopy}
        style={{
          padding: "4px 8px",
          fontSize: "12px",
          border: "1px solid #d1d5db",
          borderRadius: "4px",
          backgroundColor: "#fff",
          cursor: "pointer",
        }}
      >
        Copy
      </button>
      <button
        onClick={onNotHelpfulFeedback}
        style={{
          padding: "4px 8px",
          fontSize: "12px",
          border: "1px solid #d1d5db",
          borderRadius: "4px",
          backgroundColor: "#fff",
          cursor: "pointer",
        }}
      >
        Not helpful
      </button>
    </div>
  );
};

export default function Messages({
  messages = [],
  setShowFeedbackDialog,
  addMessage,
}: {
  messages: Array<Message>;
  setShowFeedbackDialog: (index: number, show: boolean) => void;
  addMessage: (index: number, message: Message) => void;
}) {
  const latestMessage: Message = messages[messages.length - 1];

  const promptText = supportPromptItems.map((item) => item.text);

  return (
    <div className="messages" role="region" aria-label="Chat">
      <div
        aria-live={latestMessage?.type === "alert" ? "assertive" : "polite"}
        aria-atomic="true"
        style={{
          position: "absolute",
          left: "-10000px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        {latestMessage?.type === "alert" && latestMessage.header}
        {latestMessage?.content}
        {latestMessage?.type === "chat-bubble" &&
          latestMessage.supportPrompts &&
          `There are ${promptText.length} support prompts accompanying this message. ${promptText}`}
      </div>

      {messages.map((message, index) => {
        if (message.type === "alert") {
          return (
            <div
              key={"error-alert" + index}
              className="alert-error"
              data-testid={"error-alert" + index}
            >
              <div className="alert-error-header">{message.header}</div>
              <div className="alert-error-content">{message.content}</div>
            </div>
          );
        }

        const author = AUTHORS[message.authorId];

        return (
          <div
            key={message.authorId + message.timestamp}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <ChatBubble
              avatar={
                <ChatBubbleAvatar {...author} loading={message.avatarLoading} />
              }
              ariaLabel={`${author.name} at ${message.timestamp}`}
              type={author.type === "gen-ai" ? "incoming" : "outgoing"}
              hideAvatar={message.hideAvatar}
              actions={
                message.actions === "code-view" ? (
                  <CodeViewActions
                    contentToCopy={message.contentToCopy || ""}
                  />
                ) : message.actions === "feedback" ? (
                  <FeedbackActions
                    contentToCopy={message.contentToCopy || ""}
                    onNotHelpfulFeedback={() =>
                      setShowFeedbackDialog(index, true)
                    }
                  />
                ) : null
              }
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <div key={message.authorId + message.timestamp + "content"}>
                  {message.content}
                </div>
                {message.files && message.files.length > 0 && (
                  <div>
                    <div
                      style={{
                        display: "flex",
                        gap: "4px",
                        flexDirection: "row",
                      }}
                    >
                      {message.files.slice(0, 3).map((file, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: "2px",
                            fontSize: "12px",
                          }}
                        >
                          📄 {file.name}
                        </div>
                      ))}
                      {message.files.length > 3 && (
                        <div
                          style={{
                            fontSize: "12px",
                            color: "#545b64",
                          }}
                        >
                          +{message.files.length - 3} more
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </ChatBubble>

            {message.showFeedbackDialog && (
              <div className="other-content-vertically-align">
                <FeedbackDialog
                  onDismiss={() => setShowFeedbackDialog(index, false)}
                  onSubmit={() => {
                    setShowFeedbackDialog(index, false);
                    addMessage(index + 1, {
                      type: "chat-bubble",
                      authorId: "gen-ai",
                      content:
                        "Your feedback has been submitted. Thank you for your additional feedback.",
                      timestamp: new Date().toLocaleTimeString(),
                      hideAvatar: true,
                    });
                  }}
                />
              </div>
            )}

            {latestMessage.type === "chat-bubble" &&
              latestMessage.supportPrompts &&
              index === messages.length - 1 && (
                <div className="other-content-vertically-align">
                  {message.supportPrompts}
                </div>
              )}
          </div>
        );
      })}
    </div>
  );
}
