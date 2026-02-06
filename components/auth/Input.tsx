export default function Input({
  type,
  name,
  placeholder,
  icon1,
  icon2,
}: {
  type: string;
  name: string;
  icon1: React.ReactNode | null;
  icon2: React.ReactNode | null;
  placeholder: string;
}) {
  return (
    <div className="bg-backgroundLight py-2 px-3 border-textLight rounded-full w-85 h-11 flex gap-2 border items-center ">
      {icon2}
      <input
        className=" w-full text-lg placeholder:text-base placeholder:font-semibold focus:outline-0  text-textDark placeholder:text-[#bdbdbd]"
        type={type}
        name={name}
        placeholder={placeholder}
      />
      {icon1}
    </div>
  );
}
