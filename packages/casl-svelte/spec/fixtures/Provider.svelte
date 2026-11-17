<script>
  import { provideAbility } from '@casl/svelte';
  let { ability, capture = () => {}, children } = $props();
  // svelte-ignore state_referenced_locally (The provider retains its initial ability.)
  const adapter = provideAbility(ability);
  // svelte-ignore state_referenced_locally (Capture the adapter once during initialization.)
  capture(adapter);
</script>

{@render children()}
