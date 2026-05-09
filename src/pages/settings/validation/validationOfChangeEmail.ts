import parsePhoneNumberFromString from 'libphonenumber-js';
import * as yup from 'yup';
export const updateEmailValidation = yup.object().shape({
    password:yup.string().required(`validation.password`) ,
    target:yup.string().test("email", `validation.invild_email_or_phone`, (value) => {
            if (!value) return false;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phoneNumberObj = parsePhoneNumberFromString(`+${value}`);
            return emailRegex.test(value) || (phoneNumberObj?.isValid());
            })
            .required(`validation.required`),
})