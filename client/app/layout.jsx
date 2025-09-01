import 'bootstrap/dist/css/bootstrap.min.css'
import 'antd/dist/reset.css'
import 'react-toastify/dist/ReactToastify.css'
import BootstrapClient from '../components/BootstrapClient'
import TopNav from '../components/TopNav'
import { ToastContainer } from 'react-toastify'

export default function RootLayout({ children }) {
    return (
      <html lang="en">
        <body>
          <TopNav />
          <ToastContainer />
          {children}
          <BootstrapClient />
        </body>
      </html>
    )
  }