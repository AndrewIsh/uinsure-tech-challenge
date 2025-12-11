import { useQuery } from '@tanstack/react-query';
import { getBuyToLet } from '@/services/buy-to-let';
import { queryKeys } from '@/core/constants';
import buildYupSchema from '@/helpers/build-yup-schema';
import populateEmptyForm from '@/helpers/populate-empty-form';
import { UseBuyToLet } from './types';

const useBuyToLet = () => {
  const { data: form } = useQuery({
    queryKey: [queryKeys.buyToLetForm],
    queryFn: getBuyToLet
  });

  return {
    emptyForm: populateEmptyForm(form),
    schema: buildYupSchema(form),
    form
  } satisfies UseBuyToLet;
};

export default useBuyToLet;
