import { PERSONAL_DATA } from '@/constants/portfolio';

export default function Hero() {
  return (
    <div className="main-section">
      <section className="h-dvh mx-auto pt-8 md:max-w-lg lg:max-w-xl xl:max-w-2xl">
        <div className="flex flex-col gap-1 h-full items-center justify-center text-center">
          <h1 className="text-4xl text-slate-900 dark:text-background font-extrabold">
            {PERSONAL_DATA.name}
          </h1>
          <p className="text-md text-slate-700 dark:text-background tracking-tight">{PERSONAL_DATA.bio}</p>
        </div>
      </section>
    </div>
  );
}
