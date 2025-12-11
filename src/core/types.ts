import * as yup from 'yup';

export type QuestionType = 'Choice' | 'Boolean';
export type QuestionAnswerType = 'String' | 'Number';
export type PossibleFormValues = string | number | boolean | null;

export interface Question {
  key: string;
  displayText: string;
  type: QuestionType;
  isRequired: boolean;
  answer: QuestionAnswer | null;
}

export interface QuestionAnswer {
  key: string;
  type: QuestionAnswerType;
  values: QuestionOption[];
}

export interface QuestionOption {
  label: string;
  value: string;
}

export type FormSchema =
  | Record<string, yup.AnySchema>
  | yup.ObjectSchema<
      {
        [x: string]: never;
      },
      yup.AnyObject,
      {
        [x: string]: yup.AnySchema;
      },
      ''
    >;

export interface PropertyDetails {
  address1: string;
  address2: string;
  address3: string;
  postcode: string;
}

export interface YourDetails {
  firstName: string;
  lastName: string;
  dateOfBirth: Date | null;
}
