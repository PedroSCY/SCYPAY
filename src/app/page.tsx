import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center bg-white dark:bg-black">
        <Image
          className="invert dark:invert-0"
          src="/scy.svg"
          alt="Next.js logo"
          width={400}
          height={400}
          priority
        />
      </main>
    </div>
  );
}
