// src/components/Footer.tsx
import { Link } from 'react-router-dom';

const OPENING_HOURS = [
  { day: 'Monday',    time: '8:00 am – 7:00 pm' },
  { day: 'Tuesday',   time: '8:00 am – 7:00 pm' },
  { day: 'Wednesday', time: '8:00 am – 7:00 pm' },
  { day: 'Thursday',  time: '8:00 am – 7:00 pm' },
  { day: 'Friday',    time: '8:00 am – 7:00 pm' },
  { day: 'Saturday',  time: '8:00 am – 7:00 pm' },
  { day: 'Sunday',    time: '8:00 am – 7:00 pm' },
];

export default function Footer() {
  return (
    <footer className="border-t bg-white/95 dark:bg-slate-900/70 backdrop-blur">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Opening hours */}
          <section className="rounded-xl border bg-white dark:bg-slate-900 shadow-sm p-5">
            <h3 className="ft-title">Opening hours</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {OPENING_HOURS.map((row) => (
                <li key={row.day} className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">{row.day}</span>
                  <span className="font-medium">{row.time}</span>
                </li>
              ))}
            </ul>

            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              * Hours may vary on public holidays. Please check in-store notices.
            </p>
          </section>

          {/* Contact */}
          <section className="rounded-xl border bg-white dark:bg-slate-900 shadow-sm p-5">
            <h3 className="ft-title">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li>
                <span className="badge">Newsletter</span>
                <div className="mt-1">Get weekly specials and fresh arrivals.</div>
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-green-600" />
                09&nbsp;419&nbsp;2657
              </li>
              <li>
                <a href="mailto:hello@freshfruit.co.nz" className="hover:text-green-700 dark:hover:text-green-400">
                  hello@freshfruit.co.nz
                </a>
              </li>
              <li>
                Suite 1, 23 Ocean View Road, Northcote, Auckland 0627, New Zealand
              </li>
            </ul>

            <div className="mt-4 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border hover:bg-green-50 dark:hover:bg-slate-800"
              >
                {/* 简洁 SVG，避免额外依赖 */}
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.8V12h2.6V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 2.9h-2.4v7A10 10 0 0 0 22 12z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border hover:bg-green-50 dark:hover:bg-slate-800"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm-5 4.5A5.5 5.5 0 1 1 6.5 14 5.5 5.5 0 0 1 12 8.5ZM18 6a1 1 0 1 1-1 1 1 1 0 0 1 1-1Zm-6 3A3.5 3.5 0 1 0 9.5 14 3.5 3.5 0 0 0 12 11Z" />
                </svg>
              </a>
            </div>
          </section>

          {/* Legal */}
          <section className="rounded-xl border bg-white dark:bg-slate-900 shadow-sm p-5">
            <h3 className="ft-title">Legal</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li><Link to="#" className="hover:text-green-700 dark:hover:text-green-400">Terms & Conditions</Link></li>
              <li><Link to="#" className="hover:text-green-700 dark:hover:text-green-400">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-green-700 dark:hover:text-green-400">About Us</Link></li>
              <li><Link to="#" className="hover:text-green-700 dark:hover:text-green-400">FAQ</Link></li>
              <li className="text-xs text-slate-500 dark:text-slate-400 pt-2">
                All prices in NZD · GST No. 145-956-137
              </li>
            </ul>
          </section>
        </div>

        {/* bottom line */}
        <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} FreshFruit. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/orders" className="hover:text-green-700 dark:hover:text-green-400">Order history</Link>
            <Link to="/wheel" className="hover:text-green-700 dark:hover:text-green-400">Wheel game</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
