import type { LayoutServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { MONGO_DB_MONGODB_URI } from '$app/env/private';
import { BSON, MongoClient } from 'mongodb';
import { attachDatabasePool } from '@vercel/functions';
import { getRequestEvent } from '$app/server';
const EJSON = BSON.EJSON;

const client = new MongoClient(MONGO_DB_MONGODB_URI);
attachDatabasePool(client);

export const load: LayoutServerLoad = async ({ params }) => {
	const database = client.db('homework2');
	// planned design: a board has fixed sounds, so store them "flat"
	// each user has one board, so store id by userid (rather than generic)

	const event = getRequestEvent()
	const user = event.locals.user; // temp until we get auth...
	console.log("user", user)

	const board = database.collection('boards');
	let the_board = null;
	if(user) {
		the_board = await board.findOne({ user_id: user.id });
	}
	if(! the_board) {
		the_board = {sounds:[]}
	}
	return { board: EJSON.serialize(the_board) , user: user}
};