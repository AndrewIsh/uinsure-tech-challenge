export type QuestionType = 'Choice' | 'Boolean';
export type QuestionAnswerType = 'String' | 'Number';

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
