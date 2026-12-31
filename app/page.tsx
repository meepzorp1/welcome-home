export default function Home() {
  const contact =
    "mailto:eyorktm@gmail.com?subject=Welcome%20Home%20%E2%80%93%20Meet%20and%20Greet";
  return (
    <div
      id="wrapper"
      className="mx-auto max-w-[1600px] bg-home-cream text-home-forest font-home-serif"
    >
      <header className="flex items-center justify-between gap-[15px] px-[5%] py-[14px] min-[701px]:px-[6%] min-[701px]:py-[18px]">
        <div
          id="header_logo"
          className="flex items-center gap-3 text-[23px] font-bold tracking-[-1px] min-[701px]:text-[28px]"
        >
          <img
            src="/cabin-logo.png"
            alt=""
            className="w-[52px] mix-blend-multiply min-[701px]:w-[76px]"
          />
          <h2 className="whitespace-nowrap">Welcome Home</h2>
        </div>
        <div
          id="header_caption"
          className="hidden min-[701px]:block text-right font-home-sans text-[9px] font-semibold uppercase tracking-[1px] min-[701px]:text-[11px] min-[701px]:tracking-[2px]"
        >
          Serving the San Lorenzo Valley
        </div>
      </header>
      <main>
        <section className="grid items-center bg-home-forest text-home-ivory min-[701px]:min-h-[570px] min-[701px]:grid-cols-2">
          <div className="order-2 min-[701px]:order-1 max-w-[760px] px-[6%] py-8 min-[701px]:p-[clamp(28px,6vw,90px)]">
            <div
              id="label"
              className="font-home-sans text-[11px] font-semibold uppercase leading-[1.5] tracking-[2px]"
            >
              Rooted in the Santa Cruz Mountains
            </div>
            <h1 className="my-5.5 text-[clamp(48px,5vw,90px)] font-normal leading-[.98] tracking-[-.045em]">
              Welome home
              <span className="block ml-[.5em] text-[0.8em]! tracking-[1px] italic text-home-accent">
                We’ve got it.
              </span>
            </h1>
            <p className="max-w-[550px] text-[clamp(18px,2vw,23px)] leading-[1.55]">
              Home-cooked food, chores off your list, four hours of help,
              tailored to your home.
            </p>
            <a
              id="greet"
              href={contact}
              className="mt-[30px] inline-block rounded-lg bg-home-accent px-9 py-[15px] font-home-sans text-[15px] font-semibold tracking-[.03em] text-home-forest"
            >
              Meet and Greet →
            </a>
          </div>
          <div
            role="img"
            aria-label="Sunlit cabin dining room"
            className="order-1 min-[701px]:order-2 h-[250px] border-0 min-[701px]:border-[16px] border-home-forest bg-cover bg-center min-[701px]:h-full min-[701px]:min-h-[400px]"
            style={{ backgroundImage: "url('/cabin-window.png')" }}
          />
        </section>
      </main>
      <footer className="flex flex-wrap justify-between gap-4 px-[6%] py-[22px] font-home-sans text-[13px] leading-[1.5] text-home-muted">
        <span>Locally owned &amp; operated by Emily York</span>
        <a href={contact} className="underline">
          Get in touch
        </a>
      </footer>
    </div>
  );
}
