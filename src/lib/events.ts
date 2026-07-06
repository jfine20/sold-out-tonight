export type EventStatus = "sold-out" | "final-entry" | "trending";

export interface NightEvent {
  id: string;
  name: string;
  venue: string;
  neighborhood: string;
  status: EventStatus;
  statusDetail?: string;
  ticketsLeft: number;
  price: number;
  time: string;
  description: string;
}

export const events: NightEvent[] = [
  {
    id: "skyline-rooftop",
    name: "Skyline Sessions",
    venue: "Loft 88 Rooftop",
    neighborhood: "Lower East Side",
    status: "trending",
    ticketsLeft: 6,
    price: 65,
    time: "10:00 PM – 2:00 AM",
    description:
      "An open-air rooftop party with panoramic Manhattan skyline views, resident DJs spinning house and afrobeat, and a full cocktail bar. Dress code: upscale casual.",
  },
  {
    id: "warehouse-dj-set",
    name: "Concrete Nights: Dario Marchese",
    venue: "The Kiln",
    neighborhood: "Bushwick",
    status: "final-entry",
    statusDetail: "11:45 PM",
    ticketsLeft: 3,
    price: 40,
    time: "11:00 PM – 4:00 AM",
    description:
      "Underground techno warehouse set headlined by Dario Marchese. Industrial sound system, minimal lighting, no phones on the dance floor.",
  },
  {
    id: "comedy-cellar-late",
    name: "Late Night Comedy Showcase",
    venue: "The Basement Room",
    neighborhood: "Greenwich Village",
    status: "sold-out",
    ticketsLeft: 0,
    price: 35,
    time: "9:30 PM – 11:00 PM",
    description:
      "A surprise-lineup stand-up showcase featuring touring comedians and a few names you'll recognize from late-night TV. Two-drink minimum.",
  },
  {
    id: "secret-popup-dinner",
    name: "Secret Supper Club",
    venue: "Undisclosed — Tribeca",
    neighborhood: "Tribeca",
    status: "trending",
    ticketsLeft: 4,
    price: 120,
    time: "8:00 PM – 11:00 PM",
    description:
      "A one-night pop-up dinner from a rotating guest chef. Location is revealed by text two hours before doors. Six-course tasting menu included.",
  },
  {
    id: "vinyl-only-listening",
    name: "Vinyl Only: Deep Cuts",
    venue: "Static Records Bar",
    neighborhood: "East Williamsburg",
    status: "final-entry",
    statusDetail: "12:15 AM",
    ticketsLeft: 2,
    price: 25,
    time: "9:00 PM – 1:00 AM",
    description:
      "An intimate vinyl-only listening bar night. Analog sound rig, no requests, just deep cuts and rare pressings from the resident selector.",
  },
];

export function getEventById(id: string): NightEvent | undefined {
  return events.find((event) => event.id === id);
}
