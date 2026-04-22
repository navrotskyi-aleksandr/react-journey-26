import { useContext, useEffect, useReducer, useRef } from 'react';
import { UserContext } from '../../context/user.context';
import Button from '../Button/Button';
import Input from '../Input/Input';
import styles from './JournalForm.module.css';
import {
  JOURNAL_FORM_INITIAL_STATE,
  journalFormReducer,
  type JournalFormValidation,
  type JournalFormValues,
} from './JournalForm.state';

export function JournalForm({
  formHandler,
  removeHandler,
}: {
  formHandler: (journalItem: JournalFormValues) => void;
  removeHandler: (id: number) => void;
}) {
  const [formState, dispatchForm] = useReducer(
    journalFormReducer,
    JOURNAL_FORM_INITIAL_STATE,
  );
  const { validation, isValid, values } = formState;
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const tagRef = useRef(null);
  const dateRef = useRef(null);
  const { userId } = useContext(UserContext);

  const focusError = (validation: JournalFormValidation) => {
    switch (true) {
      case !validation.title:
        titleRef.current.focus();
        break;
      case !validation.tag:
        tagRef.current.focus();
        break;
      case !validation.date:
        dateRef.current.focus();
        break;
      case !validation.text:
        textRef.current.focus();
        break;

      default:
        break;
    }
  };
  useEffect(() => {
    if (
      !validation.title ||
      !validation.tag ||
      !validation.date ||
      !validation.text
    ) {
      focusError(validation);
      const reset = setTimeout(() => {
        dispatchForm({ type: 'RESET_VALIDITY' });
      }, 2000);

      return () => {
        console.log('clear');
        clearTimeout(reset);
      };
    }
  }, [validation]);

  useEffect(() => {
    if (isValid) {
      formHandler(values);
      dispatchForm({ type: 'RESET' });
    }
  }, [isValid, values, formHandler]);

  const onSubmitHandler = (e: React.SubmitEvent) => {
    e.preventDefault();
    dispatchForm({ type: 'SUBMIT' });
  };

  const onChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    dispatchForm({
      type: 'SET_VALUE',
      payload: { [e.target.name]: e.target.value },
    });
  };

  return (
    <>
      <form className={styles['journal-form']} onSubmit={onSubmitHandler}>
        {userId}
        <Input
          type="text"
          name="title"
          isValid={validation.title}
          value={values.title}
          onChange={onChangeHandler}
          ref={titleRef}
        />
        <Input
          type="date"
          name="date"
          isValid={validation.date}
          value={values.date}
          onChange={onChangeHandler}
          ref={dateRef}
        />
        <Input
          type="text"
          name="tag"
          isValid={validation.tag}
          value={values.tag}
          onChange={onChangeHandler}
          ref={tagRef}
        />
        <textarea
          name="text"
          value={values.text}
          onChange={onChangeHandler}
          className={`styles['textarea'] ${validation.text ? '' : styles['invalid']}`}
          ref={textRef}
        ></textarea>
        <Button txt="Submit" />
      </form>
      <Button txt="Remove 1" clickHandler={() => removeHandler(1)} />
    </>
  );
}
