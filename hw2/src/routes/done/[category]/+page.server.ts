import { db } from "#lib/mongo.ts"
import type { Actions, PageServerLoad } from './$types'
import { error, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb'

const todos = db.collection("todos");
const categories = db.collection("categories");


export const load: PageServerLoad = async function ( { params, locals } ) {
    
    if (!locals.user) {
        redirect(303, "/");
    }

    if (!String(params.category)) {
        console.log(params.category)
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
    
           
    const data = await todos.find({ category: String(params.category), userId: locals.user.id, done: "on"}, { projection: { item: 1,  done: 1, category: 1}}).toArray();  
    
    return {
        todos: JSON.parse(JSON.stringify(data)),
        category: JSON.parse(JSON.stringify(String(params.category))),
        categories: JSON.parse(JSON.stringify(data2))

    } 
}

