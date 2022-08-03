import isEmpty from '../is-empty';

export const handleFormValidation = (data) => {
    let errors={} 
    if(isEmpty(data.email)){
        data.email =  '';
        errors.email = 'Email is required';
    }
    if(isEmpty(data.password)){
        data.password = '';
        errors.password = 'Password is required';
    } 
    //console.log('inValidatoin: ', data);
    let emailRegex = data.email.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i);
    let passwordRegex = data.password.match(/^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])(?=.*[a-z]).{8,}$/i);
    if(data.email && !!emailRegex === false){
        errors.email = 'Email is invalid';
    }
    if(data.password && !!passwordRegex === false){
        errors.password = 'Password should contain atleast one Uppercase, Lowercase and Special Character.';
    }
    return {        
        errors,
        isValid: isEmpty(errors),
    }
}