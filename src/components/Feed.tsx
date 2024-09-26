import React from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import { TChuckJoke } from "../api/chuck-api";
import FeedContainer from "./FeedContainer";
import JokeCard from "./JokeCard/JokeCard";

type TFeed = {
  jokes: TChuckJoke[];
  computeIsFavorite?: (joke: TChuckJoke) => boolean;
  onCardClick?: (joke: TChuckJoke) => void;
};

const Feed: React.FC<TFeed> = ({ jokes: items, onCardClick, computeIsFavorite }) => {
  const handleOnCardClick = (joke: TChuckJoke) => {
    if (onCardClick) {
      onCardClick(joke);
    }
  };

  return (
    <TransitionGroup component={FeedContainer}>
      {items.map((joke) => {
        let isFavorite = false
        if (computeIsFavorite) {
            isFavorite = computeIsFavorite(joke)
        }

        const itemRef = React.createRef<HTMLDivElement>();

        return (
          <CSSTransition
            timeout={300}
            unmountOnExit
            nodeRef={itemRef}
            classNames={{
              appear: "opacity-0",
              appearActive: "transition-opacity duration-300 opacity-100",
              enter: "opacity-0",
              enterActive: "transition-opacity duration-300 opacity-100",
              exitActive: "transition-opacity duration-300 opacity-0",
            }}
            key={joke.id}
          >
            <JokeCard
              favorited={isFavorite}
              joke={joke.value}
              ref={itemRef}
              onClick={() => handleOnCardClick(joke)}
            />
          </CSSTransition>
        );
      })}
    </TransitionGroup>
  );
};

export default Feed;
