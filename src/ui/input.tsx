import type { ChangeEvent, InputHTMLAttributes } from "react";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export function Input({
  value,
  onChange,
  placeholder = "Digite aqui...",
  className = "",
  type = "text",
  ...props
}: InputProps) {
  return (
    <input
      {...props}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={\`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-60 \${className}\`}
    />
  );
}
