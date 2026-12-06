import { db } from "#lib/mongo.ts"
import type { Actions, PageServerLoad } from './$types'
import { fail, redirect } from '@sveltejs/kit';

const todos = db.collection("todos")

export const load: PageServerLoad = async function ( { params, request, locals } ) {
    
    if (!locals.user) {
        redirect(303, "/");
    }

    if (params.id) {
        fail(400, "Bad Request")
    }
    
    const data = await todos.find({ userId: locals.user.id}, { limit: 50, projection: { item: 1 } }).toArray();  
    
    return {
        todos: JSON.parse(JSON.stringify(data))
    } 
}