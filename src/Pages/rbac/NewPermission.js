import React, { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Layout from '../../Layouts'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const NewPermission = () => {
    const [newPermission, setNewPermission] = useState({ formData: { operation: '', entity: '', description: ''}, formErrors: {}});
    const { formData, formErrors } = newPermission;

    const onSubmit = (e) => {
        e.preventDefault();
    }
    const onChange = (e) => {
        // const { isValid, validationErrors } = handleValidation(e.target.name, e.target.value);
         //console.log('Existing errors: ',formErrors );
         setNewPermission({ ...newPermission, formData: { ...formData, [e.target.name]: e.target.value}});
     }
    const showFieldError = (field) => {
        return formErrors[field] && (
            <span className="error">{formErrors[field]}</span>
        )
    }
    return (
        <Layout>
            <PageHeader header="Add New Permission" />
            <div>
            <Box
                    component="form"
                    sx={{
                        '& > :not(style)': { m: 1, width: '25ch' },
                    }}
                    noValidate
                    autoComplete="off"
                    onSubmit={onSubmit}
                    >
                    <div className="formInput">
                        <select name="operation" id="operation" onChange={onChange}>
                            <option value="manage" selected="selected">Manage</option>
                            <option value="create">Create</option>
                            <option value="read">Read</option>
                            <option value="update">Update</option>
                            <option value="delete">Delete</option>
                        </select>
                        <select name="entity" id="entity" onChange={onChange}>
                            <option value="rbac">Rbac</option>
                            <option value="blogs">Blogs</option>
                            <option value="products">Products</option>
                            <option value="users">Users</option>
                        </select>

                    </div>
                    <div className="formInput">
                    <TextField id="description" type="text" value={ formData.description }  name="description" onChange={onChange} label="description" variant="standard" helperText={ showFieldError('description') } error={ formErrors.hasOwnProperty('description') } />                        
                    </div>
                    <Button color="primary" variant="contained" type="submit" >Add New</Button>
                </Box>
            </div>
        </Layout>
    )
}

export default NewPermission
