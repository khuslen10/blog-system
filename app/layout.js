import 'bootstrap/dist/css/bootstrap.min.css'
import 'react-toastify/dist/ReactToastify.css'
import './globals.css'
import CustomToastContainer from '@/components/ToastContainer'
import BootstrapScript from '@/components/BootstrapScript'

export const metadata = {
  title: 'Блог Систем',
  description: 'Next.js ашиглан бүтээсэн блог систем',
}

export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body>
        {children}
        <CustomToastContainer />
        <BootstrapScript />
      </body>
    </html>
  )
}
