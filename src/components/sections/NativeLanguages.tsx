import { LANGUAGES } from "@/lib/data";
import { cn } from "@/lib/utils";

/** The teaching languages written in their own scripts, the site's signature visual. */
export default function NativeLanguages({
  tone = "dark",
  size = "md",
  className,
}: {
  tone?: "dark" | "light";
  size?: "md" | "lg";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <ul className={cn("flex flex-col", className)} aria-label="Jazyky výuky">
      {LANGUAGES.map((lang) => (
        <li
          key={lang.code}
          className={cn(
            "flex items-baseline justify-between gap-4 border-b last:border-b-0",
            size === "lg" ? "py-4" : "py-2.5",
            dark ? "border-white/10" : "border-[#d1fae5]"
          )}
        >
          <span
            lang={lang.code}
            dir={lang.dir}
            className={cn(
              "font-semibold leading-tight",
              size === "lg" ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[1.75rem]",
              dark ? "text-white" : "text-[#111827]"
            )}
          >
            {lang.native}
          </span>
          <span className={cn("text-sm", dark ? "text-[#a7f3d0]" : "text-[#047857]")}>
            {lang.name}
          </span>
        </li>
      ))}
    </ul>
  );
}
