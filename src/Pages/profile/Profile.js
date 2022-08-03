import React, { useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Layout from '../../Layouts/index';
import { Button } from '@mui/material';
import { setReload, getProfileAction, updateProfileAction } from '../../reducers/userReducer';
import { useSelector, useDispatch } from 'react-redux'
import isEmpty from '../../validations/is-empty';
import {handleUpdateProfileValidation} from '../../validations/user/update-profile';
const Profile = () => {
    const dispatch = useDispatch();
    const userData = useSelector(state => state.user);
    const { loading, message, isSuccess, errors: apierrors,reload,  user, ...rest} = userData;
    const [profile, setProfile] = useState({formData: {
        name: user.name ?? '',
        email: user.email ?? '',
        contact_no: ''
    },
    formErrors: {},
    reload: reload
    });
    const [errors, setErrors] = useState(apierrors);
    const { name, email, contact_no, isLoading, isError,  address } = profile.formData;
    //console.log('USer: ', profile);
    
    useEffect(() => {
        setProfile({ ...profile, relaod: reload,  formData: { ...userData.formData, name: userData.user.name, email: userData.user.email} } );
        if(reload){
            console.log('RELOADING PROFILE');
            dispatch(getProfileAction());
            dispatch(setReload());
        }
    }, [ userData ])

    useEffect(() => {
        
        const init = async () => {
            console.log('INSIDE INIT', userData)
            dispatch(getProfileAction());
        };
        if(isEmpty(user) || profile.reload){
            console.log('CAlling USeEffect', user, profile.reload)
            init();  
            setProfile({ ...profile, reload: false});
        }              
    }, []);
    const handleChange = (e) => {
        setProfile({
            ...profile,
            formData: { ...profile.formData,
            [e.target.name]: e.target.value
            }
        })
    }

    const handleProfileUpdate = (e) => {
        e.preventDefault();
        const {isValid, errors} = handleUpdateProfileValidation(profile.formData);
        //console.log('Form Validate: ',loginForm.formData, isValid, errors)
        setProfile({ ...profile, formErrors: { ...errors }});
        
        console.log('updateProfile Form', profile, isValid); 

        if(isValid) {
           // console.log('VALIDATED FROM');
            dispatch(updateProfileAction({name: profile.formData.name,email: profile.formData.email }));
            setProfile({ ...profile, reload: true});
        }
    }

    const showFieldError = (fieldName) => {
        return errors[fieldName] ? errors[fieldName] : '';
    }

    return (
        <Layout>
            <PageHeader header="View / Update Profile" />
            <div className="profileform">
                {
                    isError && (
                        <Box component="div" className="error">
                        {message}
                        </Box>
                    )
                }
                <Box
                    component="form"
                    sx={{
                        '& > :not(style)': { m: 1, width: '25ch' },
                    }}
                    noValidate
                    autoComplete="off"
                    onSubmit={handleProfileUpdate}
                    >
                    <TextField id="name" type="text" value={ name }  name="name" onChange={handleChange} label="Name" variant="standard" helperText={ showFieldError('name') } error={ errors.hasOwnProperty('name') } />

                    <TextField id="email" type="text" value={ email } name="email" onChange={handleChange} label="Email" variant="standard" helperText={ showFieldError('email') } error={ errors.hasOwnProperty('email') }/>

                    <TextField id="contact_no" type="text" placeholder="Contact Number" name="contact_no" onChange={handleChange} label="Contact Number" variant="standard" 
                    />
                    {
                        loading ? (`Laoding....`) : (
                            <Button color="primary" variant="contained" type="submit" >{ isLoading ? 'Updating' : 'Update' }</Button>
                        )
                    }
                                  
                </Box>                
            </div>
        </Layout>
    )
}

export default Profile;
