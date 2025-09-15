TheChefkart Frontend Assignment

This project is a React.js frontend assignment that simulates a dish selection interface with filters, search functionality, and an interactive bottom panel for managing selected dishes.

🚀 Key Features

Dynamic Dish Search: Quickly search for dishes by name.

Filtering Options:

Filter dishes by Meal Type: Starter, Main Course, Dessert, Sides.

Toggle Veg or Non-Veg dishes.

Dish Selection:

Add or remove dishes with a single click.

Real-time counter updates the number of selected dishes.

Bottom Panel:

Shows the total count of selected dishes.

Includes a Continue button as a placeholder.

Expandable/collapsible with an arrow toggle.

Selected Dishes Overview:

Slide-up panel displays details of all selected dishes.

Shows a friendly message if no dishes are selected.

Responsive Design:

Mobile-friendly layout with smooth interactions.

🛠️ Technologies Used

React.js (Class Components)

JavaScript (ES6+)

CSS for styling

React Icons for visual elements

📂 Project Structure
TheChefkart_FrontendAssignment/
│── src/
│   ├── components/
│   │   ├── DishMenuComponent/      # Main dish selection interface
│   │   ├── DishListComponent/      # Lists all dishes
│   │   ├── DishType.component/     # Meal type filter tabs
│   │   ├── DishCardComponent/      # Individual dish card
│   │   └── IngredientModalComponent # Popup for dish ingredients
│   ├── data/
│   │   └── mockDishes.js           # Sample dish data
│   ├── App.js
│   └── index.js
│── public/
│── package.json
│── README.md

▶️ How to Run the Project

Clone the repository

git clone <repository-url>


Go into the project folder

cd TheChefkart_FrontendAssignment


Install dependencies

npm install


Start the development server

npm start


The app will be available at http://localhost:3000
.

🔮 Future Improvements

Add a search bar to quickly filter dishes by name.

Implement category-based filters like Breakfast, Lunch, or Dinner.

Integrate with a backend to fetch live dish data and manage selections.

Enhance animations and transitions for a smoother experience.

📌 Notes

This project uses mock data and has no backend integration.

The Continue button is currently non-functional but can be extended later.

Focused on frontend development and interactive UI design.

👨‍💻 Author

Sala Naga Siva Vinay
Frontend Developer | React.js Enthusiast

📝 Summary

This assignment showcases the use of React components, state management, conditional rendering, and responsive UI design. It offers an intuitive dish selection experience with a clean and interactive interface.