import * as yup from 'yup'

export const validationOfapartment = yup.object().shape({
    area_id: yup.string().required('validation.area_id'),
    city_id: yup.string().required('validation.city_id'),
    district_id: yup.string().required('validation.district_id'),
    name: yup.string().required('validation.name'),
    phone: yup.string().required('validation.phone'),
    street: yup.string().required('validation.street'),
    floor: yup.string().required('validation.floor'),
    apartment_number: yup.string().required('validation.appertment_number'),
})