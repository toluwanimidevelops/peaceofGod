import { NavLink, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiHome,
  FiUser,
  FiMapPin,
  FiCalendar,
  FiHeadphones,
  FiBook,
  FiHeart,
} from "react-icons/fi";
import { LuHandHeart } from "react-icons/lu";

const mainLinks = [
  { name: "Home", link: "/", icon: <FiHome /> },
  { name: "Who We Are", link: "/about", icon: <FiUser /> },
  { name: "Expressions", link: "/location", icon: <FiMapPin /> },
  { name: "Events", link: "/event", icon: <FiCalendar /> },
];

const mediaLinks = [
  { name: "Sermons", link: "/sermon", icon: <FiHeadphones /> },
  { name: "Articles", link: "/blogs", icon: <FiBook /> },
  { name: "Testimonies", link: "/testimonies", icon: <FiHeart /> },
  { name: "Give", link: "/give", icon: <LuHandHeart /> },
];

const MenuItem = ({ item, onNavigate }) => (
  <NavLink
    to={item.link}
    end={item.link === "/"}
    onClick={onNavigate}
    className={({ isActive }) =>
      `flex items-center gap-8 px-4 py-3 border-l-4 transition-colors duration-200 ${
        isActive
          ? "border-[#c5d51a] bg-white/15"
          : "border-transparent hover:bg-white/5"
      }`
    }
  >
    {({ isActive }) => (
      <>
        <span
          className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-xl border transition-colors ${
            isActive
              ? "border-[#c5d51a]/70 bg-white/10 text-[#c5d51a]"
              : "border-transparent bg-white/10 text-white/70"
          }`}
        >
          {item.icon}
        </span>
        <span className="text-white font-primary font-semibold text-sm">
          {item.name}
        </span>
      </>
    )}
  </NavLink>
);

const MobileMenu = ({ onNavigate }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="md:hidden absolute top-full left-0 w-full flex flex-col overflow-hidden rounded-b-2xl shadow-2xl bg-linear-to-br from-[#111e6d] to-[#19669a] max-h-[calc(100dvh-6rem)]"
    >
      {/* Scrollable area */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="px-4 pt-4 pb-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c5d51a]/70 px-3 py-1.5 text-xs font-medium text-white font-secondary">
            <span className="w-2 h-2 rounded-full bg-[#c5d51a]" />
            Sunday Services. 7:00 AM, 9:00 AM &amp; 11:30 AM
          </span>
        </div>

        <nav className="flex flex-col">
          {mainLinks.map((item) => (
            <MenuItem key={item.link} item={item} onNavigate={onNavigate} />
          ))}

          <div className="mt-2 border-t border-white/15 px-4 pt-4 pb-2">
            <p className="text-xs font-medium uppercase tracking-wide text-white/60 font-secondary">
              Media &amp; Resources
            </p>
          </div>

          {mediaLinks.map((item) => (
            <MenuItem key={item.link} item={item} onNavigate={onNavigate} />
          ))}
        </nav>
      </div>

      {/* Fixed footer with buttons */}
      <div className="border-t border-white/15 p-4 flex flex-col gap-3">
        <Link
          to="/location"
          onClick={onNavigate}
          className="w-full rounded-xl bg-[#c5d51a] py-3.5 text-center text-sm font-semibold text-[#1e1e1e] font-primary"
        >
          Join Us This Sunday
        </Link>
        <Link
          to="/sermon"
          onClick={onNavigate}
          className="w-full rounded-xl border border-white/80 py-3.5 text-center text-sm font-semibold text-white font-primary"
        >
          Watch Online
        </Link>
      </div>
    </motion.div>
  );
};

export default MobileMenu;
