"use strict";


/* ==========================================================
   ELEMENTOS DEL DOM
========================================================== */

const formulario =
  document.getElementById(
    "formulario-busqueda"
  );


const campoPais =
  document.getElementById(
    "buscar"
  );


const botonBuscar =
  document.getElementById(
    "boton-buscar"
  );


const zonaMensajes =
  document.getElementById(
    "zona-mensajes"
  );


const loader =
  document.getElementById(
    "loader"
  );


const encabezadoResultados =
  document.getElementById(
    "encabezado-resultados"
  );


const resumenResultados =
  document.getElementById(
    "resumen-resultados"
  );


const contenedorResultados =
  document.getElementById(
    "resultados"
  );


const seccionResultados =
  document.getElementById(
    "resultados-seccion"
  );


const cintaTrack =
  document.getElementById(
    "cinta-track"
  );


const contadorPaises =
  document.getElementById(
    "contador-paises"
  );


const botonMenu =
  document.getElementById(
    "boton-menu"
  );


const menuPrincipal =
  document.getElementById(
    "menu-principal"
  );


const botonIrBuscador =
  document.getElementById(
    "ir-buscador"
  );


const botonEnfocarBuscador =
  document.getElementById(
    "enfocar-buscador"
  );


const botonVolverArriba =
  document.getElementById(
    "volver-arriba"
  );


const paisesDestacados =
  document.querySelectorAll(
    ".pais-destacado"
  );



/* ==========================================================
   API
========================================================== */

const API_URL =
  "https://api.restcountries.com/countries/v5";


/*
 * AQUÍ PEGA LA MISMA CLAVE
 * QUE YA TIENES FUNCIONANDO.
 */
const API_KEY =
  "rc_live_7472f43045c14c318ae4f41a71280807";


let ultimaBusqueda = "";


let mapasActivos = [];



/* ==========================================================
   TRADUCCIONES
========================================================== */

const traduccionesGeograficas = {

  Africa:
    "África",

  Antarctica:
    "Antártida",

  Asia:
    "Asia",

  Europe:
    "Europa",

  "North America":
    "América del Norte",

  "South America":
    "América del Sur",

  Oceania:
    "Oceanía",

  Caribbean:
    "Caribe",

  "Central America":
    "América Central",

  "Eastern Africa":
    "África Oriental",

  "Middle Africa":
    "África Central",

  "Northern Africa":
    "África del Norte",

  "Southern Africa":
    "África Austral",

  "Western Africa":
    "África Occidental",

  "Central Asia":
    "Asia Central",

  "Eastern Asia":
    "Asia Oriental",

  "South-Eastern Asia":
    "Sudeste Asiático",

  "Southern Asia":
    "Asia Meridional",

  "Western Asia":
    "Asia Occidental",

  "Eastern Europe":
    "Europa Oriental",

  "Northern Europe":
    "Europa del Norte",

  "Southern Europe":
    "Europa del Sur",

  "Western Europe":
    "Europa Occidental",

  "Australia and New Zealand":
    "Australia y Nueva Zelanda",

  Melanesia:
    "Melanesia",

  Micronesia:
    "Micronesia",

  Polynesia:
    "Polinesia"

};



/* ==========================================================
   INTERFAZ
========================================================== */

function destruirMapas() {

  mapasActivos.forEach(
    function (mapa) {

      mapa.remove();

    }
  );


  mapasActivos = [];
}



function ocultarResultados() {

  destruirMapas();


  contenedorResultados.innerHTML =
    "";


  resumenResultados.textContent =
    "";


  encabezadoResultados.classList.add(
    "d-none"
  );


  seccionResultados.classList.add(
    "d-none"
  );
}



function limpiarEstadoBusqueda() {

  zonaMensajes.innerHTML =
    "";


  formulario.classList.remove(
    "tiene-error"
  );


  campoPais.classList.remove(
    "is-invalid"
  );
}



function limpiarTodo() {

  limpiarEstadoBusqueda();


  ocultarResultados();
}



/* ==========================================================
   MENSAJES
========================================================== */

