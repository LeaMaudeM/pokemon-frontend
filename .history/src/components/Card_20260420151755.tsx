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
      {image && <img className="card-img" src={image} alt=""></img>}
      {children}
    </div>
  );
}

export default Card;
