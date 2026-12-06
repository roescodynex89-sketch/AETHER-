import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "icon" | "with-icon";

interface BaseButtonProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

interface LinkButtonProps extends BaseButtonProps {
  href: string;
  ariaLabel?: string;
}

interface NativeButtonProps
  extends BaseButtonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-primary-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:pointer-events-none cursor-pointer",
  "with-icon":
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-primary-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:pointer-events-none cursor-pointer",
  secondary:
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-surface-card/90 text-on-surface border border-border-subtle font-body text-label-lg transition-colors duration-state-change ease-state-change hover:border-primary hover:bg-primary-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:pointer-events-none cursor-pointer",
  icon: "inline-flex items-center justify-center w-10 h-10 rounded bg-surface-card text-on-surface border border-border-subtle transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:pointer-events-none cursor-pointer",
};

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const combinedClass =
    `${VARIANT_CLASSES[variant]} ${props.className ?? ""}`.trim();

  if (props.href !== undefined) {
    return (
      <Link
        href={props.href}
        aria-label={props.ariaLabel}
        className={combinedClass}
      >
        {props.children}
      </Link>
    );
  }

  const {
    variant: _variant,
    className: _className,
    children,
    type = "button",
    ...rest
  } = props;
  void _variant;
  void _className;

  return (
    <button type={type} className={combinedClass} {...rest}>
      {children}
    </button>
  );
}
