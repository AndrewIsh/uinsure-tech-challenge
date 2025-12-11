import { useQuery } from '@tanstack/react-query';
import { getHousehold } from '@/services/household';
import { queryKeys } from '@/core/constants';
import buildYupSchema from '@/helpers/build-yup-schema';
import populateEmptyForm from '@/helpers/populate-empty-form';
import { UseHousehold } from './types';

const useHousehold = () => {
  const { data: householdForm } = useQuery({
    queryKey: [queryKeys.householdForm],
    queryFn: getHousehold
  });

  return {
    emptyForm: populateEmptyForm(householdForm),
    schema: buildYupSchema(householdForm),
    householdForm
  } satisfies UseHousehold;
};

export default useHousehold;
