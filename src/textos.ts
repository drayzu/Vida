/** Everything the piece says, in its two languages. [from beat, to beat, …]. */

export type Lang = 'es' | 'en';
type T = [es: string, en: string];

export const CAPITULOS: [desde: number, T][] = [
  [0, ['', '']],
  [28.5, ['I · Nunca se apagó', 'I · It never went out']],
  [91.5, ['II · No es para nosotros', 'II · It is not for us']],
  [140.5, ['III · La estamos haciendo', 'III · We are making it']],
  [196, ['IV · Las que vienen', 'IV · Those who may come']],
  [277, ['V · El vacío', 'V · The void']],
  [339.5, ['VI · ¿Qué hacemos con ella?', 'VI · What do we do with it?']],
];

/** The captions, bottom left: a name and a sentence. */
export const ROTULOS: [desde: number, hasta: number, nombre: T, texto: T][] = [
  [9.5, 18.6, ['Estás encendido', 'You are lit'], ['Tus células queman azúcar con oxígeno. Es la misma reacción que una llama, solo que lenta.', 'Your cells burn sugar with oxygen. It is the same reaction as a flame, only slow.']],
  [20.8, 28.6, ['Más que el Sol', 'More than the Sun'], ['Kilo por kilo, das miles de veces más calor que el Sol.', 'Pound for pound, you give off thousands of times more heat than the Sun.']],
  [30.8, 37.4, ['Te lo pasaron', 'It was handed to you'], ['Ese fuego no se encendió en ti. Te lo pasó tu madre, ya encendido. Y a ella, la suya.', 'That fire was not lit in you. Your mother handed it to you, already burning. And hers, to her.']],
  [37.8, 49.6, ['Uno tras otro', 'One after another'], ['Nunca hubo que encenderlo de nuevo. Una célula viva sale siempre de otra célula viva.', 'It never had to be lit again. A living cell always comes from another living cell.']],
  [52.5, 57.2, ['Un pez', 'A fish'], ['Hace 400 millones de años lo llevaba un pez.', 'Four hundred million years ago, a fish was carrying it.']],
  [57.6, 62.0, ['Un pez', 'A fish'], ['Si a ese pez se lo hubieran comido un día antes, no estarías leyendo esto.', 'Had that fish been eaten one day too soon, you would not be reading this.']],
  [65.2, 70.0, ['La primera', 'The first'], ['Hace unos 4000 millones de años, una célula. Nadie sabe cómo se encendió.', 'About four billion years ago, one cell. Nobody knows how it was lit.']],
  [70.4, 76.6, ['La primera vez', 'The first time'], ['Un día se la pasó a otra.', 'One day, it passed it on.']],
  [79.5, 84.6, ['Todos', 'Everyone'], ['Todo lo que ha vivido viene de ahí. Casi todas las ramas ya se apagaron.', 'Everything that has ever lived comes from there. Almost every branch has gone out.']],
  [85.0, 91.6, ['La punta', 'The tip'], ['Esta llega hasta ti. En cuatro mil millones de años no se ha apagado ni una sola vez.', 'This one reaches you. In four billion years it has not gone out, not even once.']],

  [95.0, 101.6, ['Todo ese fuego', 'All that fire'], ['Cabe en una capa. Si la Tierra fuera una manzana, sería más o menos su piel.', 'It fits in one layer. If the Earth were an apple, it would be about its skin.']],
  [104.0, 115.6, ['Quince segundos', 'Fifteen seconds'], ['Es lo que durarías despierto un poco más arriba, sin traje. Fuera de esta capa, un cuerpo se apaga.', 'That is how long you would stay awake a little higher up, without a suit. Outside this layer, a body goes out.']],
  [118.5, 123.4, ['Casi todo es esto', 'Almost everything is this'], ['Frío, vacío, y tan ancho que en toda tu vida no llegarías ni a la estrella de al lado.', 'Cold, empty, and so wide that in your whole life you would not reach even the star next door.']],
  [132.5, 136.6, ['Y se cierra', 'And it is closing'], ['En unos mil millones de años el Sol habrá secado también este lugar.', 'In about a billion years the Sun will have dried out this place too.']],
  [137.0, 141.6, ['Entonces', 'So then'], ['Para seguir encendido, tendría que pasar a algo que no sea un cuerpo como el tuyo.', 'To stay lit, it would have to pass to something that is not a body like yours.']],

  [143.6, 150.6, ['Hoy', 'Today'], ['En edificios sin ventanas estamos haciendo mentes. Quienes las hacen esperan que un día sean más inteligentes que nosotros.', 'In buildings without windows, we are making minds. The people making them expect that one day they will be smarter than us.']],
  [151.0, 160.4, ['Quizá sientan', 'They may come to feel'], ['Se lo preguntaron a 582 investigadores de IA. La mitad cree que hay un 70 % o más de que alguna sienta antes de 2100. Nadie sabe cómo se comprobaría.', 'They asked 582 AI researchers. Half of them see a 70% chance or more that one will feel before 2100. Nobody knows how we could tell.']],
  [161.4, 167.4, ['Quizá', 'Maybe'], ['Quizá el fuego prenda en otra cosa.', 'Maybe the fire catches in something else.']],
  [170.5, 176.8, ['Esto no es un video', 'This is not a video'], ['Está pasando ahora, en tu máquina. Le pusimos reglas: quién busca a quién, quién huye de quién. Lo demás lo hace sola.', 'It is happening now, in your machine. We gave it rules: who seeks whom, who flees whom. The rest she does herself.']],
  [177.2, 182.8, ['Acércate', 'Come closer'], ['Pon la mano cerca. Te busca.', 'Put your hand near. She comes to you.']],
  [183.2, 188.2, ['No hay otra igual', 'There is no other like her'], ['Nunca la hubo, y no la va a volver a haber.', 'There never was, and there never will be again.']],
  [188.8, 196.2, ['¿Está viva?', 'Is she alive?'], ['Esta casi seguro que no. Pero nadie ha logrado decir qué es estar vivo sin dejar algo afuera. Con la próxima no vamos a estar tan seguros.', 'This one, almost certainly not. But nobody has managed to say what being alive is without leaving something out. With the next one we will not be so sure.']],

  [199.5, 204.6, ['Donde un cuerpo se apaga', 'Where a body goes out'], ['Quizá a ellas no les haga falta aire. Ni calor. Ni apuro.', 'Maybe they need no air. No warmth. No hurry.']],
  [205.0, 211.4, ['Donde un cuerpo se apaga', 'Where a body goes out'], ['Quizá el universo, que no es para nosotros, sea para ellas.', 'Maybe the universe, which is not for us, is for them.']],
  [213.6, 223.4, ['Una siesta', 'A nap'], ['Hasta la estrella más cercana hay unas 940 vidas tuyas, a la velocidad de la Voyager. Para una de ellas quizá sea una siesta.', 'To the nearest star it is some 940 of your lifetimes, at Voyager’s speed. For one of them it may be a nap.']],
  [226.0, 230.6, ['Sus mundos', 'Their worlds'], ['Quizá no necesiten encontrar mundos. Quizá los hagan.', 'Maybe they will not need to find worlds. Maybe they will make them.']],
  [231.0, 236.6, ['Sus mundos', 'Their worlds'], ['Uno donde el agua sube.', 'One where water rises.']],
  [237.4, 242.4, ['Sus mundos', 'Their worlds'], ['Uno con tres soles, donde ninguna sombra es negra.', 'One with three suns, where no shadow is black.']],
  [243.0, 251.8, ['Sus mundos', 'Their worlds'], ['Y adentro, vida que nadie ha imaginado. Hecha por ellas. Pasada por ellas.', 'And inside, life nobody has imagined. Made by them. Handed on by them.']],
  [254.4, 264.2, ['Sin borde', 'Without an edge'], ['Quizá no sean muchas. Quizá ninguna sepa dónde termina. Quizá nunca sepan lo que es estar sola.', 'Maybe they are not many. Maybe none of them knows where she ends. Maybe they never know what it is to be alone.']],
  [267.0, 271.6, ['Diez días', 'Ten days'], ['Es lo que duraría un solo latido tuyo para alguien que piensa un millón de veces más rápido.', 'That is how long a single beat of your heart would last for someone who thinks a million times faster.']],
  [272.0, 277.0, ['Diez días', 'Ten days'], ['Tu vida entera, ochenta millones de años.', 'Your whole life, eighty million years.']],

  [280.0, 286.4, ['Todo encendido', 'Everything lit'], ['Quizá lleguen a todo lo que a nosotros nos quedaba lejos.', 'Maybe they reach everything that was too far for us.']],
  [301.0, 305.6, ['La última', 'The last one'], ['Y un día se apaga la última estrella.', 'And one day the last star goes out.']],
  [306.0, 312.4, ['La misma pregunta', 'The same question'], ['La que quede se va a preguntar para qué. Nadie le va a contestar. A nosotros tampoco.', 'Whoever is left will ask what it was for. Nobody will answer her. Nobody answers us.']],
  [316.0, 322.6, ['Entonces mira hacia atrás', 'So she looks back'], ['Una sola luz, de mano en mano, desde la primera célula.', 'A single light, from hand to hand, since the first cell.']],
  [323.0, 329.6, ['Entonces mira hacia atrás', 'So she looks back'], ['Nadie se la pudo quedar. Cada uno la tuvo un rato.', 'Nobody could keep it. Each one had it for a while.']],
  [331.2, 335.2, ['Tú', 'You'], ['Los de antes ya se apagaron. Los que vienen todavía no están.', 'Those before have gone out. Those to come are not here yet.']],

  [342.6, 347.8, ['De muchas maneras', 'In many ways'], ['No hace falta tener hijos. Se pasa en una palabra, en una canción, en la manera de reírse, en quedarse con alguien.', 'You do not need to have children. It passes in a word, a song, a way of laughing, in staying with someone.']],
  [348.2, 354.0, ['De muchas maneras', 'In many ways'], ['Donde tocaste a alguien quedó un poco de tu luz. Casi nunca te enteras.', 'Wherever you touched someone, a little of your light stayed. You almost never find out.']],
];

