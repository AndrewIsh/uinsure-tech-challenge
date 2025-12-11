import * as yup from 'yup';

const yourDetailsSchema = yup.object().shape({
  firstName: yup.string().min(1, 'First Name is required'),
  lastName: yup.string().min(1, 'Last Name is required'),
  dateOfBirth: yup.date().nullable().required('Date of birth is required')
});

export default yourDetailsSchema;
