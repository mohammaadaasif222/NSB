/**
 * Emoji icons for a project's amenities, nearby places and highlights, picked by the words in
 * their names (admin-typed text, so a pattern, not an exact list). The public project pages and
 * the admin's amenity picker share them. The first matching pattern wins, so specific words come
 * before general ones ("Pet Park" before "park").
 */

type IconRule = readonly [RegExp, string];

const pick = (rules: readonly IconRule[], text: string, fallback: string) => rules.find(([re]) => re.test(text))?.[1] ?? fallback;

const AMENITY_ICONS: readonly IconRule[] = [
  [/pool|swim/i, "🏊"],
  [/gym|fitness/i, "🏋️"],
  [/club/i, "🏛️"],
  [/kid|child|play/i, "🧸"],
  [/jog|walk|track/i, "🏃"],
  [/cctv|camera/i, "📹"],
  [/secur|guard/i, "🛡️"],
  [/power|backup/i, "🔌"],
  [/\bpets?\b/i, "🐕"],
  [/garden|landscap|park(?!ing)|green/i, "🌳"],
  [/indoor|games/i, "🎲"],
  [/yoga|medit/i, "🧘"],
  [/theat|cinema/i, "🎬"],
  [/cricket/i, "🏏"],
  [/basket|court|tennis|badminton/i, "🏀"],
  [/skat/i, "⛸️"],
  [/party|lawn|banquet/i, "🎉"],
  [/senior/i, "🧓"],
  [/\bev\b|charg/i, "⚡"],
  [/rain|water/i, "💧"],
  [/library|read/i, "📚"],
  [/co-?work|business/i, "💻"],
  [/hall|multipurpose/i, "🏢"],
  [/parking/i, "🅿️"],
  [/lift|elevator/i, "🛗"],
  [/\bspa\b|sauna|steam/i, "🧖"],
];

const NEARBY_ICONS: readonly IconRule[] = [
  [/school|college|universit/i, "🏫"],
  [/hospital|clinic|medical/i, "🏥"],
  [/metro|station|rail/i, "🚇"],
  [/mall|market|shop/i, "🛍️"],
  [/airport/i, "✈️"],
  [/park/i, "🌳"],
  [/highway|expressway|road/i, "🛣️"],
  [/office|it park|tech/i, "🏢"],
];

/** An amenity's icon; ✨ for anything unknown. */
export const amenityIcon = (name: string) => pick(AMENITY_ICONS, name, "✨");

/** The place types the admin picks from; the chosen one is saved as the place's `type`. */
export const NEARBY_TYPES = [
  { type: "School", icon: "🏫" },
  { type: "College", icon: "🎓" },
  { type: "Hospital", icon: "🏥" },
  { type: "Metro station", icon: "🚇" },
  { type: "Railway station", icon: "🚆" },
  { type: "Bus stop", icon: "🚌" },
  { type: "Mall", icon: "🛍️" },
  { type: "Market", icon: "🛒" },
  { type: "Airport", icon: "✈️" },
  { type: "Park", icon: "🌳" },
  { type: "Expressway", icon: "🛣️" },
  { type: "Office hub", icon: "🏢" },
  { type: "Restaurant", icon: "🍽️" },
  { type: "Temple", icon: "🛕" },
  { type: "Bank", icon: "🏦" },
] as const;

/** A nearby place's icon: its chosen type's, else guessed from its type and name; 📍 for anything unknown. */
export function nearbyIcon(text: string, type = "") {
  const chosen = NEARBY_TYPES.find((t) => t.type.toLowerCase() === type.trim().toLowerCase());
  return chosen?.icon ?? pick(NEARBY_ICONS, `${type} ${text}`, "📍");
}

/** A highlight line's icon: an amenity or place it mentions, else ✨. */
export const highlightIcon = (text: string) => pick(AMENITY_ICONS, text, "") || pick(NEARBY_ICONS, text, "✨");
