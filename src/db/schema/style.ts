import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const style = sqliteTable("style", {
	id: text("id").primaryKey(),
	prompt: text("content").notNull(),
	label: text("label").notNull(),
	isPublic: integer("is_public", { mode: "boolean" }).default(false),
	createdAt: integer("created_at", { mode: "timestamp_ms" })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.notNull(),
	updatedAt: integer("updated_at", { mode: "timestamp_ms" })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.$onUpdate(() => /* @__PURE__ */ new Date())
		.notNull(),
});

export const CreateStyleSchema = createInsertSchema(style, {
	prompt: z.string().min(1).max(10_000),
}).omit({
	id: true,
	createdAt: true,
	updatedAt: true,
});
