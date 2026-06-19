// import { t } from 'elysia'
// import { createInsertSchema } from 'drizzle-typebox'
// import { user } from './schema'

// // Derive a base TypeBox schema straight from the Drizzle `user` table,
// // overriding fields where the column type isn't precise enough on its own.
// const _userInsert = createInsertSchema(user, {
//     email: t.String({ format: 'email' }),
// })

// // // Request body for POST /auth/sign-up
// // // Drop server-managed / internal columns the client should never set.
// // export const SignUpBody = t.Composite([
// //     t.Omit(_userInsert, ['id', 'emailVerified', 'image', 'createdAt', 'updatedAt']),
// //     t.Object({
// //         password: t.String({ minLength: 8 }),
// //     }),
// // ])

// // // Request body for POST /auth/sign-in
// // export const SignInBody = t.Object({
// //     email:    t.String({ format: 'email' }),
// //     password: t.String({ minLength: 1 }),
// // })

// // export type SignUpBody = typeof SignUpBody.static
// // export type SignInBody = typeof SignInBody.static