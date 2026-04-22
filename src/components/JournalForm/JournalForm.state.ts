import type { IJournalItem } from '../JournalItem/JournalItem';

export type JournalFormValidation = Record<
  keyof Omit<IJournalItem, 'id'>,
  boolean
>;
export type JournalFormValues = Record<keyof Omit<IJournalItem, 'id'>, string>;

export interface JournalFormState {
  validation: JournalFormValidation;
  values: JournalFormValues;
  isValid: boolean;
}

export type JournalFormActions =
  | { type: 'RESET_VALIDITY' }
  | { type: 'RESET' }
  | { type: 'SUBMIT' }
  | { type: 'SET_VALUE'; payload: Partial<JournalFormValues> };

export const JOURNAL_FORM_INITIAL_STATE: JournalFormState = {
  validation: { text: true, title: true, tag: true, date: true },
  values: { text: '', title: '', tag: '', date: '' },
  isValid: false,
};

export const journalFormReducer = (
  state: JournalFormState,
  action: JournalFormActions,
): JournalFormState => {
  switch (action.type) {
    case 'RESET':
      return {
        ...JOURNAL_FORM_INITIAL_STATE,
      };
    case 'RESET_VALIDITY':
      return {
        ...state,
        validation: JOURNAL_FORM_INITIAL_STATE.validation,
        isValid: JOURNAL_FORM_INITIAL_STATE.isValid,
      };
    case 'SUBMIT':
      const isTextValid = !!state.values.text?.trim().length;
      const isTitleValid = !!state.values.title?.trim().length;
      const isTagValid = !!state.values.tag?.trim().length;
      const isDateValid = !!state.values.date;

      return {
        ...state,
        validation: {
          text: isTextValid,
          title: isTitleValid,
          tag: isTagValid,
          date: isDateValid,
        },
        isValid: isTextValid && isTitleValid && isTagValid && isDateValid,
      };
    case 'SET_VALUE':
      return { ...state, values: { ...state.values, ...action.payload } };
  }
};
