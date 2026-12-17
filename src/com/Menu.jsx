import data from "../data";

function Menu({ category }) {
  let result;
  if (category === "전체") {
    result = data;
  } else {
    result = data.filter((item) => {
      return item.category == category;
    });
  }

  return (
    <div className="menu">
      {result.map((item, i) => {
        return (
          <div key={i}>
            <div className="menu_img">
              <img src={item.img} />
            </div>
            <p>{item.name}</p>
            <p>{item.price}원</p>
          </div>
        );
      })}
    </div>
  );
}
export default Menu;
