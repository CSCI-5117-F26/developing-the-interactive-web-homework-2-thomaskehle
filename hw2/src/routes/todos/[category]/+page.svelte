<script lang="ts">
	import { goto } from "$app/navigation";
	import { authClient } from "#lib/auth.client.ts";
	import { Button } from "#lib/components/ui/button/index.js";
  import type { PageProps } from './$types';
  import { setContext } from 'svelte';
  import { getContext } from 'svelte'
  import * as Fields from "#lib/components/ui/field/index.js";
  import { Input } from "#lib/components/ui/input/index.js";
  import { enhance } from "$app/forms"
  import * as Breadcrumb from "#lib/components/ui/breadcrumb/index.js";
  import * as Sidebar from "#lib/components/ui/sidebar/index.js";
  import AppSidebar from "#lib/components/app-sidebar.svelte";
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
  <AppSidebar categories={data.categories}/>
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

    <div class="mx-auto flex w-full max-w-5xl flex-rowrounded-x1 bg-muted/50 p-6 items-center text-center">
      <div class="flex-1">
        <h2>Add Todos</h2>
          <form method="POST" action="?/add" use:enhance>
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
        </div>
      
      </div>

    <div class="flex flex-1 flex-col gap-4 px-4 py-10">
      <div class="mx-auto h-full w-full max-w-3xl rounded-xl bg-muted/50 text-center">
      <h2>Current Todos</h2>

        <ul>
          {#each data.todos as todo}
          {#if todo.item.length > 20}
              <Button href="/todo/{todo._id}">
                <li>Category: {todo.category}</li>
                <li>Todo: {todo.item.slice(0,20)}</li>
              </Button>
          {:else}
              <Button href="/todo/{todo._id}">
                <li>Category: {todo.category}</li>
                <li>Todo: {todo.item}</li>
              </Button>
              
          {/if}
            <form method="POST" action="?/done" use:enhance>
              <input type="hidden" name="id" value={todo._id}>
              <label for="done">Completed?</label>        
              <input
                type="checkbox"
                name="done"
                checked={todo.done}
                onchange={async (e) => e.currentTarget.form?.requestSubmit()}/>
            </form>
            <br>
          {:else}
            <li>Nothing todo!</li>
            <br>
          {/each}

            <Button href="/done/{data.category}">
              Go to Completed Todos for {data.category}
            </Button>
        </ul>

      
      </div>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>