function mostrarMensaje(
  texto,
  tipo = "danger"
) {

  zonaMensajes.innerHTML =
    "";


  formulario.classList.add(
    "tiene-error"
  );


  const configuracion = {

    danger: {

      icono:
        "fa-solid fa-circle-xmark",

      titulo:
        "No se pudo realizar la búsqueda"

    },


    warning: {

      icono:
        "fa-solid fa-triangle-exclamation",

      titulo:
        "Revisa la búsqueda"

    },


    info: {

      icono:
        "fa-solid fa-circle-info",

      titulo:
        "Información"

    },


    success: {

      icono:
        "fa-solid fa-circle-check",

      titulo:
        "Búsqueda completada"

    }

  };


  const estado =
    configuracion[tipo] ||
    configuracion.info;


  const alerta =
    document.createElement(
      "div"
    );


  const icono =
    document.createElement(
      "span"
    );


  const contenido =
    document.createElement(
      "div"
    );


  const titulo =
    document.createElement(
      "strong"
    );


  const descripcion =
    document.createElement(
      "p"
    );


  alerta.className =
    `mensaje-busqueda mensaje-${tipo}`;


  alerta.setAttribute(
    "role",
    "alert"
  );


  icono.className =
    "mensaje-busqueda-icono";


  icono.innerHTML = `
    <i class="${estado.icono}"></i>
  `;


  titulo.textContent =
    estado.titulo;


  descripcion.textContent =
    texto;


  contenido.appendChild(
    titulo
  );


  contenido.appendChild(
    descripcion
  );


  alerta.appendChild(
    icono
  );


  alerta.appendChild(
    contenido
  );


  zonaMensajes.appendChild(
    alerta
  );
}



/* ==========================================================
   VALIDACIÓN
========================================================== */

function validarCampo(
  nombre
) {

  if (
    nombre.length === 0
  ) {

    mostrarMensaje(
      "Escribe el nombre de un país antes de realizar la búsqueda.",
      "warning"
    );


    campoPais.classList.add(
      "is-invalid"
    );


    campoPais.focus();


    return false;
  }


  if (
    nombre.length < 3
  ) {

    mostrarMensaje(
      "Escribe al menos 3 letras para buscar un país.",
      "warning"
    );


    campoPais.classList.add(
      "is-invalid"
    );


    campoPais.focus();


    return false;
  }


  return true;
}



/* ==========================================================
   LOADER
========================================================== */

function cambiarEstadoCarga(
  cargando
) {

  loader.classList.toggle(
    "d-none",
    !cargando
  );


  campoPais.disabled =
    cargando;


  botonBuscar.disabled =
    cargando;


  if (cargando) {

    botonBuscar.innerHTML = `

      <span
        class="spinner-border spinner-border-sm"
        aria-hidden="true"
      ></span>

      <span>
        Buscando
      </span>

    `;

  } else {

    botonBuscar.innerHTML = `

      <i
        class="fa-solid fa-magnifying-glass"
      ></i>

      <span>
        Buscar
      </span>

    `;
  }
}



/* ==========================================================
   IR AL BUSCADOR
========================================================== */

function enfocarBuscador() {

  document
    .getElementById(
      "inicio"
    )
    .scrollIntoView({

      behavior:
        "smooth",

      block:
        "start"

    });


  window.setTimeout(
    function () {

      campoPais.focus();

    },
    420
  );
}



/* ==========================================================
   DATOS
========================================================== */

function traducirGeografia(
  valor
) {

  if (!valor) {

    return "No disponible";
  }


  return (
    traduccionesGeograficas[
      valor
    ] ||
    valor
  );
}



function obtenerCapitales(
  capitales
) {

  if (
    !Array.isArray(
      capitales
    ) ||
    capitales.length === 0
  ) {

    return "No disponible";
  }


  return capitales
    .map(
      function (capital) {

        return (
          typeof capital === "string"
            ?
            capital
            :
            capital.name ||
            "No disponible"
        );
      }
    )
    .join(", ");
}



function traducirIdioma(
  idioma
) {

  if (!idioma) {

    return "No disponible";
  }


  if (
    typeof idioma ===
      "string"
  ) {

    return idioma;
  }


  const codigo =
    idioma.code ||
    idioma.alpha_2 ||
    idioma.iso_639_1 ||
    idioma.iso639_1;


  if (
    codigo &&
    typeof Intl !==
      "undefined" &&
    Intl.DisplayNames
  ) {

    try {

      const nombresIdiomas =
        new Intl.DisplayNames(
          ["es"],
          {
            type:
              "language"
          }
        );


      const traduccion =
        nombresIdiomas.of(
          codigo.toLowerCase()
        );


      if (traduccion) {

        return (
          traduccion
            .charAt(0)
            .toUpperCase() +
          traduccion.slice(1)
        );
      }

    } catch (error) {

      /* Se conserva
         el nombre original. */

    }
  }


  return (
    idioma.name ||
    "No disponible"
  );
}



function obtenerIdiomas(
  idiomas
) {

  if (!idiomas) {

    return "No disponible";
  }


  if (
    Array.isArray(
      idiomas
    )
  ) {

    return idiomas
      .map(
        traducirIdioma
      )
      .join(", ");
  }


  return Object
    .values(
      idiomas
    )
    .map(
      traducirIdioma
    )
    .join(", ");
}



