import * as yup from 'yup';

const propertySchema = yup.object().shape({
  address1: yup
    .string()
    .required('Address Line 1 is required')
    .min(1, 'Address Line 1 is required'),
  address2: yup.string(),
  address3: yup.string(),
  postcode: yup
    .string()
    .required('Postcode is required')
    .min(1, 'Postcode is required')
    .max(8, 'Postcode cannot exceed 8 characters')
});

export default propertySchema;
