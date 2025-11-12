import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Utensils,
  Coffee,
  IceCream,
  Leaf,
  Pizza,
  Snowflake,
  Fish,
  Soup,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Categories = () => {
  const navigate = useNavigate();

  // ✅ States for all categories
  const [mainDishes, setMainDishes] = useState([]);
  const [breakfast, setBreakfast] = useState([]);
  const [desserts, setDesserts] = useState([]);
  const [salads, setSalads] = useState([]);
  const [pizzaPasta, setPizzaPasta] = useState([]);
  const [frozen, setFrozen] = useState([]);
  const [seafood, setSeafood] = useState([]);
  const [soups, setSoups] = useState([]);

  // ✅ Fetch all categories from backend
  useEffect(() => {
    axios.get("http://localhost:5000/api/recipes/category/Main Dishes")
      .then(res => setMainDishes(res.data));

    axios.get("http://localhost:5000/api/recipes/category/Breakfast")
      .then(res => setBreakfast(res.data));

    axios.get("http://localhost:5000/api/recipes/category/Desserts")
      .then(res => setDesserts(res.data));

    axios.get("http://localhost:5000/api/recipes/category/Salads")
      .then(res => setSalads(res.data));

    axios.get("http://localhost:5000/api/recipes/category/Pizza Pasta")
      .then(res => setPizzaPasta(res.data));

    axios.get("http://localhost:5000/api/recipes/category/Frozen Treats")
      .then(res => setFrozen(res.data));

    axios.get("http://localhost:5000/api/recipes/category/Seafood")
      .then(res => setSeafood(res.data));

    axios.get("http://localhost:5000/api/recipes/category/Soups")
      .then(res => setSoups(res.data));

  }, []);

  // ✅ Dynamic categories array
  const categories = [
    { id: 1, icon: <Utensils size={28} />, title: "Main Dishes", data: mainDishes },
    { id: 2, icon: <Coffee size={28} />, title: "Breakfast", data: breakfast },
    { id: 3, icon: <IceCream size={28} />, title: "Desserts", data: desserts },
    { id: 4, icon: <Leaf size={28} />, title: "Salads", data: salads },
    { id: 5, icon: <Pizza size={28} />, title: "Pizza Pasta", data: pizzaPasta },
    { id: 6, icon: <Snowflake size={28} />, title: "Frozen Treats", data: frozen },
    { id: 7, icon: <Fish size={28} />, title: "Seafood", data: seafood },
    { id: 8, icon: <Soup size={28} />, title: "Soups", data: soups },
  ];

  const handleCategoryClick = (title) => {
    const formatted = title.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-");
    navigate(`/dishes/${formatted}`);
  };

  return (
    <div className="pb-10 px-10">
      <div className="text-center mb-10">
        <h1 className="text-[42px] font-bold text-gray-900">Explore Categories</h1>
        <p className="text-gray-600 mt-2">
          Find exactly what you're craving with our organized recipe categories.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => handleCategoryClick(cat.title)}
            className="flex flex-col items-center bg-white rounded-xl shadow border border-gray-100 py-8 hover:shadow-md hover:cursor-pointer transition-all duration-300"
          >
            <div className="bg-orange-500 text-white p-4 rounded-xl mb-4">
              {cat.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{cat.title}</h3>

            {/* ✅ Count comes from MongoDB */}
            <p className="text-sm text-gray-500">{cat.data.length} recipes</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;