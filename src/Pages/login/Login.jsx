import { useEffect, useState } from "react";
import "./login.scss";
import LoginIcon from '@mui/icons-material/Login';
import { Link, Router } from "react-router-dom";
import Label from "../../components/form/Label";
import Input from "../../components/form/Input";
import { useSelector, useDispatch } from 'react-redux';
import { loginUserAction } from "../../reducers/authReducer";
import { getProfileAction } from "../../reducers/userReducer";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import { useTranslation } from "react-i18next";
import {handleFormValidation} from '../../validations/auth/loginForm';

const Login = () => {
    let navigate = useNavigate();
    const { t } = useTranslation();
    // const [formValid, setFormValid] = useState({
    //     isValid: true,
    //     errors: {}
    // })
    const [loginForm, setLoginForm] = useState({ formData: { email: '', password: ''}, formErrors: {}});
    const authData = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const { formData, formErrors } = loginForm;

    const handleValidation = (fieldName, value) => {
        let fieldValidationErrors = { }
        let emailValid;
        let passwordValid;
        let isFormValid= false;
        switch(fieldName) {
            case 'email':
                emailValid = value.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i);
                if(value.length === 0){
                    fieldValidationErrors.email = 'Email is Required';
                } else if(!emailValid){
                    //console.log('Email', !!emailValid);
                    fieldValidationErrors.email = 'Email is invalid';
                } else {
                    //fieldValidationErrors.email = '';
                    fieldValidationErrors.email=undefined;
                }  
                //console.log('EMAIL VALIDITY: ', !!emailValid);            
              break;
            case 'password':
                passwordValid = value.length >= 6;
                    if(value.length === 0){
                        fieldValidationErrors.password =  'Password is Required';
                    } else if(!passwordValid){
                        console.log('passwordValid VALIDITY 6 Chras: ', passwordValid); 
                        fieldValidationErrors.password = 'Password must be atleast 6 characters long';
                    } else {
                        //fieldValidationErrors.password = '';
                        fieldValidationErrors.password=undefined;
                        //console.log('passwordValid VALIDITY: ', passwordValid); 
                    }
                //console.log('passwordValid VALIDITY: ', passwordValid); 
              break;
            default:
              break;
          }

          return {
            isValid: isFormValid,
            validationErrors: { ...fieldValidationErrors}
          }
          //setLoginForm({ ...loginForm, formValid, formErrors: { ...fieldValidationErrors }})
    }
    const onLoginSubmit = async (e) => {
        e.preventDefault();
        const {isValid, errors} = handleFormValidation(loginForm.formData);
        //console.log('Form Validate: ',loginForm.formData, isValid, errors)
        setLoginForm({ ...loginForm, formErrors: { ...errors }});
        
        console.log('loginForm', loginForm); 

        if(isValid) {
           // console.log('VALIDATED FROM');
            dispatch(loginUserAction(formData));
        }
    }

    useEffect(() => {
        if(!authData.loading){
            if(authData.isAuthenticated) {
                dispatch(getProfileAction());
                navigate('/usr/users');
                toast.success("Login Successsfull!");
            } else if(!authData.isAuthenticated && authData.message){
                toast.error(authData.message);
            }
        }        
    }, [ authData ]);

    const onChange = (e) => {
       // const { isValid, validationErrors } = handleValidation(e.target.name, e.target.value);
        //console.log('Existing errors: ',formErrors );
        setLoginForm({ ...loginForm, formData: { ...formData, [e.target.name]: e.target.value}});
    }

    const showFieldError = (field) => {
        return formErrors[field] && (
            <span className="error">{formErrors[field]}</span>
        )
    }
    return (
        <div className="loginbox">
            <div className="logincontainer">
                <p className="appname"><LoginIcon className="icon" /></p>
                <h4>{ t('auth.login') }</h4>            
                <form name="loginform" id="loginformId" onSubmit={onLoginSubmit}>
                    <div className="formInput">
                        <Label htmlfor="email" name="Email" />
                        <Input name="email" id="email" placeholder="Email or email" value={formData.email} onChange={onChange} />
                        {showFieldError('email')}
                    </div>
                    <div className="formInput">
                        <Label htmlfor="password" name="Password" />
                        <Input type="password" name="password" id="password" placeholder="Password" value={formData.password} onChange={onChange} />
                        {showFieldError('password')}
                         <span>
                            <Link to={`/forgot-password`}>
                                forgot password?
                            </Link>
                        </span>
                    </div>
                    <div className="formInput">
                        <button type="submit">
                            { authData.loading ? ('Please Wait...') : 'Login' }</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login;
