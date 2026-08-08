import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RegisterRequest } from "@/auth/types/auth";

export type PendingRegistration = Omit<RegisterRequest, "verificationToken">;

interface RegistrationState {
  pendingRegistration: PendingRegistration | null;
}

const initialState: RegistrationState = {
  pendingRegistration: null,
};

const registrationSlice = createSlice({
  name: "registration",
  initialState,
  reducers: {
    setPendingRegistration(
      state,
      action: PayloadAction<PendingRegistration>,
    ) {
      state.pendingRegistration = action.payload;
    },
    clearPendingRegistration(state) {
      state.pendingRegistration = null;
    },
  },
});

export const {
  setPendingRegistration,
  clearPendingRegistration,
} = registrationSlice.actions;

export default registrationSlice.reducer;
