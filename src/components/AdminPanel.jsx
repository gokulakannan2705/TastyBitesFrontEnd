import React, { useState, useEffect } from "react";

const AdminPanel = () => {
  const [recipe, setRecipe] = useState({
    title: "",
    desc: "",
    time: "",
    people: "",
    rating: "",
    level: "",
    image: "",
    category: "",
    foodName: "",
    bestServedWith: "",
    ingredients: ["", "", ""],
    instructions: ["", "", ""],
  });

  const [recipes, setRecipes] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch all recipes
  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/recipes", {
        cache: "no-store",
      }); const data = await res.json();
      if (res.ok) setRecipes(data);
    } catch (err) {
      console.error("Error fetching recipes:", err);
    }
  };

  // Handle normal input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setRecipe((prev) => ({ ...prev, [name]: value }));
  };

  // Ingredients & Instructions
  const handleIngredientChange = (e, index) => {
    const newIngredients = [...recipe.ingredients];
    newIngredients[index] = e.target.value;
    setRecipe((prev) => ({ ...prev, ingredients: newIngredients }));
  };

  const handleInstructionChange = (e, index) => {
    const newInstructions = [...recipe.instructions];
    newInstructions[index] = e.target.value;
    setRecipe((prev) => ({ ...prev, instructions: newInstructions }));
  };

  // Submit / Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!recipe.title || !recipe.category || !recipe.foodName) {
      alert("❌ Title, Category & Food Name are required.");
      return;
    }

    try {
      const method = editId ? "PUT" : "POST";
      const url = editId
        ? `http://localhost:5000/api/recipes/${editId}`
        : "http://localhost:5000/api/recipes";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(recipe),
      });

      const data = await res.json();
      if (res.ok) {
        alert(editId ? "✅ Recipe updated!" : "✅ Recipe added!");
        resetForm();
        await fetchRecipes();
      } else {
        alert(data.message || "❌ Error saving recipe.");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Server error.");
    }
  };

  const resetForm = () => {
    setRecipe({
      title: "",
      desc: "",
      time: "",
      people: "",
      rating: "",
      level: "",
      image: "",
      category: "",
      foodName: "",
      bestServedWith: "",
      ingredients: ["", "", ""],
      instructions: ["", "", ""],
    });
    setEditId(null);
  };

  // Delete recipe
  const handleDelete = async (id) => {
    if (!window.confirm("🗑 Are you sure?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/recipes/${id}`, { method: "DELETE" });
      if (res.ok) {
        alert("✅ Deleted successfully!");
        fetchRecipes();
      } else {
        alert("❌ Failed to delete.");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Server error.");
    }
  };

  // Edit recipe
  const handleEdit = (r) => {
    setRecipe({
      title: r.title || "",
      desc: r.desc || "",
      time: r.time || "",
      people: r.people || "",
      rating: r.rating || "",
      level: r.level || "",
      image: r.image || "",
      category: r.category || "",
      foodName: r.foodName || "",
      bestServedWith: r.bestServedWith || "",
      ingredients: r.ingredients.length ? r.ingredients : [""],
      instructions: r.instructions.length ? r.instructions : [""],
    });
    setEditId(r._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
    alert("✏️ Editing this recipe. Update and click 'Update Recipe'.");
  };

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-orange-600 mb-10">
        Admin Panel — {editId ? "Edit Recipe" : "Add New Recipe"}
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 bg-white p-8 rounded-2xl shadow-md border border-gray-100">
          {/* Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Title</label>
              <input name="title" value={recipe.title} onChange={handleChange} placeholder="Creamy Pasta" className="w-full p-2 border border-gray-300 rounded-md text-gray-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Category</label>
              <input name="category" value={recipe.category} onChange={handleChange} placeholder="Main Dish" className="w-full p-2 border border-gray-300 rounded-md text-gray-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Food Name</label>
              <input name="foodName" value={recipe.foodName} onChange={handleChange} placeholder="Pasta" className="w-full p-2 border border-gray-300 rounded-md text-gray-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Image URL</label>
              <input name="image" value={recipe.image} onChange={handleChange} placeholder="https://example.com/pasta.jpg" className="w-full p-2 border border-gray-300 rounded-md text-gray-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Cooking Time</label>
              <input name="time" value={recipe.time} onChange={handleChange} placeholder="30 min" className="w-full p-2 border border-gray-300 rounded-md text-gray-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">People Served</label>
              <input name="people" value={recipe.people} onChange={handleChange} placeholder="4 people" className="w-full p-2 border border-gray-300 rounded-md text-gray-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Rating</label>
              <input name="rating" type="number" step="0.1" value={recipe.rating} onChange={handleChange} placeholder="4.5" className="w-full p-2 border border-gray-300 rounded-md text-gray-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Level</label>
              <input name="level" value={recipe.level} onChange={handleChange} placeholder="Easy / Medium / Hard" className="w-full p-2 border border-gray-300 rounded-md text-gray-500" />
            </div>
          </div>

          {/* Description & Best Served With */}
          <div className="mt-6">
            <label className="block text-sm text-gray-700 mb-1">Description</label>
            <textarea name="desc" value={recipe.desc} onChange={handleChange} rows={3} placeholder="Rich and creamy pasta..." className="w-full p-2 border border-gray-300 rounded-md text-gray-500" />
          </div>
          <div className="mt-6">
            <label className="block text-sm text-gray-700 mb-1">Best Served With</label>
            <input name="bestServedWith" value={recipe.bestServedWith} onChange={handleChange} placeholder="Garlic bread or salad" className="w-full p-2 border border-gray-300 rounded-md text-gray-500" />
          </div>

          {/* Ingredients */}
          <div className="mt-6">
            <label className="block text-sm text-gray-700 mb-1">Ingredients</label>
            {recipe.ingredients.map((ing, i) => (
              <input key={i} value={ing} onChange={(e) => handleIngredientChange(e, i)} placeholder={`Ingredient ${i + 1}`} className="w-full mt-2 p-2 border border-gray-300 rounded-md text-gray-500" />
            ))}
            <button type="button" onClick={() => setRecipe((p) => ({ ...p, ingredients: [...p.ingredients, ""] }))} className="mt-2 px-3 py-1 bg-orange-500 text-white rounded-md">+ Add Ingredient</button>
          </div>

          {/* Instructions */}
          <div className="mt-6">
            <label className="block text-sm text-gray-700 mb-1">Instructions</label>
            {recipe.instructions.map((step, i) => (
              <input key={i} value={step} onChange={(e) => handleInstructionChange(e, i)} placeholder={`Step ${i + 1}`} className="w-full mt-2 p-2 border border-gray-300 rounded-md text-gray-500" />
            ))}
            <button type="button" onClick={() => setRecipe((p) => ({ ...p, instructions: [...p.instructions, ""] }))} className="mt-2 px-3 py-1 bg-orange-500 text-white rounded-md">+ Add Step</button>
          </div>

          <button type="submit" className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-semibold">
            {editId ? "Update Recipe" : "Save Recipe"}
          </button>
        </form>

        {/* Preview */}
        <div className="flex-1 bg-white rounded-2xl shadow p-6 border border-gray-100 overflow-hidden">
          <h2 className="text-xl font-bold mb-2 text-gray-800">Preview</h2>
          <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto text-sm h-full">{JSON.stringify(recipe, null, 2)}</pre>
        </div>
      </div>

      {/* Existing Recipes */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">🍽 Existing Dishes</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {recipes.map((r) => (
            <div key={r._id} className="flex items-center justify-between bg-white border border-gray-200 rounded-lg shadow-sm p-3">
              <div className="flex items-center gap-3">
                <img src={r.image} alt={r.foodName} className="w-[50px] h-[50px] rounded-full object-cover" />
                <p className="font-medium text-gray-800 text-sm">{r.foodName}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(r)} className="text-blue-600 text-xs font-semibold hover:underline">Edit</button>
                <button onClick={() => handleDelete(r._id)} className="text-red-600 text-xs font-semibold hover:underline">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
