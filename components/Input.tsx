export type InputProps = {
    type?: string;
    placeholder: string;
    value?: string;
    readOnly?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  };
  
  export default function Input({
    type = "text",
    placeholder,
    value,
    readOnly,
    onChange,
  }: InputProps) {
    return (
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        readOnly={readOnly}
        onChange={onChange}
        className="w-full border p-3 rounded-lg"
      />
    );
  }