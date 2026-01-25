import RightModal from "@/pages/component/right-modal";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";

// import { I18nProvider } from '@cloudscape-design/components/i18n';
// import enMessages from '@cloudscape-design/components/i18n/messages/all.en.json';

// import { CustomAppLayout, Notifications } from "./common-components";
import Chat from "./chat";

// import "./base.scss";
import { CustomAppLayout } from "./base-components";
import { Notifications } from "./notification";
import {
  Box,
  Button,
  Grid,
  Icon,
  Input,
  Link,
  SpaceBetween,
} from "@cloudscape-design/components";
// import { Tabs } from "@cloudscape-design/components";
// import { useTranslation } from "react-i18next";

const ChatRobot = (props: any) => {
  const { showChat, setShowChat } = props;
  const [isInputFocused, setIsInputFocused] = useState(false);
  //   const { t } = useTranslation();
  //   let tempType = CLSAAIFIED_TYPE.Success;
  //   if (detailRow.state === "Active (idle)") {
  //     tempType = CLSAAIFIED_TYPE.SystemMark;
  //   }
  //   if (detailRow.state === "Running") {
  //     tempType = CLSAAIFIED_TYPE.System;
  //   }
  //   if (detailRow.state === "Stopped") {
  //     tempType = CLSAAIFIED_TYPE.Stopped;
  //   }
  //   if (detailRow.state === "Paused") {
  //     tempType = CLSAAIFIED_TYPE.Unconnected;
  //   }

  return (
    <RightModal
      className="job-detail"
      setShowModal={setShowChat}
      showModal={showChat}
      showFolderIcon={false}
      customClose={
        <Link onFollow={() => setShowChat(false)} fontSize="heading-s">
          close assistant
        </Link>
      }
      // showCloseIcon={false}
      showHeader={true}
      header="Smart Service Assistant"
      headFix={true}
      footerFix={true}
      footer={
        <>
          <div
            style={{
              border: isInputFocused
                ? "2px solid #0066cc"
                : "2px solid #0f141a85",
              borderRadius: 8,
              margin: 20,
              width: "95%",
              display: "flex",
              flexDirection: "column",
              // alignItems: "center",
              // justifyContent: "center",
            }}
          >
            <input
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
                style={{ width: 25, height: 25, marginBottom: -5 }}
              />
              <img
                src="/imgs/send.png"
                alt="send"
                style={{ width: 25, height: 25, marginBottom: -5 }}
              />
              {/* <Icon name="upload" /> */}
            </div>
          </div>
          <div style={{ margin: "-10px 0px 10px 20px" }}>
            <Box
              color="text-body-secondary"
              margin={{ top: "xs" }}
              fontSize="body-s"
            >
              Use of this service is subject to the{" "}
              <Link href="#" external variant="primary" fontSize="inherit">
                AWS Responsible AI Policy
              </Link>
              .
            </Box>
          </div>
        </>
      }
      // content={<Chat />}
    >
      {/* <div className="modal-body-header"> */}
      {/* <I18nProvider locale="en" messages={[enMessages]}> */}
      <CustomAppLayout
        maxContentWidth={1280}
        toolsHide
        navigationHide
        content={<Chat />}
        // notifications={<Notifications />}
      />
      {/* </I18nProvider> */}
      {/* <span className="modal-body-span">{detailRow.name}</span> */}
      {/* <CommonBadge
          badgeType={BADGE_TYPE.Classified}
          badgeLabel={detailRow.state}
          labelType={tempType}
        /> */}
      {/* </div> */}
    </RightModal>
  );
};

export default ChatRobot;
