export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/[0.06] py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/25 text-xs">
          © {new Date().getFullYear()} Alechenu Iyoko. All rights reserved.
        </p>
        <p className="text-white/15 text-xs">Omni Intelligence</p>
      </div>
    </footer>
  );
}
