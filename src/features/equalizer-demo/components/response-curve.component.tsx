import { CurveShape, yOf } from "./curve-shape.component";

const WIDTH = 1000;
const HEIGHT = 300;
const FREQUENCY_MARKS = [
  { hz: 50, label: "50" },
  { hz: 100, label: "100" },
  { hz: 200, label: "200" },
  { hz: 500, label: "500" },
  { hz: 1000, label: "1k" },
  { hz: 2000, label: "2k" },
  { hz: 5000, label: "5k" },
  { hz: 10_000, label: "10k" },
];
const LEVEL_MARKS = [12, 0, -12];

const xOf = (hz: number) => Math.log10(hz / 20) / 3;

/** O desenho da curva. `levels` são as alturas em dB, de 20 Hz a 20 kHz na escala do ouvido. */
export function ResponseCurve({ levels, label }: { levels: readonly number[]; label: string }) {
  return (
    <figure aria-label={label} className="bg-card rounded-overlay relative h-52 overflow-hidden border sm:h-72">
      <CurveShape levels={levels} height={HEIGHT} areaBottom={HEIGHT / 2} areaFill="even">
        <g stroke="var(--grid)" vectorEffect="non-scaling-stroke">
          {FREQUENCY_MARKS.map(({ hz }) => (
            <path key={hz} d={`M${xOf(hz) * WIDTH} 0V${HEIGHT}`} vectorEffect="non-scaling-stroke" />
          ))}
          {LEVEL_MARKS.map((db) => (
            <path key={db} d={`M0 ${yOf(db) * HEIGHT}H${WIDTH}`} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      </CurveShape>
      <div aria-hidden className="text-muted-foreground text-xs">
        {LEVEL_MARKS.map((db) => (
          <span key={db} className="absolute left-2 -translate-y-full pb-0.5" style={{ top: `${yOf(db) * 100}%` }}>
            {db > 0 ? `+${db}` : db < 0 ? `−${-db}` : 0} dB
          </span>
        ))}
        {FREQUENCY_MARKS.map(({ hz, label: text }) => (
          <span key={hz} className="absolute bottom-1.5 pl-1.5" style={{ left: `${xOf(hz) * 100}%` }}>
            {text}
          </span>
        ))}
      </div>
    </figure>
  );
}
