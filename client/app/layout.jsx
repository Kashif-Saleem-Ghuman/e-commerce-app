import "bootstrap/dist/css/bootstrap.min.css";
import "antd/dist/reset.css";
import "react-toastify/dist/ReactToastify.css";
import BootstrapClient from "../components/BootstrapClient";
import TopNav from "../components/TopNav";
import AuthGuard from "../components/AuthGuard";
import { ToastContainer } from "react-toastify";
import { Provider } from "../context";

export default function RootLayout({ children }) {
  // Define public routes that don't require authentication
  const publicRoutes = ['/login', '/register'];

  return (
    <html lang="en">
      <body>
        <Provider>
          <AuthGuard publicRoutes={publicRoutes}>
            <TopNav />
            <ToastContainer />
            {children}
            <BootstrapClient />
          </AuthGuard>
        </Provider>
      </body>
    </html>
  );
}
