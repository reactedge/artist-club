import menu from "../../../reactedge/artist-club/contracts/megamenu/data.json";

export const helpTopics = menu.find(({ id }) => id === "help")?.children ?? [];
