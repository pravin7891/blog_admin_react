import API from "./rbacApiConfig";
import { baseUrl } from "../../config";

export const getRoles = async () => {
    try {
        console.log('BASEURL: ', baseUrl, process.env.REACT_APP_API_URL);
        const res = await API.get(`${baseUrl}/v1/roles`,
                                {
                                    headers: {
                                        Accept: 'application/json',
                                        "Content-Type": 'application/json',
                                        // Authorization: token
                                    }
                                });
        return res.data;
        } catch (error) {
            console.log(error)
            return error.response.data;
    }
}

export const getPermissions = async () => {
    try {
        console.log('BASEURL: ', baseUrl, process.env.REACT_APP_API_URL);
        const res = await API.get(`${baseUrl}/v1/permissions`,
                                {
                                    headers: {
                                        Accept: 'application/json',
                                        "Content-Type": 'application/json',
                                        // Authorization: token
                                    }
                                });
        return res.data;
        } catch (error) {
            console.log(error)
            return error.response.data;
    }
}
export const updatePermissions = async (payload) => {
    try {
        const res = await API.post(`${baseUrl}/v1/rbac/assignpermissions`, JSON.stringify(payload),
                                {
                                    headers: {
                                        Accept: 'application/json',
                                        "Content-Type": 'application/json',
                                        // Authorization: token
                                    }
                                });
        return res.data;
        } catch (error) {
            console.log(error)
            return error.response.data;
    }
}