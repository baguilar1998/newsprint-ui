import { Children, type ComponentProps, type ReactNode } from "react";

export interface BylineProps extends ComponentProps<"div"> {
  /** One name, or a list of them. Each can be a link. A fragment counts as one name. */
  authors?: ReactNode | ReactNode[];
  /** The date, as words or a time element. */
  date?: ReactNode;
  /** The word before the names. It can be empty. */
  byText?: string;
  /** The word before the last of several names. If it is empty, a comma takes its place. */
  andText?: string;
  /** One Avatar, or a list of them, to show beside the names. */
  avatars?: ReactNode;
}

export function Byline({
  authors,
  date,
  byText = "By",
  andText = "and",
  avatars,
  className,
  children,
  ...props
}: BylineProps) {
  const names = Children.toArray(authors).filter(Boolean);
  const beforeLast = andText ? ` ${andText} ` : ", ";
  const pictures = Children.toArray(avatars);
  const lines = (
    <>
      {names.length > 0 && (
        <p className="np-byline-authors">
          {byText && `${byText} `}
          {names.flatMap((name, index) => {
            if (index === 0) return name;
            return [index === names.length - 1 ? beforeLast : ", ", name];
          })}
        </p>
      )}
      {date && <p className="np-byline-date">{date}</p>}
      {children}
    </>
  );
  return (
    <div
      {...props}
      className={["np-byline", pictures.length > 0 && "np-byline-with-avatars", className].filter(Boolean).join(" ")}
    >
      {pictures.length > 0 ? (
        <>
          <div className="np-byline-avatars">{pictures}</div>
          <div className="np-byline-lines">{lines}</div>
        </>
      ) : (
        lines
      )}
    </div>
  );
}
