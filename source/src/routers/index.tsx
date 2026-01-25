import { ROUTES } from "common/const";
import ConfigProvider from "context/config-provider";
import ChangePWD from "pages/change-pwd";
import FindPWD from "pages/find-pwd";
import Login from "pages/login";
import Register from "pages/register";
import Home from "@/pages/home";
import React from "react";
import { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PageHeader from "@/pages/component/page-header/PageHeader";
import SourceManagement from "@/pages/source-management";
import AddDBSource from "@/pages/add-source";
import DataTemplate from "@/pages/data-template";
import TaskReport from "@/pages/task-report";
import DataJob from "@/pages/data-job";
import TemplateIdentifiers from "@/pages/template-identifiers";

const AppRouter = () => {
  return (
    <Suspense fallback={null}>
      <BrowserRouter>
        <ConfigProvider>
          <Routes>
            <Route path={ROUTES.Login} element={<Login />} />
            <Route path={ROUTES.FindPWD} element={<FindPWD />} />
            <Route path={ROUTES.Register} element={<Register />} />
            <Route path={ROUTES.ChangePWD} element={<ChangePWD />} />
            <Route
              path={ROUTES.Home}
              element={
                <>
                  <PageHeader />
                  <Home />
                </>
              }
            />
            <Route
              path={ROUTES.SourceManagement}
              element={
                <>
                  <PageHeader />
                  <SourceManagement />
                </>
              }
            />
            <Route
              path={ROUTES.DataSource}
              element={
                <>
                  <PageHeader />
                  <AddDBSource />
                </>
              }
            />
            <Route
              path={ROUTES.DataTemplate}
              element={
                <>
                  <PageHeader />
                  <DataTemplate />
                </>
              }
            />
            <Route
              path={ROUTES.TaskReport}
              element={
                <>
                  <PageHeader />
                  <TaskReport />
                </>
              }
            />
            <Route
              path={ROUTES.DataJob}
              element={
                <>
                  <PageHeader />
                  <DataJob />
                </>
              }
            />
            <Route
              path={ROUTES.TemplateIdentifiers}
              element={
                <>
                  <PageHeader />
                  <TemplateIdentifiers />
                </>
              }
            />
            {/* data-template */}
          </Routes>
        </ConfigProvider>
      </BrowserRouter>
    </Suspense>
  );
};

export default AppRouter;
