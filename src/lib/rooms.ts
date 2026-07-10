import { copy } from "./copy";
import type { LangString } from "./copy";

// Typed access to the room roster in copy.json. Bed types are the riad's own
// published data (Booking.com room table + Airbnb listing, captured
// 2026-07-08). The house is rented WHOLE — rooms carry no individual prices.
// HONESTY NOTE: photos are deliberately NOT mapped to numbered rooms — the
// captured galleries never label which bedroom is which, so the rooms page
// shows a gallery instead of claiming a photo belongs to "Bedroom 3".
export type Room = {
  id: string;
  name: LangString;
  bed: LangString;
};

export const ROOMS = copy.rooms as Room[];
