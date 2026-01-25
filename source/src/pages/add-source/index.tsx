import {
  AppLayout,
  Button,
  Container,
  Flashbar,
  Form,
  FormField,
  Header,
  Link,
  SpaceBetween,
  Tabs,
  Tiles,
} from "@cloudscape-design/components";
import React, { useContext, useEffect, useState } from "react";
import { TAB_LIST } from "./types/add_account_type";
import AddIndividualDB from "./components/AddIndividualDB";
import AddAccountDB from "pages/add-source/components/AddAccountDB";
import "./style.scss";
import { ROUTES } from "@/common/const";
import { useTranslation } from "react-i18next";
import {
  DataSourceContext,
  DataSourceContextWrapper,
} from "../../context/data-source/data-source-context";
import { useNavigate } from "react-router-dom";
import CustomBreadCrumb from "../component/left-menu/CustomBreadCrumb";
import Navigation from "../component/left-menu/Navigation";
import HelpInfo from "../component/HelpInfo";
import { buildDocLink } from "@/common/utils";

const AddAccountHeader: React.FC = () => {
  const { t } = useTranslation();

  return (
    <Header variant="h2" description={t("source:add.addDBInstanceDesc")}>
      {t("source:add.addDBInstance")}
    </Header>
  );
};

const BaseFormContent = ({
  content,
  onCancelClick,
  onNextClick,
  onPreviousClick,
  onAddSourceClick,
  onImportSourceClick,
  onConfirmSourceClick,
  step,
  createMethod,
  errorText = null,
}: {
  content: any;
  onCancelClick: any;
  onNextClick: any;
  onPreviousClick: any;
  onAddSourceClick: any;
  onImportSourceClick: any;
  onConfirmSourceClick: any;
  step: any;
  createMethod: any;
  errorText: any;
}) => {
  const { t } = useTranslation();
  const { dataSource } = useContext(DataSourceContext);

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <Form
        actions={
          createMethod == TAB_LIST.individual.id ? (
            <SpaceBetween direction="horizontal" size="xs">
              <Button variant="link" onClick={onCancelClick}>
                {t("source:add.buttons.cancel")}
              </Button>
              <Button
                data-testid="create"
                loading={dataSource.btnStatus == "loading"}
                disabled={dataSource.hasError}
                variant="primary"
                onClick={onAddSourceClick}
              >
                {t("source:add.buttons.addSource")}
              </Button>
            </SpaceBetween>
          ) : dataSource.step == 1 ? (
            <SpaceBetween direction="horizontal" size="xs">
              <Button variant="link" onClick={onCancelClick}>
                {t("source:add.buttons.cancel")}
              </Button>
              <Button
                data-testid="create"
                disabled={dataSource.hasError}
                variant="primary"
                onClick={onNextClick}
              >
                {t("source:add.buttons.next")}
              </Button>
            </SpaceBetween>
          ) : dataSource.step == 2 ? (
            <SpaceBetween direction="horizontal" size="xs">
              <Button variant="link" onClick={onPreviousClick}>
                {t("source:add.buttons.previous")}
              </Button>
              <Button
                data-testid="create"
                disabled={dataSource.hasError}
                variant="primary"
                onClick={onConfirmSourceClick}
              >
                {t("source:add.buttons.next")}
              </Button>
            </SpaceBetween>
          ) : (
            <SpaceBetween direction="horizontal" size="xs">
              <Button variant="link" onClick={onPreviousClick}>
                {t("source:add.buttons.cancel")}
              </Button>
              <Button
                data-testid="create"
                variant="primary"
                onClick={onImportSourceClick}
              >
                {t("source:add.buttons.importSource")}
              </Button>
            </SpaceBetween>
          )
        }
        {...(errorText != "" && (errorText = { errorText }))}
      >
        {content}
      </Form>
    </form>
  );
};

