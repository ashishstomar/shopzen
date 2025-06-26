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
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { cartReducerInitialState } from "../types/reducer-types";

interface PropsType {
  user: User | null;
}

const Header = ({ user }: PropsType) => {
  const { cartItems } = useSelector(
    (state: { cartReducer: cartReducerInitialState }) => state.cartReducer
  );

  const [open, setOpen] = useState(false);

  const logoutHandler = async () => {
    try {
      await signOut(auth);
      toast.success("You have been logged out");
      setOpen(false);
    } catch (error) {
      toast.error("Log Out Failed!");
    }
  };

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

          <Link className="cart-icon" to="/cart">
            <HiOutlineShoppingBag />
            {cartItems.length > 0 && <p>{cartItems.length}</p>}
          </Link>

          {user?._id ? (
            <>
              <button onClick={() => setOpen((prev) => !prev)}>
                <BiUser />
              </button>

              <dialog open={open}>
                <div>
                  {user.role === "admin" && (
                    <Link to="/admin/dashboard">Admin</Link>
                  )}
                  <Link to="/orders">Orders</Link>

                  <Link to="/" onClick={logoutHandler}>
                    <FaSignOutAlt />
                  </Link>
                </div>
              </dialog>
            </>
          ) : (
            <Link to="/login">
              <FaSignInAlt />
            </Link>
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
