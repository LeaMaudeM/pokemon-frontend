function Card({ children: { name } }: { children: { name: string } }) {
  return <div className="card">{children}</div>;
}

export default Card;
