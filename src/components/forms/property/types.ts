import { PropertyDetails } from '@/core/types';

export interface PropertyProps {
  setIsPropertyValid: (isValid: boolean) => void;
  setPropertyDetails: (details: PropertyDetails) => void;
}

export interface PropertyHandle {
  validate: () => void;
}
