interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = ({ className = "", ...props }: InputProps) => {
  return (
    <input
      className={`w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-white outline-none focus:border-violet-500 ${className}`}
      {...props}
    />
  );
};

export default Input;