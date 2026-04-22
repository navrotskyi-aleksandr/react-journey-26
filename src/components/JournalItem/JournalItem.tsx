import { useEffect } from 'react';
import './JournalItem.css';

export interface IJournalItem {
  id: number;
  title: string;
  date: string;
  text: string;
  tag: string;
}

export function JournalItem({ title, date, text, tag }: IJournalItem) {
  useEffect(() => {
    console.log(title + 'Effect');
    return () => {
      console.log('Clean' + title);
    };
  }, []);
  const dateFormatted = new Intl.DateTimeFormat('ua-UA').format(new Date(date));

  return (
    <>
      <h2>{title}</h2>
      <div className="journal-item__body">
        <div className="journal-item__date"> {dateFormatted}</div>
        <div className="journal-item__text"> {text}</div>
        <div className="journal-item__text"> {tag}</div>
      </div>
    </>
  );
}
