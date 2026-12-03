<script lang="ts">
	import * as Card from "#lib/components/ui/card/index.js";
	import * as Fields from "#lib/components/ui/field/index.js";
	import { Field } from "#lib/components/ui/field/index.js";
	import { Button } from "#lib/components/ui/button/index.js";
	import { FieldGroup, FieldLabel, FieldDescription } from "#lib/components/ui/field/index.js";
	import { Input } from "#lib/components/ui/input/index.js";
	import type { ComponentProps } from "svelte";
	let { ...restProps }: ComponentProps<typeof Card.Root> = $props();
	
	let bool = $state(0);
	
	function change() {
		if (bool == 0) {
			bool = 1;
		} else {
			bool = 0;
		}
	}

</script>

<div class="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
	<p>Welcome to Thomas's Todo-List Site!</p>
</div>


{#if bool == 0}

<div class="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
<Card.Root {...restProps} class="mx-auto w-full max-w-sm">
  <Card.Header>
    <Card.Title>Create an account</Card.Title>
    <Card.Description>Enter your information below to create your account</Card.Description>
  </Card.Header>
  <Card.Content>
    <form>
      <Fields.Group>
        <Fields.Field>
          <Fields.Label for="username">UserName</Fields.Label>
          <Input id="username" type="text" placeholder="" required />
        </Fields.Field>
        <Fields.Field>
          <Fields.Label for="password">Password</Fields.Label>
          <Input id="password" type="password" required />
          <Fields.Description>Must be at least 8 characters long.</Fields.Description>
        </Fields.Field>
        <Fields.Field>
          <Fields.Label for="confirm-password">Confirm Password</Fields.Label>
          <Input id="confirm-password" type="password" required />
          <Fields.Description>Please confirm your password.</Fields.Description>
        </Fields.Field>
        <Fields.Group>
          <Fields.Field>
            <Button type="submit">Create Account</Button>
            <Fields.Description class="px-6 text-center">
			  <Button onclick={change}>Already have an account? </Button>
            </Fields.Description>
          </Fields.Field>
        </Fields.Group>
      </Fields.Group>
    </form>
  </Card.Content>
</Card.Root>
</div>

{:else}
<div class="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
	<Card.Root class="mx-auto w-full max-w-sm">
		<Card.Header>
			<Card.Title class="text-2xl">Login</Card.Title>
		</Card.Header>
		<Card.Content>
			<form>
				<FieldGroup>
					<Field>
						<FieldLabel for="email">Email</FieldLabel>
						<Input id="email" type="email" placeholder="m@example.com" required />
					</Field>
					<Field>
						<div class="flex items-center">
							<FieldLabel for="password">Password</FieldLabel>
						</div>
						<Input id="password" type="password" required />
					</Field>
					<Field>
						<Button type="submit" class="w-full">Login</Button>
						<Button onclick={change}> Don't have an account?</Button>
					</Field>
				</FieldGroup>
			</form>
		</Card.Content>
	</Card.Root>
</div>
{/if}