function traducirMoneda(
  moneda
) {

  if (!moneda) {

    return "No disponible";
  }


  const codigo =
    moneda.code;


  let nombre =
    moneda.name ||
    "No disponible";


  if (
    codigo &&
    typeof Intl !==
      "undefined" &&
    Intl.DisplayNames
  ) {

    try {

      const nombresMonedas =
        new Intl.DisplayNames(
          ["es"],
          {
            type:
              "currency"
          }
        );


      const traducida =
        nombresMonedas.of(
          codigo
        );


      if (traducida) {

        nombre =
          traducida
            .charAt(0)
            .toUpperCase() +
          traducida.slice(1);
      }

    } catch (error) {

      /* Mantiene el nombre
         original. */

    }
  }


  return codigo
    ?
      `${nombre} (${codigo})`
    :
      nombre;
}



function obtenerMonedas(
  monedas
) {

  if (!monedas) {

    return "No disponible";
  }


  if (
    Array.isArray(
      monedas
    )
  ) {

    return monedas
      .map(
        traducirMoneda
      )
      .join(", ");
  }


  return Object
    .entries(
      monedas
    )
    .map(
      function (
        [codigo, moneda]
      ) {

        return traducirMoneda({

          ...moneda,

          code:
            moneda.code ||
            codigo

        });
      }
    )
    .join(", ");
}



/* ==========================================================
   NOMBRE DEL PAÍS
========================================================== */

function obtenerNombrePais(
  pais
) {

  const traducciones =
    pais.names?.translations ||
    {};


  const claves = [

    "spa",

    "es",

    "spanish"

  ];


  let traduccion =
    null;


  claves.some(
    function (clave) {

      if (
        traducciones[clave]
      ) {

        traduccion =
          traducciones[clave];


        return true;
      }


      return false;
    }
  );


  let comun =
    traduccion?.common ||
    pais.names?.common ||
    "Nombre no disponible";


  const oficial =
    traduccion?.official ||
    pais.names?.official ||
    "Nombre oficial no disponible";


  const codigo =
    pais.codes?.alpha_2;


  if (
    codigo &&
    typeof Intl !==
      "undefined" &&
    Intl.DisplayNames
  ) {

    try {

      const regiones =
        new Intl.DisplayNames(
          ["es"],
          {
            type:
              "region"
          }
        );


      const nombreTraducido =
        regiones.of(
          codigo
        );


      if (
        nombreTraducido
      ) {

        comun =
          nombreTraducido;
      }

    } catch (error) {

      /* Se conserva
         el nombre de la API. */

    }
  }


  return {

    comun,

    oficial

  };
}



/* ==========================================================
   NORMALIZACIÓN
========================================================== */

function normalizarNombre(
  nombre
) {

  return nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(
      /[\u0300-\u036f]/g,
      ""
    )
    .trim();
}



function filtrarCoincidenciasExactas(
  paises,
  nombreBuscado
) {

  const buscado =
    normalizarNombre(
      nombreBuscado
    );


  return paises.filter(
    function (pais) {

      const nombres = [

        pais.names?.common,

        pais.names?.official

      ];


      const traducciones =
        Object.values(
          pais.names?.translations ||
          {}
        );


      traducciones.forEach(
        function (
          traduccion
        ) {

          nombres.push(

            traduccion.common,

            traduccion.official

          );
        }
      );


      return nombres.some(
        function (nombre) {

          return (

            typeof nombre ===
              "string" &&

            normalizarNombre(
              nombre
            ) === buscado

          );
        }
      );
    }
  );
}



/* ==========================================================
   CINTA DE PAÍSES
========================================================== */

function nombrePaisPorCodigo(
  codigo,
  nombreAlternativo
) {

  if (
    !codigo ||
    !Intl.DisplayNames
  ) {

    return nombreAlternativo;
  }


  try {

    const regiones =
      new Intl.DisplayNames(
        ["es"],
        {
          type:
            "region"
        }
      );


    return (
      regiones.of(
        codigo
      ) ||
      nombreAlternativo
    );

  } catch (error) {

    return nombreAlternativo;
  }
}



function crearPaisCinta(
  pais
) {

  const boton =
    document.createElement(
      "button"
    );


  const bandera =
    pais.flag?.emoji ||
    "🌐";


  const codigo =
    pais.codes?.alpha_2 ||
    "";


  const nombreOriginal =
    pais.names?.common ||
    "";


  const nombreVisible =
    nombrePaisPorCodigo(
      codigo,
      nombreOriginal
    );


  boton.type =
    "button";


  boton.className =
    "pais-cinta";


  boton.dataset.pais =
    nombreOriginal;


  boton.innerHTML = `

    <span class="bandera-cinta">
      ${bandera}
    </span>

    <span>
      ${nombreVisible}
    </span>

  `;


  boton.addEventListener(
    "click",
    function () {

      ejecutarBusqueda(
        boton.dataset.pais
      );

    }
  );


  return boton;
}



