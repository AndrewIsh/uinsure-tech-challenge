import { FormDefinition } from '@/services/types';
import { FormSchema } from '@/core/types';

export interface UseHousehold {
  emptyForm?: FormDefinition;
  schema?: FormSchema;
  form?: FormDefinition;
}

export interface UseBuyToLet {
  emptyForm?: FormDefinition;
  schema?: FormSchema;
  form?: FormDefinition;
}
