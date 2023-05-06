<script>
  import { checkAutorizacion, getCookie } from "../../auth";
  import { onMount } from "svelte";
  import Swal from "sweetalert2";
  let datosUsuario = {
    nombres: "",
    apellidos: "",
    tipo_documento: "",
    numero_documento: "",
    telefono: "",
    correo: "",
  };
  let perfilVisible = true;
  let soliCitas = true;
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
          },
        }
      );
      const datos = await respuesta.json();
      usuario = datos;
      datosUsuario = {
        nombres: usuario.message.nombres,
        apellidos: usuario.message.apellidos,
        tipo_documento: usuario.message.tipo_documento,
        numero_documento: usuario.message.numero_documento,
        telefono: usuario.message.telefono,
        correo: usuario.message.correo,
      };
      // console.log(usuario);
    } catch (error) {
      console.log("No se pudo conectar a la base de datos:", error);
    }
  };

  let editar = false;
  function editarPerfil() {
    editar = !editar;
  }

  onMount(async () => {
    if (!checkAutorizacion()) {
      window.location.href = "/";
    }
    await mostrarUsuario();
  });
  
  let actualizarUsuario = async () => {
    try{
    const Usuario = {
      nombres: datosUsuario.nombres,
      apellidos: datosUsuario.apellidos,
      tipo_documento: datosUsuario.tipo_documento,
      numero_documento: datosUsuario.numero_documento,
      telefono: datosUsuario.telefono,
      correo: datosUsuario.correo,
    };
    const token = getCookie("minkaytec_auth");
    const respuesta = await fetch(
      "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/usuarioupdate",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(Usuario),
      }
    );
    const data = await respuesta.json();
    Swal.fire({
      title: data.estado == 1 ? "¡Usuario Actualizado!" : "¡Error!",
      text: data.message,
      icon: data.estado == 1 ? "success" : "error",
      confirmButtonText: "Aceptar",
    }).then((result) => {
      if (data.estado == 1) {
        mostrarUsuario();
        editar=false;
      }
    });
  }catch(error){
    Swal.fire({
        title: "¡Error!",
        text: 'No se puede iniciar sesion por el momento, intentelo mas tarde',
        icon: "error",
        confirmButtonText: "Aceptar"
      });
  }
  };
</script>

<div class="container">
  <h2 class="text-center">Perfil de Usuario</h2>
  {#if usuario.estado === 1}
    <div class="row my-3 {perfilVisible ? '' : 'd-none'}">
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputNombre" class="form-label">Nombre</label>
          <input
            type="email"
            class="form-control"
            id="InputNombre"
            bind:value={datosUsuario.nombres}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputApellidos" class="form-label">Apellidos</label>
          <input
            type="email"
            class="form-control"
            id="InputApellidos"
            bind:value={datosUsuario.apellidos}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputCorreo" class="form-label">Correo Electronico</label>
          <input
            type="email"
            class="form-control"
            id="InputCorreo"
            bind:value={datosUsuario.correo}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputTelefono" class="form-label">Telefono</label>
          <input
            type="email"
            class="form-control"
            id="InputTelefono"
            bind:value={datosUsuario.telefono}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputDocumentoID" class="form-label"
            >{usuario.message.tipo_documento}</label
          >
          <input
            type="email"
            class="form-control"
            id="InputDocumentoID"
            placeholder={usuario.message.numero_documento}
            readonly
          />
        </div>
      </div>
      <div class="col-12 col-md-6 text-center">
        <button
          class="btn btn-warning d-inline-block mt-4 {!editar ? '' : 'd-none'}"
          on:click={editarPerfil}>Editar Perfil</button
        >
        <button
          class="btn btn-warning d-inline-block mt-4 me-4 {editar
            ? ''
            : 'd-none'}"
          on:click={actualizarUsuario}>Actualizar Perfil</button
        >
        <button
          class="btn btn-danger d-inline-block mt-4 ms-4 {editar
            ? ''
            : 'd-none'}"
          on:click={editarPerfil}>Cancelar</button
        >
      </div>
    </div>
    <div class="row">
      <button on:click={ () => perfilVisible = !perfilVisible }>
        {perfilVisible ? 'Ocultar perfil de usuario' : 'Mostrar perfil de usuario'}
      </button>
    </div>
  {:else}
    <p>no</p>
  {/if}
</div>
<div class="container">
  <h2 class="text-center">Solicitudes/Citas</h2>
  {#if usuario.estado === 1}
    <div class="row my-3 {soliCitas ? '' : 'd-none'}">
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputNombre" class="form-label">Nombre</label>
          <input
            type="email"
            class="form-control"
            id="InputNombre"
            bind:value={datosUsuario.nombres}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputApellidos" class="form-label">Apellidos</label>
          <input
            type="email"
            class="form-control"
            id="InputApellidos"
            bind:value={datosUsuario.apellidos}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputCorreo" class="form-label">Correo Electronico</label>
          <input
            type="email"
            class="form-control"
            id="InputCorreo"
            bind:value={datosUsuario.correo}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputTelefono" class="form-label">Telefono</label>
          <input
            type="email"
            class="form-control"
            id="InputTelefono"
            bind:value={datosUsuario.telefono}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputDocumentoID" class="form-label"
            >{usuario.message.tipo_documento}</label
          >
          <input
            type="email"
            class="form-control"
            id="InputDocumentoID"
            placeholder={usuario.message.numero_documento}
            readonly
          />
        </div>
      </div>
      <div class="col-12 col-md-6 text-center">
        <button
          class="btn btn-warning d-inline-block mt-4 {!editar ? '' : 'd-none'}"
          on:click={editarPerfil}>Editar Perfil</button
        >
        <button
          class="btn btn-warning d-inline-block mt-4 me-4 {editar
            ? ''
            : 'd-none'}"
          on:click={actualizarUsuario}>Actualizar Perfil</button
        >
        <button
          class="btn btn-danger d-inline-block mt-4 ms-4 {editar
            ? ''
            : 'd-none'}"
          on:click={editarPerfil}>Cancelar</button
        >
      </div>
    </div>
    <div class="row">
      <button on:click={ () => soliCitas = !soliCitas }>
        {soliCitas? 'Ocultar Solicitudes/Citas' : 'Mostrar Solicitudes/Citas'}
      </button>
    </div>
  {:else}
    <p>no</p>
  {/if}
</div>

