import { useEffect, useState } from 'react';
import './App.css';
import Button from './components/Button/Button';
import Header from './components/Header/Header';
import { JournalForm } from './components/JournalForm/JournalForm';

import type { JournalFormValues } from './components/JournalForm/JournalForm.state';
import { type IJournalItem } from './components/JournalItem/JournalItem';
import { JournalList } from './components/JournalList/JournalList';
import { UserContextProvider } from './context/user.context.provider';
import { useDebouncedCallback } from './hooks/use-debounce.hook';
import { Body } from './layouts/Body/Body';
import { LeftPanel } from './layouts/LeftPanel/LeftPanel';

const INITIAL_DATA: IJournalItem[] = [];

function App() {
  const [journalItems, setJournalItems] = useState(INITIAL_DATA);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem('data') || '[]',
    ) as IJournalItem[];
    if (data.length) {
      setJournalItems(data);
    }
  }, []);

  useEffect(() => {
    if (journalItems.length) {
      localStorage.setItem('data', JSON.stringify(journalItems));
    }
  }, [journalItems]);

  // const [query, setQuery] = useState('');
  const debounce = useDebouncedCallback((query) => {
    console.log('Req->' + query);
  }, 1000);
  // const throttleQuery = useThrottle(query, 1000, true);

  // useEffect(() => {
  //   console.log('debounceQuery->', debounceQuery);
  // }, [debounceQuery]);

  // useEffect(() => {
  //   console.log('throttleQuery->', throttleQuery);
  // }, [throttleQuery]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setQuery(e.target.value);
    debounce(e.target.value);
  };

  const addJournalItem = (item: JournalFormValues) =>
    setJournalItems((old) => [
      ...old,
      { ...item, id: old.length ? Math.max(...old.map((el) => el.id)) + 1 : 0 },
    ]);

  const removeJournalItem = (id: number) => {
    setJournalItems((oldItems: IJournalItem[]) => [
      ...oldItems.filter((item: IJournalItem) => id != item.id),
    ]);
  };

  return (
    <UserContextProvider>
      <input type="text" onChange={handleSearch} />
      <div className="app">
        <LeftPanel>
          <Header />
          <Button txt="Add Journal" />
          <JournalList items={journalItems} />
        </LeftPanel>
        <Body>
          <JournalForm
            formHandler={addJournalItem}
            removeHandler={removeJournalItem}
          />
        </Body>
      </div>
    </UserContextProvider>
  );
}

export default App;
