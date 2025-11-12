import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Clock, Users, Star, Heart } from "lucide-react";
import axios from "axios";

const Dishes = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const [recipes, setRecipes] = useState([]);

  // ✅ Global liked state
  const [liked, setLiked] = useState({});

  // ✅ Load liked state on mount
  useEffect(() => {
    const storedLikes = JSON.parse(localStorage.getItem("liked")) || {};
    setLiked(storedLikes);
  }, []);

  // ✅ Sync when deleted from wishlist in Navbar
  useEffect(() => {
    const handleStorage = () => {
      const updatedLikes = JSON.parse(localStorage.getItem("liked")) || {};
      setLiked(updatedLikes);
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // ✅ Like/Unlike handler
  const toggleLike = (id) => {
    setLiked((prev) => {
      const updated = { ...prev, [id]: !prev[id] };

      // ✅ Save liked state
      localStorage.setItem("liked", JSON.stringify(updated));

      // ✅ Save / remove from wishlist
      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

      if (updated[id]) {
        const item = recipes.find((r) => r._id === id);

        // ✅ prevent duplicates
        const exists = wishlist.some((w) => w._id === id);

        if (item && !exists) {
          wishlist.push(item);
        }
      } else {

        wishlist = wishlist.filter((item) => item._id !== id);
      }

      localStorage.setItem("wishlist", JSON.stringify(wishlist));

      // Notify Navbar
      window.dispatchEvent(new Event("storage"));

      return updated;
    });
  };

  // ✅ Load recipes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    axios
      .get("http://localhost:5000/api/recipes")
      .then((res) => setRecipes(res.data))
      .catch((err) => console.error(err));
  }, []);

  const formattedTitle = category
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const filtered = recipes.filter(
    (r) => r.category.toLowerCase() === formattedTitle.toLowerCase()
  );

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">{formattedTitle}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map((recipe) => (
          <div key={recipe._id} className="bg-white rounded-xl shadow-md overflow-hidden">

            <div className="relative">
              <img
                src={recipe.image}
                className="w-full h-56 object-cover"
              />

              <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs px-3 py-1 rounded-full">
                {recipe.level}
              </span>

              <div
                onClick={() => toggleLike(recipe._id)}
                className={`absolute top-3 right-3 p-1 rounded-full cursor-pointer 
                ${liked[recipe._id] ? "bg-orange-500" : "bg-white/70"}`}
              >
                <Heart
                  className={`w-6 h-6 ${liked[recipe._id] ? "text-white" : "text-black"}`}
                />
              </div>
            </div>

            <div className="p-5">
              <h3 className="text-lg font-semibold">{recipe.title}</h3>
              <p className="text-gray-600 text-sm mt-1 h-10">{recipe.desc}</p>

              <div className="flex items-center justify-between text-gray-500 text-sm mt-4">
                <div className="flex items-center gap-1">
                  <Clock size={15} /> {recipe.time}
                </div>
                <div className="flex items-center gap-1">
                  <Users size={15} /> {recipe.people}
                </div>
                <div className="flex items-center gap-1 text-orange-500">
                  <Star size={15} fill="currentColor" /> {recipe.rating}
                </div>
              </div>

              <button
                onClick={() => navigate(`/recipe/${recipe._id}`)}
                className="w-full bg-orange-500 text-white py-2 rounded-lg mt-5 hover:bg-orange-600"
              >
                View Recipe
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Dishes;
