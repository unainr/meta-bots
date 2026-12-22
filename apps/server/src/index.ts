import { clerkMiddleware } from "@clerk/hono";
import { Hono } from "hono";
import { cors } from "hono/cors";
import test from "./routes/test";
const app = new Hono<{ Bindings: Env }>()
	.basePath("/api")
	.use("*", async (c, next) => {
		return cors({
			origin: c.env.WEB_URL,
			credentials: true,
		})(c, next);
	})
	.use("*", async (c, next) => {
		return clerkMiddleware({
			publishableKey: c.env.CLERK_PUBLISHABLE_KEY,
			secretKey: c.env.CLERK_SECRET_KEY,
		})(c, next);
	})

	.route("/test", test);

export default app;
export type AppType = typeof app;
