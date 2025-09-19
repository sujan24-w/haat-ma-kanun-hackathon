import { Link, NavLink } from "react-router-dom";
import Logopic from "../../assets/image.png"
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link to="/" className="flex items-center gap-3">

          <img src={Logopic} alt="" className="h-10" />

          <div className="flex flex-col leading-tight">
            <span className="text-lg font-semibold tracking-tight text-foreground">Haat Ma Kanun</span>
          </div>
        </Link>
        <nav className="flex items-center gap-1 rounded-full border bg-white px-2 py-1 shadow-sm">
          {[
            { to: "/", label: "Home" },
            { to: "/Lawyers", label: "Lawyers" },
            { to: "/Resources", label: "Resources" },
            { to: "/Community", label: "Community" }
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-1 text-sm font-medium transition-colors hover:bg-primary/10 ${isActive ? "bg-primary text-primary-foreground hover:bg-primary/90" : "text-foreground/80"
                }`
              }
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
