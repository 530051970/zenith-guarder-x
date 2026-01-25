// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React, { useCallback, useEffect, useRef, useState } from "react";
import Avatar from "react-avatar";
import jwtDecode from "jwt-decode";

import Alert from "@cloudscape-design/components/alert";
import Box from "@cloudscape-design/components/box";
import Container from "@cloudscape-design/components/container";
import ExpandableSection from "@cloudscape-design/components/expandable-section";
import Button from "@cloudscape-design/components/button";
import Header from "@cloudscape-design/components/header";
// import Icon from "@cloudscape-design/components/icon";
import Link from "@cloudscape-design/components/link";
import Textarea from "@cloudscape-design/components/textarea";
import SpaceBetween from "@cloudscape-design/components/space-between";

import { isVisualRefresh } from "./apply-mode";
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
import { OIDC_STORAGE, OIDC_PROVIDER } from "@/common/const";
import "./chat.scss";
import Messages from "./messages";
import { FittedContainer, ScrollableContainer } from "./common-components";

interface SupportPromptItemClickDetail {
  id: string;
}

export default function Chat() {
  const waitTimeBeforeLoading = 300;
  // The loading state will be shown for 4 seconds for loading prompt and 1.5 seconds for rest of the prompts
  const waitTimeBeforeResponse = (isLoadingPrompt: boolean = false) =>
    isLoadingPrompt ? 4000 : 1500;

  const [prompt, setPrompt] = useState("");
  const [isGenAiResponseLoading, setIsGenAiResponseLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [displayName, setDisplayName] = useState("Guest");
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const [files, setFiles] = useState<File[]>([]);
  const promptInputRef = useRef<HTMLTextAreaElement>(null);
  const promptInputContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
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
      authorId: displayName,
      content: supportPromptText,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prevMessages) => [...prevMessages, newUserMessage]);

    promptInputRef.current?.focus();

    setTimeout(() => {
      setIsGenAiResponseLoading(true);
      setMessages((prevMessages) => [...prevMessages, getLoadingMessage()]);

      setTimeout(() => {
        setMessages((prevMessages) => {
          prevMessages.splice(prevMessages.length - 1, 1, newMessage);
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
    // setMessages(getInitialMessages(onSupportPromptClick));
    const res = getInitialMessages(onSupportPromptClick);
    setMessages(res);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let displayName = "Guest";
    const oidc = localStorage.getItem(OIDC_STORAGE);
    if (oidc) {
      const oidcRes = JSON.parse(oidc);
      const authToken = localStorage.getItem(
        `oidc.${oidcRes.provider}.${oidcRes.clientId}`
      );
      if (authToken) {
        const token = JSON.parse(authToken);
        if (oidcRes.provider === OIDC_PROVIDER.AUTHING) {
          const idToken = token.id_token;
          const idTokenRes: any = jwtDecode(idToken);
          displayName =
            idTokenRes?.name ||
            idTokenRes?.email ||
            idTokenRes?.nickname ||
            displayName;
        } else {
          displayName = oidcRes.username?.split("@")[0] || displayName;
        }
      }
    }
    setDisplayName(displayName);
  }, []);

  useEffect(() => {
    // Scroll to the bottom to show the new/latest message
    setTimeout(() => {
      if (messagesContainerRef.current) {
        messagesContainerRef.current.scrollTop =
          messagesContainerRef.current.scrollHeight;
      }
    }, 0);
  }, [lastMessageContent]);

  const onPromptSend = useCallback(
    ({ detail: { value } }: { detail: { value: string } }) => {
      if (
        (!value && files.length === 0) ||
        (value.length === 0 && files.length === 0) ||
        isGenAiResponseLoading
      ) {
        return;
      }

      const newMessage: Message = {
        type: "chat-bubble",
        authorId: displayName,
        content: value,
        timestamp: new Date().toLocaleTimeString(),
        files,
      };

      let fileValue = files;

      setMessages((prevMessages) => [...prevMessages, newMessage]);
      setPrompt("");
      setFiles([]);

      const lowerCasePrompt = value.toLowerCase();

      const isLoadingPrompt = validLoadingPrompts.includes(lowerCasePrompt);

      // Show loading state
      setTimeout(() => {
        setIsGenAiResponseLoading(true);
        setMessages((prevMessages) => [...prevMessages, getLoadingMessage()]);

        setTimeout(() => {
          const validPrompt =
            fileValue.length > 0
              ? VALID_PROMPTS.find(({ prompt }) => prompt.includes("file"))
              : VALID_PROMPTS.find(({ prompt }) =>
                  prompt.includes(lowerCasePrompt)
                );

          // Send Gen-AI response, replacing the loading chat bubble
          setMessages((prevMessages) => {
            const response = validPrompt
              ? validPrompt.getResponse(onSupportPromptClick)
              : getInvalidPromptResponse();

            prevMessages.splice(prevMessages.length - 1, 1, response);
            return prevMessages;
          });
          setIsGenAiResponseLoading(false);
          fileValue = [];
        }, waitTimeBeforeResponse(isLoadingPrompt));
      }, waitTimeBeforeLoading);
    },
    [files, isGenAiResponseLoading, onSupportPromptClick]
  );

  useEffect(() => {
    // Find the native textarea element within the Textarea component
    const textareaContainer = promptInputContainerRef.current;
    if (!textareaContainer) return;

    // Cloudscape Textarea wraps the native textarea, so we need to find it
    const textarea = textareaContainer.querySelector(
      "textarea"
    ) as HTMLTextAreaElement;
    if (!textarea) return;

    // Store reference to the native textarea for focus() calls
    (promptInputRef as any).current = textarea;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (!isGenAiResponseLoading && prompt.trim()) {
          onPromptSend({ detail: { value: prompt } });
        }
      }
    };

    textarea.addEventListener("keydown", handleKeyDown);
    return () => {
      textarea.removeEventListener("keydown", handleKeyDown);
    };
  }, [prompt, isGenAiResponseLoading, onPromptSend]);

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
    <div className={`chat-container ${!isVisualRefresh && "classic"}`}>
      {showAlert && (
        <Alert
          dismissible
          statusIconAriaLabel="Info"
          onDismiss={() => setShowAlert(false)}
        >
          <ExpandableSection
            headerText="This demo showcases how to use generative AI components to build a generative AI chat. The interactions and
          functionality are limited."
          >
            {responseList}
          </ExpandableSection>
        </Alert>
      )}

      <FittedContainer>
        <div data-testid="chat-container" style={{ height: "100%" }}>
          {/* <Avatar
            name={displayName}
            size="40"
            round={true}
            color="#000000"
            textSizeRatio={2.5}
          /> */}
          <ScrollableContainer ref={messagesContainerRef}>
            <Messages
              // displayName={displayName}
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