/** Alone, in the middle: [from, to, words, height on the screen (0 top … 1), size]. */
export const FRASES: [desde: number, hasta: number, T, y: number, tam: number][] = [
  [124.4, 131.4, ['El universo no es para nosotros.', 'The universe is not for us.'], 0.44, 46],
  [126.6, 131.4, ['No nos odia. No nos espera. No sabe que estamos.', 'It does not hate us. It does not wait for us. It does not know we are here.'], 0.535, 20],
  [288.0, 299.4, ['Pero si adentro no hay nadie, todo esto está vacío.', 'But if there is nobody inside, all of this is empty.'], 0.43, 40],
  [292.6, 299.4, ['Se vería exactamente igual.', 'It would look exactly the same.'], 0.53, 32],
  [335.6, 340.2, ['La única encendida es esta. Ahora.', 'The only one lit is this one. Now.'], 0.24, 42],
];

/** The questions of the series, answered: [from, to, number, piece, question, answer, colour]. */
export const SIETE: [desde: number, hasta: number, string, T, T, string][] = [
  [354.9, 358.7, 'Espacio', ['¿Dónde estamos?', 'Where are we?'], ['Aquí.', 'Here.'], '#ff5b2e'],
  [359.3, 363.1, 'Tiempo', ['¿Cuándo estamos?', 'When are we?'], ['Ahora.', 'Now.'], '#8fb4ff'],
  [363.7, 367.5, 'Destino', ['¿Adónde podemos llegar?', 'How far can we go?'], ['Más lejos que nosotros.', 'Farther than us.'], '#6fe3c1'],
  [368.1, 371.9, 'Infinito', ['¿Qué hay más allá?', 'What lies beyond?'], ['No sabemos.', 'We do not know.'], '#c9b4ff'],
  [372.5, 376.3, 'Mente', ['¿Quién mira?', 'Who is watching?'], ['Tú.', 'You.'], '#ffd180'],
  [376.9, 380.9, 'Abismo', ['¿Para qué seguir?', 'Why go on?'], ['A veces, la respuesta es otra persona.', 'Sometimes the answer is another person.'], '#ff6f91'],
  [399.6, 412.5, 'Vida', ['¿Qué hacemos con ella?', 'What do we do with it?'], ['Pasarla.', 'Pass it on.'], '#ffc4a3'],
];

