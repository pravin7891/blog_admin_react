import { useContext, useState } from 'react'
import "./indexLayout.scss"
import Sidebar from '../components/sidebar/Sidebar';
import Navbar from '../components/navbar/Navbar';
import { DarkModeContext } from '../context/darkModeContext';
import { Box, Grid } from '@mui/material';

function Layout({ title= `My Page`, description= `PAge description`, children }) {
    const {darkMode} = useContext(DarkModeContext);

    const [isDrawer, setToggleDrawer] = useState(false);

    const handleToggleDrawer = () => {
        setToggleDrawer(!isDrawer);
    }
    const isDisplay = isDrawer ? 'block' : 'none';
    return (
        <>
            <div className={ darkMode ? "body dark" : "body"}>
                <Grid container>
                    <Box component={Grid} item sx={{ display: { xs: isDisplay, sm: isDisplay, md: 'block' }}} md={2}>
                        <Sidebar  isDrawer={isDrawer} setToggleDrawer= { handleToggleDrawer} />
                    </Box>
                    <Box component={Grid} item xs={12} sm={12} md={10}>
                        <div className={`bodyContainer`}>
                            <Navbar setToggleDrawer= { handleToggleDrawer} />
                            <div className="contentWrapper">
                                {children}
                            </div>
                        </div>
                    </Box>
                </Grid>
            </div>
        </>
    )
}

export default Layout;