function crearGrupoCinta(
  paises
) {

  const grupo =
    document.createElement(
      "div"
    );


  grupo.className =
    "cinta-grupo";


  paises.forEach(
    function (pais) {

      grupo.appendChild(
        crearPaisCinta(
          pais
        )
      );

    }
  );


  return grupo;
}



/* ==========================================================
   CARGAR PAÍSES DE LA CINTA
========================================================== */

async function cargarPaisesCinta() {

  try {

    const offsets = [

      0,

      100,

      200

    ];


    const peticiones =
      offsets.map(
        async function (
          offset
        ) {

          const parametros =
            new URLSearchParams({

              limit:
                "100",

              offset:
                String(offset),

              response_fields:
                "names.common,codes.alpha_2,flag.emoji"

            });


          const respuesta =
            await fetch(

              `${API_URL}?${parametros.toString()}`,

              {

                headers: {

                  Authorization:
                    `Bearer ${API_KEY}`,

                  Accept:
                    "application/json"

                }

              }

            );


          if (
            !respuesta.ok
          ) {

            throw new Error(
              `Error al cargar países: ${respuesta.status}`
            );
          }


          return respuesta.json();
        }
      );


    const respuestas =
      await Promise.all(
        peticiones
      );


    let paises = [];


    respuestas.forEach(
      function (
        respuesta
      ) {

        paises =
          paises.concat(
            respuesta.data?.objects ||
            []
          );

      }
    );


    const unicos =
      new Map();


    paises.forEach(
      function (pais) {

        const codigo =
          pais.codes?.alpha_2;


        if (codigo) {

          unicos.set(
            codigo,
            pais
          );

        }

      }
    );


    paises =
      Array.from(
        unicos.values()
      );


    paises.sort(
      function (
        a,
        b
      ) {

        const nombreA =
          nombrePaisPorCodigo(

            a.codes?.alpha_2,

            a.names?.common

          );


        const nombreB =
          nombrePaisPorCodigo(

            b.codes?.alpha_2,

            b.names?.common

          );


        return nombreA.localeCompare(
          nombreB,
          "es"
        );
      }
    );


    contadorPaises.textContent =
      paises.length;


    cintaTrack.innerHTML =
      "";


    cintaTrack.appendChild(
      crearGrupoCinta(
        paises
      )
    );


    cintaTrack.appendChild(
      crearGrupoCinta(
        paises
      )
    );


  } catch (error) {

    console.error(
      "No fue posible cargar la cinta de países:",
      error
    );


    cargarCintaAlternativa();

  }
}



/* ==========================================================
   CINTA ALTERNATIVA
========================================================== */

function cargarCintaAlternativa() {

  const paises = [

    {

      names: {
        common:
          "Ecuador"
      },

      codes: {
        alpha_2:
          "EC"
      },

      flag: {
        emoji:
          "🇪🇨"
      }

    },


    {

      names: {
        common:
          "Argentina"
      },

      codes: {
        alpha_2:
          "AR"
      },

      flag: {
        emoji:
          "🇦🇷"
      }

    },


    {

      names: {
        common:
          "Brazil"
      },

      codes: {
        alpha_2:
          "BR"
      },

      flag: {
        emoji:
          "🇧🇷"
      }

    },


    {

      names: {
        common:
          "Canada"
      },

      codes: {
        alpha_2:
          "CA"
      },

      flag: {
        emoji:
          "🇨🇦"
      }

    },


    {

      names: {
        common:
          "Spain"
      },

      codes: {
        alpha_2:
          "ES"
      },

      flag: {
        emoji:
          "🇪🇸"
      }

    },


    {

      names: {
        common:
          "Japan"
      },

      codes: {
        alpha_2:
          "JP"
      },

      flag: {
        emoji:
          "🇯🇵"
      }

    }

  ];


  cintaTrack.innerHTML =
    "";


  cintaTrack.appendChild(
    crearGrupoCinta(
      paises
    )
  );


  cintaTrack.appendChild(
    crearGrupoCinta(
      paises
    )
  );
}



/* ==========================================================
   CREAR DATOS
========================================================== */

function crearDato(
  etiqueta,
  valor,
  icono
) {

  const elemento =
    document.createElement(
      "li"
    );


  const contenedorIcono =
    document.createElement(
      "span"
    );


  const iconoElemento =
    document.createElement(
      "i"
    );


  const contenido =
    document.createElement(
      "div"
    );


  const titulo =
    document.createElement(
      "strong"
    );


  const texto =
    document.createElement(
      "p"
    );


  elemento.className =
    "dato-pais";


  contenedorIcono.className =
    "dato-icono";


  iconoElemento.className =
    icono;


  titulo.textContent =
    etiqueta;


  texto.textContent =
    valor;


  contenedorIcono.appendChild(
    iconoElemento
  );


  contenido.appendChild(
    titulo
  );


  contenido.appendChild(
    texto
  );


  elemento.appendChild(
    contenedorIcono
  );


  elemento.appendChild(
    contenido
  );


  return elemento;
}