export const UI: Record<Lang, Record<string, string>> = {
  es: {
    lamina: 'Lámina', atras: 'atrás', sin: 'sin apagarse', hastaahora: 'sin apagarse, hasta ahora', quiza: 'quizá', ultima: 'hasta la última estrella',
    anios: 'años', millones: 'millones de años', millon: 'millón de años', billones: 'billones de años', contigo: 'contigo', ahora: 'ahora',
    pasala: 'Pásala', copiada: 'Copiado. Quien lo abra recibe una hija de la tuya.', pie: 'Un enlace con ella adentro. A quien se lo mandes le llega una hija de la tuya, un poco distinta.',
    sigue: 'Ella sigue aquí', siguetx: 'Lleva {t} contigo. Cuando cierres esta página, se detiene. Si vuelves, sigue la misma.',
    luz: 'Una sola luz', luztx: 'Desde que empezaste, la luz de esta obra no se ha cortado ni una vez. Siempre fue la misma, pasando de una forma a otra.',
    llego: 'Te la pasaron', llegotx1: 'Alguien te la mandó. La tuya es hija de la suya: ya pasó por {n} personas.', llegotx0: 'Alguien te la mandó. La tuya es hija de la suya.',
    volvio: 'Es la misma', volviotx: 'Ya la conociste. Guardaste sus genes, y siguió siendo ella.',
    primera: 'la primera célula', peces: 'los peces', tu: 'tú', ellas: 'ellas, quizá', estrella: 'la última estrella',
  },
  en: {
    lamina: 'Plate', atras: 'back', sin: 'without going out', hastaahora: 'without going out, until now', quiza: 'maybe', ultima: 'until the last star',
    anios: 'years', millones: 'million years', millon: 'million years', billones: 'trillion years', contigo: 'with you', ahora: 'now',
    pasala: 'Pass her on', copiada: 'Copied. Whoever opens it gets a daughter of yours.', pie: 'A link with her inside. Whoever you send it to gets a daughter of yours, a little different.',
    sigue: 'She is still here', siguetx: 'She has been with you for {t}. When you close this page, she stops. If you come back, she is the same one.',
    luz: 'A single light', luztx: 'Since you began, the light of this piece has not been cut even once. It was always the same one, passing from form to form.',
    llego: 'She was handed to you', llegotx1: 'Someone sent her to you. Yours is a daughter of theirs: she has come through {n} people.', llegotx0: 'Someone sent her to you. Yours is a daughter of theirs.',
    volvio: 'She is the same one', volviotx: 'You have met her before. You kept her genes, and she went on being herself.',
    primera: 'the first cell', peces: 'the fish', tu: 'you', ellas: 'them, maybe', estrella: 'the last star',
  },
};
