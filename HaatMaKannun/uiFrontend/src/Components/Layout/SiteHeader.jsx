import { Link, NavLink } from "react-router-dom";
import Logopic from "../../assets/image.png"
export default function SiteHeader() {
  return (
   <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
  <div className="container mx-auto flex h-16 items-center px-4">
    {/* Logo section */}
    <div className="flex items-center flex-none gap-3">
      <img src={Logopic} alt="Logo" className="h-10" />
      <div className="flex flex-col leading-tight">
        <span className="text-lg font-semibold tracking-tight text-foreground">Haat Ma Kanun</span>
      </div>
    </div>

    {/* Navigation section */}
    <nav className="flex flex-grow justify-evenly items-center ml-8">
      {[
        { to: "/", label: "Home" },
        { to: "/Lawyers", label: "Lawyers" },
        { to: "/Resources", label: "Resources" },
        { to: "/Community", label: "Community" },
        { to: "/Forum", label: "Forum" }
      ].map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/"}
          className={({ isActive }) =>
            `relative px-3 py-1 text-sm font-medium text-gray-700 transition-colors
             after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-red-500
             after:transition-all after:duration-300 hover:after:w-full ${
               isActive ? "text-red-600 after:w-full" : ""
             }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  </div>
</header>

  );
}
