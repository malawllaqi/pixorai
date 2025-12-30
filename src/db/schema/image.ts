import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const image = sqliteTable("image", {
	id: text("id").primaryKey(),
	prompt: text("content").notNull(),
	model: text("model").notNull(),
	aspectRatio: text("aspect_ratio").default("16:9"),
	quality: text("quality").default("1K"),
	width: integer("width").default(1080),
	height: integer("height").default(1080),
	isPublic: integer("is_public", { mode: "boolean" }).default(false),
	createdAt: integer("created_at", { mode: "timestamp_ms" })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.notNull(),
	updatedAt: integer("updated_at", { mode: "timestamp_ms" })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.$onUpdate(() => /* @__PURE__ */ new Date())
		.notNull(),
});

export const CreateImageSchema = createInsertSchema(image, {
	quality: z.enum(["1K", "2K"]),
	prompt: z.string().min(1).max(10_000),
}).omit({
	id: true,
	createdAt: true,
	updatedAt: true,
});

// {
// 	   "quality": "720p",
//     "aspect_ratio": "3:4",
//     "prompt": "Cyberpunk street market at night, neon lights, rain",
//     "enhance_prompt": true,
//     "style_id": "07a85fb3-4407-4122-a4eb-42124e57734c",
//     "fashion_factory_id": null,
//     "style_strength": 1,
//     "custom_reference_strength": 0.9,
//     "seed": 109214,
//     "width": 1152,
//     "height": 1536,
//     "steps": 50,
//     "batch_size": 4,
//     "sample_shift": 3,
//     "sample_guide_scale": 4,
//     "negative_prompt": "",
//     "version": 3,
//     "use_unlim": false
// }
