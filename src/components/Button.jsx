export function Button({ children, className, ...props }) {
  return (
    <button className={`py-2 px-3 w-36 h-10 border-none rounded-md cursor-pointer text-center transition-colors duration-200 ease-in-out items-center justify-center ${className || ''}`} {...props}>
      {children}
    </button>
  );
}

export function SubmitButton({ className, ...props }) {
  return (
    <Button className={`bg-purple-600 hover:bg-blue-700 text-white ${className || ''}`} type="submit" {...props}>
      Submit
    </Button>
  );
}

export function ResetButton({ className, ...props }) {
  return (
    <Button className={`bg-red-600 hover:bg-red-700 text-white ${className || ''}`} type="reset" {...props}>
      Reset
    </Button>
  );
}
