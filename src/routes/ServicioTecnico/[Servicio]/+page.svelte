<script>
  import Tipo from "../../../components/CardTipoServ.svelte";
  import { page } from "$app/stores";
  // import {caracteristicas,dispositivo} from "../../../stores/store";
  // console.log($page.params);
  let service = $page.params.Servicio;

</script>

<div class="container my-4">

  <h1 class="text-center my-5">{service}</h1>
  
  <div class="row">

    <div class="col-12 mb-4">
      <p class="fw-semibold">
        Selecciona el modo de atención para su {service} del dispositivo.
      </p>
      <div class="row d-flex justify-content-around text-center">
        <Tipo
          tipo="TIENDA"
          image="/src/assets/images/home.svg"
          tipoURL="/ServicioTecnico/{service}/Tienda"
        />
        <Tipo
          tipo="CASA"
          image="/src/assets/images/home.svg"
          tipoURL="/ServicioTecnico/{service}/Casa"
        />
        <Tipo
          tipo="REMOTA"
          image="/src/assets/images/remote.svg"
          tipoURL="/ServicioTecnico/{service}/Remota"
        />
      </div>
    </div>
  </div>
</div>
