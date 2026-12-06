import { db } from "#lib/mongo.ts"
import type { Actions, PageServerLoad } from './$types'
import { fail, redirect } from '@sveltejs/kit';

const todos = db.collection("todos");
export const load: PageServerLoad = async function ( { locals } ) {
    
    if (!locals.user) {
        redirect(303, "/");
    }
    
    const data = await todos.find({ userId: locals.user.id }, { limit: 50, projection: { item: 1 } }).toArray();  
    
    return {
        todos: JSON.parse(JSON.stringify(data))
    } 
}

export const actions = {
    default: async ({request, locals}) => {
    if (!locals.user) {
        redirect(303, "/");
    }

        const form = await request.formData();
        const item = String(form.get("item"));
        if (!item) {
            return fail(400, { message: "Failed" } )
        }

        await todos.insertOne({userId: locals.user.id, item})

	}
} satisfies Actions;



