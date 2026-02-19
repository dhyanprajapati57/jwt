import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const Input = ({
  type = "text",
  placeholder,
  value,
  onChange,
  required,
  isPassword = false,

  // React Hook Form 
  register,
  name,
  errors,
  validation,
}) => {
  const [show, setShow] = useState(false);

  return (
    <div className="input-wrapper">
      <input
        type={isPassword ? (show ? "text" : "password") : type}
        placeholder={placeholder}
        className={`input-field ${errors?.[name] ? "error-input" : ""}`}
        
      
        {...(register && name ? register(name, validation) : {})}

        value={value}
        onChange={onChange}
        required={required}
      />

      {isPassword && (
        <span
          className="eye-icon"
          onClick={() => setShow((prev) => !prev)}
        >
          {show ? <EyeOff size={20} /> : <Eye size={20} />}
        </span>
      )}

      {errors?.[name] && (
        <p className="error-text">{errors[name]?.message}</p>
      )}
    </div>
  );
};

export default Input;



