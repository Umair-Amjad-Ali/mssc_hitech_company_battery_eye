import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? "span" : "button";
  
  const baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-800 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer duration-200";
  
  const variants = {
    default: "bg-brand-primary text-brand-white shadow-lg shadow-brand-primary/20 hover:bg-brand-grad-1",
    destructive: "bg-red-600 text-white shadow-sm hover:bg-red-500",
    outline: "border border-white/10 bg-white/[0.02] text-slate-350 hover:border-brand-primary/40 hover:bg-white/[0.05] hover:text-white",
    secondary: "bg-slate-900 text-slate-100 hover:bg-slate-800",
    ghost: "hover:bg-slate-900 hover:text-white",
    link: "text-brand-primary underline-offset-4 hover:underline"
  } as const;
  
  const sizes = {
    default: "h-9 px-4 py-2",
    sm: "h-8 rounded-md px-3 text-xs",
    lg: "h-10 rounded-lg px-6 py-2.5",
    icon: "h-9 w-9"
  } as const;
  
  const variantClass = variants[variant || "default"];
  const sizeClass = sizes[size || "default"];

  return (
    // @ts-ignore
    <Comp
      className={`${baseStyles} ${variantClass} ${sizeClass} ${className || ""}`}
      {...props}
    />
  );
}
