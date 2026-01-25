import {
  ExpandableSection,
  FormField,
  Input,
  SpaceBetween,
} from "@cloudscape-design/components";
import { DataSourceContext } from "context/data-source/data-source-context";
import React from "react";
import { useContext } from "react";

export default function AddSourceFooter() {
  const { dataSource, dispatch } = useContext(DataSourceContext);

  return (
    <ExpandableSection headerText="更多设置-可选" variant="footer">
      <SpaceBetween size="l">
        <FormField
          label="数据源管理员"
          description="用于数据源信息变动时通知用，请输入有效邮箱地址"
          stretch={true}
        >
          <Input
            value={dataSource.data.adminStr}
            ariaRequired={true}
            onChange={({ detail: { value } }) =>
              dispatch({ type: "UPDATE_ADMINS", payload: value })
            }
          />
        </FormField>
        <FormField
          label="数据源标签"
          description="用于数据源标注辅助信息"
          stretch={true}
        >
          <Input
            value={dataSource.data.tagStr}
            ariaRequired={true}
            placeholder="要求每个关键词不超过5个字，不同的关键词用|隔开，最多不超过5个关键词"
            onChange={({ detail: { value } }) =>
              dispatch({ type: "UPDATE_TAGS", payload: value })
            }
          />
        </FormField>
      </SpaceBetween>
    </ExpandableSection>
  );
}
