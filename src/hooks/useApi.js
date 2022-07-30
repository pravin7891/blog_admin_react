import { useState, useEffect } from 'react'

// NOT IN USE
function useApi(method) {
    const [response, setResponse] = useState(null);
    const [error, setError] = useState('');
    const [loading, setloading] = useState(true);

    
    useEffect(() => {
        method()
            .then((res) => {
                console.log('Hook THEN');
                setResponse(res.data);
            })
            .catch((err) => {
                console.log('Hook CATCH');
                setError(err);
            })
            .finally(() => {
                console.log('Hook FINALLY');
                setloading(false);
            });
    }, [method]);

    return { response, error, loading };
}

export default useApi;
