import {
  Box,
  ColumnLayout,
  Grid,
  Spinner,
} from "@cloudscape-design/components";
import React, { useEffect, useState } from "react";
import HorizontalBarChart from "./HorizontalBarChart";
import { getDataCatalogSummary } from "@/apis/dashboard/api";
import { ColumnChartData, ICatalogSummary } from "@/common/types";
// import { formatNumber, formatSize } from "tools/tools";
import { useTranslation } from "react-i18next";
import { CounterLink } from "@/pages/component/CounterLink";
import { formatNumber, formatSize } from "@/common/utils";

const S3CatalogOverview = () => {
  const [loadingData, setLoadingData] = useState(true);
  const { t } = useTranslation();
  const [catalogSummaryData, setCatalogSummaryData] =
    useState<ICatalogSummary>();
  const [columnChartData, setColumnChartData] = useState<ColumnChartData[]>([]);

  const getS3DataCatalogSummary = async () => {
    try {
      const res = await getDataCatalogSummary({
        database_type: "s3",
      });
      setCatalogSummaryData(res as ICatalogSummary);
      const tmpData = res as ICatalogSummary;
      const tmpColumnChartData: ColumnChartData[] = [];
      tmpData.column_chart.forEach((element) => {
        element.total_count = tmpData.column_chart.reduce(
          (accumulator: number, item: any) => {
            return accumulator + item.table_total;
          },
          0
        );
        tmpColumnChartData.push({
          title: element.classification,
          type: "bar",
          valueFormatter: (e: any) => `${(100 * e).toFixed(0)}%`,
          data: [{ x: "", y: element.table_total / element.total_count }],
        });
      });
      setColumnChartData(tmpColumnChartData);
      setLoadingData(false);
    } catch (error) {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    getS3DataCatalogSummary();
  }, []);

  return (
    <Grid
      gridDefinition={
        loadingData ? [{ colspan: 12 }] : [{ colspan: 7 }, { colspan: 5 }]
      }
    >
      {loadingData ? (
        <Spinner />
      ) : (
        <>
          <ColumnLayout columns={3} variant="text-grid">
            <div>
              <Box variant="awsui-key-label">{t("summary:s3Bucket")}</Box>
              <CounterLink>
                {formatNumber(catalogSummaryData?.database_total || 0)}
              </CounterLink>
            </div>
            <div>
              <Box variant="awsui-key-label">{t("summary:s3Objects")}</Box>
              <CounterLink>
                {formatNumber(catalogSummaryData?.object_total || 0)}
              </CounterLink>
            </div>
            <div>
              <Box variant="awsui-key-label">{t("summary:s3ObjectSize")}</Box>
              <CounterLink>
                {formatSize(catalogSummaryData?.size_total || 0)}
              </CounterLink>
            </div>
          </ColumnLayout>
          <div>
            <Box variant="awsui-key-label">{t("summary:objectTypes")}</Box>
            <HorizontalBarChart chartData={columnChartData} />
          </div>
        </>
      )}
    </Grid>
  );
};

export default S3CatalogOverview;
