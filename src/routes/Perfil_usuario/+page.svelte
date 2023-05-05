<script>
  import { checkAutorizacion, getCookie } from "../../auth";
  import { onMount } from "svelte";

  let usuario = {};
  let mostrarUsuario = async () => {
    try {
      const token = getCookie("minkaytec_auth");
      const respuesta = await fetch(
        "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/usuario",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          }
        }
      );
      const datos = await respuesta.json();
      usuario = datos;
      console.log(usuario);
    } catch (error) {
      console.log("No se pudo conectar a la base de datos:", error);
    }
  };

  onMount(async () => {
    if (!checkAutorizacion()) {
      window.location.href = "/";
    }
    await mostrarUsuario();
  });

</script>

<div class="container">
  <h2 class="text-center">Perfil de Usuario</h2>
  {#if usuario.estado === 1}
  <div class="user-profile">
    <div class="user-info">
       <p><strong>Nombre:</strong> {usuario.message.nombres}</p> 
       <p><strong>Email:</strong> {usuario.message.correo}</p>
      <!-- <p><strong>Role:</strong> {usuario.role}</p> -->
      <!-- <p>SI</p> -->
    </div>
  </div>
  {:else}
  <p>no</p>
  {/if}
</div>


