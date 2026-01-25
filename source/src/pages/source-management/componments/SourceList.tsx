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
  Tabs,
} from "@cloudscape-design/components";
// import CommonBadge from 'pages/common-badge';
// import {
//   BADGE_TYPE,
//   CLSAAIFIED_TYPE,
// } from 'pages/common-badge/types/badge_type';
// import ResourcesFilter from 'pages/resources-filter';
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES, TABLE_NAME } from "@/common/const";
import { getSourceList, deleteSource } from "apis/source-manager/api";
import { SOURCE_COLUMN_LIST, TYPE_COLUMN } from "../types/account_type";
import "../style.scss";
import { refreshDataSource } from "apis/data-source/api-mock";
import { alertMsg, useDidUpdateEffect } from "@/common/utils";
import { useTranslation } from "react-i18next";
import DBSourceList from "./DBSourceList";
import OOSSourceList from "./OOSSourceList";

const SourceList: React.FC<any> = (props: any) => {
  // const { setTotalAccount } = props;
  const columnList = SOURCE_COLUMN_LIST;
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const {
    tabState = {
      active: "DB",
    },
  } = location.state || {};
  const [activeTab, setActiveTab] = useState(tabState.active);
  const [totalCount, setTotalCount] = useState(0);
  const [preferences, setPreferences] = useState({
    pageSize: 20,
    wrapLines: true,
    visibleContent: columnList.map((o) => o.id),
  } as any);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [pageData, setPageData] = useState([] as any);
  const [sortDetail, setSortDetail] = useState({});
  const [selectedItems, setSelectedItems] = useState([] as any);
  const [query, setQuery] = useState({
    tokens: [],
    operation: "and",
  } as any);
  const resFilterProps = {
    totalCount,
    columnList: [...columnList.filter((i) => i.filter)] as any,
    query,
    setQuery,
    tableName: TABLE_NAME.SOURCE_ACCOUNT,
    filteringPlaceholder: t("account:filterAWSAccounts"),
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

  // const refreshAllAccountData = async (accountData: any) => {
  //   try {
  //     // call refresh all account api
  //     const requestRefreshAccountParam = {
  //       accounts: accountData?.map((element: any) => element.aws_account_id),
  //       type: 'all',
  //     };
  //     await refreshDataSource(requestRefreshAccountParam);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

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
      // if (getSourceListresult?.items?.length > 0) {
      //   await refreshAllAccountData(getSourceListresult.items);
      // }
      const result: any = await getSourceList(requestParam);
      setSelectedItems([]);
      setPageData(result.items);
      // setTotalAccount(result.total);
      setTotalCount(result.total);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
    return;
  };

  const clkAddNew = () => {
    navigate(ROUTES.Account);
    return;
  };

  const clkAccountName = (e: any) => {
    navigate(ROUTES.DataSourceConnection, {
      state: { accountData: e },
    });
    return;
  };

  return (
    <Tabs
      activeTabId={activeTab}
      onChange={(e) => {
        // Clear the state after
        navigate(location.pathname, { replace: true });
        setActiveTab(e.detail.activeTabId);
      }}
      tabs={[
        {
          label: t("account:DBInstance"),
          id: "DB",
          content: <DBSourceList />,
        },
        {
          label: t("account:OOSInstance"),
          id: "OOS",
          disabled: true,
          content: <OOSSourceList />,
        },
      ]}
    />
  );
};

export default SourceList;
