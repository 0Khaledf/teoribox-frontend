import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ExamAnswer = string | number | null;

export interface ExamState {
  currentQuestionIndex: number;
  answers: Record<string, ExamAnswer>;
  /** Unix timestamp in milliseconds. The timer is derived from this value. */
  endAt: number | null;
  isSubmitting: boolean;
}

const initialState: ExamState = {
  currentQuestionIndex: 0,
  answers: {},
  endAt: null,
  isSubmitting: false,
};

const examSlice = createSlice({
  name: "exam",
  initialState,
  reducers: {
    setCurrentQuestion(state, action: PayloadAction<number>) {
      state.currentQuestionIndex = Math.max(0, action.payload);
    },
    setAnswer(
      state,
      action: PayloadAction<{ questionId: string; answer: ExamAnswer }>,
    ) {
      state.answers[action.payload.questionId] = action.payload.answer;
    },
    startExam(state, action: PayloadAction<number>) {
      state.endAt = Date.now() + Math.max(0, action.payload) * 1000;
    },
    setExamEndAt(state, action: PayloadAction<number | null>) {
      state.endAt = action.payload;
    },
    setSubmitting(state, action: PayloadAction<boolean>) {
      state.isSubmitting = action.payload;
    },
    resetExam() {
      return initialState;
    },
  },
});

export const {
  setCurrentQuestion,
  setAnswer,
  startExam,
  setExamEndAt,
  setSubmitting,
  resetExam,
} = examSlice.actions;

export default examSlice.reducer;
