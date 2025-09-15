
  import React from "react";
  import DishCard from "../DishCardComponent/DishCard";
  import './DishList.css';

  const DishList = ({ dishes, selectedDishes, onToggleSelect }) => {
    if (!dishes || dishes.length === 0) {
      return <div className="no-results">No dishes match your filters.</div>;
    }

    return (
      <ul className="dish-list">
        {dishes.map(d => (
          <li key={d.id}>
            <DishCard
              dish={d}
              isSelected={selectedDishes.includes(d.id)}
              onToggleSelect={() => onToggleSelect(d.id)}
            />
          </li>
        ))}
      </ul>
    );
  };

  export default DishList;
