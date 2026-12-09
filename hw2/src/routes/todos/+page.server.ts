import { db } from "#lib/mongo.ts"
import type { Actions, PageServerLoad } from './$types'
import { error, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb'

const todos = db.collection("todos");
const categories = db.collection("categories");

export const load: PageServerLoad = async function ( { locals } ) {
    
    if (!locals.user) {
        redirect(303, "/");
    }
    
    const data = await todos.find({ userId: locals.user.id, done: null}, { limit: 50, projection: { item: 1, done: 1, category: 1 } }).sort({ "dateField": -1 }).toArray();  
    const data2 = await categories.find({userId: locals.user.id}, {}).toArray(); 

    return {
        todos: JSON.parse(JSON.stringify(data)),
        categories: JSON.parse(JSON.stringify(data2))
    } 
}

export const actions = {
    add: async ({request, locals}) => {
    if (!locals.user) {
        redirect(303, "/");
    }
        const form = await request.formData();
        const item = String(form.get("item"));
        const category = String(form.get("category"))
        const done = null;

        if (!item) {
            error(400, "Bad Request")
        }
        await todos.insertOne({userId: locals.user.id, item, done, category, "dateField": new Date()})
    },
    
     done: async ({ request, locals }) => {
            
        if (!locals.user) {
            redirect(303, "/");
        }
     
        const data = await request.formData();
            const id = String(data.get('id'));
            const done = data.get("done");
    
            if (!id) {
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
    
     },

     createCategory: async ({ request, locals }) => {
            
        if (!locals.user) {
            redirect(303, "/");
        }
     
        const data = await request.formData();
        const category = String(data.get("category"));
    
            if (!category) {
                error(400, "Bad Request")
            }
            
         await categories.insertOne({ userId: locals.user.id, category: category,  });
    
     },
     
    deleteCategory: async ({ request, locals }) => {
            
        if (!locals.user) {
            redirect(303, "/");
        }
        
        const data = await request.formData();
        const category = String(data.get("category"));
    
        if (!category) {
                error(400, "Bad Request")
            }
        
        const res = await todos.updateMany({
                userId: locals.user.id,
            },
                {
                    $set: { category: "None" }
                }
        )
        const res2 = await categories.deleteOne({ userId: locals.user.id, category: category });
    
    }

} satisfies Actions;



