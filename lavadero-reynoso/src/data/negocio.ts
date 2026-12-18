/**
 * ============================================================
 *  DATOS DEL NEGOCIO: editá SOLO este archivo para actualizar el sitio.
 *  Todo lo de acá se usa en la página, en los links de WhatsApp,
 *  en el Schema.org (Google) y en el mapa.
 *
 *  Buscá "COMPLETAR" para ver los datos que todavía faltan.
 * ============================================================
 */
import type { ImageMetadata } from 'astro';

import imgExterior from '../assets/img/trabajos/exterior-lavado.jpg';
import imgInterior from '../assets/img/trabajos/interior-limpio.jpg';
import imgMotor from '../assets/img/trabajos/motor-lavado.jpg';
import imgTapizado from '../assets/img/trabajos/tapizado-restaurado.jpg';
import imgLlanta from '../assets/img/trabajos/llanta-y-guardabarros.jpg';
import imgPulido from '../assets/img/pulido.jpg';
import imgOpticas from '../assets/img/opticas.jpg';

export const negocio = {
  nombre: 'Lavadero Reynoso',
  url: 'https://lavadero-reynoso.netlify.app', // si compran dominio propio, cambiarlo acá y en astro.config.mjs
  descripcionCorta: 'Lavado de autos, camionetas y motos en Tandil',

  // WhatsApp / teléfono: formato internacional SIN +, espacios ni guiones (54 + 9 + característica + número)
  whatsapp: '5492494646044',
  telefonoVisible: '249 464-6044',
  telefonoSchema: '+54 9 249 464-6044',
  email: '', // COMPLETAR (opcional): si se carga, el formulario de turnos ofrece también enviar por email

  instagram: 'https://www.instagram.com/lavadero_reynoso720/',
  instagramUsuario: '@lavadero_reynoso720',

  direccion: {
    calle: 'Av. Estrada 720', // COMPLETAR: confirmar dirección exacta
    ciudad: 'Tandil',
    provincia: 'Buenos Aires',
    codigoPostal: '7000',
    pais: 'AR',
    // COMPLETAR: coordenadas exactas (en Google Maps: click derecho sobre el local → copiar coordenadas)
    lat: null as number | null,
    lng: null as number | null,
  },

  // COMPLETAR: link de la ficha de Google Business ("Compartir" en Google Maps). Se usa para el mapa y las reseñas.
  googleMapsUrl: '',
  // COMPLETAR: link directo para dejar reseña (Google Business → "Pedir reseñas")
  googleResenasUrl: '',

  // Horarios: dias en formato Schema.org (Mo, Tu, We, Th, Fr, Sa, Su). COMPLETAR: confirmar (¿cortan al mediodía?)
  horarios: [
    { dias: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], etiqueta: 'Lunes a sábado', abre: '08:00', cierra: '19:00' },
  ],
  horarioCerrado: 'Domingos cerrado',

  zona: 'Tandil y alrededores',
};

export type Servicio = {
  id: string;
  nombre: string;
  descripcion: string;
  /** Precio "desde" en pesos, sin puntos. null = muestra "Consultá precio" */
  precioDesde: number | null;
  /** Tiempo estimado, texto libre ("1 h", "2 a 3 h", "1 día"). null = no se muestra */
  tiempo: string | null;
  imagen: ImageMetadata;
  alt: string;
  destacado?: boolean;
};