/* ==========================================================
   MAPA
========================================================== */

function calcularZoom(
  area
) {

  if (
    typeof area !==
      "number"
  ) {

    return 5;
  }


  if (
    area < 10000
  ) {

    return 7;
  }


  if (
    area < 100000
  ) {

    return 6;
  }


  if (
    area < 500000
  ) {

    return 5;
  }


  if (
    area < 2000000
  ) {

    return 4;
  }


  return 3;
}



function inicializarMapa(
  informacion
) {

  if (
    typeof L ===
      "undefined"
  ) {

    console.error(
      "Leaflet no está disponible."
    );


    return;
  }


  const mapa =
    L.map(
      informacion.id,
      {

        scrollWheelZoom:
          false,

        zoomControl:
          true

      }
    );


  mapa.setView(

    [
      informacion.latitud,
      informacion.longitud
    ],

    informacion.zoom

  );


  L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {

      maxZoom:
        19,

      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

    }
  ).addTo(
    mapa
  );


  const icono =
    L.divIcon({

      className:
        "marcador-atlas-contenedor",

      html: `

        <div class="marcador-atlas">

          <i class="fa-solid fa-location-dot"></i>

        </div>

      `,

      iconSize:
        [40, 40],

      iconAnchor:
        [20, 36],

      popupAnchor:
        [0, -32]

    });


  const marcador =
    L.marker(

      [
        informacion.latitud,
        informacion.longitud
      ],

      {
        icon: icono
      }

    )
      .addTo(
        mapa
      );


  marcador.bindPopup(
    `

      <div class="popup-pais">

        <span class="popup-bandera">
          ${informacion.bandera}
        </span>

        <strong>
          ${informacion.nombre}
        </strong>

        <span>
          Capital:
          ${informacion.capital}
        </span>

      </div>

    `
  );


  L.control
    .scale({

      imperial:
        false,

      position:
        "bottomleft"

    })
    .addTo(
      mapa
    );


  mapasActivos.push(
    mapa
  );


  window.setTimeout(
    function () {

      mapa.invalidateSize();

    },
    200
  );
}



/* ==========================================================
   CREAR TARJETA
========================================================== */

