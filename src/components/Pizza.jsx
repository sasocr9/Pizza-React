function Pizza({ pizza }) {
  console.log(pizza);
  const { name, ingredients, price, photoName, soldOut } = pizza;

  //   if (soldOut) return null;

  return (
    <li className={`pizza ${soldOut ? "sold-out" : ""}`}>
      <img src={photoName} alt="" />
      <div>
        <h3>{name}</h3>
        <p>{ingredients}</p>
        <span>{soldOut ? "SOLD OUT" : price + " $"}</span>
      </div>
    </li>
  );
}

export default Pizza;
