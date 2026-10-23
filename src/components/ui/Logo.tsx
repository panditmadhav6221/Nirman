import Image from "next/image";
import Link from "next/link";

type Props = {
  href?: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
};

export function Logo({
  href = "/",
  src,
  alt,
  width,
  height,
  className,
  priority,
}: Props) {
  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center rounded-md"
      aria-label={alt}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        unoptimized
        className={className}
      />
    </Link>
  );
}
