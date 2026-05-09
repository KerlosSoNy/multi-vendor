import * as yup from 'yup';

export const signUpValidation = yup.object().shape({
    full_name:yup.string().required(`validation.full_name`),
    email:yup.string().email(`validation.invild_email`).required(`validation.email`),
    mobile:yup.string().required(`validation.phone`),
    password: yup
    .string()
    .required(`validation.password`)
    .min(8, `validation.password_not_less`)
    .matches(/[A-Z]/, `validation.at_least_one_uppercase`)
    .matches(/[@$!%*?&]/, `validation.at_least_one_special_character`),
    gender:yup.string().required(`validation.gender`),
})