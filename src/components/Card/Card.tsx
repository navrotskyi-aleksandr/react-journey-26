import './Card.css';

export function Card({ children }: React.PropsWithChildren) {
  return <div className="card">{children}</div>;
}
