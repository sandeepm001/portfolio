export default function Footer({ name }) {
  return (
    <footer className="py-10 text-center border-t border-line">
      <div className="max-w-[1120px] mx-auto px-8">
        <div className="font-semibold">Designed &amp; Built by {name}</div>
        {/* <div className="text-ink-soft text-[12.5px] mt-1.5">React • Tailwind • Framer Motion</div> */}
      </div>
    </footer>
  );
}
