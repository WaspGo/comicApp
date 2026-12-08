import { Component } from "react";
import CharactersItem from "./CharactersItem";
import CharacterDescription from "./CharacterDesc";
import ComicService from "../../services/ComicServise";
import Errorboundary from "../ErrorBoundary/ErrorBoundary";
import vision from "../../assets/vision.png";
import Button from "../Button";
import Spinner from "../spinner";

class Collection extends Component {
  state = {
    chars: [],
    loading: true,
    error: false,
    newItemLoading: false,
    selectedChar: null,
    offset: 0,
    charEnded: false,
  };

  comicService = new ComicService();

  componentDidMount() {
    this.onRequest();
    window.addEventListener("scrollend", this.onScroll);
  }

  componentWillUnmount() {
    window.removeEventListener("scrollend", this.onScroll);
  }

  onScroll = () => {
    const scrollPosition = window.innerHeight + window.scrollY;
    const threshold = document.documentElement.scrollHeight - 30;
    if (scrollPosition >= threshold) {
      this.onRequest(this.state.offset);
    }
  };

  onError = () => {
    this.setState({
      loading: false,
      error: true,
      newItemLoading: false,
    });
  };

  onRequest = (offset = this.state.offset) => {
    if (this.state.newItemLoading || this.state.charEnded) {
      return;
    }
    this.onCharListLoading();
    this.comicService
      .getAllCharacters(offset)
      .then(this.onCharsLoaded)
      .catch(this.onError);
  };

  onCharsLoaded = (newChars) => {
    let ended = false;
    if (newChars.length < 9) {
      ended = true;
    }

    this.setState(({ offset, chars }) => ({
      chars: [...chars, ...newChars],
      loading: false,
      newItemLoading: false,
      offset: offset + 9,
      charEnded: ended,
    }));
  };

  onCharListLoading = () => {
    this.setState({
      newItemLoading: true,
    });
  };

  onCharSelected = (id) => {
    this.setState({
      selectedChar: id,
    });
  };

  characterItems = () => {
    if (this.state.loading) {
      return (
        <div className="col-span-3 flex min-h-[260px] items-center justify-center text-center">
          <Spinner />
        </div>
      );
    } else if (this.state.error) {
      return (
        <div className="col-span-3 flex min-h-[1014px] items-center justify-center text-center">
          "The characters could not be found"
        </div>
      );
    } else if (this.state.loading === false) {
      return this.state.chars.map((item) => {
        return (
          <CharactersItem
            key={item.id}
            item={item}
            onCharSelected={this.onCharSelected}
          />
        );
      });
    }
  };

  render() {
    const { offset, newItemLoading, charEnded } = this.state;
    return (
      <section className="mt-[50px] grid grid-cols-[650px_425px] items-start gap-x-[25px]">
        <div>
          <ul className="grid grid-cols-[200px_200px_200px] gap-x-[25px] gap-y-[30px]">
            {this.characterItems()}
          </ul>
          <Button
            size="wide"
            className="mx-auto mt-[45px]"
            disabled={newItemLoading}
            style={{ display: charEnded ? "none" : "block" }}
            onClick={() => this.onRequest(offset)}
          >
            load more
          </Button>
          {charEnded ? (
            <div className="mt-[40px] text-center text-main">
              Not enough characters
            </div>
          ) : null}
        </div>
        <Errorboundary>
          <CharacterDescription selectedChar={this.state.selectedChar} />
        </Errorboundary>

        <img
          src={vision}
          alt=""
          className="absolute -right-[174px] -bottom-[70px] -z-[1]"
        />
      </section>
    );
  }
}

export default Collection;
