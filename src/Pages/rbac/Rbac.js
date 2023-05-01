import React, { useEffect, useState } from 'react'
import Layout from '../../Layouts'
import PageHeader from '../../components/PageHeader';
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from 'react-redux'
import { resetState, getPermissionsAction, getRolesAction, updatePermissionsAction } from '../../reducers/rbacReducer';
import { _ } from '../../utils/index';
import { toast } from 'react-toastify';
import isEmpty from '../../validations/is-empty';
const Rbac = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const rbacData = useSelector(state => state.rbac);
    const { loading, message, isSuccess, errors: apierrors, roles, permissions } = rbacData;
    const perms = {}
    roles.forEach(element => {
        let result = element.permissions.map(({ name }) => name)
        perms[element.name] = [ ...result];
    });
    const [rolePermissions, setPermissions] = useState({ ...perms });
    const [permissionUpdatePayload, setPermissionUpdatePayload] = useState({ permissions: []});
    useEffect(() => {
       dispatch(getRolesAction());
       dispatch(getPermissionsAction())
    }, [])

    useEffect(() => {
        console.log('Calling userffect: ', rbacData)
        if(!rbacData.loading && rbacData.message && rbacData.isSuccess){
            toast.success(message); 
        } else if(!rbacData.loading && rbacData.message && !rbacData.isSuccess) {
            toast.error(message); 
        } 
        return () => {
            dispatch(resetState());
        }      
    }, [ rbacData.loading, rbacData.message,  rbacData.isSuccess ])
    const addRemovePermission = (role, permission) => {
        let ps = rolePermissions[role]
        const index = ps.indexOf(permission);
        if (index > -1) { // only splice array when item is found
            ps.splice(index, 1); // 2nd parameter means remove one item only
        } else {
            ps.push(permission);
        }
        return ps;        
    }
    const handleChange = (e) => {
        let { dataname, datakey } = e.target.attributes;
        let role = datakey.value;
        let perms = addRemovePermission(role, dataname.value);
        setPermissions({
            ...rolePermissions,
            [role]: [...perms]
        });
        console.log('updated Permissions: ', rolePermissions);
        
        setPermissionUpdatePayload(permissionUpdatePayload);
    }

    const onSubmit = (e) => {
        e.preventDefault();
        for (const key in rolePermissions) {
            if (Object.hasOwnProperty.call(rolePermissions, key)) {
                const element = rolePermissions[key];
                //console.log('element', key, element);
                let updateObj = { role: key}
                updateObj.permissions = [ ...element ];
                if(updateObj.permissions.length > 0){
                    permissionUpdatePayload.permissions.push(updateObj);
                }
            }
        }
        console.log('payload', permissionUpdatePayload);
        // let payload = {permissions: []}
        // for (const roleIndex in rolePermissions) {
            
        //     payload.permissions.push({ role: roleIndex, permissions: rolePermissions[roleIndex]});
        // }
        dispatch(updatePermissionsAction(permissionUpdatePayload));
    }

    return (
        <Layout >
            <PageHeader header={ t('rbac.manage') } link="/permissions/addnew"/>            
            <form name="manageaccess" onSubmit={onSubmit}>
            <table>
                <thead>
                    <tr>
                        <td>#</td>
                        {
                            roles.map((r, i) => <td key={i}>{r.name}</td>)
                        }                        
                    </tr>
                </thead>
                
                <tbody>
                    {
                        permissions.map((p,j) => (
                            <>
                            <tr key={j}>
                                <td>{p.description}</td>
                                {
                                    roles.map((r, i) => (
                                    <td key={`${j}_${i}`} id={`${j}_${i}`}>
                                        <input type="checkbox" name={`managePermissions_${j}_${i}`} defaultChecked={
                                        r.name === 'Admin' ? true : r.permissions.find(x =>  x.name === p.name)} 
                                        onChange={handleChange} 
                                        dataname={p.name}  
                                        datakey={r.name}
                                        disabled={ r.name === 'Admin' }
                                        /></td>
                                    )
                                    )
                                } 
                            </tr>
                            </>
                        ))
                    }  
                </tbody>
                
            </table>
            <button type="submit">Update</button>
            </form>  
        </Layout >
    )
}

export default Rbac;
