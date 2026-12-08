export const FLOOR_LEVELS = Array.from({ length: 12 }, (_, index) => index + 1);

export const LAYOUTS = {
  terrace: {
    name: "Terrace",
    areaSqFt: 1280,
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
  },
  gallery: {
    name: "Gallery",
    areaSqFt: 1720,
    bedrooms: 3,
    bathrooms: 2,
    balconies: 2,
  },
} as const;

const POSITIONS = [
  { suffix: "A", layout: "terrace", x: 6, y: 6 },
  { suffix: "B", layout: "gallery", x: 172, y: 6 },
  { suffix: "C", layout: "gallery", x: 6, y: 126 },
  { suffix: "D", layout: "terrace", x: 172, y: 126 },
] as const;

export type LayoutId = keyof typeof LAYOUTS;
export type Availability = "Available" | "Reserved" | "Sold";

const availabilityById: Partial<Record<string, Availability>> = {
  "2C": "Sold",
  "4A": "Reserved",
  "6B": "Reserved",
  "9D": "Sold",
  "12A": "Reserved",
};

export const APARTMENTS = FLOOR_LEVELS.flatMap((level) =>
  POSITIONS.map((position) => {
    const id = `${level}${position.suffix}`;

    return {
      id,
      level,
      ...position,
      ...LAYOUTS[position.layout],
      availability: availabilityById[id] ?? "Available",
    };
  }),
);

export type Apartment = (typeof APARTMENTS)[number];