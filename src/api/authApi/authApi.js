import API from "../authApi/authApiConfig";
import { baseUrl } from "../../config";

export const loginUser = async (payload) => {
    try {
        console.log('BASEURL: ', baseUrl, process.env.REACT_APP_API_URL);
        const res = await API.post(`${baseUrl}/v1/auth/login`, JSON.stringify(payload),
                                {
                                    headers: {
                                        Accept: 'application/json',
                                        "Content-Type": 'application/json',
                                        // Authorization: token
                                    }
                                });
            return res.data;
        } catch (error) {
            console.log('API CALL ERROR:',error)
            return error.response.data;
    }
}