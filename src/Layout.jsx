import React from 'react'
import Header from './Components/Header/Header.jsx'
import Footer from './Components/Footer/Footer.jsx'
import { Outlet } from 'react-router-dom'

function Layout() {
    return (
        <>
            <Header />
            <Outlet />
            {/* whereever Layout is used, it keeps top(Header) and bottom(Footer) same and outlet dynamically whatever be inserted into outlet */}
            <Footer />
        </>
    )
}

export default Layout