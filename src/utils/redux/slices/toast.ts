import { createSlice } from '@reduxjs/toolkit';
import type { AppDispatch, RootState } from '../store';
import type { PayloadAction } from '@reduxjs/toolkit';

export type ToastType = {
  id: number;
  title?: string;
  message?: string;
  type: 'success' | 'error' | 'info' | 'warning';
};

// At least one of title or message must be provided
export type ToastPayload = {
  type: 'success' | 'error' | 'info' | 'warning';
} & (
  | { title: string; message?: string }
  | { title?: string; message: string }
  | { title: string; message: string }
);

type ToastState = {
  queue: ToastType[];
  currentToast: ToastType | null;
  isShowing: boolean;
};

const initialState: ToastState = {
  queue: [],
  currentToast: null,
  isShowing: false,
};

const toastSlice = createSlice({
  name: 'toast',
  initialState,
  reducers: {
    enqueueToast(state, action: PayloadAction<Omit<ToastType, 'id'>>) {
      const { title, message, type } = action.payload;
      const id = Date.now() + Math.random();
      state.queue.push({ id, title, message, type });
    },
    showNextToast(state) {
      if (state.queue.length > 0) {
        state.currentToast = state.queue.shift() as ToastType;
        state.isShowing = true;
      } else {
        state.currentToast = null;
        state.isShowing = false;
      }
    },
    clearCurrentToast(state) {
      state.currentToast = null;
      state.isShowing = false;
    },
  },
});

export const { enqueueToast, showNextToast, clearCurrentToast } = toastSlice.actions;

export function showToast(message: string, type: ToastType['type']): (dispatch: AppDispatch, getState: () => RootState) => void;
export function showToast(options: ToastPayload): (dispatch: AppDispatch, getState: () => RootState) => void;
export function showToast(
  messageOrOptions: string | ToastPayload,
  type?: ToastType['type']
) {
  return (dispatch: AppDispatch, getState: () => RootState) => {
    if (typeof messageOrOptions === 'string') {
      dispatch(enqueueToast({ message: messageOrOptions, type: type! }));
    } else {
      dispatch(enqueueToast(messageOrOptions));
    }
    
    const { isShowing } = getState().toast;
    if (!isShowing) {
      dispatch(displayNextToast());
    }
  };
}

export const displayNextToast = () => (dispatch: AppDispatch, getState: () => RootState) => {
  dispatch(showNextToast());
  const { currentToast } = getState().toast;
  if (currentToast) {
    setTimeout(() => {
      dispatch(clearCurrentToast());
      dispatch(displayNextToast());
    }, 4000);
  }
};

export const removeToast = () => (dispatch: AppDispatch) => {
  dispatch(clearCurrentToast());
  dispatch(displayNextToast());
};

export default toastSlice.reducer;


// dispatch(showToast('Operation successful!', 'success'));

// // Only title
// dispatch(showToast({ title: 'Success!', type: 'success' }));

// // Both title and message
// dispatch(showToast({ 
//     title: 'Error Occurred', 
//     message: 'Please try again later', 
//     type: 'error' 
// }));

// // Using object format with only message
// dispatch(showToast({ 
//     message: 'Your changes have been saved', 
//     type: 'info' 
// }));