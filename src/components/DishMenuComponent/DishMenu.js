import React, { useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { CiSearch } from "react-icons/ci";

import DishList from "../DishListComponent/DishList";
import DishType from "../DishType.component/DishType";
import IngredienModelWrapper from "../IngredientModalComponent/IngredientModal";

import "./DishMenu.css";
import { dishes } from "../../data/mockDishes";

function DishMenuInner() {
  const categories = ["ALL", "STARTER", "MAIN COURSE", "DESSERT", "SIDES"];
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);

  const selectedCountsByCategory = useMemo(() => {
    const map = { STARTER: 0, "MAIN COURSE": 0, DESSERT: 0, SIDES: 0 };
    for (const id of selectedDishes) {
      const dish = dishes.find((d) => d.id === id);
      if (dish && map.hasOwnProperty(dish.mealType)) map[dish.mealType] += 1;
    }
    return map;
  }, [selectedDishes]);

  function toggleSelect(id) {
    setSelectedDishes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  const filteredDishes = useMemo(() => {
    return dishes.filter((d) => {
      if (activeCategory !== "ALL" && d.mealType !== activeCategory) return false;
      if (vegOnly && d.type !== "VEG") return false;
      if (nonVegOnly && d.type !== "NON-VEG") return false;
      if (searchTerm && !d.name.toLowerCase().includes(searchTerm.toLowerCase()))
        return false;
      return true;
    });
  }, [activeCategory, vegOnly, nonVegOnly, searchTerm]);

  return (
    <div className="dishmenu-root">
      <header className="dishmenu-header">
        <h2>Party Menu Selection</h2>
      </header>

      <div className="controls-row">
        <div className="search-box">
          <CiSearch />
          <input
            placeholder={`Search within ${activeCategory}`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="toggles">
          <label>
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={(e) => {
                setVegOnly(e.target.checked);
                if (e.target.checked) setNonVegOnly(false);
              }}
            />{" "}
            Veg
          </label>
          <label>
            <input
              type="checkbox"
              checked={nonVegOnly}
              onChange={(e) => {
                setNonVegOnly(e.target.checked);
                if (e.target.checked) setVegOnly(false);
              }}
            />{" "}
            Non-Veg
          </label>
        </div>
      </div>

      <DishType
        stater={selectedCountsByCategory.STARTER || 0}
        maincourse={selectedCountsByCategory["MAIN COURSE"] || 0}
        desert={selectedCountsByCategory.DESSERT || 0}
        sides={selectedCountsByCategory.SIDES || 0}
        onChangeMeal={(m) => {
          setActiveCategory(m);
          setSearchTerm("");
        }}
        active={activeCategory}
        categories={categories}
      />

      <DishList
        dishes={filteredDishes}
        selectedDishes={selectedDishes}
        onToggleSelect={toggleSelect}
      />

      <div className="summary-bar">
        <div>Selected total: <strong>{selectedDishes.length}</strong></div>
        <button className="continue-btn">Continue</button>
      </div>
    </div>
  );
}

export default DishMenuInner;