function crearTarjetaPais(
  pais,
  indice
) {

  const nombres =
    obtenerNombrePais(
      pais
    );


  const tarjeta =
    document.createElement(
      "article"
    );


  tarjeta.className =
    "tarjeta-pais";



  /* CABECERA */

  const cabecera =
    document.createElement(
      "div"
    );


  cabecera.className =
    "cabecera-pais";


  const cabeceraIdentidad =
    document.createElement(
      "div"
    );


  cabeceraIdentidad.className =
    "cabecera-identidad";


  const banderaMini =
    document.createElement(
      "span"
    );


  banderaMini.className =
    "bandera-mini-pais";


  banderaMini.textContent =
    pais.flag?.emoji ||
    "🌐";


  const identidad =
    document.createElement(
      "div"
    );


  identidad.className =
    "identificacion-pais";


  const nombre =
    document.createElement(
      "h2"
    );


  nombre.className =
    "nombre-pais";


  nombre.textContent =
    nombres.comun;


  const oficial =
    document.createElement(
      "p"
    );


  oficial.className =
    "nombre-oficial";


  oficial.textContent =
    nombres.oficial;


  identidad.appendChild(
    nombre
  );


  identidad.appendChild(
    oficial
  );


  cabeceraIdentidad.appendChild(
    banderaMini
  );


  cabeceraIdentidad.appendChild(
    identidad
  );


  const codigos =
    document.createElement(
      "div"
    );


  codigos.className =
    "codigos-pais";


  const codigo2 =
    pais.codes?.alpha_2 ||
    "--";


  const codigo3 =
    pais.codes?.alpha_3 ||
    "---";


  codigos.innerHTML = `

    <span>

      <i class="fa-solid fa-tag"></i>

      ${codigo2}

    </span>

    <span>

      <i class="fa-solid fa-barcode"></i>

      ${codigo3}

    </span>

  `;


  cabecera.appendChild(
    cabeceraIdentidad
  );


  cabecera.appendChild(
    codigos
  );



  /* CONTENIDO */

  const contenido =
    document.createElement(
      "div"
    );


  contenido.className =
    "contenido-pais";



  /* BANDERA */

  const bloqueBandera =
    document.createElement(
      "div"
    );


  bloqueBandera.className =
    "bloque-bandera";


  const etiquetaBandera =
    document.createElement(
      "span"
    );


  etiquetaBandera.className =
    "etiqueta-bandera";


  etiquetaBandera.innerHTML = `

    <i class="fa-regular fa-flag"></i>

    <span>
      Bandera nacional
    </span>

  `;


  const imagenBandera =
    document.createElement(
      "img"
    );


  imagenBandera.className =
    "bandera-pais";


  imagenBandera.src =
    pais.flag?.url_svg ||
    pais.flag?.url_png ||
    "";


  imagenBandera.alt =
    pais.flag?.description ||
    `Bandera de ${nombres.comun}`;


  imagenBandera.loading =
    "lazy";


  bloqueBandera.appendChild(
    etiquetaBandera
  );


  bloqueBandera.appendChild(
    imagenBandera
  );



  /* INFORMACIÓN */

  const informacion =
    document.createElement(
      "div"
    );


  informacion.className =
    "informacion-pais";


  const lista =
    document.createElement(
      "ul"
    );


  lista.className =
    "datos-pais";


  const capital =
    obtenerCapitales(
      pais.capitals
    );


  const continente =
    (
      pais.continents ||
      []
    )
      .map(
        traducirGeografia
      )
      .join(", ")
      ||
    traducirGeografia(
      pais.region
    );


  const subregion =
    traducirGeografia(
      pais.subregion
    );


  const poblacion =
    typeof pais.population ===
      "number"
      ?
      pais.population.toLocaleString(
        "es-EC"
      )
      :
      "No disponible";


  const idiomas =
    obtenerIdiomas(
      pais.languages
    );


  const monedas =
    obtenerMonedas(
      pais.currencies
    );


  const areaNumero =
    pais.area?.kilometers;


  const area =
    typeof areaNumero ===
      "number"
      ?
      `${areaNumero.toLocaleString(
        "es-EC"
      )} km²`
      :
      "No disponible";


  const zonasHorarias =
    Array.isArray(
      pais.timezones
    ) &&
    pais.timezones.length > 0
      ?
      pais.timezones.join(", ")
      :
      "No disponible";


  lista.appendChild(
    crearDato(
      "Capital",
      capital,
      "fa-solid fa-landmark"
    )
  );


  lista.appendChild(
    crearDato(
      "Continente",
      continente,
      "fa-solid fa-earth-americas"
    )
  );


  lista.appendChild(
    crearDato(
      "Subregión",
      subregion,
      "fa-solid fa-map-location-dot"
    )
  );


  lista.appendChild(
    crearDato(
      "Población",
      poblacion,
      "fa-solid fa-users"
    )
  );


  lista.appendChild(
    crearDato(
      "Idiomas",
      idiomas,
      "fa-solid fa-language"
    )
  );


  lista.appendChild(
    crearDato(
      "Moneda",
      monedas,
      "fa-solid fa-coins"
    )
  );


  lista.appendChild(
    crearDato(
      "Área",
      area,
      "fa-solid fa-maximize"
    )
  );


  lista.appendChild(
    crearDato(
      "Zona horaria",
      zonasHorarias,
      "fa-regular fa-clock"
    )
  );


  informacion.appendChild(
    lista
  );


  contenido.appendChild(
    bloqueBandera
  );


  contenido.appendChild(
    informacion
  );



  /* MAPA */

  const latitud =
    pais.coordinates?.lat;


  const longitud =
    pais.coordinates?.lng;


  let seccionMapa =
    null;


  let mapaInfo =
    null;


  if (
    typeof latitud ===
      "number" &&
    typeof longitud ===
      "number"
  ) {

    seccionMapa =
      document.createElement(
        "section"
      );


    seccionMapa.className =
      "seccion-mapa";


    const encabezadoMapa =
      document.createElement(
        "div"
      );


    encabezadoMapa.className =
      "encabezado-mapa";


    const textosMapa =
      document.createElement(
        "div"
      );


    const tituloMapa =
      document.createElement(
        "h3"
      );


    tituloMapa.innerHTML = `

      <i class="fa-solid fa-location-dot"></i>

      Ubicación de ${nombres.comun}

    `;


    const descripcionMapa =
      document.createElement(
        "p"
      );


    descripcionMapa.className =
      "descripcion-mapa";


    descripcionMapa.textContent =
      "Explora la ubicación geográfica del país en el mapa interactivo.";


    textosMapa.appendChild(
      tituloMapa
    );


    textosMapa.appendChild(
      descripcionMapa
    );


    encabezadoMapa.appendChild(
      textosMapa
    );


    const mapa =
      document.createElement(
        "div"
      );


    const mapaId =
      `mapa-pais-${indice}`;


    mapa.id =
      mapaId;


    mapa.className =
      "mapa-leaflet";


    const pieMapa =
      document.createElement(
        "div"
      );


    pieMapa.className =
      "pie-mapa";


    const enlaceMapa =
      document.createElement(
        "a"
      );


    enlaceMapa.className =
      "enlace-mapa";


    enlaceMapa.target =
      "_blank";


    enlaceMapa.rel =
      "noopener noreferrer";


    enlaceMapa.href =
      pais.links?.open_street_maps ||
      (
        "https://www.openstreetmap.org/" +
        `?mlat=${latitud}` +
        `&mlon=${longitud}`
      );


    enlaceMapa.innerHTML = `

      <i class="fa-solid fa-arrow-up-right-from-square"></i>

      <span>
        Abrir mapa completo
      </span>

    `;


    const coordenadas =
      document.createElement(
        "span"
      );


    coordenadas.className =
      "coordenadas-mapa";


    coordenadas.textContent =
      `Coordenadas: ${latitud.toFixed(2)}, ${longitud.toFixed(2)}`;


    pieMapa.appendChild(
      enlaceMapa
    );


    pieMapa.appendChild(
      coordenadas
    );


    seccionMapa.appendChild(
      encabezadoMapa
    );


    seccionMapa.appendChild(
      mapa
    );


    seccionMapa.appendChild(
      pieMapa
    );


    mapaInfo = {

      id:
        mapaId,

      latitud,

      longitud,

      nombre:
        nombres.comun,

      capital,

      bandera:
        pais.flag?.emoji ||
        "🌐",

      zoom:
        calcularZoom(
          areaNumero
        )

    };
  }



  /* NUEVA BÚSQUEDA */

  const acciones =
    document.createElement(
      "div"
    );


  acciones.className =
    "acciones-pais";


  const nuevaBusqueda =
    document.createElement(
      "button"
    );


  nuevaBusqueda.type =
    "button";


  nuevaBusqueda.className =
    "btn boton-nueva-busqueda";


  nuevaBusqueda.innerHTML = `

    <i class="fa-solid fa-rotate-right"></i>

    <span>
      Nueva búsqueda
    </span>

  `;


  nuevaBusqueda.addEventListener(
    "click",
    function () {

      limpiarTodo();


      campoPais.value =
        "";


      enfocarBuscador();

    }
  );


  acciones.appendChild(
    nuevaBusqueda
  );



  /* ARMAR TARJETA */

  tarjeta.appendChild(
    cabecera
  );


  tarjeta.appendChild(
    contenido
  );


  if (
    seccionMapa
  ) {

    tarjeta.appendChild(
      seccionMapa
    );
  }


  tarjeta.appendChild(
    acciones
  );


  return {

    elemento:
      tarjeta,

    mapaInfo

  };
}



