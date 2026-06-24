import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-900">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-slate-400">
            Minőségi, ellenőrzött használt autók Kecskeméten. Több mint
            tapasztalat — bizalom és átláthatóság minden vásárlásnál.
          </p>
          <div className="flex items-center gap-1.5 text-sm text-slate-300">
            <span className="text-gold">★ 4,5</span>
            <span className="text-slate-500">(23 értékelés a Google-on)</span>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
            Oldalak
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><Link href="/" className="hover:text-gold">Főoldal</Link></li>
            <li><Link href="/autok" className="hover:text-gold">Kínálatunk</Link></li>
            <li><Link href="/kapcsolat" className="hover:text-gold">Kapcsolat</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
            Elérhetőség
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>📍 6000 Kecskemét</li>
            <li>
              📞 <a href="tel:+36209272275" className="hover:text-gold">06 20 927 2275</a>
            </li>
            <li>🕗 H–P: 8:00–17:00, Szo: 8:00–12:00</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Jaman-car Kft. — Minden jog fenntartva.</p>
          <p className="flex items-center gap-3">
            <span>Demó weboldal · bemutató céllal készült</span>
            <Link href="/admin" className="text-slate-600 hover:text-gold">Admin</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
