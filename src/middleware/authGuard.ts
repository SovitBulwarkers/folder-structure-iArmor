import Elysia from 'elysia'
import { auth } from '../lib/auth'

export const authGuard = new Elysia({ name: 'authGuard' })
    .derive({ as: 'scoped' }, async ({ request}) => {
        const session = await auth.api.getSession({
            headers: request.headers
        })
        if (!session) throw new Error('Unauthorised. Please sign in.')
        return {
            user:    session.user,
            session: session.session,
        }
    })