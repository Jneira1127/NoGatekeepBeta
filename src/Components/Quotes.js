import style from "./StyleContainer.module.css";
import react, { useState, useEffect, useContext } from "react";

export default function Quotes({ quote }) {
  return <div className={style.quotes}>{quote}</div>;
}
