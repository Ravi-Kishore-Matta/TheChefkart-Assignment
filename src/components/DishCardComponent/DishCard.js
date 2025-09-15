
import "./DishCard.css"
import { Link } from "react-router-dom";

const DishCard = ({ dish, isSelected, onToggleSelect }) => {
  const { name, description, id, image, type } = dish;

  return (
    <div className={`dishcard ${isSelected ? "dishcard-selected" : ""}`}>
      <div className="dishcard-main">
        <img className="dish-image" src={image || "https://placehold.co/200x120?text=No+Image"} alt={name} />
        <div className="dish-info">
          <div className="dish-name">{name} <span className="dish-type">({type})</span></div>
          <div className="dish-desc">{description}</div>
          <div className="dish-actions">
            <button
  className={`toggle-btn ${isSelected ? "remove" : ""}`}
  onClick={onToggleSelect}
>
  {isSelected ? "Remove" : "Add"}
</button>
            <Link to={`/ingredients/${id}`} className="ingredients-link">Ingredients</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DishCard
