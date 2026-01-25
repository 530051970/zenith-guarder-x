import React, { Suspense, useState } from "react";
import AppRouter from "routers";
import NoAccess from "pages/no-access";
import "./index.scss";
import AutoLogout from "secure/auto-logout";
import { OIDC_PREFIX, ROUTES, TOKEN } from "common/const";
import { hasPrefixKeyInLocalStorage, isTokenExpired } from "./common/utils";
import ConfigProvider from "./context/config-provider";
import { store } from "./store/store";
import { Provider } from "react-redux";
import ChatRobot from "./pages/component/chat-robot";
import ChatTalk from "./pages/component/chat-talk";

const AppBody = () => {
  // showChat, setShowChat
  const [showChat, setShowChat] = useState(false);
  const [showChatTalk, setShowChatTalk] = useState(false);
  return (
    <>
      <Suspense fallback={null}>
        <ConfigProvider>
          <Provider store={store}>
            <AppRouter />
          </Provider>
        </ConfigProvider>
      </Suspense>
      <img
        src="/imgs/chatbot.png"
        style={{
          width: 45,
          height: 45,
          borderRadius: "50%",
          position: "fixed",
          bottom: 50,
          right: 20,
          cursor: "pointer",
        }}
        onClick={() => setShowChat(true)}
        alt="Chat Robot"
      />
      {/* <img
        src="/imgs/chatbot.png"
        style={{
          width: 45,
          height: 45,
          borderRadius: "50%",
          position: "fixed",
          bottom: 110,
          right: 20,
          cursor: "pointer",
          border: "2px solid #0066cc",
        }}
        onClick={() => setShowChatTalk(true)}
        alt="Chat Talk"
        title="ChatTalk (Native)"
      /> */}
      <ChatRobot showChat={showChat} setShowChat={setShowChat} />
      {/* <ChatTalk showChat={showChatTalk} setShowChat={setShowChatTalk} /> */}
    </>
  );
};

const App: React.FC = () => {
  const hasToken = hasPrefixKeyInLocalStorage(OIDC_PREFIX);
  const currentPath = window.location.pathname;

  // 定义不需要认证的路径
  const publicPaths = [
    ROUTES.Login,
    ROUTES.ChangePWD,
    ROUTES.FindPWD,
    ROUTES.Register,
  ];

  // 检查当前路径是否需要认证
  const requiresAuth = !publicPaths.includes(currentPath);

  if (requiresAuth) {
    if (hasToken) {
      if (isTokenExpired()) {
        window.location.href = ROUTES.Login;
        return null;
      }
    } else {
      window.location.href = ROUTES.Login;
      return null;
    }
  }

  return (
    <>
      <AutoLogout timeout={24 * 60 * 60 * 1000} />
      <AppBody />
    </>
  );
};

export default App;
