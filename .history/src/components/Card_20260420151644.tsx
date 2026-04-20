import "./Card.css";

function Card({
  children,
  image,
}: {
  children: React.ReactNode;
  image: string;
}) {
  return (
    <div className="card">
      <img src={image} alt="Pokemon" />
      {children}
    </div>
  );
}

export default Card;
