import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

interface HoverArrowProps {
  size?: number;
  className?: string;
}

export function HoverArrow({ size = 16, className = "" }: HoverArrowProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <ChevronRightIcon
        sx={{ fontSize: size + 2 }}
        className="absolute transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-0"
      />
      <ArrowForwardIcon
        sx={{ fontSize: size - 1 }}
        className="absolute -translate-x-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
      />
    </span>
  );
}
