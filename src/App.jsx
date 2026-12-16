// import Menu from "./com/Menu";
import { useState } from "react";
import data from "./data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCookieBite } from "@fortawesome/free-solid-svg-icons";
import { faJava } from "@fortawesome/free-brands-svg-icons";

// import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";

import "./App.css";

function App() {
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
        <FontAwesomeIcon icon={faJava} />
        커피
      </button>
      <button
        onClick={() => {
          setList("디저트");
        }}
      >
        <FontAwesomeIcon icon={faCookieBite} />
        디저트
      </button>

      {/* {result.map((item) => {
        return <Menu item={item} />;
      })} */}
      <div className="board">
        <Swiper
          slidesPerView={2.5}
          spaceBetween={20}
          pagination={{
            clickable: true,
          }}
          modules={[Pagination]}
          className="mySwiper"
        >
          {result.map((item, i) => {
            return (
              <SwiperSlide key={i}>
                <img src={item.img} />
                <p>
                  {item.name} {item.price}원
                </p>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
}

export default App;
