<script lang="ts">
	import type { PageProps } from './$types';
	let { params }: PageProps = $props(); 
</script>


<div>
    <p>A single TODO {params.id}</p>

</div>