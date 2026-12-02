/*
  Omnaad · design inspiration
  One entry per category. To connect a category to Are.na, paste the channel's
  slug (the last part of its link, e.g. are.na/omnaad/omnaad-restaurant -> "omnaad-restaurant").
  While a slug is empty, the page reads images from inspiration/<key>.json if that file exists:
  [{"src":"https://...jpg","title":"Name of the place","source":"https://link-to-source"}]
*/
window.OMNAAD_INSPIRATION = [
  { key: "restaurant", label: "Restaurant",       line: "Dining rooms with a story to tell.",          arena: "" },
  { key: "cafe",       label: "Café",             line: "Small rooms, long afternoons.",               arena: "" },
  { key: "hotel",      label: "Hotel",            line: "Lobbies, lounges and rooms that feel like arriving.", arena: "" },
  { key: "office",     label: "Boutique Offices", line: "Workplaces with the warmth of a home.",       arena: "" },
  { key: "retail",     label: "Retail",           line: "Stores you walk into for the feeling.",       arena: "" },
  { key: "objects",    label: "Objects",          line: "Lamps, chairs, glass and the things we touch.", arena: "" }
];
