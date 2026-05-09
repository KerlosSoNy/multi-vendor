import * as yup from 'yup';

export const updateProfileValidate = yup.object().shape({
    full_name:yup.string().required(`validation.full_name`),
    birth_date:yup.string().required(`validation.birth_date`),
    gender:yup.string().required(`validation.gender`),
})