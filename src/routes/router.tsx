import {
  Navigate,
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";

import ErrorBoundary from "./error-boundary";
import WithSuspense from "./with-suspense";

import { SignOut, useAuth } from "../auth";
import { AuthPage } from "../auth/auth-page";
import Layout from "../components/layout/layout";

// import ProfilePage from "../pages/Dashboard/ProfilePage";
function AppRoutes() {
  const { currentUser } = useAuth();
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route errorElement={<ErrorBoundary />}>
        <Route path="logout" element={<SignOut />} />
        {currentUser ? (
          // When user is authenticated, mount the app layout for all app routes
          <Route path="/*" element={<Layout />} />
        ) : (
          <>
            <Route path="/auth/*" element={<AuthPage />} />
            <Route path="*" element={<Navigate to="/auth" />} />
          </>
        )}
      </Route>
    )
  );

  return (
    <WithSuspense>
      <RouterProvider router={router} />
    </WithSuspense>
  );
}

export default AppRoutes;
