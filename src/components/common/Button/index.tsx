interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button = ({ children, className = "", ...props }: ButtonProps) => {
  return (
    <button
      className={`rounded-lg bg-violet-600 px-5 py-2 text-white transition hover:bg-violet-700 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;