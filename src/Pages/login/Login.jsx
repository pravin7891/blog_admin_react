import {useState} from "react";
import "./login.scss";
import LoginIcon from '@mui/icons-material/Login';
import { Link, Router } from "react-router-dom";
import Label from "../../components/form/Label";
import Input from "../../components/form/Input";
import { useSelector, useDispatch } from 'react-redux';
import { setIsAuthenticated } from "../../reducers/authReducer";
import { useNavigate } from "react-router-dom";

const Login = () => {
    let navigate = useNavigate();
    const [loginForm, setLoginForm] = useState({ username: '', password: ''});
    const authData = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const { username, password } = loginForm;
    const onLoginSubmit = (e) => {
        e.preventDefault();
        console.log('loginForm', loginForm); 
        dispatch(setIsAuthenticated({ isAuthenticated: true, access_token: 'newcustomtokenhere' }));
        navigate('/users');
    }

    const onChange = (e) => {
        console.log('Change', e.target.name);
        setLoginForm({ ...loginForm, [e.target.name]: e.target.value});
    }
    return (
        <div className="loginbox">
            <div className="logincontainer">
                <p className="appname"><LoginIcon className="icon" /></p>
                <h4>Login</h4>            
                <form name="loginform" id="loginformId" onSubmit={onLoginSubmit}>
                    <div className="formInput">
                        <Label htmlfor="username" name="Username" />
                        <Input name="username" id="username" placeholder="Email or username" value={username} onChange={onChange} />
                    </div>
                    <div className="formInput">
                        <Label htmlfor="password" name="Password" />
                        <Input type="password" name="password" id="password" placeholder="Password" value={password} onChange={onChange} />
                         <span>
                            <Link to={`/forgot-password`}>
                                forgot password?
                            </Link>
                        </span>
                    </div>
                    <div className="formInput">
                        <button type="submit">Login</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login;
