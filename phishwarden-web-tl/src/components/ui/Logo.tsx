import Link from "next/link";

interface LogoProps {
  href?: string;
  className?: string;
  textColor?: string;
}

export const Logo = ({
  href = "/",
  className = "",
  textColor = "text-white",
}: LogoProps) => {
  const content = (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo.svg"
        alt="PhishWarden"
        className="h-10 w-10 rounded-xl object-cover shadow-sm transition-transform group-hover:scale-105"
      />
      <span className={`text-xl font-bold tracking-tight transition-opacity group-hover:opacity-90 ${textColor}`}>
        PhishWarden
      </span>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="inline-flex items-center group cursor-pointer"
        title="Volver a la página principal"
      >
        {content}
      </Link>
    );
  }

  return content;
};
