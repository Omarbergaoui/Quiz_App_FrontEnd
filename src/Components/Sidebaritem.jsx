import { useContext, useRef } from "react";
import { SidebarContext } from "./Sidebar";

export default function SidebarItem({
  icon,
  text,
  type = "button",
  onClick,
  value,
  onChange,
}) {
  const { expanded, isMobileOpen, setExpanded } = useContext(SidebarContext);
  const inputRef = useRef(null);

  const handleExpandAndFocus = () => {
    if (!expanded) setExpanded(true);
    inputRef.current?.focus();
  };
  if (type === "search") {
  return (
    <li
      role="search"
      className={`relative py-3 px-3 my-2 flex items-center cursor-pointer group ${
        expanded ? "" : "hover:bg-indigo-50 rounded-md"
      }`}
      onClick={handleExpandAndFocus}
    >
      {icon && (
        <div className="w-6 h-6 flex items-center justify-center">{icon}</div>
      )}
      <div
        className={`ml-2 flex-1 overflow-hidden transition-all duration-300 ${
          expanded || isMobileOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
        }`}
      >
        <input
          ref={inputRef}
          type="text"
          placeholder={text}
          value={value}
          onChange={onChange}
          onClick={(e) => e.stopPropagation()}
          className="w-full h-8 text-sm bg-transparent focus:ring-0 outline-none"
        />
      </div>
      {!expanded && (
        <div className="absolute left-full top-1/2 -translate-y-1/2 rounded-md px-2 py-1 ml-3 bg-black text-white text-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible whitespace-nowrap transition">
          {text}
        </div>
      )}
    </li>
  );
}

  return (
    <li
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick?.(e);
      }}
      className="relative flex items-center py-3 px-3 my-2 font-medium rounded-md cursor-pointer group hover:bg-indigo-50 text-black"
    >
      <div className="w-6 h-6 flex items-center justify-center">{icon}</div>

      <span
        className={`ml-3 whitespace-nowrap overflow-hidden transition-all duration-300 ${
          expanded || isMobileOpen ? "w-auto opacity-100" : "w-0 opacity-0"
        }`}
      >
        {text}
      </span>
      {!expanded && (
        <div className="absolute left-full top-1/2 -translate-y-1/2 rounded-md px-2 py-1 ml-3 bg-black text-white text-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible whitespace-nowrap transition">
          {text}
        </div>
      )}
    </li>
  );
}
