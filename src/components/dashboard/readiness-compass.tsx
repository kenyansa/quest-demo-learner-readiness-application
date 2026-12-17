import type { SkillFit } from '@/lib/goal-fit';
import { cn } from '@/utils/utils';

const RADIUS = 100;
const VIEW = RADIUS + 8;

// Quadrants follow reading order, so they line up with the labels around the chart.
const quadrants = [
  { x: -1, y: -1 },
  { x: 1, y: -1 },
  { x: -1, y: 1 },
  { x: 1, y: 1 },
] as const;

type Quadrant = (typeof quadrants)[number];

function arcPath({ x, y }: Quadrant) {
  return `M ${x * RADIUS} 0 A ${RADIUS} ${RADIUS} 0 0 ${x === y ? 1 : 0} 0 ${y * RADIUS}`;
}

function CompassLabel({ fit, alignRight }: { fit: SkillFit; alignRight: boolean }) {
  return (
    <li className={cn('text-xs text-white/85', alignRight && 'text-right')}>
      <span className="block font-medium text-white">{fit.skill.label}</span>
      <span className="text-lg font-semibold text-white">{fit.skill.score}%</span>{' '}
      <span className="whitespace-nowrap">
        {fit.isOnTarget ? 'on target' : `goal ${fit.target}%`}
      </span>
    </li>
  );
}

/**
 * One quadrant per skill. Each wedge grows with the score, and the yellow line is the goal.
 * The labels carry every number, so the drawing itself is hidden from screen readers.
 */
export default function ReadinessCompass({ fits }: { fits: SkillFit[] }) {
  return (
    <figure className="mx-auto w-full max-w-80">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
        {fits.slice(0, 2).map((fit, i) => (
          <CompassLabel key={fit.skill.id} fit={fit} alignRight={i === 1} />
        ))}
        <li aria-hidden className="col-span-2">
          <svg
            viewBox={`${-VIEW} ${-VIEW} ${VIEW * 2} ${VIEW * 2}`}
            className="mx-auto w-full max-w-60"
          >
            {fits.slice(0, quadrants.length).map((fit, i) => {
              const quadrant = quadrants[i];
              const arc = arcPath(quadrant);
              return (
                <g key={fit.skill.id} transform={`translate(${quadrant.x * 2} ${quadrant.y * 2})`}>
                  <path d={`${arc} L 0 0 Z`} className="fill-white/10" />
                  <path
                    d={`${arc} L 0 0 Z`}
                    className={cn(
                      'transition-all duration-500',
                      fit.isOnTarget ? 'fill-success-green' : 'fill-compass-growing'
                    )}
                    style={{ transform: `scale(${fit.skill.score / 100})` }}
                  />
                  <path
                    d={arc}
                    fill="none"
                    strokeWidth={4}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className="stroke-bright-yellow transition-transform duration-500"
                    style={{ transform: `scale(${fit.target / 100})` }}
                  />
                </g>
              );
            })}
          </svg>
        </li>
        {fits.slice(2, 4).map((fit, i) => (
          <CompassLabel key={fit.skill.id} fit={fit} alignRight={i === 1} />
        ))}
      </ul>

      <figcaption className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-white/85">
        <LegendItem swatchClass="h-2.5 w-2.5 bg-success-green">On target</LegendItem>
        <LegendItem swatchClass="h-2.5 w-2.5 bg-compass-growing">Still growing</LegendItem>
        <LegendItem swatchClass="h-1 w-4 bg-bright-yellow">Your goal</LegendItem>
      </figcaption>
    </figure>
  );
}

function LegendItem({ swatchClass, children }: { swatchClass: string; children: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden className={cn('rounded-full', swatchClass)} />
      {children}
    </span>
  );
}
