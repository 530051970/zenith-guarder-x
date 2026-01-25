import {
  AppLayout,
  Button,
  Container,
  ContentLayout,
  Header,
} from "@cloudscape-design/components";
import React from "react";
import Overview from "./comps/Overview";
import Charts from "./comps/Charts";
import CustomBreadCrumb from "pages/component/left-menu/CustomBreadCrumb";
import Navigation from "pages/component/left-menu/Navigation";
import { ROUTES } from "@/common/const";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
// import HelpInfo from '@/common/HelpInfo';
import { buildDocLink } from "@/common/utils";
import HelpInfo from "../component/HelpInfo";

const HomeHeader: React.FC = () => {
  const { t } = useTranslation();
  return (
    <Header variant="h2" description="">
      {t("summary:summary")}
    </Header>
  );
};

const HomeContent: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <div style={{ marginTop: 10 }}>
      <ContentLayout>
        <Container
          header={<Header variant="h2">{t("summary:getStarted")}</Header>}
          className="fix-mid-screen common-header"
        >
          <div className="flex-h gap-16">
            <div
              className="flex-v justify-spacebetween"
              style={{ minWidth: 250 }}
            >
              <div>{t("summary:step1")}</div>
              <div className="mt-20">
                <Button onClick={() => navigate(ROUTES.SourceManagement)}>
                  {t("button.connectToDataSource")}
                </Button>
              </div>
            </div>
            <div
              className="flex-v justify-spacebetween"
              style={{ minWidth: 250 }}
            >
              <div>{t("summary:step2")}</div>
              <div className="mt-20">
                <Button onClick={() => navigate(ROUTES.DataTemplate)}>
                  {t("button.defineTemplate")}
                </Button>
              </div>
            </div>
            <div
              className="flex-v justify-spacebetween"
              style={{ minWidth: 270 }}
            >
              <div>{t("summary:step3")}</div>
              <div className="mt-20">
                <Button onClick={() => navigate(ROUTES.DataJob)}>
                  {t("button.runJob")}
                </Button>
              </div>
            </div>
            <div
              className="flex-v justify-spacebetween"
              style={{ minWidth: 220 }}
            >
              <div>{t("summary:step4")}</div>
              <div className="mt-20">
                <Button onClick={() => navigate(ROUTES.TaskReport)}>
                  {t("button.browserTaskReport")}
                </Button>
              </div>
            </div>
          </div>
        </Container>
        <div className="mt-20">
          <Overview />
        </div>
        <div className="mt-20">
          <Charts />
        </div>
      </ContentLayout>
    </div>
  );
};

const Home: React.FC = () => {
  const { t, i18n } = useTranslation();
  const breadcrumbItems = [
    {
      text: t("breadcrumb.home"),
      href: ROUTES.Home,
    },
    {
      text: t("breadcrumb.summary"),
      href: ROUTES.Home,
    },
  ];
  return (
    <AppLayout
      tools={
        <HelpInfo
          title={t("breadcrumb.summary")}
          description={t("info:summary.desc")}
          linkItems={[
            {
              text: t("info:summary.solutionDo"),
              href: buildDocLink(i18n.language),
            },
            {
              text: t("info:summary.getStarted"),
              href: buildDocLink(i18n.language, "/user-guide/get-started/"),
            },
            {
              text: t("info:summary.archOfSolution"),
              href: buildDocLink(
                i18n.language,
                "/architecture-overview/architecture/"
              ),
            },
          ]}
        />
      }
      contentHeader={<HomeHeader />}
      content={<HomeContent />}
      headerSelector="#header"
      breadcrumbs={<CustomBreadCrumb breadcrumbItems={breadcrumbItems} />}
      navigation={<Navigation activeHref={ROUTES.Home} />}
      navigationWidth={290}
    />
  );
};

export default Home;
