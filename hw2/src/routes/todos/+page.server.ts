import { db } from "#lib/mongo.ts"
import type { Actions, PageServerLoad } from './$types'
import { error, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb'

const todos = db.collection("todos");
export const load: PageServerLoad = async function ( { locals } ) {
    
    if (!locals.user) {
        redirect(303, "/");
    }
    
    const data = await todos.find({ userId: locals.user.id, done: null}, { limit: 50, projection: { item: 1, done: 1 } }).toArray();  
    
    return {
        todos: JSON.parse(JSON.stringify(data))
    } 
}

export const actions = {
    add: async ({request, locals}) => {
    if (!locals.user) {
        redirect(303, "/");
    }
        const form = await request.formData();
        const item = String(form.get("item"));
        const done = null;
        if (!item) {
            return fail(400, { message: "Failed" } )
        }

        await todos.insertOne({userId: locals.user.id, item, done})

    },
    
     done: async ({ request, locals }) => {
            
        if (!locals.user) {
            redirect(303, "/");
        }
     
        const data = await request.formData();
            const id = String(data.get('id'));
            const done = data.get("done");
    
            if (!done || !id) {
                error(400, "Bad Request")
            }
         
           if (!ObjectId.isValid(id)) {
                error(400, "Bad Request");
            }
            
            await todos.updateOne({
                userId: locals.user.id,
                _id: new ObjectId(id)
            },
                {
                    $set: { done: done }
                }
            )
    
        }

} satisfies Actions;



