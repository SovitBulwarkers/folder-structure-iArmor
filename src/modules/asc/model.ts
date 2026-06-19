// Model define the data structure and validation for the request and response
import { t, type UnwrapSchema } from 'elysia'
import { createInsertSchema } from 'drizzle-typebox'
import { asc } from '../../database/schema'

const _ascInsert = createInsertSchema(asc, {
    name:        t.String({ minLength: 1 }),
    description: t.String({ minLength: 1 }),
})

export const AscModel = {
    params: t.Object({
        id: t.Numeric(),
    }),

    createBody: t.Omit(_ascInsert, ['id', 'createdAt', 'updatedAt']),

    updateBody: t.Partial(t.Omit(_ascInsert, ['id', 'createdAt', 'updatedAt'])),

    notFound: t.Object({
        message: t.String(),
    }),
} as const

export type AscModel = {
    [k in keyof typeof AscModel]: UnwrapSchema<(typeof AscModel)[k]>
}