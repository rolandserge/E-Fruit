import { Outlet } from 'react-router-dom'
import Header from '../components/header'
import Footer from '../components/footer'

export default function RootLayout() {

    return (
        <body>
            <header>
                <Header />
            </header>
            <main>
                <Outlet />
            </main>
            <footer>
                <Footer />
            </footer>
        </body>
    )
}
