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
    
    const data = await todos.find({ userId: locals.user.id, done: "on" }, { limit: 50, projection: { item: 1, done: 1 } }).toArray();  
    const data2 = await categories.find({userId: locals.user.id}, {}).toArray(); 

    return {
        todos: JSON.parse(JSON.stringify(data)),
        categories: JSON.parse(JSON.stringify(data2))
    } 
}

