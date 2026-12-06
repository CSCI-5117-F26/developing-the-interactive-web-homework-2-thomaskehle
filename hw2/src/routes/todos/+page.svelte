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
    <p>Current Todos</p>
    <ul>
      <li>Test</li>
    {#each data.todos as todo}
      <li>{todo.item}</li>
    {/each}
    </ul>


  
    <p>Add Todos</p>
    <form method="POST">
      <Fields.Group>
        <Fields.Field>
          <Fields.Label for="item">Add Item</Fields.Label>
          <Input name="item" bind:value={item} type="text" placeholder="Add Item Here" required />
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

</div>