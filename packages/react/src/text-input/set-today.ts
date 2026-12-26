import { vi } from "vitest";

/** For tests: `new Date()` is this day, and the clock that tests wait with still runs. */
export function setToday(...today: [year: number, month: number, day: number]) {
  const RealDate = Date;
  vi.stubGlobal(
    "Date",
    class extends RealDate {
      constructor(...args: []) {
        super(...(args.length ? args : (today as unknown as [])));
      }
    },
  );
}
