import {
  Container,
  Header,
  Icon,
  Button,
  SpaceBetween,
  FormField,
  Input,
  Select,
  Table,
  Box,
  TextFilter,
  Pagination,
  CollectionPreferences,
  Link,
} from "@cloudscape-design/components";
import React, { memo, useContext, useEffect, useState } from "react";
import {
  ADMIN_TEMPLATE_URL,
  ADMIN_TEMPLATE_URL_GLOBAL,
  AGENT_TEMPLATE_URL,
  AGENT_TEMPLATE_URL_GLOBAL,
  IT_TEMPLATE_URL,
  IT_TEMPLATE_URL_GLOBAL,
  TAB_LIST,
} from "../types/add_account_type";
import { useNavigate } from "react-router-dom";
import { alertMsg, useDidUpdateEffect } from "@/common/utils";
import { getDataBaseResourcesByAccount } from "apis/data-source/api";
import { useTranslation } from "react-i18next";
import AddSourceFooter from "./AddSourceFooter";
import { OptionDefinition } from "@cloudscape-design/components/internal/components/option/interfaces";
import { DataSourceContext } from "@/context/data-source/data-source-context";
import MultiAccountInput from "./MultiAccountInput";

const COLUMN_LIST = [
  { id: "sourceID", label: "数据源ID" },
  { id: "url", label: "URL" },
  { id: "provider", label: "云供应商" },
  { id: "accountID", label: "账号ID" },
  { id: "region", label: "区域" },
];

