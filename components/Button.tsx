type ButtonProps = {
    children: React.ReactNode;
  };
  
  export default function Button({ children }: ButtonProps) {
    return (
      <button className="w-full bg-white text-black p-3 rounded-lg font-semibold">
        {children}
      </button>
    );
  }