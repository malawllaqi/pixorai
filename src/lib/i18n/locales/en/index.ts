import chat from "./chat.json" with { type: "json" };
import common from "./common.json" with { type: "json" };
import layout from "./layout.json" with { type: "json" };

export default {
	common,
	chat,
	layout,
} as const;
