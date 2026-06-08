type ButtonProps = {
    children: React.ReactNode;
    onClick?: () => void;
  };
  
  export default function Button({
    children,
    onClick,
  }: ButtonProps) {
    return (
      <button
        onClick={onClick}
        className="w-full bg-white text-black p-3 rounded-lg font-semibold"
      >
        {children}
      </button>
    );
  }

    