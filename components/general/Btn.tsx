type BtnProps = {
  type: "button" | "submit" | "reset" | undefined;
  disabled: boolean;
  children: React.ReactNode;
};

export default function Btn({
  type = "button",
  disabled = false,
  children,
}: BtnProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`
        bg-textDark
        rounded-full
        w-65 h-11
        text-backgroundLight
        font-semibold text-lg
        transition-all
        ${
          disabled
            ? "opacity-70 cursor-not-allowed"
            : "cursor-pointer hover:scale-95"
        }
      `}
    >
      {children}
    </button>
  );
}