const AddAccountContent = ({ setNotifications }: { setNotifications: any }) => {
  const { t } = useTranslation();
  const [time, setTime] = useState(5);
  const [countMsg, setCountMsg] = useState("");
  const [btnDisable, setBtnDisable] = useState(false);
  const { dataSource, dispatch } = useContext(DataSourceContext);
  const [step, setStep] = useState(1);
  const [errorText, setErrorText] = useState("");
  const navigate = useNavigate();
  let timeChange: NodeJS.Timeout;

  const onCancelClick = () => {
    dispatch({ type: "CANCEL" });
  };
  const onNextClick = () => {
    dispatch({ type: "CHANGE_STEP", payload: 1 });
    if (dataSource.data.createType == "account") {
      console.log("createType is", dataSource.data.createType);
      console.log("step is:", dataSource.step);
    }
  };

  const onPreviousClick = () => {
    dispatch({ type: "CHANGE_STEP", payload: -1 });
  };
  const onAddSourceClick = () => {
    dispatch({ type: "CHANGE_BTN_STATUS", payload: "loading" });

    let count = 3;
    timeChange = setInterval(() => {
      if (count > 0) {
        setNotifications([
          {
            type: "success",
            dismissible: false,
            dismissLabel: "Dismiss message",
            onDismiss: () => setNotifications([]),
            content: t("source:add.success.add", { count }),
            id: "message_1",
          },
        ]);
        count -= 1;
      } else {
        clearInterval(timeChange);
        navigate(ROUTES.SourceManagement);
      }
    }, 1000);
  };
  const onImportSourceClick = () => {
    setNotifications([
      {
        type: "success",
        dismissible: true,
        dismissLabel: "Dismiss message",
        onDismiss: () => setNotifications([]),
        content: t("source:add.success.import"),
        id: "message_1",
      },
    ]);
  };

  const onConfirmSourceClick = () => {
    console.log("confirm");
  };
  return (
    <BaseFormContent
      step={step}
      createMethod={dataSource.data.createType}
      errorText={errorText}
      onCancelClick={onCancelClick}
      onNextClick={onNextClick}
      onPreviousClick={onPreviousClick}
      onAddSourceClick={onAddSourceClick}
      onImportSourceClick={onImportSourceClick}
      onConfirmSourceClick={onConfirmSourceClick}
      content={
        <SpaceBetween direction="vertical" size="xl">
          <Container
            className="custom-screenshot-hide"
            header={
              <Header variant="h2">{t("source:add.createMethod")}</Header>
            }
          >
            <FormField label={t("source:add.createMethod")} stretch={true}>
              <Tiles
                items={[
                  {
                    value: TAB_LIST.individual.id,
                    label: t("source:add.individualMethod.label"),
                    description: t("source:add.individualMethod.description"),
                  },
                  {
                    value: TAB_LIST.account.id,
                    label: t("source:add.accountMethod.label"),
                    description: t("source:add.accountMethod.description"),
                  },
                ]}
                value={dataSource.data.createType}
                onChange={(e) =>
                  dispatch({ type: "CREATE_TYPE", payload: e.detail.value })
                }
              />
            </FormField>
          </Container>
          {dataSource.data.createType == TAB_LIST.individual.id ? (
            <AddIndividualDB />
          ) : (
            <AddAccountDB step={step} />
          )}
        </SpaceBetween>
      }
    />
  );
};

const AddDBSource: React.FC = () => {
  const { t, i18n } = useTranslation();
  const breadcrumbItems = [
    { text: t("breadcrumb.home"), href: ROUTES.Home },
    {
      text: t("breadcrumb.sourceManagement"),
      href: ROUTES.SourceManagement,
    },
  ];
  const [notifications, setNotifications] = React.useState([]);

  return (
    <DataSourceContextWrapper>
      <AppLayout
        contentHeader={<AddAccountHeader />}
        tools={
          <HelpInfo
            title={t("breadcrumb.sourceManagement")}
            description={t("info:account.desc")}
            linkItems={[
              {
                text: t("info:account.manualAdd"),
                href: buildDocLink(i18n.language, "/user-guide/data-source/"),
              },
              {
                text: t("info:account.batchAdd"),
                href: buildDocLink(
                  i18n.language,
                  "/user-guide/appendix-organization/"
                ),
              },
            ]}
          />
        }
        notifications={<Flashbar items={notifications} stackItems={true} />}
        content={<AddAccountContent setNotifications={setNotifications} />}
        headerSelector="#header"
        breadcrumbs={<CustomBreadCrumb breadcrumbItems={breadcrumbItems} />}
        navigation={<Navigation activeHref={ROUTES.DataSource} />}
        navigationWidth={290}
      />
    </DataSourceContextWrapper>
  );
};

export default AddDBSource;
