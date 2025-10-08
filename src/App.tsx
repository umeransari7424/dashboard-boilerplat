import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ConfigProvider } from "antd";
import { AuthInit, AuthProvider } from "@/auth/core/auth-context";
import { setupAxios } from "@/auth/core/auth-helpers";
import rqConfigs from "@/configs/rq-configs";

import Router from "@/routes/router";

setupAxios();
const queryClient = new QueryClient(rqConfigs);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
       <AuthInit>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: '#007BFF',
                fontFamily: 'Inter, sans-serif',
              },
              components: {
                Table: {
                  lineWidth: 1,
                  borderColor: '#007BFF',
                  headerBg: '#007BFF',
                  rowHoverBg: '#89D7F5',
                  headerColor: '#007BFF',
                },
                Input: {
                  paddingBlock: 12,
                  fontSize: 16,
                },
                InputNumber: {
                  paddingBlock: 12,
                  fontSize: 16,
                },
                Select: {
                  fontSize: 16,
                },
              },
            }}
          >
            <Router />
          </ConfigProvider>
        </AuthInit>
      </AuthProvider>
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
    </QueryClientProvider>
  );
}

export default App;
