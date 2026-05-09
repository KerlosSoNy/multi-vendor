import * as yup from 'yup';
export const forgetPasswordValidation = yup.object().shape({
       identifier:yup.string().required(`validation.required`),
})