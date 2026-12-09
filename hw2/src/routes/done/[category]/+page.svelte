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
  import AppSidebar from "#lib/components/app-sidebar.svelte";
  import * as Sidebar from "#lib/components/ui/sidebar/index.js";
  import { Separator } from "#lib/components/ui/separator/index.js";
  import * as Breadcrumb from "#lib/components/ui/breadcrumb/index.js";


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

      <div class="flex flex-1 flex-col gap-4 px-4 py-10">
      <div class="mx-auto h-full w-full max-w-3xl rounded-xl bg-muted/50">

        <div class="text-center">
            <h1 class="font-bold">Completed Todos for {data.category}</h1>

            <ul>
            {#each data.todos as todo}
            {#if todo.item.length > 20}
                <li>{todo.item.slice(0,20)}</li>
            {:else}
                <li>{todo.item}</li>
            {/if}
            {/each}
            </ul>
        </div>
      </div>
      </div>
        
     
  </Sidebar.Inset>
</Sidebar.Provider>