/* ==========================================================
   MOSTRAR PAÍS
========================================================== */

function mostrarPaises(
  paises
) {

  destruirMapas();


  contenedorResultados.innerHTML =
    "";


  const mapasPendientes =
    [];


  paises.forEach(
    function (
      pais,
      indice
    ) {

      const resultado =
        crearTarjetaPais(
          pais,
          indice
        );


      contenedorResultados.appendChild(
        resultado.elemento
      );


      if (
        resultado.mapaInfo
      ) {

        mapasPendientes.push(
          resultado.mapaInfo
        );
      }

    }
  );


  /*
   * IMPORTANTE:
   * La sección solo aparece
   * si sí existe un resultado.
   */
  seccionResultados.classList.remove(
    "d-none"
  );


  encabezadoResultados.classList.remove(
    "d-none"
  );


  if (
    paises.length === 1
  ) {

    const nombre =
      obtenerNombrePais(
        paises[0]
      ).comun;


    resumenResultados.textContent =
      `Consulta completada para ${nombre}.`;

  } else {

    resumenResultados.textContent =
      `${paises.length} países encontrados.`;

  }


  window.setTimeout(
    function () {

      mapasPendientes.forEach(
        inicializarMapa
      );

    },
    80
  );


  /*
   * Solo hace scroll cuando
   * la búsqueda sí fue correcta.
   */
  window.setTimeout(
    function () {

      encabezadoResultados
        .scrollIntoView({

          behavior:
            "smooth",

          block:
            "start"

        });

    },
    150
  );
}



/* ==========================================================
   BUSCAR PAÍS
========================================================== */

