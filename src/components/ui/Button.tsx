import Link from "next/link";

import type {
  ReactNode,
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
} from "react";

import {
  ArrowUpRight,
  Loader2,
} from "lucide-react";

import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "outline"
  | "burgundy"
  | "ghost";

type ButtonSize =
  | "sm"
  | "md"
  | "lg";

interface SharedButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  showArrow?: boolean;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
}

type NativeButtonProps =
  SharedButtonProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof SharedButtonProps
  > & {
    href?: never;
  };

type LinkButtonProps =
  SharedButtonProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof SharedButtonProps | "href"
  > & {
    href: string;
  };

type ButtonProps =
  | NativeButtonProps
  | LinkButtonProps;

export default function Button(
  props: ButtonProps
) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    showArrow = false,
    fullWidth = false,
    loading = false,
    disabled = false,
    ...rest
  } = props;

  const isDisabled = disabled || loading;

  const styles = cn(
    "rw-button",
    `rw-button-${variant}`,
    `rw-button-${size}`,
    fullWidth && "rw-button-full",
    isDisabled && "rw-button-disabled",
    className
  );

  const content = (
    <>
      <span>{children}</span>

      {loading ? (
        <Loader2
          size={19}
          className="rw-button-spinner"
          aria-hidden="true"
        />
      ) : showArrow ? (
        <ArrowUpRight
          size={19}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (
    "href" in rest &&
    typeof rest.href === "string"
  ) {
    const {
      href,
      target,
      rel,
      ...linkProps
    } = rest as Omit<
      LinkButtonProps,
      keyof SharedButtonProps
    >;

    if (isDisabled) {
      return (
        <span
          className={styles}
          role="link"
          aria-disabled="true"
        >
          {content}
        </span>
      );
    }

    const isExternal =
      /^(https?:\/\/|\/\/|mailto:|tel:)/i.test(
        href
      );

    const safeRel =
      target === "_blank"
        ? rel || "noopener noreferrer"
        : rel;

    if (isExternal) {
      return (
        <a
          {...linkProps}
          href={href}
          target={target}
          rel={safeRel}
          className={styles}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        {...linkProps}
        href={href}
        target={target}
        rel={safeRel}
        className={styles}
      >
        {content}
      </Link>
    );
  }

  const {
    type = "button",
    ...buttonProps
  } = rest as Omit<
    NativeButtonProps,
    keyof SharedButtonProps
  >;

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={isDisabled}
      aria-busy={loading}
      className={styles}
    >
      {content}
    </button>
  );
}