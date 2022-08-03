import {useContext} from "react";
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import FullscreenExitOutlinedIcon from "@mui/icons-material/FullscreenExitOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import ListOutlinedIcon from "@mui/icons-material/ListOutlined";
import "./navbar.scss";
import { useSelector } from 'react-redux'
import { DarkModeContext } from "../../context/darkModeContext";
import { useTranslation } from "react-i18next";
import { Select, MenuItem } from "@mui/material";

const Navbar = ({ setToggleDrawer }) => {
    const { dispatch } = useContext(DarkModeContext);
    const { isAuthenticated } = useSelector(state => state.auth);
    const { t, i18n } = useTranslation();
    const setLanguage = (e) => {
        i18n.changeLanguage(e.target.value);
        console.log('Language: ', i18n.language)
    }
    return (
        <div className="navbar">
            <div className="wrapper">
                <div className="searchwrapper">
                    <div className="nav-trigger">
                            <ListOutlinedIcon className="icon" onClick={() => setToggleDrawer() } />                        
                    </div>
                    <div className="search">                    
                        <input type="text" name="s" id="" placeholder="Search..." />
                        <SearchOutlinedIcon  />
                    </div>
                </div>
                <div className="items">
                    <div className="item">
                        <LanguageOutlinedIcon className="icon" />
                        <Select onChange={setLanguage} className={'icon'} value={ i18n.language }>
                            <MenuItem value={'en'} >Eng</MenuItem >
                            <MenuItem value={'fr'}>Fr</MenuItem >
                        </Select>
                    </div>
                    <div className="item">
                        <DarkModeOutlinedIcon className="icon" onClick={() => dispatch({ type: "TOGGLE"})} />
                    </div>
                    <div className="item">
                        <FullscreenExitOutlinedIcon className="icon" />
                    </div>
                    <div className="item">
                        <ChatBubbleOutlineOutlinedIcon className="icon" />
                    </div>
                    <div className="item">
                        <NotificationsNoneOutlinedIcon className="icon" />
                        <div className="counter">5</div>
                    </div> 
                    {
                        isAuthenticated && (
                        <div className="item">
                            <img src="https://www.pexels.com/photo/man-in-white-and-gray-stripe-button-up-t-shirt-standing-beside-gray-concrete-wall-12793815/" alt="Avatar" srcSet="" />
                        </div>
                        )
                    }             
                    
                </div>
            </div>
        </div>
    )
}

export default Navbar;
