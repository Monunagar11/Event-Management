import { useState } from "react";
import { NavLink } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../Features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = localStorage.getItem("token"); // use getItem instead of key

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("token");
    navigate("/login");
  };
  const handleProfileClick = () => {
    if (!token) {
      // if user is not logged in → send to login page
      navigate("/login");
    } else {
      // toggle profile dropdown
      setIsProfileOpen(!isProfileOpen);
    }
  };
  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const handleHomeNav = ()=>{
    if (token && user?.role === "HOST") {
      return "admindashboard"
    }
    else if (token && user?.role === "USER") {
      return "userdashboard"
      
    } else {
      return "/"
    }
  }

  return (
    <header className="flex flex-wrap sm:justify-start sm:flex-nowrap w-full bg-white text-sm py-3 shadow-md">
      <nav className="max-w-[85rem] w-full mx-auto pt-2 px-4 flex flex-wrap basis-full items-center justify-between">
        {/* Logo */}
        <NavLink
          to="/"
          className="sm:order-1 flex-none text-xl text-red-600 font-semibold"
        >
          Eventro
        </NavLink>

        {/* Right section */}
        <div className="sm:order-3 flex items-center gap-x-4 relative">
          {/* Mobile nav toggle */}
          <button
            type="button"
            className="sm:hidden hs-collapse-toggle relative size-9 flex justify-center items-center rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50"
            onClick={toggleNav}
          >
            {isNavOpen ? (
              <svg
                className="block size-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                className="size-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <line x1="3" x2="21" y1="6" y2="6" />
                <line x1="3" x2="21" y1="12" y2="12" />
                <line x1="3" x2="21" y1="18" y2="18" />
              </svg>
            )}
          </button>

          {/* Profile / Login */}
          <div className="relative">
            <button
              onClick={handleProfileClick}
              className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-gray-100"
            >
              <FaUserCircle size={28} className="text-gray-700" />
            </button>

            {/* Dropdown only if logged in */}
            {token && isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="px-4 py-2 text-sm text-gray-700 border-b">
                  <p className="font-medium">Hello {user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Nav links */}
        <div
          className={`hs-collapse overflow-hidden transition-all duration-300 basis-full grow sm:grow-0 sm:basis-auto sm:block sm:order-2 ${
            isNavOpen ? "block" : "hidden"
          }`}
        >
          <div className="w-full flex flex-col gap-3 mt-5 sm:flex-row sm:items-center sm:mt-0 sm:ps-5">
            <NavLink
              to={handleHomeNav()}
              className="block p-1 px-5 rounded-2xl font-medium sm:text-lg text-gray-600 hover:text-blue-500"
            >
              Home
            </NavLink>
            <NavLink
              to="/events"
              className="block p-1 px-5 rounded-2xl font-medium sm:text-lg text-gray-600 hover:text-blue-500"
            >
              Events
            </NavLink>
            {/* User role specific navigations */}
            {token && user?.role === "USER" && (
              <NavLink
                to="/myevent"
                className="block p-1 px-5 rounded-2xl font-medium sm:text-lg text-gray-600 hover:text-blue-500"
              >
                My Events
              </NavLink>
            )}
            {/* Host role based specific navigations */}
            {token && user?.role === "HOST" && (
              <>
              <NavLink
                to="/createevent"
                className="block p-1 px-5 rounded-2xl font-medium sm:text-lg text-gray-600 hover:text-blue-500"
              >
                Create Event
              </NavLink>

              <NavLink
                to="/myevent"
                className="block p-1 px-5 rounded-2xl font-medium sm:text-lg text-gray-600 hover:text-blue-500"
              >
                My Events
              </NavLink>
              </>
            )}

            <NavLink
              to="/contactus"
              className="block p-1 px-5 rounded-2xl font-medium sm:text-lg text-gray-600 hover:text-blue-500"
            >
              Contact Us
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
