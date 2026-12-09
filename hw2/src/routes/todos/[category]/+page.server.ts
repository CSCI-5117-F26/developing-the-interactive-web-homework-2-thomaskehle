import { db } from "#lib/mongo.ts"
import type { Actions, PageServerLoad } from './$types'
import { error, redirect } from '@sveltejs/kit';
import { ObjectId, Timestamp } from 'mongodb'

const todos = db.collection("todos");
const categories = db.collection("categories");

export const load: PageServerLoad = async function ( { params, locals } ) {
    
       if (!locals.user) {
           redirect(303, "/");
       }
   
        if (!String(params.category)) {
           return error(404, "Bad Request");
        }
    
    
       const data2 = await categories.find({userId: locals.user.id}, {}).toArray(); 
    
          let isACategory = false;
                for (let i = 0; i < data2.length; i++) {
                if (String(data2[i].category) === params.category) {
                    isACategory = true;
            }
        }
    
        if (!isACategory) {
            return error(404, "Bad Request: Not a Category");
        }
       
    const data = await todos.find({ category: String(params.category), userId: locals.user.id, done: null }, { projection: { item: 1, done: 1, category: 1 } }).sort({ "dateField": -1 }).toArray();  
       
    
       return {
            todos: JSON.parse(JSON.stringify(data)),
            categories: JSON.parse(JSON.stringify(data2)),
            category: JSON.parse(JSON.stringify(params.category))

       } 
}

export const actions = {
    add: async ({params, request, locals}) => {
    if (!locals.user) {
        redirect(303, "/");
    }
        const form = await request.formData();
        const item = String(form.get("item"));
        const category = String(params.category)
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
      
       }

} satisfies Actions;



