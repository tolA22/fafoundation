export interface IImageLink {
  img: string;
  href: string;
  alt?: string;
  scale?: boolean;
}

export default function ImageLink({ img, href, alt, scale }: IImageLink) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        className={`opacity-40 cursor-not-allowed ${scale ? "scale-75" : ""}`}
      >
        <img src={img} alt={alt ?? ""} />
      </span>
    );
  }

  return (
    <a href={href} className={` ${scale ? "scale-75" : ""}`}>
      <img src={img} alt={alt ?? ""} />
    </a>
  );
}
