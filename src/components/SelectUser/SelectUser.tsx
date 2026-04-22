import { useContext } from 'react';
import { UserContext } from '../../context/user.context';

function SelectUser() {
  const { userId, setUserId } = useContext(UserContext);
  const onChangeHandler = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (setUserId) {
      setUserId(Number(e.target.value));
    }
  };
  return (
    <select
      aria-label="State"
      name="user"
      id="user"
      value={userId}
      onChange={onChangeHandler}
    >
      <option value="1">Alex</option>
      <option value="2">Beck</option>
    </select>
  );
}

export default SelectUser;
