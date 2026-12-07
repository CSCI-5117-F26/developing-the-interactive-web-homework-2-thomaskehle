<script>
	import { page } from '$app/state';
	import { Button } from "#lib/components/ui/button/index.js";
</script>

<h1>Error Type: {page.status} </h1>
<h1>Error Message: {page?.error?.message}</h1>
<Button href="/todos">Go Home</Button>