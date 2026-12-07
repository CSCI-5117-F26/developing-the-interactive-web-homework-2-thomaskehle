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

<div class="centered">
    <h1>Current Todos</h1>

    <ul>
    {#each data.todos as todo}
    {todo.category}
    {#if todo.item.length > 20}
        <li>Category: {todo.category}</li>
        <li>{todo.item.slice(0,20)}</li>
        
    {:else}
        <li>Category: {todo.category}</li>
        <li>{todo.item}</li>
        
    {/if}
      <Button href="/todo/{todo._id}">Go to Item</Button>
      <form method="POST" action="?/done" use:enhance>
        <input type="hidden" name="id" value={todo._id}>        
        <input
          type="checkbox"
          name="done"
          checked={todo.done}
          onchange={async (e) => e.currentTarget.form?.requestSubmit()}/>
      </form>
    {:else}
      <li>Nothing todo!</li>
    {/each}
    </ul>

    <p>Add Todos</p>
    <form method="POST" action="?/add" use:enhance>
      <Fields.Group>
        <Fields.Field>
          <Fields.Label for="item">Add Item</Fields.Label>
          <Input name="item" bind:value={item} type="text" placeholder="Add Item Here" required />
          <select name="category">
            <option value="nocategory">No Category</option>
            {#each data.categories as category}
                <option value={category}>{category}</option>
            {/each}
          </select>
        </Fields.Field>
      </Fields.Group>
      <Button type="submit">
        Add Todo List Item
      </Button>
    </form>


    <div>
    <Button
        variant="outline"
        onclick={() => {
          authClient.signOut({
            fetchOptions: {
              onSuccess: () => goto("/"),
            },
          });
        }}>
        Sign Out of {theuser?.name}'s Account'
        </Button>
    </div>

    <Button href="/done">Go to Completed Items</Button>
</div>



<style>
	.centered {
		max-width: 20em;
		margin: 0 auto;
	}

</style>