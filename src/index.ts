import { Elysia } from 'elysia'
import { cors } from '@elysiajs/cors'
import { auth }            from './lib/auth'
import { dashboardRoutes } from './modules/dashboard/dashboard.routes'
import { asc } from './modules/asc/index'
import 'dotenv/config'

const app = new Elysia()
.use(
    cors({
      origin: "http://localhost:3000",
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      credentials: true,
      allowedHeaders: ["Content-Type", "Authorization"],
    }),
  )
  .mount('/auth', auth.handler)
    .onError(({ code, error, set }) => {
        if (code === 'VALIDATION') {
            set.status = 422
            return { message: 'Validation error', details: error.all }
        }
    })
    .get('/health', () => ({ status: 'ok' }))
    .use(dashboardRoutes)
    .use(asc)
    .listen(process.env.PORT!)

console.log(`Running at http://localhost:${app.server?.port}`)