async function buscarPais(
  nombre
) {

  cambiarEstadoCarga(
    true
  );


  try {

    const nombreCodificado =
      encodeURIComponent(
        nombre
      );


    const url =
      `${API_URL}?q=${nombreCodificado}&limit=10`;


    const respuesta =
      await fetch(
        url,
        {

          method:
            "GET",

          headers: {

            Authorization:
              `Bearer ${API_KEY}`,

            Accept:
              "application/json"

          }

        }
      );


    if (
      respuesta.status ===
      401
    ) {

      mostrarMensaje(
        "La clave de REST Countries no es válida.",
        "danger"
      );


      ocultarResultados();


      return;
    }


    if (
      respuesta.status ===
      403
    ) {

      mostrarMensaje(
        "La API rechazó la consulta. Revisa la configuración de tu clave.",
        "danger"
      );


      ocultarResultados();


      return;
    }


    if (
      respuesta.status ===
      404
    ) {

      mostrarMensaje(
        "País no encontrado. Revisa el nombre e intenta nuevamente.",
        "warning"
      );


      ocultarResultados();


      return;
    }


    if (
      !respuesta.ok
    ) {

      throw new Error(
        `Error HTTP: ${respuesta.status}`
      );
    }


    const json =
      await respuesta.json();


    const paisesObtenidos =
      json.data?.objects ||
      [];


    const paises =
      filtrarCoincidenciasExactas(
        paisesObtenidos,
        nombre
      );


    if (
      paises.length === 0
    ) {

      mostrarMensaje(
        "País no encontrado. Revisa el nombre e intenta nuevamente.",
        "warning"
      );


      ocultarResultados();


      return;
    }


    limpiarEstadoBusqueda();


    mostrarPaises(
      paises
    );


  } catch (error) {

    console.error(
      "Error al consultar REST Countries:",
      error
    );


    mostrarMensaje(
      "No fue posible conectarse con el servicio. Revisa tu conexión e intenta nuevamente.",
      "danger"
    );


    ocultarResultados();


  } finally {

    cambiarEstadoCarga(
      false
    );
  }
}



/* ==========================================================
   EJECUTAR BÚSQUEDA
========================================================== */

function ejecutarBusqueda(
  nombre
) {

  /*
   * Al comenzar una búsqueda
   * elimina cualquier resultado
   * anterior.
   */
  ocultarResultados();


  limpiarEstadoBusqueda();


  const limpio =
    nombre.trim();


  campoPais.value =
    limpio;


  /*
   * Si falla la validación,
   * no baja a ninguna sección.
   */
  if (
    !validarCampo(
      limpio
    )
  ) {

    return;
  }


  ultimaBusqueda =
    limpio;


  buscarPais(
    ultimaBusqueda
  );
}



/* ==========================================================
   EVENTOS DEL BUSCADOR
========================================================== */

formulario.addEventListener(
  "submit",
  function (evento) {

    evento.preventDefault();


    ejecutarBusqueda(
      campoPais.value
    );

  }
);



campoPais.addEventListener(
  "keydown",
  function (evento) {

    if (
      evento.key ===
      "Enter"
    ) {

      evento.preventDefault();


      formulario.requestSubmit();

    }

  }
);



/*
 * Al comenzar a corregir el texto,
 * desaparece inmediatamente
 * el mensaje anterior.
 */
campoPais.addEventListener(
  "input",
  function () {

    limpiarEstadoBusqueda();

  }
);



/* ==========================================================
   PAÍSES DESTACADOS
========================================================== */

paisesDestacados.forEach(
  function (boton) {

    boton.addEventListener(
      "click",
      function () {

        ejecutarBusqueda(
          boton.dataset.pais
        );

      }
    );

  }
);



/* ==========================================================
   BOTONES DE NAVEGACIÓN
========================================================== */

botonIrBuscador.addEventListener(
  "click",
  enfocarBuscador
);


botonEnfocarBuscador.addEventListener(
  "click",
  enfocarBuscador
);



/* ==========================================================
   MENÚ MÓVIL
========================================================== */

botonMenu.addEventListener(
  "click",
  function () {

    const abierto =
      menuPrincipal.classList.toggle(
        "abierto"
      );


    botonMenu.setAttribute(
      "aria-expanded",
      String(abierto)
    );


    botonMenu.innerHTML =
      abierto
        ?
        '<i class="fa-solid fa-xmark"></i>'
        :
        '<i class="fa-solid fa-bars"></i>';

  }
);



menuPrincipal
  .querySelectorAll(
    "a"
  )
  .forEach(
    function (enlace) {

      enlace.addEventListener(
        "click",
        function () {

          menuPrincipal.classList.remove(
            "abierto"
          );


          botonMenu.setAttribute(
            "aria-expanded",
            "false"
          );


          botonMenu.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

        }
      );

    }
  );



/* ==========================================================
   VOLVER ARRIBA
========================================================== */

window.addEventListener(
  "scroll",
  function () {

    botonVolverArriba.classList.toggle(

      "visible",

      window.scrollY > 550

    );

  }
);



botonVolverArriba.addEventListener(
  "click",
  function () {

    window.scrollTo({

      top:
        0,

      behavior:
        "smooth"

    });

  }
);



/* ==========================================================
   INICIALIZACIÓN
========================================================== */

document.addEventListener(
  "DOMContentLoaded",
  function () {

    cargarPaisesCinta();

  }
);