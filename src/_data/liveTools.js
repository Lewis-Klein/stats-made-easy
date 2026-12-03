import tools from "./tools.json" with { type: "json" };
export default tools.filter((t) => t.live);
