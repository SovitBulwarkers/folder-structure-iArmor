import { eq } from 'drizzle-orm'
import { status } from 'elysia'
import { db } from '../../database'
import { asc as ascTable } from '../../database/schema'
import type { AscModel } from './model'

export abstract class Asc {
    static async findAll() {
        return await db.select().from(ascTable)
    }

    static async findById(id: AscModel['params']['id']) {
        const [row] = await db
            .select()
            .from(ascTable)
            .where(eq(ascTable.id, id))

        if (!row)
            throw status(404, {
                message: `Asc with id ${id} not found`,
            } satisfies AscModel['notFound'])

        return row
    }

    static async create(body: AscModel['createBody']) {
        const [row] = await db
            .insert(ascTable)
            .values(body)
            .returning()

        return row
    }

    static async update(id: AscModel['params']['id'], body: AscModel['updateBody']) {
        const [row] = await db
            .update(ascTable)
            .set(body)
            .where(eq(ascTable.id, id))
            .returning()

        if (!row)
            throw status(404, {
                message: `Asc with id ${id} not found`,
            } satisfies AscModel['notFound'])

        return row
    }

    static async remove(id: AscModel['params']['id']) {
        const [row] = await db
            .delete(ascTable)
            .where(eq(ascTable.id, id))
            .returning()

        if (!row)
            throw status(404, {
                message: `Asc with id ${id} not found`,
            } satisfies AscModel['notFound'])

        return {
            message: `Asc with id ${id} deleted successfully`,
        }
    }
}