import * as yup from 'yup';

const yourDetailsSchema = yup.object().shape({
  firstName: yup.string().defined().min(1, 'First Name is required'),
  lastName: yup.string().defined().min(1, 'Last Name is required'),
  dateOfBirth: yup.date().min(1, 'Date of birth is required').required()
});

export default yourDetailsSchema;
