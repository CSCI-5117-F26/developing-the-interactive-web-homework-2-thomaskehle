<script lang="ts">
	import { goto } from "$app/navigation";
	import { authClient } from "#lib/auth.client.ts";
	import { Button } from "#lib/components/ui/button/index.js";
  import type { LayoutProps } from './$types';
  import { setContext } from 'svelte';

	import { sessionMiddleware } from "better-auth/api";

  let { data }: LayoutProps = $props();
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
    
    

    <p>Add Todos</p>
    <form>

      <Button>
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