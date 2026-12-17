// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

function Visual() {
  return (
    <div className="visual">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src="/img/visual01.jpeg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/visual02.jpeg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/visual03.jpeg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/visual04.jpeg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/visual05.jpeg" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
export default Visual;
