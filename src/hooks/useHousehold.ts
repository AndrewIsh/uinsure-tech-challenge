import { useQuery } from '@tanstack/react-query';
import { getHousehold } from '@/services/household';
import { queryKeys } from '@/core/constants';
import buildYupSchema from '@/helpers/build-yup-schema';
import populateEmptyForm from '@/helpers/populate-empty-form';
import { UseHousehold } from './types';

const useHousehold = () => {
  const { data: form } = useQuery({
    queryKey: [queryKeys.householdForm],
    queryFn: getHousehold
  });

  return {
    emptyForm: populateEmptyForm(form),
    schema: buildYupSchema(form),
    form
  } satisfies UseHousehold;
};

export default useHousehold;
