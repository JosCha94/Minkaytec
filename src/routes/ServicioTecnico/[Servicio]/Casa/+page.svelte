<script>
  import { page } from "$app/stores";
  let service = $page.params.Servicio;
  let solicitud_rapi = true;
  let solicitud_norm = true;
  let dispositivo = "";
  let caracteristicas = "";
  let direccion = "";
  let hora = "";
  let fecha = "";

  // let validar = () => {
  //   if (!caracteristicas == "" && !dispositivo == "" && !direccion == "") {
  //     solicitud_rapi = false;
  //   } else if (
  //     !caracteristicas == "" &&
  //     !dispositivo == "" &&
  //     !direccion == "" &&
  //     !hora == "" &&
  //     !fecha == ""
  //   ) {
  //     solicitud_norm = false;
  //   }
  // };
</script>

<div class="container">
  <form action="">
    <div class="row mb-3">
      <h2 class="my-3 text-center">Servicio a Casa</h2>
      <div class="col-12 col-md-6 mb-4">
        <p class="fw-semibold">
          1.- Selecciona el tipo de dispositivo que deseas para {service}.
        </p>
        <select
          class="form-select form-select-lg mb-3"
          aria-label=".form-select-lg example"
          bind:value={dispositivo}
        >
          <option value="computadora">Computadora</option>
          <option value="laptop">LapTop</option>
          <option value="tablet">Tablet</option>
          <option value="smartphone">SmartPhone</option>
        </select>
      </div>
      <div class="col-12 mb-4">
        <p class="fw-semibold">
          2.- Indica las caracteristicas del dispositivo para su {service} e indicanos
          el problema.
        </p>
        <div class="form-floating d-none d-md-block">
          <textarea
            class="form-control w-75"
            placeholder="Leave a comment here"
            id="floatingTextarea"
            style="height: 100px;"
            bind:value={caracteristicas}
          />
          <label for="floatingTextarea">Caracteristicas</label>
        </div>
        <div class="form-floating d-block d-md-none">
          <textarea
            class="form-control w-100"
            placeholder="Leave a comment here"
            id="floatingTextarea_2"
            style="height: 100px;"
            bind:value={caracteristicas}
          />
          <label for="floatingTextarea_2">Caracteristicas</label>
        </div>
      </div>
      <p class="mb-3 fw-semibold">
        3.- Selecciona la dirección en el mapa o indica la direccion en la caja
        de texto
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
            bind:value={direccion}
          />
          <label for="floatingTextarea2">Indica la dirección</label>
        </div>
      </div>

      <p class="my-3 fw-semibold">
        4.- Indica la Hora y fecha propuesta para mostrar los tecnicos
        disponibles
      </p>

      <div class="col-12 col-md-6">
        <form action="#" method="post">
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
              bind:value={hora}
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
              bind:value={fecha}
              required
            />
          </div>
          <button
            type="submit"
            title="Necesitas una atención"
            class="btn btn-primary">Mostrar tecnicos sugeridos</button
          >
        </form>
      </div>
      <div class="col-12 col-md-6 bg-body">
        <label for="fechaPropuesta" class="form-label text-center"
          >Técnicos disponibles en la fecha propuesta</label
        >
      </div>
      <div class="col-12">
        <h4 class="my-3">Necesitas una atención rapida, haz clic:</h4>
        {#if !caracteristicas == "" && !dispositivo == "" && !direccion == ""}
          <button class="btn btn-primary" title="solicitud rapida"
            >Pronta atención</button
          >
        {:else}
          <button
            type="button"
            class="btn btn-primary"
            title="antes debes completar los puntos 1,2,3"
            >Pronta atención</button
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
