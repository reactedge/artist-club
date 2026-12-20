import menu from "@/app/reactedge/contracts/megamenu/data.json";

export const helpTopics = menu.find(({ id }) => id === "help")?.children ?? [];