const AddAccountInfo: React.FC<any> = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [accountIDs, setAccountIDs] = useState("");
  const [errorText, setErrorText] = useState("");
  const { dataSource, dispatch } = useContext(DataSourceContext);
  const [pageData, setPageData] = useState([] as any);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [preferences, setPreferences] = useState({
    pageSize: 10,
    wrapLines: true,
    visibleContent: COLUMN_LIST.map((o) => o.id),
  } as any);

  const [selectedItems, setSelectedItems] = React.useState([]);
  // const [accountDBData, setAccountDBData] = useState(
  // !readOnlyWithErrors ? defaultState : { ...defaultState, functions: sampleFunctionFiles }
  // );
  const [selectedOption, setSelectedOption] = useState({
    label: "AWS",
    value: "aws",
    description: "全球最大的云计算服务商，总部位于美国",
    tags: ["32个可用区", "128种服务"],
    labelTag: "优质",
    iconUrl: "/imgs/aws.png",
  });

  // useEffect(() => {
  // const isDirty = JSON.stringify(accountDBData) !== JSON.stringify(defaultState);
  // updateDirty(isDirty);
  // }, [accountDBData]);

  useEffect(() => {
    if (dataSource.step === 2) {
      // 获取pageData
      getPageData();
    }
  }, [dataSource.step]);

  useDidUpdateEffect(() => {
    getPageData();
  }, [currentPage, preferences.pageSize]);
  // useEffect(()=>{
  //   if(accountIDs === ''){
  //     console.log("-=============1",accountIDs)
  //     setErrorText('请输入账户ID组成的字符串')
  //     dispatch({type: 'ADD_ERROR', payload: 1})
  //   } else {
  //     console.log("-=============2",accountIDs)
  //     setErrorText('')
  //     dispatch({type: 'ADD_ERROR', payload: 0})
  //   }
  // },[accountIDs])

  useEffect(() => {
    if (dataSource.step == 2) {
      if (selectedItems.length == 0) {
        setErrorText("请选择至少一个数据源");
        dispatch({ type: "HAS_ERROR", payload: true });
      } else {
        setErrorText("");
        dispatch({ type: "HAS_ERROR", payload: false });
      }
    } else {
      setErrorText("");
    }
  }, [selectedItems, dataSource.step]);

  // const onChange = (attribute: string, value: string | File[] | OptionDefinition) => {
  // if (readOnlyWithErrors) {
  // return;
  // }

  // const newState:any = { ...accountDBData };
  // newState[attribute] = value;
  // setAccountDBData(newState);
  // };

  const getPageData = async () => {
    setIsLoading(true);
    try {
      const requestParam = {
        page: currentPage,
        size: preferences.pageSize,
        sort_column: "",
        asc: true,
        conditions: [] as any,
      };
      // query.tokens &&
      //   query.tokens.forEach((item: any) => {
      //     const searchValues =
      //       item.propertyKey === COLUMN_OBJECT_STR.Privacy
      //         ? PRIVARY_TYPE_INT_DATA[item.value]
      //         : item.value;
      //     requestParam.conditions.push({
      //       column: item.propertyKey,
      //       values: [`${searchValues}`],
      //       condition: query.operation,
      //       operation: item.operator,
      //     });
      //   });

      // if (urlIdentifiers && !showFilter) {
      //   requestParam.conditions.push({
      //     column: COLUMN_OBJECT_STR.Identifiers,
      //     values: [urlIdentifiers],
      //     condition: 'and',
      //   });
      // }
      const queryResult = await getDataBaseResourcesByAccount(requestParam);
      setPageData((queryResult as any)?.items);
      setTotalCount(queryResult ? (queryResult as any).total : 0);
      console.log(
        "page size is:",
        totalCount,
        preferences.pageSize,
        Math.ceil(totalCount / preferences.pageSize)
      );
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
  };

  return (
    <SpaceBetween direction="vertical" size="xl">
      {dataSource.step == 1 ? (
        <Container
          header={
            <Header
              variant="h2"
              description={t("source:add.account.step1Desc")}
            >
              {t("source:add.account.step1")}
            </Header>
          }
        >
          <SpaceBetween size="l">
            <FormField description="请选择一个供应商." label="供应商">
              <Select
                selectedOption={selectedOption}
                onChange={({ detail }: { detail: any }) =>
                  setSelectedOption(detail.selectedOption)
                }
                options={[
                  {
                    label: "AWS",
                    value: "aws",
                    description: "全球最大的云计算服务商，总部位于美国",
                    tags: ["32个可用区", "128种服务"],
                    labelTag: "优质",
                    iconUrl: "/imgs/aws.png",
                  },
                  {
                    label: "Aliyun",
                    value: "aliyun",
                    description: "总部位于中国杭州的云计算供应商",
                    tags: ["15个可用区", "88种服务"],
                    labelTag: "优质",
                    iconUrl: "/imgs/aliyun.png",
                  },
                  {
                    label: "Tencent",
                    value: "tencent",
                    description: "总部位于中国深圳的国内第二大云计算供应商",
                    tags: ["25个可用区", "98种服务"],
                    labelTag: "优质",
                    iconUrl: "/imgs/tencent.png",
                  },
                ]}
                triggerVariant="option"
              />
            </FormField>
            <FormField
              description="请输入账户ID/AK/SK信息（AK/SK信息请提前从云账号供应商后台获取）"
              errorText={errorText}
              label="账户信息"
            >
              <MultiAccountInput />
            </FormField>
          </SpaceBetween>
        </Container>
      ) : dataSource.step == 2 ? (
        <Container
          footer={<AddSourceFooter />}
          header={
            <Header
              counter={
                selectedItems.length
                  ? "(" + selectedItems.length + "/" + totalCount + ")"
                  : "(" + totalCount + ")"
              }
              variant="h2"
              description={t("source:add.account.step2Desc")}
              info={
                <Link variant="info">
                  <span style={{ color: "red" }}>{errorText}</span>
                </Link>
              }
            >
              {t("source:add.account.step2")}
            </Header>
          }
        >
          <Table
            onSelectionChange={({ detail }: { detail: any }) =>
              setSelectedItems(detail.selectedItems)
            }
            variant="embedded"
            selectedItems={selectedItems}
            ariaLabels={{
              selectionGroupLabel: "Items selection",
              allItemsSelectionLabel: ({ selectedItems }) =>
                `${selectedItems.length} ${
                  selectedItems.length === 1 ? "item" : "items"
                } selected`,
              itemSelectionLabel: ({ selectedItems }, item) => {
                const isItemSelected = selectedItems.filter(
                  (i) =>
                    (i as any)[COLUMN_LIST[0].id] ===
                    (item as any)[COLUMN_LIST[0].id]
                ).length;
                return `${(item as any)[COLUMN_LIST[0].id]} ${t("table.is")} ${
                  isItemSelected ? "" : t("table.not")
                }${t("table.selected")}`;
              },
            }}
            columnDefinitions={COLUMN_LIST.map((item) => {
              return {
                id: item.id,
                key: item.id,
                header: t(item.label),
                cell: (e: any) => {
                  // if (item.id === COLUMN_OBJECT_STR.DatabaseName) {
                  return <div>{(e as any)[item.id]}</div>;
                  // }
                },
              };
            })}
            // columnDefinitions={[
            //   {
            //     id: "sourceID",
            //     header: "数据源ID",
            //     cell: item => item.sourceID,
            //     sortingField: "name",
            //     isRowHeader: true
            //   },
            //   {
            //     id: "url",
            //     header: "URL",
            //     cell: item => item.url,
            //     sortingField: "alt"
            //   },
            //   {
            //     id: "provider",
            //     header: "云供应商",
            //     cell: item => item.provider,
            //     sortingField: "alt"
            //   },
            //   {
            //     id: "accountID",
            //     header: "账号",
            //     cell: item => item.accountID
            //   },
            //   {
            //     id: "region",
            //     header: "区域",
            //     cell: item => item.region
            //   }
            // ]}
            columnDisplay={[
              { id: "sourceID", visible: true },
              { id: "url", visible: true },
              { id: "provider", visible: true },
              { id: "accountID", visible: true },
              { id: "region", visible: true },
            ]}
            items={pageData}
            loadingText="Loading resources"
            selectionType="multi"
            trackBy="name"
            empty={
              <Box
                margin={{ vertical: "xs" }}
                textAlign="center"
                color="inherit"
              >
                <SpaceBetween size="m">
                  <b>No resources</b>
                  <Button>Create resource</Button>
                </SpaceBetween>
              </Box>
            }
            filter={
              <TextFilter
                filteringPlaceholder="Find resources"
                filteringText=""
              />
            }
            pagination={
              <Pagination
                currentPageIndex={currentPage}
                onChange={({ detail }) =>
                  setCurrentPage(detail.currentPageIndex)
                }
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
                title="Preferences"
                confirmLabel="Confirm"
                cancelLabel="Cancel"
                preferences={{
                  pageSize: 10,
                  contentDisplay: [
                    { id: "sourceID", visible: true },
                    { id: "url", visible: true },
                    { id: "provider", visible: true },
                    { id: "accountID", visible: true },
                    { id: "region", visible: true },
                  ],
                }}
                pageSizePreference={{
                  title: "Page size",
                  options: [
                    { value: 10, label: "10 resources" },
                    { value: 20, label: "20 resources" },
                  ],
                }}
                contentDisplayPreference={{
                  title: "",
                  options: [
                    {
                      id: "sourceID",
                      label: "数据源",
                      alwaysVisible: true,
                    },
                    { id: "url", label: "URL" },
                    { id: "provider", label: "云供应商" },
                    { id: "accountID", label: "账号ID" },
                    { id: "region", label: "区域" },
                  ],
                }}
                stickyColumnsPreference={{
                  firstColumns: {
                    title: "Stick first column(s)",
                    description:
                      "Keep the first column(s) visible while horizontally scrolling the table content.",
                    options: [
                      { label: "None", value: 0 },
                      { label: "First column", value: 1 },
                      { label: "First two columns", value: 2 },
                    ],
                  },
                  lastColumns: {
                    title: "Stick last column",
                    description:
                      "Keep the last column visible while horizontally scrolling the table content.",
                    options: [
                      { label: "None", value: 0 },
                      { label: "Last column", value: 1 },
                    ],
                  },
                }}
              />
            }
          />
        </Container>
      ) : (
        <></>
      )}
    </SpaceBetween>
  );
};

export default AddAccountInfo;
