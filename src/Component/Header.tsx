import { useState } from "react";
import { Link } from "react-router-dom";
import logo1 from "../assets/logo1.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-[#231C19] text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-32 h-20 flex items-center justify-center overflow-hidden">
              <img src={logo1} alt="Logo1" />
            </div>
          </div>

          {/* القائمة */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-[#2CA49B] transition duration-300 font-medium">
              HOME
            </Link>
            <Link to="/about" className="hover:text-[#2CA49B] transition duration-300 font-medium">
              ABOUT
            </Link>
            <Link to="/services" className="hover:text-[#2CA49B] transition duration-300 font-medium">
              SERVICES
            </Link>
            <Link to="/contact" className="hover:text-[#2CA49B] transition duration-300 font-medium">
              CONTACT US
            </Link>
          </nav>

          {/* الأزرار */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/signin"
              className="bg-white text-[#2CA49B] px-6 py-2.5 rounded-xl font-semibold hover:bg-[#2CA49B] hover:text-white transition-all duration-300 shadow-lg hover:shadow-2xl border-2 border-white hover:border-[#2CA49B]"
            >
              SIGN IN
            </Link>

            <Link
              to="/signup"
              className="bg-transparent text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-black hover:text-[#2CA49B] transition-all duration-300 border-2 border-white/80 hover:border-white shadow-lg hover:shadow-2xl backdrop-blur-sm"
            >
              SIGN UP
            </Link>
          </div>

          {/* زر القائمة للموبايل */}
          <button
            className="md:hidden text-2xl hover:text-[#2CA49B] transition duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>

        {/* القائمة للموبايل */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-[#2CA49B] pt-4">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="hover:text-[#2CA49B] transition duration-300 py-2">
                HOME
              </Link>
              <Link to="/about" className="hover:text-[#2CA49B] transition duration-300 py-2">
                ABOUT US
              </Link>
              <Link to="/services" className="hover:text-[#2CA49B] transition duration-300 py-2">
                SERVICES
              </Link>
              <Link to="/contact" className="hover:text-[#2CA49B] transition duration-300 py-2">
                CONTACT US
              </Link>
              <div className="flex flex-col space-y-2 pt-2">
                <Link
                  to="/signin"
                  className="bg-white text-[#2CA49B] px-4 py-2 rounded-lg font-medium hover:bg-[#2CA49B] hover:text-white transition duration-300"
                >
                  LOGIN
                </Link>
                <Link
                  to="/signup"
                  className="bg-transparent border-2 border-white px-4 py-2 rounded-lg font-medium hover:bg-white hover:text-[#2CA49B] transition duration-300"
                >
                  SIGN UP
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
