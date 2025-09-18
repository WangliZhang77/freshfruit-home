// src/pages/WheelPage.tsx
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCoupons } from '../context/CouponContext';

type Segment =
  | { label: 'Try again'; type: 'none'; value: 0; color: string }
  | { label: string; type: 'percent' | 'amount'; value: number; color: string };

const SEGMENTS: Segment[] = [
  { label: 'Try again', type: 'none',    value: 0,  color: '#fee2e2' },
  { label: '5% OFF',    type: 'percent', value: 5,  color: '#fde68a' },
  { label: '$2 OFF',    type: 'amount',  value: 2,  color: '#bfdbfe' },
  { label: '10% OFF',   type: 'percent', value: 10, color: '#bbf7d0' },
  { label: 'Try again', type: 'none',    value: 0,  color: '#fbcfe8' },
  { label: '$5 OFF',    type: 'amount',  value: 5,  color: '#ddd6fe' },
];

const SEG_ANGLE = 360 / SEGMENTS.length;
const SPIN_DURATION = 4500; // ms

export default function WheelPage() {
  const { addCoupon, availableCoupons } = useCoupons();
  const [spinning, setSpinning] = useState(false);
  const [angle, setAngle] = useState(0);
  const [resultText, setResultText] = useState<string | null>(null);
  const pendingIndex = useRef<number | null>(null);

  // draw conic gradient wheel
  const gradient = useMemo(() => {
    const parts: string[] = [];
    for (let i = 0; i < SEGMENTS.length; i++) {
      const start = i * SEG_ANGLE;
      const end = (i + 1) * SEG_ANGLE;
      parts.push(`${SEGMENTS[i].color} ${start}deg ${end}deg`);
    }
    return `conic-gradient(${parts.join(',')})`;
  }, []);

  // precompute each label's polar angle (center of its sector)
  const labels = useMemo(
    () =>
      SEGMENTS.map((seg, i) => {
        const rotate = i * SEG_ANGLE + SEG_ANGLE / 2;
        return { ...seg, rotate };
      }),
    []
  );

  const generateCode = () =>
    'FF-' + Math.random().toString(36).slice(2, 8).toUpperCase();

  const spin = () => {
    if (spinning) return;
    setResultText(null);

    const idx = Math.floor(Math.random() * SEGMENTS.length);
    pendingIndex.current = idx;

    // spin 4-5 rounds then land at sector center
    const target =
      360 * (4 + Math.floor(Math.random() * 2)) +
      (360 - (idx * SEG_ANGLE + SEG_ANGLE / 2));

    setSpinning(true);
    setAngle((prev) => prev + target);

    setTimeout(() => {
      setSpinning(false);
      const seg = SEGMENTS[pendingIndex.current!];

      if (seg.type === 'none') {
        setResultText('Oh no! Try again next time 🍀');
      } else {
        const code = generateCode();
        const expiresAt = new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString();
        addCoupon({
          id: code,
          code,
          discountType: seg.type,
          value: seg.value,
          createdAt: new Date().toISOString(),
          expiresAt,
          used: false,
        });
        setResultText(
          seg.type === 'percent'
            ? `Congrats! You won ${seg.value}% OFF 🎉  Code: ${code}`
            : `Congrats! You won $${seg.value} OFF 🎉  Code: ${code}`
        );
      }
    }, SPIN_DURATION + 80);
  };

  return (
    <div className="max-w-screen-md mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Spin & Win</h1>

      {resultText && (
        <div className="rounded-lg border bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800 px-4 py-3 text-green-800 dark:text-green-200">
          {resultText}
        </div>
      )}

      {/* wheel wrapper */}
      <div className="relative mx-auto w-72 h-72 sm:w-96 sm:h-96">
        {/* pointer */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-3 z-20">
          <div className="w-0 h-0 border-l-8 border-r-8 border-b-[18px] border-l-transparent border-r-transparent border-b-red-500" />
        </div>

        {/* colored disk */}
        <div
          className="w-full h-full rounded-full shadow-lg will-change-transform"
          style={{
            background: gradient,
            transform: `rotate(${angle}deg)`,
            transition: spinning
              ? `transform ${SPIN_DURATION}ms cubic-bezier(.2,.8,.2,1)`
              : 'none',
          }}
        />

        {/* labels container — rotate WITH the wheel */}
        <div
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{
            transform: `rotate(${angle}deg)`,
            transition: spinning
              ? `transform ${SPIN_DURATION}ms cubic-bezier(.2,.8,.2,1)`
              : 'none',
          }}
        >
          {labels.map((seg, i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 text-xs sm:text-sm font-medium"
              style={{
                transform: `rotate(${seg.rotate}deg) translate(-50%, -120px)`,
                transformOrigin: '0 0',
              }}
            >
              {/* keep text upright: counter-rotate by (angle + seg.rotate) */}
              <div
                className="px-1.5 py-0.5 rounded bg-black/30 text-white"
                style={{ transform: `rotate(-${angle + seg.rotate}deg)` }}
              >
                {seg.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={spin}
          disabled={spinning}
          className="bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white px-4 py-2 rounded"
        >
          {spinning ? 'Spinning…' : 'Spin'}
        </button>

        <Link
          to="/cart"
          className="bg-slate-200 dark:bg-slate-700 hover:opacity-90 text-slate-900 dark:text-slate-100 px-4 py-2 rounded"
        >
          Go to Cart
        </Link>
      </div>

      {/* coupon list */}
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Your available coupons</h2>
        <ul className="space-y-2">
          {availableCoupons().length === 0 && (
            <li className="text-slate-500">No coupons yet. Spin the wheel!</li>
          )}
          {availableCoupons().map((c) => (
            <li
              key={c.code}
              className="flex items-center justify-between rounded border p-2 text-sm bg-white dark:bg-slate-800"
            >
              <div className="space-x-2">
                <span className="font-medium">{c.code}</span>
                <span className="text-slate-500">
                  {c.discountType === 'percent' ? `${c.value}% OFF` : `$${c.value} OFF`}
                </span>
              </div>
              <span className="text-slate-500">
                Exp:{' '}
                {new Date(c.expiresAt).toLocaleDateString('en-NZ', {
                  year: 'numeric',
                  month: 'short',
                  day: '2-digit',
                })}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
