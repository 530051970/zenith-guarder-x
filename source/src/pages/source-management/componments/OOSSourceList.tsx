import React from "react";
import {
  Box,
  Button,
  CollectionPreferences,
  Header,
  Icon,
  IconProps,
  Pagination,
  SpaceBetween,
  Table,
} from "@cloudscape-design/components";
import { useEffect, useState } from "react";
import { SOURCE_COLUMN_LIST, TYPE_COLUMN } from "../types/account_type";
// import { BADGE_TYPE, CLSAAIFIED_TYPE } from "pages/common-badge/types/badge_type";
// import CommonBadge from "pages/common-badge";
import { useTranslation } from "react-i18next";
// import ResourcesFilter from "pages/resources-filter";
import { refreshDataSource } from "apis/data-source/api-mock";
import { getSourceList, deleteSource } from "apis/source-manager/api";
import { alertMsg, useDidUpdateEffect } from "@/common/utils";
import { ROUTES, TABLE_NAME } from "@/common/const";
import { useNavigate } from "react-router-dom";
import ResourcesFilter from "@/pages/component/resources-filter";

const OOSSourceList: React.FC<any> = (props: any) => {
  const { setTotalAccount } = props;
  const [sortDetail, setSortDetail] = useState({});
  const [selectedItems, setSelectedItems] = useState([] as any);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [pageData, setPageData] = useState([] as any);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState({
    tokens: [],
    operation: "and",
  } as any);
  const columnList = SOURCE_COLUMN_LIST;
  const [preferences, setPreferences] = useState({
    pageSize: 20,
    wrapLines: true,
    visibleContent: columnList.map((o) => o.id),
  } as any);
  const { t } = useTranslation();
  const refreshAllAccountData = async (accountData: any) => {
    try {
      // call refresh all account api
      const requestRefreshAccountParam = {
        accounts: accountData?.map((element: any) => element.aws_account_id),
        type: "all",
      };
      await refreshDataSource(requestRefreshAccountParam);
    } catch (error) {
      console.error(error);
    }
  };

  const resFilterProps = {
    totalCount,
    columnList: [...columnList.filter((i) => i.filter)] as any,
    query,
    setQuery,
    tableName: TABLE_NAME.SOURCE_ACCOUNT,
    filteringPlaceholder: t("account:filterAWSAccounts"),
  };
  const clkRefreshDatasource = async (rowData: any) => {
    setIsLoading(true);
    const requestParam = {
      accounts: [rowData.aws_account_id],
      type: "all",
    };
    try {
      await refreshDataSource(requestParam);
      await setPageData(requestParam);
      alertMsg(t("account:filterAWSAccounts"), "success");
    } catch (e) {
      console.warn("Refresh Data Error:", e);
    }
    setIsLoading(false);
  };

  const clkDeleteSource = async () => {
    if (!selectedItems || selectedItems.length === 0) {
      alertMsg(t("selectOneItem"), "error");
      return;
    }
    setDeleteLoading(true);
    const requestParam = { account_id: selectedItems[0].aws_account_id };
    await deleteSource(requestParam);
    alertMsg(t("account:deleteSuccess"), "success");
    setDeleteLoading(false);
    return;
  };

  const getPageData = async () => {
    setIsLoading(true);
    try {
      const requestParam = {
        page: currentPage,
        size: preferences.pageSize,
        conditions: [] as any,
      };
      query.tokens &&
        query.tokens.forEach((item: any) => {
          requestParam.conditions.push({
            column: item.propertyKey,
            values: [
              item.propertyKey === "status"
                ? item.value === "SUCCEEDED"
                  ? 1
                  : 0
                : `${item.value}`,
            ],
            operation: item.operator,
            condition: query.operation,
          });
        });
      const getSourceListresult: any = await getSourceList(requestParam);
      if (getSourceListresult?.items?.length > 0) {
        await refreshAllAccountData(getSourceListresult.items);
      }
      const result: any = await getSourceList(requestParam);
      setSelectedItems([]);
      setPageData(result.items);
      setTotalAccount(result.total);
      setTotalCount(result.total);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
    return;
  };

  useEffect(() => {
    getPageData();
  }, []);

  useDidUpdateEffect(() => {
    getPageData();
  }, [currentPage, preferences.pageSize]);

  useDidUpdateEffect(() => {
    setCurrentPage(1);
    getPageData();
  }, [query]);

  const clkAddNew = () => {
    navigate(ROUTES.AddOOS);
    return;
  };

  return (
    <Table
      // sortingColumn
      onSortingChange={({ detail }) => {
        setSortDetail(detail);
      }}
      sortingColumn={(sortDetail as any)?.sortingColumn}
      sortingDescending={(sortDetail as any)?.isDescending}
      resizableColumns
      selectedItems={selectedItems}
      onSelectionChange={({ detail }) => setSelectedItems(detail.selectedItems)}
      ariaLabels={{
        selectionGroupLabel: t("table.itemsSelection") || "",
        allItemsSelectionLabel: ({ selectedItems }) =>
          `${selectedItems.length} ${
            selectedItems.length === 1 ? t("table.item") : t("table.items")
          } ${t("table.selected")}`,
        itemSelectionLabel: ({ selectedItems }, item) => {
          const isItemSelected = selectedItems.filter(
            (i) =>
              (i as any)[columnList[0].id] === (item as any)[columnList[0].id]
          ).length;
          return `${(item as any)[columnList[0].id]} ${t("table.is")} ${
            isItemSelected ? "" : t("table.not")
          } ${t("table.selected")}`;
        },
      }}
      selectionType="single"
      columnDefinitions={
        columnList.map((item) => {
          return {
            id: item.id,
            header: t(item.label),
            // different column tag
            cell: (e: any) => {
              //   if (item.id === 'aws_account_id') {
              //     return (
              //       <span
              //         className="account-id"
              //         onClick={() => clkAccountName(e)}
              //       >
              //         {(e as any)[item.id]}
              //       </span>
              //     );
              //   }

              if (item.id === TYPE_COLUMN.FRONT_OPERATE) {
                return (
                  <span
                    onClick={() => clkRefreshDatasource(e as any)}
                    className="clk-refresh"
                  >
                    <Icon
                      name="refresh"
                      size="small"
                      className="small-icon"
                    ></Icon>{" "}
                    {t("button.refreshDataSource")}
                  </span>
                );
              }

              return (e as any)[item.id];
            },
            sortingField:
              item.id === "buckets" || item.id === "rds_instances"
                ? item.id
                : undefined,
          };
        }) as any
      }
      header={
        <>
          <Header
            counter={`(${totalCount})`}
            description={t("account:awsAccountsDesc")}
            actions={
              <SpaceBetween direction="horizontal" size="xs">
                <Button
                  onClick={getPageData}
                  loading={isLoading || deleteLoading}
                  iconName="refresh"
                />
                <Button
                  onClick={clkDeleteSource}
                  loading={isLoading || deleteLoading}
                  disabled={selectedItems.length === 0}
                >
                  {t("button.delete")}
                </Button>
                <Button onClick={clkAddNew}>
                  {t("button.addNewOOSInstance")}
                </Button>
              </SpaceBetween>
            }
          >
            {t("account:OOSInstances")}
          </Header>
        </>
      }
      items={pageData}
      loadingText={t("table.loadingResources") || ""}
      visibleColumns={preferences.visibleContent}
      empty={
        <Box textAlign="center" color="inherit">
          <b>{t("table.noResources")}</b>
          <Box padding={{ bottom: "s" }} variant="p" color="inherit">
            {t("table.noResourcesDisplay")}
          </Box>
        </Box>
      }
      filter={<ResourcesFilter {...resFilterProps} />}
      pagination={
        <Pagination
          currentPageIndex={currentPage}
          onChange={({ detail }) => setCurrentPage(detail.currentPageIndex)}
          pagesCount={Math.ceil(totalCount / preferences.pageSize)}
          ariaLabels={{
            nextPageLabel: t("table.nextPage") || "",
            previousPageLabel: t("table.previousPage") || "",
            pageLabel: (pageNumber) =>
              `${t("table.pageLabel", { pageNumber: pageNumber })}`,
          }}
        />
      }
      preferences={
        <CollectionPreferences
          onConfirm={({ detail }) => setPreferences(detail)}
          preferences={preferences}
          title={t("table.preferences")}
          confirmLabel={t("table.confirm")}
          cancelLabel={t("table.cancel")}
          pageSizePreference={{
            title: t("table.selectPageSize"),
            options: [
              { value: 10, label: t("table.pageSize10") },
              { value: 20, label: t("table.pageSize20") },
              { value: 50, label: t("table.pageSize50") },
              { value: 100, label: t("table.pageSize100") },
            ],
          }}
          visibleContentPreference={{
            title: t("table.selectVisibleContent"),
            options: [
              {
                label: t("table.mainDistributionProp"),
                options: columnList,
              },
            ],
          }}
        />
      }
      loading={isLoading}
    />
  );
};

export default OOSSourceList;
