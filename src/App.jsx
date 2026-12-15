import "./App.css";
import Menu from "./com/Menu";
import { useState } from "react";
import data from "./data";
import products from "./data";

function App() {
  // console.log(data);
  const [list, setList] = useState("전체");
  const [search, setSearch] = useState("");
  let items = [];

  if (list == "전체") {
    items = data;
  } else {
    items = data.filter((pro) => {
      return pro.category == list;
    });
  }

  const result = items.filter((item) => {
    return item.name.includes(search);
  });
  // console.log(list);
  return (
    <div className="wrap">
      <h2>카페 메뉴</h2>
      <input
        value={search}
        placeholder="메뉴를 입력하세요"
        onChange={(e) => {
          return setSearch(e.target.value);
        }}
      />
      <br />
      <button
        onClick={() => {
          setList("전체");
        }}
      >
        전체
      </button>
      <button
        onClick={() => {
          setList("커피");
        }}
      >
        커피
      </button>
      <button
        onClick={() => {
          setList("디저트");
        }}
      >
        디저트
      </button>

      {result.map((item) => {
        return <Menu item={item} />;
      })}
    </div>
  );
}

export default App;
