import SelectUser from '../SelectUser/SelectUser';
import './Header.css';

function Header() {
  return (
    <>
      <SelectUser />
      <img src="/favicon.svg" alt="Logo" width="50" />
    </>
  );
}

export default Header;
