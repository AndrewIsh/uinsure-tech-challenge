import { FormDefinition } from '@/services/types';
import { PossibleFormValues, Question } from '@/core/types';

const getDefaultValue = (question: Question): PossibleFormValues => {
  if (question.type === 'Boolean') return false;

  if (question.type === 'Choice') {
    if (!question.answer) return null;

    if (question.answer.type === 'String') return '';
    if (question.answer.type === 'Number') return 0;

    return null;
  }

  return null;
};

const populateEmptyForm = (formDefinition?: FormDefinition) => {
  if (!formDefinition?.questions) return {};

  return formDefinition.questions?.reduce<Record<string, PossibleFormValues>>(
    (acc, question) => {
      acc[question.key] = getDefaultValue(question);
      return acc;
    },
    {}
  );
};

export default populateEmptyForm;
