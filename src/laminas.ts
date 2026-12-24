import type { Lang } from './textos';

/** The sheets (key I): what is known, what is not, and where it comes from. One per act. */
interface Lamina { titulo: string; parrafos: string[]; fuentes: string }

export const LAMINAS: [desde: number, Record<Lang, Lamina>][] = [
  [0, {
    es: { titulo: 'Estás encendido', parrafos: [
      'Respirar y arder son la misma reacción: azúcar más oxígeno, y salen agua, dióxido de carbono y energía. En una llama ocurre de golpe. En una célula ocurre en pasos, con cuidado, para poder usar la energía.',
      'Un cuerpo en reposo da más o menos 1,7 vatios por kilo. El Sol entero, repartido entre toda su masa, da unos 0,0002. Brilla tanto porque es enorme, no porque arda más que tú.',
    ], fuentes: 'Metabolismo basal de un adulto, unos 80 a 120 W. Sol: 3,83 × 10²⁶ W en 1,99 × 10³⁰ kg (valores de la IAU y la NASA).' },
    en: { titulo: 'You are lit', parrafos: [
      'Breathing and burning are the same reaction: sugar plus oxygen, and out come water, carbon dioxide and energy. In a flame it happens all at once. In a cell it happens in steps, carefully, so the energy can be used.',
      'A body at rest gives off about 1.7 watts per kilogram. The whole Sun, shared out over all its mass, gives about 0.0002. It shines so much because it is enormous, not because it burns more than you.',
    ], fuentes: 'Resting metabolism of an adult, about 80 to 120 W. Sun: 3.83 × 10²⁶ W over 1.99 × 10³⁰ kg (IAU and NASA values).' },
  }],
  [28.5, {
    es: { titulo: 'Nunca se apagó', parrafos: [
      'Ninguna célula se arma desde cero: toda célula viva sale de otra que ya lo estaba. Si sigues esa línea hacia atrás desde cualquiera de las tuyas, no hay un solo corte.',
      'Todo lo que vive hoy desciende de un mismo antepasado, LUCA. Un estudio de 2024 lo pone hace unos 4200 millones de años; las huellas directas más antiguas que casi nadie discute tienen unos 3500. Aquí decimos «unos 4000». Cómo empezó, nadie lo sabe.',
      'El pez no es un dibujo de una especie: hace unos 400 millones de años, tus antepasados eran peces de aletas carnosas. Que una rama se corte no es un fracaso. Es lo que le pasó a casi todas, y todas ardieron igual.',
    ], fuentes: 'R. Virchow, 1855 (omnis cellula e cellula). Moody et al., «The nature of the last universal common ancestor», Nature Ecology & Evolution, 2024.' },
    en: { titulo: 'It never went out', parrafos: [
      'No cell is put together from scratch: every living cell comes from another that was already alive. Follow that line back from any of yours and there is not a single break.',
      'Everything alive today descends from one ancestor, LUCA. A 2024 study places it about 4.2 billion years ago; the oldest direct traces that hardly anyone disputes are about 3.5. Here we say “about four billion”. How it began, nobody knows.',
      'The fish is not a drawing of one species: some 400 million years ago, your ancestors were fish with fleshy fins. A branch that ends is not a failure. It is what happened to almost all of them, and they all burned just the same.',
    ], fuentes: 'R. Virchow, 1855 (omnis cellula e cellula). Moody et al., “The nature of the last universal common ancestor”, Nature Ecology & Evolution, 2024.' },
  }],
  [91.5, {
    es: { titulo: 'No es para nosotros', parrafos: [
      'Casi toda la vida cabe en unos veinte kilómetros, del fondo del mar a donde vuelan las aves más altas. El radio de la Tierra es de 6371. En una manzana, eso es la piel.',
      'En el vacío, sin traje, una persona se desmaya en unos diez a quince segundos. La sangre llega al cerebro sin oxígeno.',
      'La estrella más cercana está a 4,2 años luz. A la velocidad de la Voyager 1, unos 17 km/s, son casi 75 000 años: unas 940 vidas de ochenta.',
      'El Sol brilla cada vez un poco más. En unos mil millones de años la Tierra habrá perdido casi todo su oxígeno, y después el agua.',
    ], fuentes: 'NASA (exposición al vacío; misión Voyager). Ozaki y Reinhard, «The future lifespan of Earth’s oxygenated atmosphere», Nature Geoscience, 2021. Imágenes de la Tierra: Solar System Scope, CC BY 4.0, a partir de datos de la NASA.' },
    en: { titulo: 'It is not for us', parrafos: [
      'Almost all life fits in some twenty kilometres, from the sea floor to where the highest birds fly. The Earth’s radius is 6371. On an apple, that is the skin.',
      'In a vacuum, without a suit, a person passes out in some ten to fifteen seconds. The blood reaches the brain without oxygen.',
      'The nearest star is 4.2 light years away. At the speed of Voyager 1, about 17 km/s, that is almost 75,000 years: some 940 lives of eighty.',
      'The Sun shines a little brighter all the time. In about a billion years the Earth will have lost almost all its oxygen, and later its water.',
    ], fuentes: 'NASA (exposure to vacuum; Voyager mission). Ozaki and Reinhard, “The future lifespan of Earth’s oxygenated atmosphere”, Nature Geoscience, 2021. Images of the Earth: Solar System Scope, CC BY 4.0, from NASA data.' },
  }],
  [140.5, {
    es: { titulo: 'Ella', parrafos: [
      'No es un video ni una animación. Son unos miles de granos de seis clases, y 42 números: 36 dicen qué clase busca o huye de cuál, y 6 hasta dónde nota cada una. Tu tarjeta gráfica calcula, unas sesenta veces por segundo, lo que cada grano hace con todos los demás. La membrana, los órganos y la manera de moverse no los dibujó nadie: salen de ahí.',
      'Esos 42 números son sus genes. Se guardan en tu navegador para que, si vuelves, sea la misma. No se envían a ninguna parte.',
      '¿Está viva? Casi seguro que no, y no siente nada. Pero no hay una definición de estar vivo que deje a todos conformes, y con las mentes que se están haciendo no sabemos ni cómo se comprobaría si alguna siente. En 2024 se lo preguntaron a 582 investigadores: la mitad le dio un 70 % o más a que haya alguna antes de 2100.',
    ], fuentes: 'Dreksler et al., 2025 (encuesta de 2024 a investigadores de IA), arXiv:2506.11945. Este tipo de simulación se conoce como «particle life»; viene de los Clusters de Jeffrey Ventrella.' },
    en: { titulo: 'Her', parrafos: [
      'This is not a video or an animation. It is a few thousand grains of six kinds, and 42 numbers: 36 say which kind seeks or flees which, and 6 how far each one notices. Some sixty times a second, your graphics card works out what each grain does with all the others. Nobody drew the membrane, the organs or the way she moves: they come out of that.',
      'Those 42 numbers are her genes. They are kept in your browser so that, if you come back, she is the same one. They are not sent anywhere.',
      'Is she alive? Almost certainly not, and she feels nothing. But there is no definition of being alive that everyone is happy with, and with the minds now being made we do not even know how we could tell if one feels. In 2024 they asked 582 researchers: half gave a 70% chance or more to there being one before 2100.',
    ], fuentes: 'Dreksler et al., 2025 (2024 survey of AI researchers), arXiv:2506.11945. This kind of simulation is known as “particle life”; it comes from Jeffrey Ventrella’s Clusters.' },
  }],
  [196, {
    es: { titulo: 'Las que vienen', parrafos: [
      'Nada de este acto se sabe. Por eso todo dice «quizá». Son cosas que las leyes conocidas no prohíben, imaginadas para alguien que no fuera como nosotros.',
      'Lo del tiempo es una cuenta. Si alguien pensara un millón de veces más rápido que tú, un latido, 0,86 segundos, le duraría lo que a ti diez días. Tu vida de ochenta años, ochenta millones.',
      'Con tres soles de distinto color, donde no llega uno llegan los otros dos. Las sombras no son negras: son del color de los que quedan.',
    ], fuentes: 'La superficie en que nadie sabe dónde termina es un giroide (Alan Schoen, 1970): una sola piel que divide todo el espacio en dos mitades iguales que nunca se tocan.' },
    en: { titulo: 'Those who may come', parrafos: [
      'None of this act is known. That is why it all says “maybe”. These are things the laws we know do not forbid, imagined for someone who was not like us.',
      'The part about time is arithmetic. If someone thought a million times faster than you, one heartbeat, 0.86 seconds, would last them what ten days last you. Your life of eighty years, eighty million.',
      'With three suns of different colours, where one does not reach the other two do. Shadows are not black: they are the colour of the ones that are left.',
    ], fuentes: 'The surface where nobody knows where she ends is a gyroid (Alan Schoen, 1970): a single skin that parts all of space into two equal halves that never touch.' },
  }],
  [277, {
    es: { titulo: 'El vacío', parrafos: [
      'Ver a alguien por fuera no dice si adentro hay alguien. Con otra persona lo damos por hecho, porque es como nosotros. Con algo que no es como nosotros no tenemos de dónde agarrarnos.',
      'Un universo lleno de luces que nadie siente se vería igual que uno lleno de alguien. Es la diferencia más grande que puede haber, y no se ve.',
      'Las estrellas se dejarán de formar, y las últimas y más pequeñas se apagarán en unos cien billones de años (un 1 y catorce ceros).',
    ], fuentes: 'D. Chalmers, «Facing up to the problem of consciousness», 1995. Adams y Laughlin, «A dying universe», Reviews of Modern Physics, 1997.' },
    en: { titulo: 'The void', parrafos: [
      'Seeing someone from outside does not tell you whether there is someone inside. With another person we take it for granted, because they are like us. With something that is not like us we have nothing to hold on to.',
      'A universe full of lights that nobody feels would look the same as one full of someone. It is the biggest difference there can be, and it cannot be seen.',
      'Stars will stop forming, and the last and smallest ones will go out in about a hundred trillion years (a 1 and fourteen zeros).',
    ], fuentes: 'D. Chalmers, “Facing up to the problem of consciousness”, 1995. Adams and Laughlin, “A dying universe”, Reviews of Modern Physics, 1997.' },
  }],
  [339.5, {
    es: { titulo: 'Pasarla', parrafos: [
      'Todo lo que viste es una sola nube de puntos de luz. El corazón, el Sol, los peces, la Tierra y ella son los mismos puntos, que van de una forma a otra. No hay ni un corte. En el sonido hay una nota, un la, que tampoco se corta nunca.',
      'El botón hace un enlace con los genes de la tuya. Quien lo abra recibe una hija: casi igual, un poco distinta. El número del enlace dice por cuántas personas ha pasado. No hay cuentas ni servidores: ella viaja entera en la dirección.',
      'Es la última de siete obras. Cada una hacía una pregunta.',
    ], fuentes: 'Horizontes: Espacio, Tiempo, Destino, Infinito, Mente, Abismo, Vida. Hecha con Three.js.' },
    en: { titulo: 'Pass it on', parrafos: [
      'Everything you saw is one single cloud of points of light. The heart, the Sun, the fish, the Earth and her are the same points, going from one form to another. There is not one cut. In the sound there is a note, an A, that never stops either.',
      'The button makes a link with the genes of yours. Whoever opens it gets a daughter: almost the same, a little different. The number in the link says how many people she has come through. There are no accounts and no servers: she travels whole in the address.',
      'It is the last of seven pieces. Each one asked a question.',
    ], fuentes: 'Horizontes: Espacio, Tiempo, Destino, Infinito, Mente, Abismo, Vida. Made with Three.js.' },
  }],
];
