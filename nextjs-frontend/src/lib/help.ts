import menu from "../../../reactedge/trader/contracts/megamenu/data.json";

export const helpTopics = menu.find(({ id }) => id === "help")?.children ?? [];
