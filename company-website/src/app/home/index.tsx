import Image from "next/image";
import { home } from "./data";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center px-6 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
          AIOM Group
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          {home.title}
        </h1>
        <section className="mt-20" aria-labelledby="services-heading">
          <h2 id="services-heading" className="text-2xl font-semibold">
            What we do
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {home.services.map((service) => (
              <li
                key={service.title}
                className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-5"
              >
                <Image
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icons/${service.icon}`}
                  alt=""
                  width={48}
                  height={48}
                />
                <h3 className="font-medium">{service.title}</h3>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
