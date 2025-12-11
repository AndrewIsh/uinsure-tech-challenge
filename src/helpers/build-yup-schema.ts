import * as yup from 'yup';
import { FormDefinition } from '@/services/types';

const buildYupSchema = (formDefinition?: FormDefinition) => {
  const schema: Record<string, yup.AnySchema> = {};

  if (!formDefinition?.questions) return yup.object().shape(schema);

  formDefinition.questions.forEach((question) => {
    let validator: yup.AnySchema = yup.mixed();

    if (question.type === 'Boolean') {
      validator = yup.boolean();
      if (question.isRequired)
        validator = validator.required(`"${question.displayText}" is required`);
      schema[question.key] = validator;
      return;
    }

    if (question.type === 'Choice' && question.answer) {
      const answerType = question.answer.type;

      if (answerType === 'Number') {
        const numberValues: number[] =
          question.answer.values?.map((answerValue) =>
            Number(answerValue.value)
          ) ?? [];

        validator = yup
          .number()
          .transform((_v, originalValue) =>
            originalValue === '' ? undefined : Number(originalValue)
          )
          .oneOf(numberValues, `Please specify "${question.displayText}"`);

        if (question.isRequired)
          validator = validator.required(
            `"${question.displayText}" is required`
          );
      }

      if (answerType === 'String') {
        const stringValues: string[] =
          question.answer.values?.map((answerValue) => answerValue.value) ?? [];

        validator = yup
          .string()
          .oneOf(stringValues, `Please specify "${question.displayText}"`);

        if (question.isRequired)
          validator = validator.required(
            `"${question.displayText}" is required`
          );
      }

      schema[question.key] = validator;
    }
  });

  return yup.object().shape(schema);
};

export default buildYupSchema;
