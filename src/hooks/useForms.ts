import { useQuery } from '@tanstack/react-query';
import { getBuyToLet } from '@/services/buy-to-let';
import { queryKeys } from '@/core/constants';
import { UseForms } from './types';

const useForms = () => {
  const { data: buyToLetForm, refetch: fetchBuyToLetForm } = useQuery({
    queryKey: [queryKeys.buyToLetForm],
    queryFn: getBuyToLet,
    enabled: false
  });

  const { data: householdForm, refetch: fetchHouseholdForm } = useQuery({
    queryKey: [queryKeys.householdForm],
    queryFn: getBuyToLet,
    enabled: false
  });

  return {
    buyToLetForm,
    fetchBuyToLetForm,
    householdForm,
    fetchHouseholdForm
  } satisfies UseForms;
};

export default useForms;
