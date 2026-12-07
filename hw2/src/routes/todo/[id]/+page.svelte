<script lang="ts">
	import { goto } from "$app/navigation";
	import { authClient } from "#lib/auth.client.ts";
	import { Button } from "#lib/components/ui/button/index.js";
	import type { PageProps } from './$types';
	import { setContext } from 'svelte';
	import { getContext } from 'svelte'
	import * as Fields from "#lib/components/ui/field/index.js";
	import { Input } from "#lib/components/ui/input/index.js";
	import { sessionMiddleware } from "better-auth/api";
	import Field from "#lib/components/ui/field/field.svelte";
	import { enhance } from "$app/forms"

  const todos = getContext('todo');

  let { data }: PageProps = $props();

  const session = authClient.useSession();

	let theuser = $derived($session?.data?.user);

	setContext('user', () => ({user: theuser}));

	$effect(() => {
			if (!$session.isPending && !$session.data) {
				goto('/');
			}
		});
</script>


<div>
    <p>A single TODO {data.todo.item}</p>
	<p>{data.todo._id}</p>
	{#if data.todo.done}
	<p>Status: Completed</p>
	{:else}
	<p>Status: Todo</p>
	{/if}

	<p>Category: {data.todo.category}</p>


	<div>
		<h2>Update?</h2>
		<form method="POST" action="?/update" use:enhance>
			<textarea name="item" value={data.todo.item}></textarea>
			<input type="hidden" name="id" value={data.todo._id}>
			<input
			type="checkbox"
			name="done"
			checked={data.todo.done}/>

			<Button type="submit">Save Update</Button>
		</form>
	  </div>
</div>