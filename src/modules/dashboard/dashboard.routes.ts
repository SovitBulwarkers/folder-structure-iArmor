import Elysia from 'elysia'
import { authGuard } from '../../middleware/authGuard'

export const dashboardRoutes = new Elysia({ prefix: '/dashboard' })
    .use(authGuard)

    .get('/', ({user}) => {
        return {
            message: `Welcome back, ${user.name}`,
            user: {
                id:    user.id,
                name:  user.name,
                email: user.email,
            }
        }
    })