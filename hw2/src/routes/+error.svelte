<script>
	import { page } from '$app/state';
	import { Button } from "#lib/components/ui/button/index.js";
</script>
<div>
<h1>Error Type: {page.status}</h1>
<h2>Error Message: {page?.error?.message}</h2>
<Button href="/todos">Go Home</Button>
</div>