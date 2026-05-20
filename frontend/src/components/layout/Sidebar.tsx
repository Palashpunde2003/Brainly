import { Link } from "@tanstack/react-router";
import { Brain, HomeIcon, BookText, Tag, ClipboardType, Settings, History } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const navItems = [
  { to: "/dashboard", icon: HomeIcon, label: "Dashboard", exact: true },
  { to: "/dashboard/content", icon: BookText, label: "All Content", exact: false },
  // { to: "/dashboard/tags", icon: Tag, label: "Tags", exact: false },
  // { to: "/dashboard/type", icon: ClipboardType, label: "Types", exact: false },
  { to: "/dashboard/chat-history", icon: History, label: "Chat History", exact: false },
];

export default function Sidebar() {

  const { userData } = useAuth();
  console.log(userData);
  if(!userData){
    return null;
  } else {
    console.log(userData.username);
  }

  return (
    <div
      className="flex flex-col h-screen w-64 bg-white border-r-2 border-black"
      style={{
        backgroundImage: `radial-gradient(circle, #00000008 1px, transparent 1px)`,
        backgroundSize: "18px 18px",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b-2 border-black">
        <div className="p-1.5 border-2 border-black bg-black text-white rounded-sm">
          <Brain className="size-4.5" />
        </div>
        <span
          className="text-2xl font-black tracking-tight text-black uppercase"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif", letterSpacing: "-0.03em" }}
        >
          Brainly
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6 flex flex-col gap-1">
        {navItems.map(({ to, icon: Icon, label, exact }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact }}
            className="group flex items-center gap-3 px-3 py-2.5 border border-transparent
              text-black transition-all duration-150
              hover:border-black hover:bg-black hover:text-white"
            activeProps={{ className: "!border-black !bg-black !text-white" }}
          >
            <Icon
              className="size-4 flex-shrink-0 transition-transform duration-150 group-hover:scale-110"
              strokeWidth={1.75}
            />
            <span
              className="text-sm font-semibold tracking-wide uppercase"
              style={{ fontFamily: "'Georgia', serif", letterSpacing: "0.06em" }}
            >
              {label}
            </span>
          </Link>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="px-4 pb-5 flex flex-col gap-2 border-t-2 border-black pt-4">
        <Link
          to="/dashboard/settings"
          className="group flex items-center gap-3 px-3 py-2.5 border border-transparent
            text-black transition-all duration-150
            hover:border-black hover:bg-black hover:text-white"
          activeProps={{ className: "!border-black !bg-black !text-white" }}
        >
          <Settings className="size-4 flex-shrink-0" strokeWidth={1.75} />
          <span
            className="text-sm font-semibold uppercase tracking-wide"
            style={{ fontFamily: "'Georgia', serif", letterSpacing: "0.06em" }}
          >
            Settings
          </span>
        </Link>

        {/* User card */}
        <div
          className="flex items-center gap-3 px-3 py-3 border-2 border-black mt-1"
          style={{ background: "repeating-linear-gradient(45deg, transparent, transparent 3px, #00000008 3px, #00000008 6px)" }}
        >
          <div className="relative flex-shrink-0">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZQSnQBlEfQXhh5nERzSl9ZNgBpeC8aM6W4w&s"
              className="size-9 rounded-full border-2 border-black object-cover"
              alt="User avatar"
            />
            {/* Online dot */}
            <span className="absolute bottom-0 right-0 size-2.5 bg-black border-2 border-white rounded-full" />
          </div>
          <div className="flex flex-col min-w-0">
            <span
              className="text-sm font-bold text-black truncate"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              {userData.username}
            </span>
            <span
              className="text-xs text-black/60 font-medium uppercase tracking-widest"
              style={{ fontFamily: "monospace", letterSpacing: "0.1em" }}
            >
              Pro Plan
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}