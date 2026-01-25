// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React, { useState } from "react";

import Alert from "@cloudscape-design/components/alert";
import Box from "@cloudscape-design/components/box";
import SpaceBetween from "@cloudscape-design/components/space-between";
import { Avatar } from "@cloudscape-design/chat-components";

// import FeedbackDialog from "./additional-info/feedback-dialog";
import { AUTHORS, Message, supportPromptItems } from "./config";

import "./chat.scss";
import FeedbackDialog from "./additional-info/feedback-dialog";
// import Avatar from "react-avatar";
import { FeedbackActions, CodeViewActions } from "./common-components";

const ChatBubble = ({
  avatar,
  ariaLabel,
  type,
  name,
  hideAvatar,
  actions,
  children,
}: {
  avatar?: React.ReactNode;
  ariaLabel?: string;
  type?: "incoming" | "outgoing";
  name: string;
  hideAvatar?: boolean;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) => {
  return (
    <div
      style={{
        padding: "var(--space-scaled-s)",
        borderRadius: "var(--border-radius-default)",
      }}
      aria-label={ariaLabel}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "var(--space-scaled-m, 12px)",
          flexWrap: "nowrap",
          alignItems: "flex-start",
        }}
      >
        {!hideAvatar && avatar && <div style={{ flexShrink: 0 }}>{avatar}</div>}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            lineHeight: "var(--line-height-heading-m-uoaqdh, 22px)",
            backgroundColor: name === "ai" ? "#f6f6f9" : "#ffffff",
            padding: "12px",
            paddingTop: name === "ai" ? 12 : 6,
            borderRadius: "var(--border-radius-default, 8px)",
            fontSize: "var(--font-size-body-m-uoaqdh, 15px)",
          }}
        >
          <SpaceBetween size="xs" direction="vertical">
            {children}
            {actions && <Box>{actions}</Box>}
          </SpaceBetween>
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
  return name !== "ai" ? (
    <Avatar initials={name} width={35} ariaLabel={name} />
  ) : (
    // <Avatar
    //   color="gen-ai"
    //   iconName={"gen-ai" as any}
    //   // tooltipText={name}
    //   loading={loading}
    //   ariaLabel={"search"}
    //   width={35}
    // />
    <Avatar
      ariaLabel="A cute corgi!"
      imgUrl="/imgs/ai-assistant.png"
      width={39}
    />
  );
};

// const CodeViewActions = ({ contentToCopy }: { contentToCopy: string }) => {
//   const handleCopy = async () => {
//     try {
//       await navigator.clipboard.writeText(contentToCopy);
//     } catch (err) {
//       // Handle error
//     }
//   };
//   return (
//     <Box>
//       <button
//         onClick={handleCopy}
//         style={{ padding: "4px 8px", fontSize: "12px" }}
//       >
//         Copy code
//       </button>
//     </Box>
//   );
// };

// const FeedbackActions = ({
//   contentToCopy,
//   onNotHelpfulFeedback,
// }: {
//   contentToCopy: string;
//   onNotHelpfulFeedback: () => void;
// }) => {
//   const handleCopy = async () => {
//     try {
//       await navigator.clipboard.writeText(contentToCopy);
//     } catch (err) {
//       // Handle error
//     }
//   };
//   return (
//     <SpaceBetween size="xs" direction="horizontal">
//       <button
//         onClick={handleCopy}
//         style={{ padding: "4px 8px", fontSize: "12px" }}
//       >
//         Copy
//       </button>
//       <button
//         onClick={onNotHelpfulFeedback}
//         style={{ padding: "4px 8px", fontSize: "12px" }}
//       >
//         Not helpful!!!!!
//       </button>
//     </SpaceBetween>
//   );
// };

export default function Messages({
  messages = [],
  setShowFeedbackDialog,
  addMessage,
}: {
  messages: Array<Message>;
  setShowFeedbackDialog: (index: number, show: boolean) => void;
  addMessage: (index: number, message: Message) => void;
  // displayName: string;
}) {
  const latestMessage: Message = messages[messages.length - 1];
  // const [displayName, setDisplayName] = useState("Guest");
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
            <Alert
              key={"error-alert" + index}
              header={message.header}
              type="error"
              statusIconAriaLabel="Error"
              data-testid={"error-alert" + index}
            >
              {message.content}
            </Alert>
          );
        }

        const author = AUTHORS[message.authorId] || {
          type: "user" as const,
          name: message.authorId,
        };

        return (
          <SpaceBetween size="m" key={message.authorId + message.timestamp}>
            <ChatBubble
              avatar={
                <ChatBubbleAvatar {...author} loading={message.avatarLoading} />
              }
              ariaLabel={`${author.name} at ${message.timestamp}`}
              type={author.type === "gen-ai" ? "incoming" : "outgoing"}
              name={author.name}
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
              <SpaceBetween size="xs">
                <div key={message.authorId + message.timestamp + "content"}>
                  {message.content}
                </div>
                {message.files && message.files.length > 0 && (
                  <Box>
                    <SpaceBetween size="xs" direction="horizontal">
                      {message.files.slice(0, 3).map((file, idx) => (
                        <Box key={idx} padding="xxs" fontSize="body-s">
                          {file.name}
                        </Box>
                      ))}
                      {message.files.length > 3 && (
                        <Box fontSize="body-s" color="text-body-secondary">
                          +{message.files.length - 3} more
                        </Box>
                      )}
                    </SpaceBetween>
                  </Box>
                )}
              </SpaceBetween>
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
          </SpaceBetween>
        );
      })}
    </div>
  );
}
