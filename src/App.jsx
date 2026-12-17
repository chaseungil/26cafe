// 폰트어썸 import
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCookieBite } from "@fortawesome/free-solid-svg-icons";
import { faJava } from "@fortawesome/free-brands-svg-icons";

import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Visual from "./com/Visual";
import Menu from "./com/Menu";
import Search from "./com/Search";

function App() {
  const [search, setSearch] = useState("");
  return (
    <>
      <Visual />
      <div className="wrap">
        <h2>
          <FontAwesomeIcon icon={faJava} />
          cafe Menu
          <FontAwesomeIcon icon={faCookieBite} />
        </h2>
        <Link to="/">전체</Link>
        <Link to="/coffee">커피</Link>
        <Link to="/desert">디저트</Link>
        <br />

        <Link to="/search" className="searchBox">
          <input
            value={search}
            placeholder="메뉴를 입력하세요"
            onChange={(e) => {
              return setSearch(e.target.value);
            }}
          />
        </Link>
        <div className="board">
          <Routes>
            <Route path="/" element={<Menu category={"전체"} />}></Route>
            <Route path="/coffee" element={<Menu category={"커피"} />}></Route>
            <Route
              path="/desert"
              element={<Menu category={"디저트"} />}
            ></Route>
            <Route path="/search" element={<Search name={search} />}></Route>
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
