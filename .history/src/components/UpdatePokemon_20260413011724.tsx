import { DisplayPokemon } from "./DisplayPokemon";

export function UpdatePokemon(): JSX.Element {
  const [updated, setUpdated] = useState<Pokemon>();

  return (
    <>
      <UpdatePokemonForm setUpdated={setUpdated} />
      <DisplayPokemon pokemon={updated} />
    </>
  );
}
