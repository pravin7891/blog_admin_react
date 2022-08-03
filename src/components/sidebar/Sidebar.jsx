import {useContext} from "react";
import { useDispatch, useSelector } from 'react-redux';
import "./sidebar.scss"
import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import StoreIcon from "@mui/icons-material/Store";
import InsertChartIcon from "@mui/icons-material/InsertChart";
import SettingsApplicationsIcon from "@mui/icons-material/SettingsApplications";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { Link, useNavigate } from "react-router-dom";
import { DarkModeContext } from "../../context/darkModeContext";
import { setIsAuthenticated } from "../../reducers/authReducer";
import { toast } from "react-toastify";
import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from "react-i18next";

function Sidebar({isDrawer, setToggleDrawer }) {
    const { dispatch: contextDispatch} = useContext(DarkModeContext);
    const userData = useSelector(state => state.user);
    const { t } = useTranslation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const exitToApp = () => {
        dispatch(setIsAuthenticated({ isAuthenticated: false, access_token: '' }))
        navigate("/login")
        toast.success("Logged out Successfully.");
    }
    return (
        <div className={`${isDrawer ? 'sidebar drawer' : 'sidebar'}`}>
            <div className="top">
                <div className="closeIcon">
                    <CloseIcon className="icon" onClick={() => setToggleDrawer() } />
                </div>
                <Link to="/" style={{ textDecoration: "none" }} >
                    <span className="logo">ReactAdmin</span>
                </Link>
            </div>
            <hr />
            <div className="center">
                <ul>
                    <Link to="/usr/dashboard" style={{ textDecoration: "none" }} >
                    <li>
                        <DashboardIcon className="icon" />
                        <span>{ t('dashboard.header') }</span>
                    </li>
                    </Link>
                    <p className="title">MAIN</p>
                    <Link to="/usr/users" style={{ textDecoration: "none" }} >
                        <li>
                            <PersonOutlineIcon className="icon" />
                            <span>{ t('sidebar.users') }</span>
                        </li>
                    </Link>
                    <Link to="/usr/products" style={{ textDecoration: "none" }} >
                        <li>
                            <StoreIcon className="icon" />
                            <span>{ t('sidebar.products') }</span>
                        </li>
                    </Link>
                    <Link to="/usr/orders" style={{ textDecoration: "none" }} >
                        <li>
                            <CreditCardIcon className="icon" />
                            <span>Orders</span>
                        </li>
                    </Link>
                    <li>
                        <InsertChartIcon className="icon" />
                        <span>Stats</span>
                    </li>
                    <p className="title">USER</p>
                    <Link to="/usr/profile" style={{ textDecoration: "none" }} >
                        <li>
                            <AccountCircleOutlinedIcon className="icon" />
                            <span>Profile</span>
                        </li>
                    </Link>
                    <li>
                        <SettingsApplicationsIcon className="icon" />
                        <span>Settings</span>
                    </li>
                    <li onClick = {() => exitToApp() }>
                        <ExitToAppIcon className="icon" />
                        <span>Logout</span>
                    </li>
                    {
                        userData.user.roles && userData.user.roles[0].name === 'Admin' && (
                            <>
                            <p className="title">ACCESS CONTROL</p>
                            <Link to="/manageaccess" style={{ textDecoration: "none" }} >
                                <li>
                                    <AccountCircleOutlinedIcon className="icon" />
                                    <span>Manage Permissions</span>
                                </li>
                            </Link>   
                            </>
                        )
                    }
                                                                           
                </ul>
            </div>
            <div className="bottom">
                <div className="colorOption" onClick={() => contextDispatch({ type: "LIGHT"})}></div>
                <div className="colorOption" onClick={() => contextDispatch({ type: "DARK"})}></div>
            </div>
        </div>
    )
}

export default Sidebar
