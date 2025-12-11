import { FormSchema } from '@/core/types';
import { FormDefinition } from '@/services/types';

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
