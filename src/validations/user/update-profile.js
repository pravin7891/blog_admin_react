import isEmpty from '../is-empty';

export const handleUpdateProfileValidation = (data) => {
    let errors={} 
    if(isEmpty(data.email)){
        data.email =  '';
        errors.email = 'Email is required';
    }
    if(isEmpty(data.name)){
        data.name =  '';
        errors.name = 'Name is required';
    }
    //console.log('inValidatoin: ', data);
    let emailRegex = data.email.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i);
    if(data.email && !!emailRegex === false){
        errors.email = 'Email is invalid';
    }
    
    return {        
        errors,
        isValid: isEmpty(errors),
    }
}