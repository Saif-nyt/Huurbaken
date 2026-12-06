import { cn } from "@/lib/utils";

/**
 * Architectural property elevations.
 *
 * One shared drawing system for the homepage selector, the property index, the
 * live dossier and the submission confirmation. Each drawing is intentionally
 * simple enough to read at 90px and detailed enough to hold a full-width panel.
 * Terracotta is reserved for the one feature that identifies the typology:
 * a single unit, a pitched roof, a balcony sequence, a shopfront.
 */

const LINE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.1,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
  vectorEffect: "non-scaling-stroke",
};

function ApartmentElevation() {
  return (
    <svg viewBox="0 0 240 168" className="h-full w-full" aria-hidden="true">
      <g {...LINE} opacity="0.72">
        <path d="M22 150h196" />
        <path d="M40 150V44h160v106" />
        <path d="M37 44h166" />
        <path d="M40 79h160M40 114h160" />
        <path d="M80 44v106M120 44v106M160 44v106" />
        {[49, 89, 129, 169].map((x) =>
          [50, 85, 120].map((y) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="18" height="16" />
          )),
        )}
        <path d="M49 138h18v12H49zM169 138h18v12h-18z" />
        <path d="M96 132h20v18" />
        <path d="M104 132v-11" />
        <path d="M20 44h4M20 150h4M228 44h-4M228 150h-4" />
        <path d="M24 44v106" strokeDasharray="2 5" opacity="0.65" />
        <path d="M30 44l-7 7M30 150l-7-7" opacity="0.5" />
      </g>

      <g className="text-terracotta">
        <rect
          x="84"
          y="84"
          width="32"
          height="26"
          className="fill-current opacity-0 transition-opacity duration-500 group-hover:opacity-10 group-focus-visible:opacity-10"
        />
        <path
          d="M84 84h32v26H84z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.62"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M84 84h32v26H84z"
          pathLength="1"
          className="gate-detail"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M116 84h13v-9"
          pathLength="1"
          className="gate-detail"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx="129" cy="75" r="1.6" fill="currentColor" />
      </g>
    </svg>
  );
}

function HouseElevation() {
  return (
    <svg viewBox="0 0 240 168" className="h-full w-full" aria-hidden="true">
      <g {...LINE} opacity="0.72">
        <path d="M20 150h200" />
        <path d="M48 150V76l72-45 72 45v74" />
        <path d="M42 76h156" />
        <path d="M48 76l72-45 72 45" />
        <path d="M135 41V22h13v27" />
        <path d="M50 150V132h9v18M181 150v-27h17v27" />
        <path d="M91 150v-40h27v40" />
        <path d="M96 110h17" />
        <path d="M136 95h28v27h-28zM143 95v27M136 108h28" />
        <path d="M68 95h19v19H68zM75 95v19M68 104h19" />
        <path d="M176 150v-9h26v9" />
        <path d="M44 150h-10M44 132h-10M44 122h-10" opacity="0.5" />
        <path d="M30 122v28" strokeDasharray="2 5" opacity="0.65" />
      </g>

      <g className="text-terracotta">
        <path
          d="M48 76l72-45 72 45"
          pathLength="1"
          className="gate-detail"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
        <path d="M120 31v-12" stroke="currentColor" strokeWidth="1" />
        <circle cx="120" cy="17" r="1.6" fill="currentColor" />
      </g>
    </svg>
  );
}

function MultiFamilyElevation() {
  return (
    <svg viewBox="0 0 240 168" className="h-full w-full" aria-hidden="true">
      <g {...LINE} opacity="0.72">
        <path d="M14 150h212" />
        <path d="M26 150V44h164v106" />
        <path d="M26 44h188" />
        <path d="M26 76h164M26 112h164" />
        <path d="M68 44v106M110 44v106M152 44v106" />
        {[34, 76, 118, 160].map((x) =>
          [50, 82].map((y) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="16" height="14" />
          )),
        )}
        <path d="M38 112h20v38H38zM184 112h20v38h-20z" />
        <path d="M42 126h12M188 126h12" />
        <path d="M72 98h22M114 98h22M156 98h22" />
        <path d="M72 90v27M114 90v27M156 90v27" />
        <path d="M72 86h22M114 86h22M156 86h22" />
        <path d="M190 150V30h30v120" />
        <path d="M190 58h30M190 88h30M190 118h30M204 30v120" />
        <path d="M190 44h-4M190 74h-4M190 104h-4M190 134h-4" opacity="0.5" />
      </g>

      <g className="text-terracotta">
        <path
          d="M72 90v27M94 90v27"
          pathLength="1"
          className="gate-detail"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
        <path d="M71 86h24" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="88" cy="80" r="1.6" fill="currentColor" />
        <path d="M88 80v-8" stroke="currentColor" strokeWidth="1" />
      </g>
    </svg>
  );
}

function MixedUseElevation() {
  return (
    <svg viewBox="0 0 240 168" className="h-full w-full" aria-hidden="true">
      <g {...LINE} opacity="0.72">
        <path d="M18 150h204" />
        <path d="M40 150V32h160v118" />
        <path d="M36 32h168" />
        <path d="M40 72h160M40 108h160" />
        <path d="M80 32v76M120 32v76M160 32v76" />
        {[48, 88, 128, 168].map((x) =>
          [42, 80].map((y) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="18" height="16" />
          )),
        )}
        <path d="M48 114h144v36H48z" />
        <path d="M56 114v36M112 114v36M168 114v36" />
        <path d="M56 132h112" />
        <path d="M48 108h144" />
        <path d="M48 108l8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6" />
        <path d="M48 89h36v13H48z" />
        <path d="M53 94h26M53 98h18" />
        <path d="M24 32h-6M24 72h-6M24 108h-6M24 150h-6" opacity="0.5" />
        <path d="M18 32v118" strokeDasharray="2 5" opacity="0.65" />
      </g>

      <g className="text-terracotta">
        <path
          d="M48 108h144"
          pathLength="1"
          className="gate-detail"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M188 108h10v36"
          pathLength="1"
          className="gate-detail"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx="198" cy="104" r="1.6" fill="currentColor" />
        <path d="M198 104v-8" stroke="currentColor" strokeWidth="1" />
      </g>
    </svg>
  );
}

const ELEVATIONS = {
  apartment: ApartmentElevation,
  single_family: HouseElevation,
  house: HouseElevation,
  multi_family: MultiFamilyElevation,
  "multi-family": MultiFamilyElevation,
  mixed_use: MixedUseElevation,
  "mixed-use": MixedUseElevation,
};

export default function PropertyElevation({
  type = "apartment",
  className,
  decorative = true,
}) {
  const Elevation = ELEVATIONS[type] ?? ApartmentElevation;
  return (
    <span
      className={cn("block h-full w-full", className || "text-forest")}
      aria-hidden={decorative ? "true" : undefined}
    >
      <Elevation />
    </span>
  );
}
