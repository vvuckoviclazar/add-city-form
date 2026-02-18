function Input({ type = "", className = "", onInput, value, ...props }) {
  return (
    <input
      value={value}
      type={type}
      className={`form-control mb-3  fs-5 ${className}`}
      onInput={onInput}
      {...props}
    />
  );
}

export default Input;
