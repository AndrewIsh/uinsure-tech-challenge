import { useQuery } from '@tanstack/react-query';
import { getBuyToLet } from '@/services/buy-to-let';
import { queryKeys } from '@/core/constants';
import buildYupSchema from '@/helpers/build-yup-schema';
import populateEmptyForm from '@/helpers/populate-empty-form';
import { UseBuyToLet } from './types';

const useBuyToLet = () => {
  const { data: buyToLetForm } = useQuery({
    queryKey: [queryKeys.buyToLetForm],
    queryFn: getBuyToLet
  });

  return {
    emptyForm: populateEmptyForm(buyToLetForm),
    schema: buildYupSchema(buyToLetForm),
    buyToLetForm
  } satisfies UseBuyToLet;
};

export default useBuyToLet;
