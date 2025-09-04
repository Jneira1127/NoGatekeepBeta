import style from "./StyleContainer.module.css";
import react, { useState, useEffect, useContext } from "react";
import inspire from "./QuotesNExpalin";

export default function Explanation({ explain }) {
  //states
  const [explanation, setExplanation] = useState("");

  return <div className={style.explanation}>{explain}</div>;
}
