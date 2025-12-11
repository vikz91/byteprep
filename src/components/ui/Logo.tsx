import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeClasses = {
  sm: "text-2xl",
  md: "text-3xl",
  lg: "text-4xl",
  xl: "text-5xl",
};

export function Logo({ className, size = "lg" }: LogoProps) {
  return (
    <div className={cn("inline-block", className)}>
      <h1
        className={cn("font-bold tracking-tight relative", sizeClasses[size])}
      >
        <span className="relative inline-block">
          <span className="relative z-10 inline-block">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              byte
            </span>
            <span className="bg-gradient-to-r from-gray-500 via-gray-600 to-gray-700 dark:from-gray-300 dark:via-gray-200 dark:to-gray-100 bg-clip-text text-transparent font-semibold">
              Prep
            </span>
          </span>
          {/* Subtle underline effect */}
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-10 rounded-full" />
        </span>
      </h1>
    </div>
  );
}
