import React, { useEffect, useState } from "react";
import "./style.scss";
// import TopDataCoverage from '@/pages/component/top-data-coverage/TopDataCoverage';
import SourceList from "./componments/SourceList";
import { getSourceCoverage } from "apis/data-source/api-mock";
import {
  AppLayout,
  Grid,
  Header,
  SpaceBetween,
} from "@cloudscape-design/components";
// import CustomBreadCrumb from "pages/left-menu/CustomBreadCrumb";
// import Navigation from "pages/left-menu/Navigation";
import { getAccountInformation } from "apis/dashboard/api";
import { ROUTES } from "@/common/const";
import { useTranslation } from "react-i18next";
// import HelpInfo from "common/HelpInfo";
import { buildDocLink } from "@/common/utils";
import TopDataCoverage from "../component/top-data-coverage";
import CustomBreadCrumb from "../component/left-menu/CustomBreadCrumb";
import Navigation from "../component/left-menu/Navigation";
import HelpInfo from "../component/HelpInfo";

const SourceManagementHeader: React.FC = () => {
  const { t } = useTranslation();
  return (
    <Header variant="h2" description={t("account:connectToDataSourceDesc")}>
      {t("account:connectToDataSource")}
    </Header>
  );
};

const SourceManagementContent: React.FC = () => {
  const { t } = useTranslation();
  const [coverageData, setCoverageData] = useState({
    rds_connected: 0,
    rds_total: 0,
    s3_connected: 0,
    s3_total: 0,
  });
  const [totalAccount, setTotalAccount] = useState(0);
  const [totalRegion, setTotalRegion] = useState(0);

  useEffect(() => {
    getSourceCoverageData();
  }, []);

  const getSourceCoverageData = async () => {
    try {
      const result: any = await getSourceCoverage();
      if (result) {
        setCoverageData(result);
      }
      const accountData: any = await getAccountInformation();
      if (accountData) {
        setTotalAccount(accountData.account_total);
        setTotalRegion(accountData.region_total);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const topLeftCoverageData = {
    header: t("account:customResources"),
    description: t("account:customResourcesDesc"),
    leftChildHeader: t("account:totalDB"),
    leftChildData: totalAccount.toString(),
    rightChildHeader: t("account:totalOOS"),
    rightChildData: totalRegion.toString(),
    isRowMore: false,
  };

  const topRightCoverageData = {
    header: t("account:cloudResources"),
    description: (
      <span className="coverage-small">{t("account:cloudResourcesDesc")}</span>
    ),
    leftChildHeader: t("account:totalDB"),
    leftChildData: `${coverageData?.s3_total || 0}`,
    // leftChildTotal: `${coverageData?.s3_total || 0}`,
    rightChildHeader: t("account:totalOOS"),
    rightChildData: `${coverageData?.rds_total || 0}`,
    // rightChildTotal: `${coverageData?.rds_total || 0}`,
    isRowMore: true,
  };

  return (
    <SpaceBetween direction="vertical" size="xl" className="account-container">
      <Grid gridDefinition={[{ colspan: 6 }, { colspan: 6 }]}>
        <TopDataCoverage {...topLeftCoverageData} />
        <TopDataCoverage {...topRightCoverageData} />
      </Grid>
      <SourceList />
    </SpaceBetween>
  );
};

const SourceManagement: React.FC = () => {
  const { t, i18n } = useTranslation();
  const breadcrumbItems = [
    { text: t("breadcrumb.home"), href: ROUTES.Home },
    {
      text: t("breadcrumb.connectSource"),
      href: ROUTES.SourceManagement,
    },
  ];
  return (
    <AppLayout
      tools={
        <HelpInfo
          title={t("breadcrumb.connectSource")}
          description={t("info:connect.desc")}
          linkItems={[
            {
              text: t("info:connect.addAWSAccount"),
              href: buildDocLink(i18n.language, "/user-guide/data-source/"),
            },
          ]}
        />
      }
      contentHeader={<SourceManagementHeader />}
      content={<SourceManagementContent />}
      headerSelector="#header"
      breadcrumbs={<CustomBreadCrumb breadcrumbItems={breadcrumbItems} />}
      navigation={<Navigation activeHref={ROUTES.SourceManagement} />}
      navigationWidth={290}
    />
  );
};

export default SourceManagement;
