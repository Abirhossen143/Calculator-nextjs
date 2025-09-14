import Image from "next/image";
import Usefun from "./useFanction/page";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-4xl font-bold mb-10">Calulator</h1>
      <Usefun />
    </main>
  );
}
