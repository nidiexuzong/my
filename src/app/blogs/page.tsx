import Image from "next/image";

export const metadata = {
  title: "个人简历 | 徐梓恒",
  description: "徐梓恒的个人简历。",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen px-4 py-24 sm:px-6 md:py-28">
      <div className="mx-auto w-full max-w-5xl">
        <Image
          src="/xujianli.webp"
          alt="徐梓恒个人简历"
          width={1240}
          height={1754}
          priority
          className="h-auto w-full rounded-lg shadow-xl"
          sizes="(max-width: 768px) 100vw, 1024px"
        />
      </div>
    </main>
  );
}
