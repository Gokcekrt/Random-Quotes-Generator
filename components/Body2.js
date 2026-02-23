// align, style, element and children are PROPS
export function Body2({
  align = "left",
  style = "normal",
  element = "p",
  className = "",
  children,
}) {
  const alignClass = () => {
    switch (align) {
      case "left":
        return "text-left";
      case "center":
        return "text-center";
      case "right":
        return "text-right";
      case "justify":
        return "text-justify";
      default:
        return "";
    }
  };

  const styleClass = () => {
    switch (style) {
      case "normal":
        return "not-italic";
      case "italic":
        return "italic";
      default:
        return "";
    }
  };

  if (element === "span") {
    return (
      <span className={`${alignClass()} ${styleClass()} ${className}`}>
        {children}
      </span>
    );
  } else {
    return (
      <p className={`${alignClass()} ${styleClass()} ${className}`}>
        {children}
      </p>
    );
  }
}
