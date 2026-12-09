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
	import * as Dialog from "#lib/components/ui/dialog/index.js";
	import * as Field from "#lib/components/ui/field/index.js";
	import { buttonVariants } from "#lib/components/ui/button/index.js";
	import { Label } from "#lib/components/ui/label/index.js";

  const todos = getContext('todo');

  let { data }: PageProps = $props();

  let editItem = $state(false);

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
      		<div class="mx-auto h-full w-full max-w-3xl rounded-xl bg-muted/50 text-center">
						<p>Your TODO Item: {data.todo.item}</p>
						{#if data.todo.done}
						<p>Status: Completed</p>
						{:else}
						<p>Status: Todo</p>
						{/if}
						<p>Category: {data.todo.category}</p>

							<Dialog.Root>
									<Dialog.Trigger type="button" class={buttonVariants({ variant: "outline" })}>
										Update this Item?
									</Dialog.Trigger>
									<Dialog.Content class="sm:max-w-sm">
									<form method="POST" action="?/update" use:enhance={() => {return async ({ result, update }) => { editItem = false; await update({ reset: false });}}}>
										<Dialog.Header>
											<Dialog.Title>Now Editing</Dialog.Title>
											<Dialog.Description>
												Make changes and click save when you are done.
											</Dialog.Description>
										</Dialog.Header>
										<Field.Group>
											<Field.Field>
												<Label for="item">Edit Task</Label>
												<Input id="item" name="item" defaultValue={data.todo.item} />
											</Field.Field>
											<Field.Field>
												<Input type="hidden" id="id" name="id" defaultValue={data.todo._id} />
											</Field.Field>
											<Field.Field>
												<Label for="done" class="cursor-pointer">Completed?</Label>
												<input type="checkbox" id="done" name="done" checked={!!data.todo.done} class="size-4"/>
											</Field.Field>
											<Field.Field>
												<Label for="username-1">Select a Category</Label>
												<select value={data.todo.category} name="category">
													<option value="None">No Category</option>
													{#each data.categories as category}
														<option value={category.category}>{category.category}</option>
													{/each}
												</select>
											</Field.Field>
										</Field.Group>
										<Dialog.Footer>
											<Dialog.Close type="button" class={buttonVariants({ variant: "outline" })}>
												Close
											</Dialog.Close>
											<Button type="submit">Save changes</Button>
										</Dialog.Footer>
											</form>
									</Dialog.Content>
							</Dialog.Root>

						</div>
					</div>
     
  </Sidebar.Inset>
</Sidebar.Provider>