import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export function HoverArrow() {
  return (
    <span
      className="relative z-10 inline-flex h-[16px] w-[16px] shrink-0 items-center justify-center"
      aria-hidden="true"
    >
      <ChevronRightIcon
        sx={{ fontSize: 18 }}
        className="absolute transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-0"
      />
      <ArrowForwardIcon
        sx={{ fontSize: 15 }}
        className="absolute -translate-x-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
      />
    </span>
  );
}
