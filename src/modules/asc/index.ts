import { Elysia } from 'elysia'
import { authGuard } from '../../middleware/authGuard'
import { Asc } from './service'
import { AscModel } from './model'

export const asc = new Elysia({ prefix: '/asc' })
    .use(authGuard)

    .get('/', () => Asc.findAll())

    .get(
        '/:id',
        ({ params: { id } }) => Asc.findById(id),
        {
            params: AscModel.params,
            response: {
                404: AscModel.notFound,
            },
        },
    )

    .post(
        '/',
        ({ body }) => Asc.create(body),
        {
            body: AscModel.createBody,
        },
    )

    .put(
        '/:id',
        ({ params: { id }, body }) => Asc.update(id, body),
        {
            params: AscModel.params,
            body:   AscModel.updateBody,
            response: {
                404: AscModel.notFound,
            },
        },
    )

    .delete(
        '/:id',
        ({ params: { id } }) =>Asc.remove(id),
        {
            params: AscModel.params,
            response: {
                404: AscModel.notFound,
            },
        }
    )