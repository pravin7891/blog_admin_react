import React, { useCallback, useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Layout from '../../Layouts/index';
import { Button } from '@mui/material';
import { getProfileAction } from '../../reducers/userReducer';
import { useSelector, useDispatch } from 'react-redux'

const Profile = () => {
    const dispatch = useDispatch();
    const { loading, message, isSuccess, errors: apierrors,  user, ...rest} = useSelector(state => state.user);
    const [profile, setProfile] = useState({
        name: user.name ?? '',
        email: user.email ?? '',
        contact_no: '',
        address: '',
        isError: !isSuccess
    });
    const [errors, setErrors] = useState(apierrors);
    const { name, email, contact_no, isLoading, isError,  address } = profile;
    //console.log('USer: ', profile);
    
    useEffect(() => {
        const init = async () => {
            dispatch(getProfileAction());
        };
        init();        
    }, [dispatch]);
    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        })
    }

    const handleProfileUpdate = (e) => {
        e.preventDefault();
        if(!name || !email || !contact_no){ setProfile({ ...profile, isError: true } );
        }
        let errobj = {};
        if(!name) { errobj.name = 'name is required'; }
        if(!email) { errobj.email = 'email is required'; }
        if(!contact_no) { errobj.contact_no = 'contact_no is required'; }
        setErrors({ ...errobj });
        console.log(profile, errors);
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
                    helperText={ showFieldError('contact_no') } error={ errors.hasOwnProperty('contact_no') } />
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
