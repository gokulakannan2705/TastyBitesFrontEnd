import React from "react";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";


const Footer = () => {
  return (
    <footer className="bg-[#fff7f2] text-gray-700 py-12 px-20">
      <div className="grid grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="bg-orange-500 text-white p-2 text-lg font-bold rounded-full">
              TB
            </h2>
            <p className="text-2xl font-bold text-gray-800">Tasty Bites</p>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Discover and share delicious, easy to make recipes for every mood.
            Tasty Bites Learn, Cook & Enjoy every meal!
          </p>
        </div>

        <div className=" ml-[60px]">
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Categories
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Recipes
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                About Us
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">
            Follow Us
          </h3>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="p-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="p-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="p-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition"
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              className="p-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition"
            >
              <Youtube size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Tasty Bites. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
