<script lang="ts">
    let {max = 10, onpop=()=>{alert("popped")}} = $props()
    let count = $state(0);

    function increment() {
        count++;
        if (count > max) {
            count = max;
            onpop();
        }
    }
</script>

<button onclick={increment}>{count}</button>