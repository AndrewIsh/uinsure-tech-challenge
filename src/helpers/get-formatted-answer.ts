import { PossibleFormValues } from '@/core/types';
import { FormDefinition } from '@/services/types';

const getFormattedAnswer = (
  key: string,
  value: PossibleFormValues,
  formDefinition?: FormDefinition
) => {
  if (!formDefinition?.questions) return value;
  console.log(key, value);

  const question = formDefinition.questions.find((q) => q.key === key);
  if (!question) return value;

  console.log(question);

  if (question.type === 'Boolean') {
    return value ? 'Yes' : 'No';
  }

  if (question.type === 'Choice') {
    const answerType = question.answer?.type;

    if (answerType === 'Number' || answerType === 'String') {
      const answerValue = question.answer?.values?.find(
        (av) => av.value === String(value)
      );
      return answerValue ? answerValue.label : value;
    }
  }

  return value;
};

export default getFormattedAnswer;
