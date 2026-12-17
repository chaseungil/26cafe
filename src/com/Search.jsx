import data from "../data";

function Search({ name }) {
  const result = data.filter((item) => {
    return item.name.includes(name);
  });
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

export default Search;
