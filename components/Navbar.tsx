import {
  Armchair,
  Search,
  User,
  Heart,
  Shuffle,
  ShoppingBag,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  return (
    <header className="w-full border-b bg-white font-bricolage">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo chage to Adepa */}
        <div className="flex items-center gap-3">
          {/* <Armchair className="h-8 w-8 text-gray-800" strokeWidth={2} /> */}
          {/* <h1 className="text-3xl font-bold text-gray-900">Adepa'sHub</h1> */}
          <Link href="/" className="text-2xl font-bold text-slate-900">
            Adepa's <span className="text-pink-500">Hub</span>
          </Link>
        </div>

        {/* Search */}
        <div className="relative hidden w-90 md:block">
          <input
            type="text"
            placeholder="Search"
            className="w-full rounded-full border border-gray-300 py-3 pl-6 pr-12 outline-none transition focus:border-gray-500"
          />
          <Search
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
            size={20}
          />
        </div>

        {/* Navigation */}
        <nav className="hidden items-center gap-10 lg:flex">
          <a href="#" className="font-medium text-gray-800 hover:text-black">
            Home
          </a>

          <button className="flex items-center gap-1 font-medium text-gray-800 hover:text-black">
            Shop
            <ChevronDown size={16} />
          </button>

          <a href="#" className="font-medium text-gray-800 hover:text-black">
            About Us
          </a>

          <a href="#" className="font-medium text-gray-800 hover:text-black">
            Discover
          </a>

          <a href="#" className="font-medium text-gray-800 hover:text-black">
            Contact Us
          </a>
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-6 text-gray-700">
          <button>
            <User size={22} />
          </button>

          {/* <button>
            <Heart size={22} />
          </button> */}

          {/* <button>
            <Shuffle size={22} />
          </button> */}

          <button>
            <ShoppingBag size={22} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
