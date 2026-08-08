import type { DefaultValues, FieldValues, UseFormReturn } from "react-hook-form";

export interface ExamFormValues extends FieldValues {
  answers: Record<string, string | number | null>;
}

export type ExamForm = UseFormReturn<ExamFormValues>;

export function getExamFormDefaults(
  answers: ExamFormValues["answers"] = {},
): DefaultValues<ExamFormValues> {
  return { answers };
}
