<script>
  // import { page } from "$app/stores";
  // let service = $page.params.Servicio;
let tecnicos =[];

  let datosSolicitud = {
    modo_atencion : "",  
    servicio : [],
    caracteristicas : "",
    direccion : "",
    tecnico : "",
    hora : "",
    fecha : "",
  }
  // let mostrarTecnicos = async () => {
  //   const respuesta = await fetch(
  //     "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/tecnico"
  //   );
  //   const datos = await respuesta.json();
  //   tecnicos = datos;
  //   // datosSolicitud = {}; 
  //   console.log(tecnicos)   
  // };
  // mostrarTecnicos();
</script>

<div class="container">
  <form action="">
    <div class="row mb-3">
      <h2 class="mt-3 mb-5 text-center">Solicitud</h2>

      <div class="col-12 col-md-6 mb-4">
        <p class="fw-semibold">- Selecciona el modo de atención.</p>
        <select
          class="form-select form-select-lg mb-3"
          aria-label=".form-select-lg example"
          bind:value={datosSolicitud.modo_atencion}
        >
        <option value=""></option>
          <option value="casa">A casa</option>
          <option value="remota">Remota</option>
        </select>
      </div>

      <div class="col-12 col-md-6 mb-4">
        <p class="fw-semibold">- Selecciona el o los servicios que deseas.</p>
        <div class="form-check-inline">
          <input
            class="form-check-input"
            type="checkbox"
            value="Reparación"
            bind:group={datosSolicitud.servicio}
            id="flexCheckDefault"
          />
          <label class="form-check-label" for="flexCheckDefault">
            Reparación
          </label>
        </div>
        <div class="form-check-inline">
          <input
            class="form-check-input"
            type="checkbox"
            value="Mantenimiento"
            bind:group={datosSolicitud.servicio}
            id="flexCheckMante"
          />
          <label class="form-check-label" for="flexCheckChecked">
            Mantenimiento
          </label>
        </div>
        <div class="form-check-inline">
          <input
            class="form-check-input"
            type="checkbox"
            value="Instalación de programas"
            bind:group={datosSolicitud.servicio}
            id="flexCheckInsta"
          />
          <label class="form-check-label" for="flexCheckChecked">
            Instalación de programas
          </label>
        </div>
      </div>

      <div class="col-12 mb-4">
        <p class="fw-semibold">
          - Indicanos las caracteristicas del dispositivo y el problema que
          tiene para su atención.
        </p>
        <div class="form-floating">
          <textarea
            class="form-control w-100"
            placeholder="Leave a comment here"
            id="floatingTextarea_2"
            style="height: 100px;"
            bind:value={datosSolicitud.caracteristicas}
          />
          <label for="floatingTextarea_2">Caracteristicas</label>
        </div>
      </div>

      {#if datosSolicitud.modo_atencion == "casa"}
        <div class="col-12 mb-4">
          <div class="row">
            <p class="mb-3 fw-semibold">
              - Selecciona la dirección en el mapa o indica la dirección en la
              caja de texto
            </p>
            <div class="col-12 col-md-6">
              <!-- svelte-ignore a11y-missing-attribute -->
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15308.721884520657!2d-71.53678579999999!3d-16.415658249999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses-419!2spe!4v1677000899171!5m2!1ses-419!2spe"
                width="600"
                height="450"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                class="mapa"
              />
            </div>
            <div class="col-12 col-md-6 mt-3 mt-md-0 bg-body">
              <div class="form-floating">
                <textarea
                  class="form-control"
                  placeholder="Leave a comment here"
                  id="floatingTextarea2"
                  style="height: 100px"
                  bind:value={datosSolicitud.direccion}
                />
                <label for="floatingTextarea2">Indica la dirección</label>
              </div>
            </div>
          </div>
        </div>
      {/if}
      <div class="col-12 col-md-6 mb-4">
        <p class="my-3 fw-semibold">- Selecciona a uno de nuestros tecnicos</p>
        <!-- {#each tecnicos as tecnico}
        <div class="form-check">
          <input
            type="radio"
            class="form-check-input"
            id={'radio'+tecnico.idUsuarioRol}
            name="tecnico"
            value={tecnico.idUsuarioRol}
            bind:group={datosSolicitud.tecnico}
            checked
          />{tecnico.nombres+' '+tecnico.apellidos}
          <label class="form-check-label" for={'radio'+tecnico.idUsuarioRol} />
        </div>
        {/each} -->
      </div>

      <div class="col-12 col-md-6 mb-4">
        <p class="my-3 fw-semibold">
          - Indica la Hora y fecha propuesta para mostrar los tecnicos
          disponibles
        </p>

          <div class="mb-3">
            <label for="horaPropuesta" class="form-label"
              >Hora propuesta
            </label><small id="requerido" class="text-danger"> * </small>
            <input
              type="time"
              class="form-control"
              id="horaPropuesta"
              min="08:00"
              max="22:00"
              bind:value={datosSolicitud.hora}
              required
            />
          </div>
          <div class="mb-3">
            <label for="fechaPropuesta" class="form-label"
              >Fecha propuesta</label
            ><small id="requerido" class="text-danger"> * </small>
            <input
              type="date"
              class="form-control"
              id="fechaPropuesta"
              min="2023-01-01"
              bind:value={datosSolicitud.fecha}
              required
            />
          </div>

      </div>

      <div class="col-12 text-center">
        {#if datosSolicitud.modo_atencion == "casa" && !datosSolicitud.caracteristicas == "" && !datosSolicitud.servicio == "" && !datosSolicitud.direccion == "" && !datosSolicitud.tecnico == "" && !datosSolicitud.hora == "" && !datosSolicitud.fecha == ""}
          <button class="btn btn-primary" title="Hacer Solicitud"
            >Hacer Solicitud</button
          >
        {:else if datosSolicitud.modo_atencion == "remota" && !datosSolicitud.caracteristicas == "" && !datosSolicitud.servicio == "" && !datosSolicitud.tecnico == "" && !datosSolicitud.hora == "" && !datosSolicitud.fecha == ""}
          <button class="btn btn-primary" title="Hacer Solicitud"
            >Hacer Solicitud</button          >
        {:else}
          <button
            type="button"
            class="btn btn-danger"
            title="Antes debes completar todos los campos para hacer una solicitud"
            >Hacer Solicitud</button
          >
        {/if}
      </div>
      <!-- </div> -->
    </div>
  </form>
</div>

<style>
  @media (max-width: 768px) {
    .mapa {
      width: 450px;
    }
  }
</style>
