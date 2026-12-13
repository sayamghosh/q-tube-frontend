import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

export type ButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "ghost-light";

export type ButtonSize =
  | "default"
  | "sm"
  | "lg"
  | "icon"
  | "icon-round"
  | "icon-lg";

const BASE_CLASSES =
  "text-trim inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap font-medium transition-[transform,filter,background-color,border-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1652eb] disabled:pointer-events-none disabled:opacity-50 active:translate-y-[0.5px]";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  default:
    "rounded-[11px] border border-[#1248cf] bg-gradient-to-b from-[#3d82ff] via-[#266ef6] to-[#1557e8] text-white [text-shadow:0_1px_0.5px_rgba(10,35,110,0.3)] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.42),inset_0_-1px_1px_rgba(10,45,140,0.3),0_1px_2px_rgba(11,18,32,0.14)] hover:brightness-105 active:brightness-95",
  secondary:
    "rounded-[11px] border border-slate-200/90 bg-gradient-to-b from-white to-[#f3f5f9] text-[#0b1220] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(11,18,32,0.06)] hover:from-[#fafbfd] hover:to-[#ebeff5]",
  outline:
    "rounded-[11px] border border-slate-200 bg-white text-[#0b1220] shadow-[0_1px_2px_rgba(11,18,32,0.04)] hover:border-slate-300 hover:bg-slate-50",
  ghost:
    "rounded-[11px] bg-transparent text-slate-600 hover:bg-slate-100 hover:text-[#0b1220]",
  "ghost-light":
    "rounded-[11px] bg-transparent text-white/95 hover:bg-white/10 hover:text-white focus-visible:outline-white",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  default: "h-[34px] px-3.5 text-[0.8125rem]",
  sm: "h-7 px-2.5 text-xs",
  lg: "h-9 w-full px-4 text-sm",
  icon: "h-[34px] w-[34px] p-0",
  "icon-round": "h-10 w-10 rounded-full p-0",
  "icon-lg":
    "h-13 w-13 rounded-full p-0 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.42),0_10px_25px_-5px_rgba(22,82,235,0.45)]",
};

export function buttonVariants({
  variant = "default",
  size = "default",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return [
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: never;
  };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  variant = "default",
  size = "default",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = buttonVariants({ variant, size, className });

  if ("href" in props && typeof props.href === "string") {
    const { href, ...linkProps } = props;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as Omit<ButtonAsButton, keyof CommonProps>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
