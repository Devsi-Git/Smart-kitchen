import ClientBridge from "./ClientBridge";

export default function Main() {
  return (
    <main className=" gap-7 flex-col items-center justify-center flex  h-screen mt-25">
      <h2 className="text-3xl font-extrabold mb-10">
        با چیزایـی که داری یه غذای معرکه بساز !
      </h2>
      <ClientBridge />
    </main>
  );
}
