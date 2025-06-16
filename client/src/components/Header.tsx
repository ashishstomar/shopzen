import { useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { BiHeart, BiUser } from "react-icons/bi";
import {
  FaQuestion,
  FaSearch,
  FaSignInAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import { GrContact } from "react-icons/gr";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { Link } from "react-router-dom";
import { User } from "../types/types";

interface PropsType {
  user: User | null;
}

const Header = ({ user }: PropsType) => {
  const [open, setIsOpen] = useState(false);

  return (
    <nav className="header">
      <div>
        <button>
          <AiOutlineMenu />
        </button>
        <Link to="/">
          <h3>ShopZen.</h3>
        </Link>
        <div>
          <Link to="/wishlist">
            <BiHeart />
          </Link>

          <Link to="/cart">
            <HiOutlineShoppingBag />
          </Link>

          {user?._id ? (
            <>
              <button onClick={() => setIsOpen((prev) => !prev)}>
                <BiUser />
              </button>

              <dialog open={open}>
                <div>
                  {user.role === "admin" && (
                    <Link to="/admin/dashboard">Admin</Link>
                  )}
                  <Link to="/orders">Orders</Link>
                  <Link to="/login">
                    <FaSignOutAlt />
                  </Link>
                </div>
              </dialog>
            </>
          ) : (
            <button>
              <FaSignInAlt />
            </button>
          )}
        </div>
      </div>

      <nav className="navbar">
        <Link to="/">Best Sellers</Link>
        <Link to="/">Categories</Link>
        <Link to="/">Laptops</Link>
        <Link to="/">Phones</Link>
        <Link to="/">Games</Link>
        <Link to="/search">
          <FaSearch />
          <input className="searchbar" />
          Search
        </Link>
        <Link to="/">
          <GrContact /> Contact
        </Link>
        <Link to="/">
          <FaQuestion />
          FAQ's
        </Link>
      </nav>
    </nav>
  );
};

export default Header;
