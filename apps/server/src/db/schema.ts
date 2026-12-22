import { boolean, index, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { nanoid } from "nanoid";
const id = () =>
	text("id")
		.primaryKey()
		.$defaultFn(() => nanoid());
const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
//-----------------------------------------------------------------------------//
export const todos = pgTable(
	"todos",
	{
		id: id(),

		userId: text("user_id").notNull(),
		title: text("title").notNull(),
		done: boolean("done").default(false),
		dueDate: timestamp("due_date"),
		createdAt: timestamp("created_at").notNull().defaultNow(),
	},
	(t) => [index("todos_user_idx").on(t.userId)],
);