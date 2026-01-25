import {
  Container,
  Header,
  Icon,
  Button,
  SpaceBetween,
  FormField,
  Input,
  ExpandableSection,
  RadioGroup,
  Textarea,
  Select,
  DatePicker,
  TimeInput,
  FileUpload,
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
import { useTranslation } from "react-i18next";
import useContentOrigins from "../use-content-origins";
import { OptionDefinition } from "@cloudscape-design/components/internal/components/option/interfaces";
import JdbcElementEdit from "./JdbcElementEdit";
import AddSourceFooter from "./AddSourceFooter";
import { DataSourceContext } from "context/data-source/data-source-context";

// const defaultState = {
//   createMethod: 'default',
//   cloudFrontRootObject: '',
//   alternativeDomainNames: '',
//   s3BucketSelectedOption: null,
//   certificateExpiryDate: '',
//   certificateExpiryTime: '',
//   httpVersion: 'http2',
//   ipv6isOn: false,
//   functions: [],
//   tags:[],
//   sourceOwner:''
// };

// export const SSL_CERTIFICATE_OPTIONS = [
//   {
//     label: '手动输入',
//     value: 'default',
//     description: '文本框里填写数据源基本要素，提供测试功能',
//   },
//   {
//     label: '批量上传',
//     value: 'upload',
//     description: {return(<>上传包含数据源基本要素的文件，系统会批量识别并创建数据源，模版文件点击</a>{<a>这里</a>}<>下载</>)},
//   },
// ];

// const sampleFunctionFiles = [
//   new File([new Blob(['Cloudfront function code'])], 'index.js', {
//     type: 'text/javascript',
//     lastModified: 1590962400000,
//   }),
//   new File([new Blob(['Cloudfront function test object'])], 'test-success.json', {
//     type: 'application/json',
//     lastModified: 1590962400000,
//   }),
//   new File([new Blob(['Cloudfront function test object'])], 'test-failure.json', {
//     type: 'application/json',
//     lastModified: 1590962400000,
//   }),
// ];

const noop = () => {
  /*noop*/
};
const AddIndividualDB: React.FC<any> = memo(
  ({ updateDirty = noop, readOnlyWithErrors = false }) => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { dataSource, dispatch } = useContext(DataSourceContext);
    const [urlErrorText, setUrlErrorText] = useState("");
    const [contentOriginsState, contentOriginsHandlers] = useContentOrigins();
    const [uploadValue, setUploadValue] = useState<File[]>([]);
    const individualDBData = dataSource.data.individualSource;
    const templateUrl = "/data-source-upload-template.xlsx";
    // const [individualDBData, setIndividualDBData] = useState(
    //   !readOnlyWithErrors ? defaultState : { ...defaultState, functions: sampleFunctionFiles }
    // );

    useEffect(() => {
      const isDirty = JSON.stringify(dataSource) !== JSON.stringify(dataSource);
      updateDirty(isDirty);
    }, [dataSource]);

    const uploadFile = (detail: File[]) => {
      // File的校验
      if (!detail[0].name.endsWith(".xlsx")) {
        setUploadValue([]);
        setUrlErrorText("请上传.xlsx格式的文件");
        dispatch({ type: "ADD_ERROR", payload: 1 });
        return;
      }
      setUrlErrorText("");
      // console.log(detail)
      setUploadValue(detail);
      dispatch({ type: "ADD_ERROR", payload: 0 });
    };

    const onChange = (
      attribute: string,
      value: string | File[] | OptionDefinition
    ) => {
      if (readOnlyWithErrors) {
        return;
      }

      const newState: any = { ...individualDBData };
      newState[attribute] = value;
      setUrlErrorText("");
      // setIndividualDBData(newState);
      dispatch({ type: "UPDATE_INDIVIDUAL", payload: newState });
    };

    // const getErrorText = (errorMessage: string) => {
    //   return readOnlyWithErrors ? errorMessage : undefined;
    // };

    const functionFileErrors = readOnlyWithErrors
      ? [null, "Invalid test event structure", "Invalid test event structure"]
      : undefined;

    return (
      <Container
        id="distribution-panel"
        header={<Header variant="h2">创建独立数据源</Header>}
        footer={<AddSourceFooter />}
      >
        <SpaceBetween size="l">
          <FormField label="添加方式" stretch={true}>
            <RadioGroup
              items={[
                {
                  label: "手动输入",
                  value: "default",
                  description: "文本框里填写数据源基本要素，提供测试功能",
                },
                {
                  label: "批量上传",
                  value: "upload",
                  description:
                    "上传包含数据源基本要素的文件，系统会批量识别并创建数据源，目前仅支持xlsx文件上传",
                },
              ]}
              value={individualDBData.addType}
              ariaRequired={true}
              onChange={({ detail: { value } }) => onChange("addType", value)}
            />
          </FormField>
          {individualDBData.addType == "default" ? (
            <FormField
              label="填写基本要素"
              description="请严格按照 jdbc:数据库类型://主机名:端口号/数据库实例名 的格式填写URL，例如：jdbc:mysql://localhost:8000/leemoDB"
              errorText={urlErrorText}
              i18nStrings={{ errorIconAriaLabel: "Error" }}
            >
              <JdbcElementEdit />
            </FormField>
          ) : (
            <FormField
              label="选择上传文件"
              errorText={urlErrorText}
              description={
                <>
                  上传的文件模版点击
                  <a style={{ color: "#0972d3" }} href={templateUrl}>
                    这里
                  </a>
                  下载
                </>
              }
            >
              <FileUpload
                onChange={({ detail }) => uploadFile(detail.value)}
                value={uploadValue}
                i18nStrings={{
                  uploadButtonText: (e) => (e ? "Choose files" : "选择文件"),
                  dropzoneText: (e) =>
                    e ? "Drop files to upload" : "Drop file to upload",
                  removeFileAriaLabel: (e) => `Remove file ${e + 1}`,
                  limitShowFewer: "Show fewer files",
                  limitShowMore: "Show more files",
                  errorIconAriaLabel: "Error",
                }}
                showFileLastModified
                showFileSize
                showFileThumbnail
                tokenLimit={3}
                constraintText="目前仅支持上传单个文件"
              />
            </FormField>
          )}
        </SpaceBetween>
      </Container>
    );
  }
);

export default AddIndividualDB;
function updateDirty(isDirty: boolean) {
  throw new Error("Function not implemented.");
}
