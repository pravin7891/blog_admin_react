import { useContext } from 'react'
import "./indexLayout.scss"
import Sidebar from '../components/sidebar/Sidebar';
import Navbar from '../components/navbar/Navbar';
import { DarkModeContext } from '../context/darkModeContext';

function Layout({ title= `My Page`, description= `PAge description`, children }) {
    const {darkMode} = useContext(DarkModeContext);

    return (
        <>
            <div className={ darkMode ? "body dark" : "body"}>
                <Sidebar />
                <div className={`bodyContainer`}>
                    <Navbar />
                    <div className="contentWrapper">
                        {children}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Layout;
