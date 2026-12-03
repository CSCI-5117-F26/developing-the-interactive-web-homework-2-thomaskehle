<script lang="ts">
	import './layout.css';
	import PopGoes from "../PopGoes.svelte";
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { setContext } from 'svelte';
	import { authClient } from '#lib/auth.client.ts';
	import { goto } from '$app/navigation';
	const session = authClient.useSession();

	let { data, children }: LayoutProps = $props();
	let board = $derived(data);

	setContext('board', board);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>


<main>
	<PopGoes></PopGoes>
	{@render children()}
</main>

<style>
	main {
		display: flex;
		justify-content: center;
	}
	.board {
		flex-grow: 0;
		display: flex;
		flex-wrap: wrap;
		background-color: hsl(0, 0%, 55%);
		border-radius: 1em;
		border: 1px black solid;
		width: 30.5em;
		height: 23em;
	}

	.new {
		display: inline-block;
		background-color: hsl(60, 100%, 20%);
		padding: 0.75em;
		border-radius: 0.5em;
		font-size: 2em;
		margin: 0.5em;
		border: 1px solid black;
		position: relative;
		cursor: pointer;
		width: 2.5em;
		height: 2.5em;
		font-weight: 999;
		text-align: center;
		text-decoration: none;
		color: black;
	}
</style>
