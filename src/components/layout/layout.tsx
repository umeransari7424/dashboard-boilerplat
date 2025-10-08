import { Outlet } from "react-router-dom";
import { Layout as LayoutAnt } from "antd";
import { Content } from "antd/es/layout/layout";
import WithSuspense from "@/routes/with-suspense";
import Sidebar from "./sidebar";
import HeaderComponent from "./header";

function Layout() {
  return (
    <div>
      <LayoutAnt
        style={{
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#ffffff",
        }}
      >
        <HeaderComponent />
        <LayoutAnt style={{ display: "flex", flex: 1, minHeight: "100vh" }}>
          <Sidebar />
          <div
            className={`w-full lg:ml-[300px] bg-white`}
            style={{ padding: "24px", marginTop: "64px" }}
          >
            <Content className="px-4 md:px-8 lg:px-10 bg-white w-full">
              <WithSuspense>
                <Outlet />
              </WithSuspense>
            </Content>
          </div>
        </LayoutAnt>
      </LayoutAnt>
    </div>
  );
}

export default Layout;
