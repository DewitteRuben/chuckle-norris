import { useJokeContext } from "../../context/jokes";
import { TChuckJoke } from "../../api/chuck-api";
import { useFavoriteContext } from "../../context/favorites";
import { MAX_FAVORITED_JOKES } from "../../database/localstorage";
import PageHeader from "../PageHeader/PageHeader";
import Button from "../Button/Button";
import Feed from "../Feed";

const JokeFeed = () => {
  const { isLoading, jokes, setJokeIntervalMode, jokeIntervalMode } =
    useJokeContext();
  const { setFavorite, removeFavorite, favorites } = useFavoriteContext();

  const onCardClick = (joke: TChuckJoke) => {
    const isFavorite = !!favorites.find((favJoke) => favJoke.id === joke.id);

    if (isFavorite) {
      removeFavorite(joke.id);
      return;
    }

    if (favorites.length === MAX_FAVORITED_JOKES) {
      alert(`You cannot favorite more than ${MAX_FAVORITED_JOKES} jokes!`);
      return;
    }

    setFavorite(joke);
  };

  const computeIsFavorite = (joke: TChuckJoke) => {
    return !!favorites.find((favJoke) => favJoke.id === joke.id);
  };

  return (
    <>
      <div className="flex sm:flex-row sm:justify-between flex-col">
        <PageHeader
          title="The latest Chuck Jokes!"
          subtitle="Click on a joke to add it to your favorites"
        />
        <Button
          loading={isLoading}
          onClick={() => setJokeIntervalMode((qMode) => !qMode)}
        >
          {jokeIntervalMode
            ? "Stop receiving more jokes!"
            : "Receive more jokes!"}
        </Button>
      </div>
      <Feed
        onCardClick={onCardClick}
        computeIsFavorite={computeIsFavorite}
        jokes={jokes}
      />
    </>
  );
};

export default JokeFeed;
