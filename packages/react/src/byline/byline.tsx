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
}

export function Byline({ authors, date, byText = "By", andText = "and", className, children, ...props }: BylineProps) {
  const names = Children.toArray(authors).filter(Boolean);
  const beforeLast = andText ? ` ${andText} ` : ", ";
  return (
    <div {...props} className={["np-byline", className].filter(Boolean).join(" ")}>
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
    </div>
  );
}
