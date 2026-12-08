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
  import * as Breadcrumb from "#lib/components/ui/breadcrumb/index.js";
  import * as Sidebar from "#lib/components/ui/sidebar/index.js";
  import { Separator } from "#lib/components/ui/separator/index.js";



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





<Sidebar.Provider>
  <Sidebar.Inset>
    <header class="flex h-14 shrink-0 items-center gap-2">
      <div class="flex flex-1 items-center gap-2 px-3">
        <Sidebar.Trigger />
        <Separator orientation="vertical" class="me-2 data-vertical:h-4 data-vertical:self-auto" />
        <Breadcrumb.Root>
          <Breadcrumb.List>
            <Breadcrumb.Item>
              <Breadcrumb.Page class="line-clamp-1">      
                My Todo List
              </Breadcrumb.Page>
            </Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb.Root>
      </div>
      <div class="ms-auto px-3">
      </div>
    </header>
    <div class="flex flex-1 flex-col gap-4 px-4 py-10">
      <div class="mx-auto h-full w-full max-w-3xl rounded-xl bg-muted/50">
      <h2>Current Todos</h2>

        <ul>
          {#each data.todos as todo}
          {#if todo.item.length > 20}
              <li>Category: {todo.category}</li>
              <li>Todo: {todo.item.slice(0,20)}</li>
              
          {:else}
              <li>Category: {todo.category}</li>
              <li>Todo: {todo.item}</li>
              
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
            <br>
            <br>
          {:else}
            <li>Nothing todo!</li>
            <br>
            <br>
          {/each}
        </ul>

        <div>
          <h2>Go To Categories</h2>
          <ul>
            {#each data.categories as category}
                <Button href="/todos/{category.category}" value={category.category}>{category.category}</Button>
            {/each}
          </ul>
        </div>
      
      </div>
      <div class="mx-auto h-24 w-full max-w-3xl rounded-xl bg-muted/50">
      <h2>Add Todos</h2>
      <form method="POST" action="?/add" use:enhance>
        <Fields.Group>
          <Fields.Field>
            <Fields.Label for="item">Add Item</Fields.Label>
            <Input name="item" bind:value={item} type="text" placeholder="Add Item Here" required />
            <select name="category">
              <option value="None">No Category</option>
              {#each data.categories as category}
                  <option value={category.category}>{category.category}</option>
              {/each}
            </select>
          </Fields.Field>
        </Fields.Group>
        <Button type="submit">
          Add Todo List Item
        </Button>
      </form>
      <br>
      <br>


      <form method="POST" action="?/createCategory" use:enhance>
        <Fields.Group>
          <Fields.Field>
            <Fields.Label for="category">Add Category</Fields.Label>
            <Input name="category" type="text" placeholder="Create Category" required />
          </Fields.Field>
        </Fields.Group>
        <Button type="submit">
          Create Category
        </Button>
      </form>
      <br>
      <br>


      <form method="POST" action="?/deleteCategory" use:enhance>
        <Fields.Group>
          <Fields.Field>
            <Fields.Label for="category">Delete Category</Fields.Label>
            <select name="category">
              {#each data.categories as category}
                  <option value={category.category}>{category.category}</option>
              {/each}
            </select>
          </Fields.Field>
        </Fields.Group>
        <Button type="submit">
          Delete Category
        </Button>
      </form>
      
      </div>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>






<div class="centered">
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