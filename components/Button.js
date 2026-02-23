export function Button({
  onClick,
  variant = "primary",
  className = "",
  children,
}) {
  const variantClass = () => {
    switch (variant) {
      case "primary":
        return "bg-indigo-500 text-indigo-100 hover:bg-indigo-500/50";
      case "secondary":
        return "bg-[#6366F1] text-slate-100 shadow-[0_0_30px_0px_rgba(35,40,88,0.5)] hover:bg-[#5558e3] hover:shadow-[0_0_40px_0px_rgba(35,40,88,0.7)] transition-all duration-300 active:scale-95";
      case "ghost":
        return "bg-transparent text-md text-red-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-[#5558e3]";
      case "themeBtn":
        return "bg-transparent hover:bg-slate-100  dark:hover:bg-white/10";

      default:
        return "";
    }
  };

  return (
    <button
      onClick={onClick}
      className={`py-2 px-4 rounded-md  cursor-pointer ${variantClass()} ${className}`}
    >
      {children}
    </button>
  );
}
