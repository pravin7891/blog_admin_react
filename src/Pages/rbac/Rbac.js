import React, { useEffect, useState } from 'react'
import Layout from '../../Layouts'
import PageHeader from '../../components/PageHeader';
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from 'react-redux'
import { getPermissionsAction, getRolesAction } from '../../reducers/rbacReducer';
const Rbac = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const rbacData = useSelector(state => state.rbac);
    const { loading, message, isSuccess, errors: apierrors, roles, permissions } = rbacData;

    useEffect(() => {
       dispatch(getRolesAction());
       dispatch(getPermissionsAction())
    }, [])
    return (
        <Layout >
            <PageHeader header={ t('rbac.manage') }/>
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
                                    <td key={`${j}_${i}`} id={`${j}_${i}`}><input type="checkbox" name="managePermissions" checked={r.permissions.find(x =>  x.name === p.name)} /></td>
                                    )
                                    )
                                } 
                            </tr>
                            </>
                        ))
                    }                    
                </tbody>
            </table>
        </Layout >
    )
}

export default Rbac;
