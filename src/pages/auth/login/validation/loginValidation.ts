import * as yup from 'yup';
export const loginValidation = yup.object().shape({
    identifier:yup.string().required(`validation.required`),
    password:yup.string().required(`validation.password`),
})