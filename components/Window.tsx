import Tabs, { TitlePath } from "./Tabs";

export default function Window({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[80rem] flex-col sm:w-[92%] sm:py-10 lg:w-[80%] 2xl:w-[70%]">
      <div className="flex flex-1 flex-col bg-window sm:rounded-xl sm:border sm:border-line sm:shadow-2xl sm:shadow-black/10">
        <header className="sticky top-0 z-10 border-b border-line bg-bar sm:rounded-t-xl">
          <div className="grid grid-cols-[3.5rem_1fr_3.5rem] items-center px-4 pt-3">
            <div className="flex gap-2" aria-hidden="true">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
            </div>
            <p className="truncate text-center text-xs text-dim">
              <TitlePath />
            </p>
          </div>
          <Tabs />
        </header>
        <main className="min-w-0 flex-1 px-[5%] py-[clamp(1.5rem,6vw,3rem)]">
          {children}
        </main>
      </div>
    </div>
  );
}
