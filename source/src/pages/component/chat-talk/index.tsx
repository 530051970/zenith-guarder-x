import RightModal from "@/pages/component/right-modal";
import React, { useState } from "react";
import Chat from "./chat";
import "./chat.scss";

const ChatTalk = (props: any) => {
  const { showChat, setShowChat } = props;
  const [isInputFocused, setIsInputFocused] = useState(false);

  return (
    <RightModal
      className="job-detail"
      setShowModal={setShowChat}
      showModal={showChat}
      showFolderIcon={false}
      customClose={
        <a
          onClick={() => setShowChat(false)}
          style={{ fontSize: "14px", cursor: "pointer", color: "#0066cc" }}
        >
          close assistant
        </a>
      }
      showHeader={true}
      header="Smart Service Assistant"
      headFix={true}
      footerFix={true}
      footer={
        <>
          <div
            className="chat-input-container"
            style={{
              border: isInputFocused
                ? "2px solid #0066cc"
                : "2px solid #0f141a85",
              borderRadius: 8,
              margin: 20,
              width: "95%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <input
              className="chat-input"
              style={{
                height: 30,
                border: "none",
                outline: "none",
                marginLeft: 10,
                marginTop: 5,
                marginRight: 10,
              }}
              placeholder="Ask me anything..."
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
            />

            <div
              style={{
                marginLeft: 10,
                marginBottom: 5,
                marginRight: 10,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <img
                src="/imgs/upload.png"
                alt="upload"
                style={{
                  width: 25,
                  height: 25,
                  marginBottom: -5,
                  cursor: "pointer",
                }}
              />
              <img
                src="/imgs/send.png"
                alt="send"
                style={{
                  width: 25,
                  height: 25,
                  marginBottom: -5,
                  cursor: "pointer",
                }}
              />
            </div>
          </div>
          <div style={{ margin: "-10px 0px 10px 20px" }}>
            <div
              style={{
                color: "#545b64",
                marginTop: "4px",
                fontSize: "12px",
              }}
            >
              Use of this service is subject to the{" "}
              <a href="#" style={{ color: "#0066cc", textDecoration: "none" }}>
                AWS Responsible AI Policy
              </a>
              .
            </div>
          </div>
        </>
      }
    >
      <div className="chat-talk-layout">
        <Chat />
      </div>
    </RightModal>
  );
};

export default ChatTalk;
