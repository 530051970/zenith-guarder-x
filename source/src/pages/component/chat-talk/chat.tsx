import React, { useEffect, useRef, useState } from "react";
import {
  getInitialMessages,
  getInvalidPromptResponse,
  getLoadingMessage,
  Message,
  responseList,
  supportPromptItems,
  supportPromptMessageOne,
  supportPromptMessageTwo,
  VALID_PROMPTS,
  validLoadingPrompts,
} from "./config";
import "./chat.scss";
import Messages from "./messages";
import { FittedContainer, ScrollableContainer } from "./common-components";

interface SupportPromptItemClickDetail {
  id: string;
}

export default function Chat() {
  const waitTimeBeforeLoading = 300;
  const waitTimeBeforeResponse = (isLoadingPrompt: boolean = false) =>
    isLoadingPrompt ? 4000 : 1500;

  const [isGenAiResponseLoading, setIsGenAiResponseLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const [files, setFiles] = useState<File[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [areFilesDragging, setAreFilesDragging] = useState(false);

  const onSupportPromptClick = (detail: SupportPromptItemClickDetail) => {
    let newMessage: Message;

    if (detail.id === "typescript") {
      newMessage = supportPromptMessageOne;
    }

    if (detail.id === "expand") {
      newMessage = supportPromptMessageTwo;
    }

    const supportPromptText = supportPromptItems.find(
      (item) => item.id === detail.id
    )?.text;

    const newUserMessage: Message = {
      type: "chat-bubble",
      authorId: "user-jane-doe",
      content: supportPromptText,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prevMessages) => [...prevMessages, newUserMessage]);

    setTimeout(() => {
      setIsGenAiResponseLoading(true);
      setMessages((prevMessages) => [...prevMessages, getLoadingMessage()]);

      setTimeout(() => {
        setMessages((prevMessages) => {
          prevMessages.splice(prevMessages.length - 1, 1, newMessage!);
          return prevMessages;
        });

        setIsGenAiResponseLoading(false);
      }, waitTimeBeforeResponse());
    }, waitTimeBeforeLoading);
  };

  const setShowFeedbackDialog = (index: number, show: boolean) => {
    setMessages((prevMessages) => {
      const updatedMessages = [...prevMessages];
      const updatedMessage = {
        ...prevMessages[index],
        showFeedbackDialog: show,
      };
      updatedMessages.splice(index, 1, updatedMessage);
      return updatedMessages;
    });
  };

  const lastMessageContent = messages[messages.length - 1]?.content;

  useEffect(() => {
    const res = getInitialMessages(onSupportPromptClick);
    setMessages(res);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setTimeout(() => {
      if (messagesContainerRef.current) {
        messagesContainerRef.current.scrollTop =
          messagesContainerRef.current.scrollHeight;
      }
    }, 0);
  }, [lastMessageContent]);

  // Note: Prompt sending is handled in the parent component (index.tsx)

  // Note: Input handling is done in the parent component (index.tsx)

  useEffect(() => {
    const handleDragEnter = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.dataTransfer?.types.includes("Files")) {
        setAreFilesDragging(true);
      }
    };

    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };

    const handleDragLeave = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!e.relatedTarget || (e.relatedTarget as Node).nodeName === "HTML") {
        setAreFilesDragging(false);
      }
    };

    document.addEventListener("dragenter", handleDragEnter);
    document.addEventListener("dragover", handleDragOver);
    document.addEventListener("dragleave", handleDragLeave);

    return () => {
      document.removeEventListener("dragenter", handleDragEnter);
      document.removeEventListener("dragover", handleDragOver);
      document.removeEventListener("dragleave", handleDragLeave);
    };
  }, []);

  const addMessage = (index: number, message: Message) => {
    setMessages((prevMessages) => {
      const updatedMessages = [...prevMessages];
      updatedMessages.splice(index, 0, message);
      return updatedMessages;
    });
  };

  return (
    <div className="chat-container">
      {showAlert && (
        <div className="alert-container">
          <div className="alert-header">
            <span>Info</span>
            <button
              onClick={() => setShowAlert(false)}
              className="alert-dismiss"
              aria-label="Dismiss"
            >
              ×
            </button>
          </div>
          <div className="alert-content">
            <details>
              <summary style={{ cursor: "pointer", color: "#0066cc" }}>
                This demo showcases how to use generative AI components to build
                a generative AI chat. The interactions and functionality are
                limited.
              </summary>
              {responseList}
            </details>
          </div>
        </div>
      )}

      <FittedContainer>
        <div data-testid="chat-container">
          <ScrollableContainer ref={messagesContainerRef}>
            <Messages
              messages={messages}
              setShowFeedbackDialog={setShowFeedbackDialog}
              addMessage={addMessage}
            />
          </ScrollableContainer>
        </div>
      </FittedContainer>
    </div>
  );
}
