import { db } from "#lib/mongo.ts"
import type { Actions, PageServerLoad } from './$types'
import { error, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb'

const todos = db.collection("todos");
const categories = db.collection("categories");


export const load: PageServerLoad = async function ( { params, request, locals } ) {
    
    if (!locals.user) {
        redirect(303, "/");
    }

    if (!ObjectId.isValid(params.id)) {
        return error(404, "Bad Request");
    }
    
    const data = await todos.findOne({ _id: new ObjectId(params.id), userId: locals.user.id}, { projection: { item: 1,  done: 1, category: 1} });  
    const data2 = await categories.find({userId: locals.user.id}, {}).toArray(); 


    return {
        todo: JSON.parse(JSON.stringify(data)),
        categories: JSON.parse(JSON.stringify(data2))
    } 
}



export const actions = {
    update: async ({ request, locals }) => {
            
        if (!locals.user) {
            redirect(303, "/");
        }
     
        const data = await request.formData();

        console.log(data)
        const item = String(data.get('item'));
        const id = String(data.get('id'));
        const category = String(data.get('category'));
        const done = data.get("done");
    
        if (!id || !category) {
            error(400, "Bad Request")
        }
        
        if (!ObjectId.isValid(id)) {
            return error(404, "Bad Request");
        }
        
        const res = await todos.updateOne({
            userId: locals.user.id,
            _id: new ObjectId(id),
        },
            {
                $set: { item: item, done: done, category: category }
            }
        )
    
        }

} satisfies Actions;
