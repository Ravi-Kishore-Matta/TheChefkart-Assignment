
import "./DishType.css"
const DishType = (props) => {
  const { stater, maincourse, desert, sides, onChangeMeal, active } = props;

  const btnClass = (name) => active === name ? "type-btn active" : "type-btn";

  return (
    <>
      <div className="select-btns-conatiner">
        <button className={btnClass("ALL")} onClick={() => onChangeMeal("ALL")}>All</button>
        <button className={btnClass("STARTER")} onClick={() => onChangeMeal("STARTER")}>Starter <span className="badge">{stater}</span></button>
        <button className={btnClass("MAIN COURSE")} onClick={() => onChangeMeal("MAIN COURSE")}>Main Course <span className="badge">{maincourse}</span></button>
        <button className={btnClass("DESSERT")} onClick={() => onChangeMeal("DESSERT")}>Dessert <span className="badge">{desert}</span></button>
        <button className={btnClass("SIDES")} onClick={() => onChangeMeal("SIDES")}>Sides <span className="badge">{sides}</span></button>
      </div>
    </>
  );
};

export default DishType;
