<script lang="ts">
	import GalleryVerticalEndIcon from "@lucide/svelte/icons/gallery-vertical-end";
	import * as Sidebar from "#lib/components/ui/sidebar/index.js";
	import type { ComponentProps } from "svelte";
	import { Button } from "#lib/components/ui/button/index.js";
	import SidebarFooter from "./ui/sidebar/sidebar-footer.svelte";
	import { goto } from "$app/navigation";
	import { authClient } from "#lib/auth.client.ts";
	import SidebarGroup from "./ui/sidebar/sidebar-group.svelte";
	import SidebarGroupLabel from "./ui/sidebar/sidebar-group-label.svelte";
	import SidebarContent from "./ui/sidebar/sidebar-content.svelte";
	import SidebarMenuButton from "./ui/sidebar/sidebar-menu-button.svelte";
	let { ref = $bindable(null), categories=[], ...restProps }: ComponentProps<typeof Sidebar.Root> & {categories?: {_id: string; category: string}[];}= $props();
</script>

<Sidebar.Root {...restProps} bind:ref>
	<Sidebar.Header>
		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<Sidebar.MenuButton size="lg">
					{#snippet child({ props })}
						<a href="##" {...props}>
							<div
								class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
							>
								<GalleryVerticalEndIcon class="size-4" />
							</div>
							<div class="flex flex-col gap-0.5 leading-none">
								<span class="font-medium">Todo List</span>
							</div>
						</a>
					{/snippet}
				</Sidebar.MenuButton>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
	</Sidebar.Header>
	<Sidebar.Content>
		<Sidebar.Group>
			<SidebarGroupLabel>Actions</SidebarGroupLabel>
			<Sidebar.Menu>
				<SidebarMenuButton>
					<a href="/done">Go To Completed Items</a>
				</SidebarMenuButton>
				<SidebarMenuButton>
					<a href="/todos">Go To Todo Items</a>
				</SidebarMenuButton>
			</Sidebar.Menu>
		</Sidebar.Group>
		<Sidebar.Group>
			<Sidebar.GroupLabel>Category Todo Lists</Sidebar.GroupLabel>
			<Sidebar.Menu>
				{#each categories as category (category._id)}
					<Sidebar.MenuItem>
						<Sidebar.MenuButton class="font-medium">
							{#snippet child({ props })}
								<a href="/todos/{category.category}" {...props}>
									{category.category}
								</a>
							{/snippet}
						</Sidebar.MenuButton>
					</Sidebar.MenuItem>
				{:else}
					<p>No Categories Yet!</p>
				{/each}
			</Sidebar.Menu>
		</Sidebar.Group>
	</Sidebar.Content>
	<SidebarFooter>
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
			Sign Out of Your Account
			</Button>
		</div>
	</div>
	</SidebarFooter>
	<Sidebar.Rail />
</Sidebar.Root>
