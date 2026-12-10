import { Component } from "react";
import React from "react";

class CharactersItem extends Component {
  constructor(props) {
    super(props);
    this.onRef = React.createRef();
  }

  onFocus = () => {
    this.onRef.current.focus();
  };

  render() {
    const { item, onCharSelected } = this.props;
    return (
      <li
        tabIndex={0}
        key={item.id}
        className={`h-[318px] w-[200px] cursor-pointer bg-dark p-[15px] transition-[transform,box-shadow] duration-300 duration-300 focus:outline-none focus:shadow-[0px_5px_20px_0px_#9f0013] shadow-[5px_5px_10px_rgba(0,0,0,0.25)]`}
        onClick={() => {
          onCharSelected(item.id);
          this.onFocus;
        }}
      >
        <img
          src={item.thumbnail}
          alt="Abyss"
          className="h-[200px] w-[200px] max-w-none -translate-x-[15px] -translate-y-[15px] object-cover"
        />
        <div className="text-[22px] font-bold leading-[29px] text-white uppercase">
          {item.name}
        </div>
      </li>
    );
  }
}

export default CharactersItem;
