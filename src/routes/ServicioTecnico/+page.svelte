<script>
  import Servicio from "../../components/CardServ.svelte";
  import Tipo from "../../components/CardTipoServ.svelte";
  // import Marquee from 'svelte-fast-marquee';
  // let play = true;
</script>

<div class="container">
  <div class="row my-5">
    <div class="col-12 pb-5">
      <h1 class="text-center">Servicios</h1>
    </div>
    <p class="fw-semibold fs-6">
      Damos servicio tecnico para Computadoras, Laptops, Tablets y Smartphones.
    </p>
    <p />
    <Servicio
      servicio="Instalación de programas"
      image="/src/assets/images/instalacion.webp"
    />
    <Servicio
      servicio="Mantenimiento"
      image="/src/assets/images/mantenimiento.webp"
    />
    <Servicio
      servicio="Reparación"
      image="/src/assets/images/reparacion.webp"
    />
    <p class="fw-semibold fs-6">
      Los servicios para Tablets y Smartphones solo los damos en nuestro local,
      para los otros dispositivos podemos atenderte en tu domicilio.
      <br />
      Selecciona abajo para hacer una solicitud y podamos agendarte una cita para
      tu atención. O para que nos puedas visitar.
    </p>
    <!-- svelte-ignore a11y-distracting-elements -->
    <marquee behavior="alternate">
      <h5>Selecciona una opción <i class="bi bi-arrow-down-short" /></h5>
    </marquee>

    <div class="row d-flex justify-content-around text-center">
      <Tipo
        tipo="TIENDA"
        image="/src/assets/images/home.svg"
        tipoURL="/ServicioTecnico/Tienda"
      />
      <Tipo
        tipo="SOLICITUD"
        image="/src/assets/images/home.svg"
        tipoURL="/ServicioTecnico/Solicitud"
      />
    </div>
  </div>
</div>
