import './Button.css';

function Button({
  txt,
  clickHandler,
}: {
  txt: string;
  clickHandler?: () => void;
}) {
  return (
    <button className="button accent" onClick={clickHandler}>
      {txt}
    </button>
  );
}

export default Button;
