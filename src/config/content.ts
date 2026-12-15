import heroImage from "@/assets/hero-workshop.webp.asset.json";
import apertureImage from "@/assets/service-apertura.webp.asset.json";
import locksImage from "@/assets/service-cerraduras.webp.asset.json";
import structuresImage from "@/assets/service-estructuras.webp.asset.json";
import industrialImage from "@/assets/service-industrial.webp.asset.json";
import shuttersImage from "@/assets/service-persianas.webp.asset.json";
import railingsImage from "@/assets/service-rejas.webp.asset.json";
import weldingImage from "@/assets/service-soldadura.webp.asset.json";
import emergencyImage from "@/assets/service-urgencias.webp.asset.json";
import windowsImage from "@/assets/service-ventanas.webp.asset.json";

export { heroImage };

export type Service = {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  alt: string;
  icon: "key" | "lock" | "shutter" | "window" | "welding" | "structure" | "railing" | "maintenance" | "urgent";
};

export const services: Service[] = [
  {
    id: "apertura-puertas",
    title: "Apertura de puertas y cerraduras",
    shortTitle: "Apertura de puertas",
    description: "Apertura de puertas y cerraduras ante pérdida de llaves, bloqueos o mecanismos que no responden.",
    image: apertureImage.url,
    alt: "Herramientas de cerrajería aplicadas a una puerta metálica",
    icon: "key",
  },
  {
    id: "cerraduras",
    title: "Instalación y sustitución de cerraduras",
    shortTitle: "Cerraduras",
    description: "Cambio e instalación de cerraduras y cilindros para mejorar el funcionamiento y la seguridad del acceso.",
    image: locksImage.url,
    alt: "Instalación de una cerradura en una puerta metálica",
    icon: "lock",
  },
  {
    id: "persianas",
    title: "Reparación de persianas metálicas",
    shortTitle: "Persianas metálicas",
    description: "Revisión y reparación de guías, lamas, mecanismos y sistemas de accionamiento de persianas metálicas.",
    image: shuttersImage.url,
    alt: "Reparación de una persiana metálica en un local",
    icon: "shutter",
  },
  {
    id: "puertas-ventanas",
    title: "Fabricación de puertas y ventanas metálicas",
    shortTitle: "Puertas y ventanas",
    description: "Soluciones a medida en aluminio y metal para accesos, ventanas y cerramientos adaptados a cada espacio.",
    image: windowsImage.url,
    alt: "Instalación de puertas y ventanas de aluminio a medida",
    icon: "window",
  },
  {
    id: "soldadura",
    title: "Soldadura",
    shortTitle: "Soldadura",
    description: "Trabajos de soldadura para reparación, refuerzo y fabricación de piezas o conjuntos metálicos.",
    image: weldingImage.url,
    alt: "Trabajo de soldadura sobre una unión metálica",
    icon: "welding",
  },
  {
    id: "estructuras",
    title: "Fabricación de estructuras metálicas",
    shortTitle: "Estructuras metálicas",
    description: "Fabricación y montaje de estructuras metálicas según las necesidades del proyecto y del espacio.",
    image: structuresImage.url,
    alt: "Montaje de una estructura de perfiles metálicos",
    icon: "structure",
  },
  {
    id: "rejas-barandillas",
    title: "Instalación de rejas y barandillas",
    shortTitle: "Rejas y barandillas",
    description: "Rejas, barandillas y elementos de protección fabricados e instalados para ajustarse a cada ubicación.",
    image: railingsImage.url,
    alt: "Barandilla metálica instalada en una escalera de piedra",
    icon: "railing",
  },
  {
    id: "mantenimiento",
    title: "Mantenimiento industrial",
    shortTitle: "Mantenimiento industrial",
    description: "Revisión, ajuste y reparación de elementos metálicos e instalaciones para apoyar el mantenimiento de actividad.",
    image: industrialImage.url,
    alt: "Revisión de un elemento metálico en una instalación industrial",
    icon: "maintenance",
  },
  {
    id: "urgencias",
    title: "Servicios de urgencia",
    shortTitle: "Urgencias",
    description: "Atención de incidencias urgentes de cerrajería y elementos metálicos, sujeta a disponibilidad y ubicación.",
    image: emergencyImage.url,
    alt: "Revisión urgente de una puerta metálica",
    icon: "urgent",
  },
];

export const solutions = [
  { title: "Particulares", description: "Reparaciones, cerraduras, persianas y trabajos a medida para tu vivienda.", icon: "home" },
  { title: "Empresas y comercios", description: "Soluciones para accesos, seguridad, mantenimiento y actividad diaria.", icon: "building" },
  { title: "Comunidades de propietarios", description: "Conservación y reparación de puertas, rejas y zonas comunes.", icon: "users" },
  { title: "Constructoras", description: "Fabricación e instalación de elementos metálicos para obra y rehabilitación.", icon: "hardhat" },
  { title: "Administraciones públicas", description: "Respuesta a necesidades de cerrajería, mantenimiento y carpintería metálica.", icon: "landmark" },
] as const;

export const processSteps = [
  { number: "01", title: "Solicitud", description: "Cuéntanos qué necesitas, dónde se encuentra y qué tipo de trabajo quieres realizar." },
  { number: "02", title: "Evaluación", description: "Revisamos los detalles, medidas disponibles y fotografías para comprender el alcance." },
  { number: "03", title: "Presupuesto", description: "Preparamos una propuesta económica ajustada al trabajo que hemos evaluado." },
  { number: "04", title: "Ejecución", description: "Coordinamos contigo la fabricación, instalación o reparación acordada." },
] as const;

export const galleryItems = [
  { image: windowsImage.url, title: "Cerramientos de aluminio", category: "Carpintería de aluminio", alt: "Cerramiento de aluminio en una vivienda" },
  { image: weldingImage.url, title: "Uniones y soldadura", category: "Fabricación metálica", alt: "Detalle de una soldadura en taller" },
  { image: railingsImage.url, title: "Barandillas a medida", category: "Protección y seguridad", alt: "Barandilla metálica de líneas geométricas" },
  { image: structuresImage.url, title: "Estructuras metálicas", category: "Montaje estructural", alt: "Estructura metálica durante su montaje" },
  { image: locksImage.url, title: "Herrajes y cerraduras", category: "Cerrajería", alt: "Detalle de instalación de cerradura" },
  { image: shuttersImage.url, title: "Persianas metálicas", category: "Reparación", alt: "Persiana metálica durante una reparación" },
] as const;
