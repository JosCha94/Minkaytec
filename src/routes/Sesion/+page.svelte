<script>
    import { checkAutorizacion } from "../../auth";
     import { onMount } from "svelte";

// let Autorizado=false;
onMount(() => {
    
if (!checkAutorizacion()) {
    window.location.href = "/";
}
});
</script>

<div class="container text-center">
  <h1 class="">Sesion</h1>
</div>
