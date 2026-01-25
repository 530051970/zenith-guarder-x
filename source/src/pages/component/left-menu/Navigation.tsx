import {
  SideNavigation,
  SideNavigationProps,
} from "@cloudscape-design/components";
import Badge from "@cloudscape-design/components/badge";
import React from "react";
import { ROUTES } from "@/common/const";
import "./style.scss";
import { useTranslation } from "react-i18next";
import { buildDocLink } from "@/common/utils";
import { AmplifyConfigType } from "ts/types";
import leemo_cn from "@/assets/svgs/leemo-cn.svg";
import leemo_en from "@/assets/svgs/leemo-en.svg";

interface INavigationProps {
  activeHref: string;
}

const Navigation: React.FC<INavigationProps> = (props: INavigationProps) => {
  const { activeHref } = props;
  const { t, i18n } = useTranslation();
  const navHeader = {
    logo: { src: i18n.language == "en" ? leemo_en : leemo_cn },
    href: ROUTES.Home,
  };
  // const originConfig = localStorage.getItem(AMPLIFY_CONFIG_JSON);
  // const configData: AmplifyConfigType = JSON.parse(originConfig || "{}");
  const navItems: SideNavigationProps.Item[] = [
    { type: "link", text: t("nav.summary"), href: ROUTES.Home },
    {
      type: "link",
      text: t("nav.connectDataSource"),
      href: ROUTES.SourceManagement,
    },
    {
      type: "link",
      text: t("nav.defineTemplate"),
      href: ROUTES.DataTemplate,
    },
    {
      type: "link",
      text: t("nav.runTask"),
      href: ROUTES.DataJob,
    },
    {
      type: "link",
      text: t("nav.browserTaskReport"),
      href: ROUTES.TaskReport,
    },
    {
      type: "section",
      text: t("nav.moreSetting"),
      items: [
        {
          type: "link",
          text: t("nav.manageIdentifier"),
          href: ROUTES.TemplateIdentifiers,
        },
        {
          type: "link",
          text: t("nav.AIConfig"),
          href: ROUTES.AIConfig,
        },
        // {
        //   type: 'link',
        //   text: t('nav.configReportStyles'),
        //   href: ROUTES.C,
        // },
      ],
    },
    { type: "divider" },
    {
      type: "link",
      text: t("nav.notifications"),
      href: "#/notifications",
      info: <Badge color="red">23</Badge>,
    },
    {
      type: "link",
      text: t("nav.doc"),
      href: buildDocLink(i18n.language),
      external: true,
    },
    // {
    //   type: 'link',
    //   text: t('nav.version'),
    //   href: ROUTES.TimeLine,
    //   info: <Badge>{configData.version}</Badge>
    // },
  ];
  return (
    <>
      <SideNavigation
        header={navHeader}
        items={navItems}
        activeHref={activeHref}
        className="side-nav"
      />
    </>
  );
};

export default Navigation;
