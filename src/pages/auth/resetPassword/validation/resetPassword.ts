import * as yup from 'yup';
export const resetPasswordValidation = yup.object().shape({
    new_password:yup.string().required(`validation.new_password`),
    new_password_confirmation:yup.string()
    .oneOf([yup.ref("new_password")], `validation.password_not_matches`)
    .required(`validation.confirm_new_password`),
})