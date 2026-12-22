import { Hono } from "hono"

const app = new Hono<{ Bindings: Env }>()
.get("/",(c)=>{
    return c.json(
        'hello test routes'
    )
})

export default app