// COMPLETAR: precios y tiempos reales de cada servicio.
export const servicios: Servicio[] = [
  {
    id: 'lavado-exterior',
    nombre: 'Lavado exterior',
    descripcion: 'Carrocería, llantas, cubiertas y vidrios. Secado a mano.',
    precioDesde: null,
    tiempo: null,
    imagen: imgExterior,
    alt: 'Camioneta blanca recién lavada en Lavadero Reynoso',
  },
  {
    id: 'lavado-completo',
    nombre: 'Lavado completo',
    descripcion: 'Exterior + interior: aspirado, tablero, alfombras y vidrios por dentro.',
    precioDesde: null,
    tiempo: null,
    imagen: imgInterior,
    alt: 'Interior de auto limpio: tablero, volante y asientos',
    destacado: true,
  },
  {
    id: 'lavado-motor',
    nombre: 'Lavado de motor',
    descripcion: 'Desengrase y limpieza del vano motor con productos específicos.',
    precioDesde: null,
    tiempo: null,
    imagen: imgMotor,
    alt: 'Vano motor limpio después del lavado',
  },
  {
    id: 'tapizados',
    nombre: 'Limpieza y restauración de tapizados',
    descripcion: 'Limpieza profunda de asientos y alfombras. Saca manchas y olores.',
    precioDesde: null,
    tiempo: null,
    imagen: imgTapizado,
    alt: 'Asiento trasero de tela limpio después de la restauración',
  },
  {
    id: 'pulido',
    nombre: 'Pulido y abrillantado',
    descripcion: 'Saca rayones finos y devuelve el brillo a la pintura.',
    precioDesde: null,
    tiempo: null,
    imagen: imgPulido,
    alt: 'Pulido de carrocería con máquina rotativa',
  },
  {
    id: 'opticas',
    nombre: 'Restauración de ópticas',
    descripcion: 'Faros opacos o amarillentos vuelven a quedar transparentes.',
    precioDesde: null,
    tiempo: null,
    imagen: imgOpticas,
    alt: 'Ópticas delanteras de auto restauradas',
  },
  {
    id: 'llantas-stretch',
    nombre: 'Pintura de llantas y Stretch',
    descripcion: 'Pintura de llantas y recubrimiento removible (Stretch) para autos y motos.',
    precioDesde: null,
    tiempo: null,
    imagen: imgLlanta,
    alt: 'Llanta y cubierta lavadas y con brillo',
  },
];

/** También venden productos: se muestra como nota debajo de los servicios. */
export const productos = 'También vendemos aceites, lubricantes y pinturas para auto.';

export type Trabajo = { imagen: ImageMetadata; alt: string };

// Galería de trabajos. Para sumar fotos: copiarlas a src/assets/img/trabajos/ e importarlas arriba.
export const trabajos: Trabajo[] = [
  { imagen: imgExterior, alt: 'Camioneta blanca lavada, vista frontal' },
  { imagen: imgInterior, alt: 'Interior limpio de un Volkswagen' },
  { imagen: imgMotor, alt: 'Motor lavado y desengrasado' },
  { imagen: imgTapizado, alt: 'Asiento trasero después de la limpieza de tapizado' },
  { imagen: imgLlanta, alt: 'Llanta y guardabarros limpios' },
];

export type AntesDespues = { titulo: string; antes: ImageMetadata; despues: ImageMetadata };

// COMPLETAR: pares de fotos "antes / después" (mismo encuadre). Si queda vacío, la sección no se muestra.
// Ejemplo:
//   import antes1 from '../assets/img/antes-despues/opticas-antes.jpg';
//   import despues1 from '../assets/img/antes-despues/opticas-despues.jpg';
//   { titulo: 'Restauración de ópticas', antes: antes1, despues: despues1 },
export const antesDespues: AntesDespues[] = [];

export type Resena = { autor: string; texto: string; estrellas: 1 | 2 | 3 | 4 | 5; fecha?: string };

// COMPLETAR: copiar acá reseñas REALES de Google (con permiso del cliente). Si queda vacío,
// se muestra solo la invitación a dejar una reseña.
export const resenas: Resena[] = [];

// ---------- helpers (no hace falta tocarlos) ----------

export const waLink = (mensaje: string) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const mensajeTurno = 'Hola Lavadero Reynoso! Quiero reservar un turno para lavar mi vehículo.';

export const direccionCompleta = `${negocio.direccion.calle}, ${negocio.direccion.ciudad}, ${negocio.direccion.provincia}`;

export const formatearPrecio = (n: number) =>
  '$' + n.toLocaleString('es-AR', { maximumFractionDigits: 0 });
