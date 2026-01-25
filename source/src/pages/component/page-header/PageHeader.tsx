import React, { useState, useEffect, useContext } from "react";
import TopNavigation from "@cloudscape-design/components/top-navigation";
import "./style.scss";
import { useTranslation } from "react-i18next";
import {
  OIDC_PREFIX,
  OIDC_PROVIDER,
  OIDC_STORAGE,
  ROUTES,
} from "@/common/const";
import { logout } from "request/authing";
import { buildDocLink } from "@/common/utils";
import jwtDecode from "jwt-decode";
import { Link } from "@cloudscape-design/components";
import ConfigContext from "@/context/config-context";

const ZH_TEXT = "简体中文";
const EN_TEXT = "English(US)";
const ZH_LANGUAGE_LIST = ["zh", "zh-cn", "zh_CN", "zh-CN"];
const EN_LANGUAGE_LIST = ["en", "en-US", "en_UK"];
const LANGUAGE_ITEMS = [
  { id: "en", text: EN_TEXT },
  { id: "zh", text: ZH_TEXT },
];

const LayoutHeader: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [displayName, setDisplayName] = useState("");
  const config = useContext(ConfigContext);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  useEffect(() => {
    let idToken = "";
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
          idToken = token.id_token;
          const idTokenRes: any = jwtDecode(idToken);
          displayName =
            idTokenRes?.name ||
            idTokenRes?.email ||
            idTokenRes?.nickname ||
            displayName;
        } else {
          displayName = oidcRes.username?.split("@")[0];
        }
      }
    }
    if (ZH_LANGUAGE_LIST.includes(i18n.language)) {
      changeLanguage("zh");
    }
    if (EN_LANGUAGE_LIST.includes(i18n.language)) {
      changeLanguage("en");
    }
    // if (config?.oidcLogoutUrl) {
    //   const redirectUrl = config?.oidcRedirectUrl.replace("/signin", "");
    //   const queryParams = new URLSearchParams({
    //     client_id: config.oidcClientId,
    //     id_token_hint: idToken,
    //     logout_uri: redirectUrl,
    //     redirect_uri: redirectUrl,
    //     post_logout_redirect_uri: redirectUrl,
    //   });
    //   const logoutUrl = new URL(config?.oidcLogoutUrl);
    //   logoutUrl.search = queryParams.toString();
    //   setFullLogoutUrl(decodeURIComponent(logoutUrl.toString()));
    // }
    setDisplayName(displayName);
  }, []);

  return (
    <TopNavigation
      className="top-navigation"
      identity={{
        href: ROUTES.Home,
        title: t("top-header:subtitle") || "",
      }}
      utilities={[
        {
          type: "menu-dropdown",
          text: ZH_LANGUAGE_LIST.includes(i18n.language) ? ZH_TEXT : EN_TEXT,
          title: "Language",
          ariaLabel: "settings",
          onItemClick: (item) => {
            changeLanguage(item.detail.id);
          },
          items:
            i18n.language === "zh" ? LANGUAGE_ITEMS.reverse() : LANGUAGE_ITEMS,
        },
        {
          type: "menu-dropdown",
          text: displayName,
          description: displayName,
          iconName: "user-profile",
          items: [
            {
              id: "support-group",
              // text: t('header.support') || '',
              items: [
                {
                  id: "version",
                  text: t("top-header:version") || "v0.0.1",
                  // href: buildCommitLink('v0.0.1'),
                },
                {
                  id: "documentation",
                  text: t("top-header:doc") || "",
                  href: buildDocLink(i18n.language),
                },
              ],
            },
            { id: "signout", text: t("top-header:signout") || "" },
          ],
          onItemClick: (item) => {
            if (item.detail.id === "signout") {
              logout();
            }
          },
        },
      ]}
      i18nStrings={{
        searchIconAriaLabel: t("menu.search") || "",
        searchDismissIconAriaLabel: t("menu.closeSearch") || "",
        overflowMenuTriggerText: t("menu.more") || "",
        overflowMenuTitleText: t("menu.all") || "",
        overflowMenuBackIconAriaLabel: t("menu.back") || "",
        overflowMenuDismissIconAriaLabel: t("menu.closeMenu") || "",
      }}
    />
  );
};

export default LayoutHeader;
