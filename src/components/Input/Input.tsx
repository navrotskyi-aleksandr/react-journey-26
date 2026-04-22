import cn from 'classnames';
import { forwardRef, type Ref } from 'react';
import styles from './Input.module.css';

const Input = forwardRef(function Input(
  { isValid = true, ...props }: { isValid: boolean },
  ref: Ref<HTMLInputElement>,
) {
  return (
    <input
      ref={ref}
      className={cn(styles['input'], { [styles['invalid']]: !isValid })}
      {...props}
    />
  );
});

export default Input;
