/** Time-of-day greeting with today's date, shown atop the landing page. */
export function greetingFor(hour: number): string {
  if (hour < 5) return "Burning the midnight oil";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function GreetingBanner({ now = new Date() }: { now?: Date }) {
  const date = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return (
    <div className="greeting-banner">
      <span className="greeting-flame" aria-hidden="true">🔥</span>
      <div>
        <p className="greeting-text">{greetingFor(now.getHours())}</p>
        <p className="greeting-date">{date}</p>
      </div>
    </div>
  );
}
