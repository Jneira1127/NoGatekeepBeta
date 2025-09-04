import style from "./StyleContainer.module.css";
import react, { useState, useEffect, useContext } from "react";
import inspire from "./QuotesNExpalin";

export default function ButtonAndAuthor({ generateNewQuote, author }) {
  return (
    <div className={`${style.buttonAuthorContainer} ${style.hoverableAuthor}`}>
      <button type="button" className={style.button} onClick={generateNewQuote}>
        Click for a quote
      </button>
      <div className={style.author}>{`- ${author}`}</div>
    </div>
  );
}
