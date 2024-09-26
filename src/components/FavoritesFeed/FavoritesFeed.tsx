import { TChuckJoke } from "../../api/chuck-api";
import { useFavoriteContext } from "../../context/favorites";
import Feed from "../Feed";
import PageHeader from "../PageHeader/PageHeader";

const FavoritesFeed = () => {
  const { favorites, removeFavorite } = useFavoriteContext();

  const onCardClick = (joke: TChuckJoke) => {
    removeFavorite(joke.id);
  };

  if (!favorites.length) {
    return (
      <PageHeader
        title="You currently have no favorite jokes :("
        subtitle="Click on a joke on the home page to save it to your favorites!"
      />
    );
  }

  return (
    <>
      <PageHeader
        title="Your collection of favorite jokes!"
        subtitle="Click on a joke to remove it from your favorites!"
      />
      <Feed onCardClick={onCardClick} jokes={favorites} />
    </>
  );
};

export default FavoritesFeed;
