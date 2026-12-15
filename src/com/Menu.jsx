function Menu({ item }) {
  return (
    <div className="menu">
      <p>
        <img src={item.img} />
      </p>
      <p>
        {item.name} {item.price}원
      </p>
    </div>
  );
}
export default Menu;
