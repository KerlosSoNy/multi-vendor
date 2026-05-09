import * as yup from 'yup';
export const updateProfilePassword = yup.object().shape({
    password:yup.string().required(`validation.password`) ,
    new_password:yup.string().required(`validation.new_password`)    
    .min(8, `validation.password_not_less`)
    .matches(/[A-Z]/, `validation.at_least_one_uppercase`)
    .matches(/[@$!%*?&]/, `validation.at_least_one_special_character`),
    new_password_confirmation:yup.string()
        .oneOf([yup.ref("new_password")], `validation.password_not_matches`)
        .required(`validation.confirm_new_password`),
})