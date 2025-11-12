import React, { useState, useEffect } from "react";
import { Search, Heart, User, X, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { assets } from "./assets/asset";

const Navbar = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const [loggedUser, setLoggedUser] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  const [allRecipes, setAllRecipes] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setLoggedUser(JSON.parse(stored));
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      const stored = localStorage.getItem("user");
      setLoggedUser(stored ? JSON.parse(stored) : null);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      isWishlistOpen || isProfileOpen ? "hidden" : "auto";

    return () => (document.body.style.overflow = "auto");
  }, [isWishlistOpen, isProfileOpen]);

  useEffect(() => {
    if (isWishlistOpen) {
      const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
      setWishlist(stored);
    }
  }, [isWishlistOpen]);

  useEffect(() => {
    const closeSearch = (e) => {
      if (
        !e.target.closest(".search-box") &&
        !e.target.closest(".search-icon")
      ) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("click", closeSearch);
    return () => window.removeEventListener("click", closeSearch);
  }, []);

  // ✅ Fetch all dishes when search opens
  useEffect(() => {
    if (isSearchOpen) {
      fetch("http://localhost:5000/api/recipes") // change to your API
        .then((res) => res.json())
        .then((data) => {
          setAllRecipes(data);
          setFiltered(data);   // ✅ show all 92 dishes immediately
        })
        .catch((err) => console.log("Fetch error:", err));
    }
  }, [isSearchOpen]);

  // ✅ Live search
  useEffect(() => {
    if (searchText.trim() === "") {
      setFiltered(allRecipes);   // ✅ show all dishes if empty
    } else {
      setFiltered(
        allRecipes.filter((item) =>
          item.title.toLowerCase().includes(searchText.toLowerCase())
        )
      );
    }
  }, [searchText, allRecipes]);

  // ✅ Remove wishlist item
  const removeFromWishlist = (id) => {
    const updated = wishlist.filter((item) => item._id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));

    const liked = JSON.parse(localStorage.getItem("liked")) || {};
    liked[id] = false;
    localStorage.setItem("liked", JSON.stringify(liked));
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setLoggedUser(null);
    setIsProfileOpen(false);
    window.location.href = "/";
  };

  const scrollToSection = (id) => {
    if (location.pathname !== "/home") {
      navigate("/home");

      // delay to ensure elements load before scroll
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 200);

    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      {/* NAVBAR */}
      <div className="fixed top-0 left-0 right-0 flex justify-between items-center shadow-sm px-[100px] py-4 bg-white z-50">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <h2 className="bg-orange-500 text-white p-2 text-lg font-bold rounded-full">
            TB
          </h2>
          <p className="text-2xl font-bold">Tasty Bites</p>
        </div>

        {/* Menu */}
        <div className="font-medium text-[16px]">
          <ul className="flex items-center gap-8">

            <li>
              <button onClick={() => scrollToSection("home")} className="hover:text-orange-500">
                Home
              </button>
            </li>

            <li>
              <button onClick={() => scrollToSection("categories")} className="hover:text-orange-500">
                Categories
              </button>
            </li>

            <li>
              <button onClick={() => scrollToSection("recipes")} className="hover:text-orange-500">
                Recipes
              </button>
            </li>

            <li>
              <button onClick={() => scrollToSection("contact")} className="hover:text-orange-500">
                Contact Us
              </button>
            </li>

          </ul>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6 text-gray-700">
          <Search
            className="w-6 h-6 cursor-pointer hover:text-blue-500 search-icon"
            onClick={(e) => {
              e.stopPropagation();
              setIsSearchOpen(!isSearchOpen);
            }}
          />

          <Heart
            className="w-6 h-6 cursor-pointer hover:text-red-500"
            onClick={() => setIsWishlistOpen(true)}
          />

          <User
            className="w-6 h-6 cursor-pointer hover:text-green-500"
            onClick={() => setIsProfileOpen(true)}
          />
        </div>
      </div>

      {/* ✅ SEARCH DROPDOWN */}
      {isSearchOpen && (
        <div className="absolute left-0 right-0 top-[70px] flex justify-center z-[9999]">

          <div className="search-box relative bg-white shadow-lg p-3 rounded-xl w-[60%] flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}>

            {/* === SEARCH INPUT === */}
            <div className="flex items-center gap-3">
              <Search className="w-5 h-5 text-gray-500" />

              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search recipes..."
                className="w-full outline-none text-gray-700"
              />

              <X
                className="w-5 h-5 cursor-pointer text-gray-500 hover:text-red-500"
                onClick={() => setIsSearchOpen(false)}
              />
            </div>

            {/* === THE DROPDOWN LIST === */}
            <div className="bg-white shadow-xl rounded-lg max-h-80 overflow-y-auto p-3 mt-2 z-[9999]">

              {filtered.length === 0 && (
                <p className="text-center text-gray-500">No dishes found</p>
              )}

              {filtered.map((item) => (
                <Link
                  to={`/recipe/${item._id}`}
                  key={item._id}
                  className="flex items-center gap-4 p-2 hover:bg-gray-100 rounded-lg cursor-pointer"
                  onClick={() => setIsSearchOpen(false)}
                >
                  <img
                    src={item.image}
                    className="w-14 h-14 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-orange-500">{item.time}</p>
                  </div>
                </Link>
              ))}

            </div>
          </div>
        </div>
      )}
      {isProfileOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-[350px] p-6 rounded-xl relative shadow-lg">

            <X
              className="absolute top-4 right-4 cursor-pointer"
              onClick={() => setIsProfileOpen(false)}
            />

            <h2 className="text-2xl font-bold text-center mb-4">
              {loggedUser?.role === "admin" ? "Admin Profile" : "User Profile"}
            </h2>

            {loggedUser ? (
              <>
                <div className="flex justify-center">
                  <img
                    src={assets.UserProfilePic}
                    className="w-60 h-60 rounded-full object-cover"
                  />
                </div>

                <div className="text-center mt-5 mb-6">
                  <p className="text-lg font-semibold">{loggedUser.name}</p>
                  <p className="text-sm text-gray-500">{loggedUser.email}</p>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <p className="text-center text-lg text-red-500">❌ User Not Found</p>
                <button
                  onClick={() => (window.location.href = "/")}
                  className="w-full bg-blue-500 text-white py-2 rounded-md mt-4 hover:bg-blue-600"
                >
                  Login Now
                </button>
              </>
            )}

          </div>
        </div>
      )}

      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">

          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsWishlistOpen(false)}
          />

          <div className="relative w-[350px] h-full bg-white shadow-xl p-6 animate-slideLeft overflow-y-auto">

            <X
              className="absolute top-4 right-4 cursor-pointer"
              onClick={() => setIsWishlistOpen(false)}
            />

            <h2 className="text-xl font-bold mb-4">Wishlist</h2>

            {wishlist.length === 0 ? (
              <p className="text-gray-600">No saved recipes yet.</p>
            ) : (
              <div className="flex flex-col gap-4 mt-4">
                {wishlist.map((item) => (
                  <div key={item._id} className="flex items-center justify-between border-b pb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className="text-sm text-orange-500">{item.time}</p>
                      </div>
                    </div>

                    <Trash2
                      className="w-6 h-6 text-orange-500 cursor-pointer hover:text-orange-700"
                      onClick={() => removeFromWishlist(item._id)}
                    />
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
