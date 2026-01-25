import { Container, Header, Tabs } from "@cloudscape-design/components";
import AmazonS3 from "./charts/AmazonS3";

import { useTranslation } from "react-i18next";
import React from "react";
import { AmazonRDS } from "./charts/AmazonRDS";

const Charts = () => {
  const { t } = useTranslation();
  return (
    <Container
      header={
        <Header variant="h2" description={t("summary:chartTips")}>
          {t("summary:awsAccount")}
        </Header>
      }
    >
      <div className="mt-10">
        <Tabs
          tabs={[
            {
              label: t("summary:amazonS3"),
              id: "s3",
              content: <AmazonS3 />,
            },
            {
              label: t("summary:amazonRDS"),
              id: "rds",
              content: <AmazonRDS />,
            },
          ]}
        />
      </div>
    </Container>
  );
};

export default Charts;
