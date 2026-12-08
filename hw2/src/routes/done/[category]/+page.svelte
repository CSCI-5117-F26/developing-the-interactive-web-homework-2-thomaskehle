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


  const todos = getContext('todos');

  let { data }: PageProps = $props();

  let item = $state("");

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
    <h1>Completed Todos for {data.category}</h1>

    <ul>
    {#each data.todos as todo}
    {#if todo.item.length > 20}
        <li>{todo.item.slice(0,20)}</li>
    {:else}
        <li>{todo.item}</li>
    {/if}
    {/each}
    </ul>

    <Button href="/todos">Go to ToDo Items</Button>
</div>