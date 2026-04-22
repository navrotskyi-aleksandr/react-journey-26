import { Card } from '../Card/Card';
import { JournalItem, type IJournalItem } from '../JournalItem/JournalItem';
import './JournalList.css';

export function JournalList({ items }: { items: IJournalItem[] }) {
  const sortItems = (a: IJournalItem, b: IJournalItem) => {
    return a.date > b.date ? 1 : -1;
  };
  return (
    <div className="journal-list">
      {!!items.length &&
        items.sort(sortItems).map((el) => (
          <Card key={el.id}>
            <JournalItem {...el} />
          </Card>
        ))}
      {!items.length && <p>Empty</p>}
    </div>
  );
}
