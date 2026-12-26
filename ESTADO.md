# Vida · estado

## 25 y 26 de diciembre de 2026 (asistente; publicada el 26)

- **26 de diciembre · la imagen no se toca** (Diego: «siempre y cuando no afecten en nada a lo visual»). Comparada cuadro a cuadro con la publicada, en computador y a tamaño de celular. Se quitaron la luz de espera y el fundido al abrir. La fluidez solo cede si la lentitud dura (menos de unos 46 cuadros por segundo, 50 cuadros seguidos) y nunca baja más que la publicada; a diferencia de ella, se recupera. Pasa todas las pruebas; máximo por cuadro en este PC, 9,9 ms. Se dibuja desde el principio, como la publicada: esperar a los programas la hacía aparecer más tarde. Lo único distinto: la primera frase sale ya con su letra, y la cuenta cabe en el celular.
- **README nuevo:** portada y siete momentos en movimiento (`media/`, `tools/readme_media.py`).
- **En el teléfono** la cuenta «4 000 + millones de años y ¿?» se salía de la pantalla; ahora cabe.
- El idioma elegido se recuerda de una obra a otra (`idiomaInicial` en `src/marco/marco.ts`).
- **Fluidez** (`src/motor/fluidez.ts`): mide lo que tarda la tarjeta de video en cada cuadro y ajusta sola la nitidez de la película (hasta 0,75 píxeles por píxel de página) y, si no basta, la cantidad de puntos (hasta el 43 %, con más luz cada uno); vuelve a subir cuando sobra. No toca el lienzo de la página ni las letras. Antes se achicaba todo, para siempre, y cada cambio congelaba la página unos 200 ms.
- **Ojo al medir:** Chrome usa la tarjeta integrada (AMD) aunque la RTX 2060 esté disponible. `GPU=fuerte node tools/pruebas.mjs ritmo` mide la RTX; sin eso, la integrada. Con la RTX: media 3,4 ms; a calidad completa solo pasa de 16,6 el cardumen (58–60: 27). En la integrada ese momento tardaba 188 ms y ahora unos 19.

## Dónde estamos

**18 de noviembre de 2026 · la obra entera no convence.** Diego vio `?obra` (el montaje de `GUION-formas.md`) y dijo que no lo convence «casi nada». Lo que, según él, tenía que ser Vida: que el universo no es para nosotros; qué mundos y quiénes vendrían después de nosotros (artificiales); filosofar sobre la vida y la consciencia; algo existencial, «más vacío», que te vuele la cabeza. Aclaró: **«vacío existencial, no necesariamente visual»**. Mi lectura: el montaje se volvió una historia natural de la vida biológica (células, ojo y flor, pez, elefantes, antepasados) y lo que viene de nosotros solo aparece como líquenes. Los estudios que más le gustaron (`flotadores`, `simulada` 1, `mundos`) eran justo los ajenos y los artificiales. Riesgo nuevo: Mente ya trata la IA como descendiente, las copias, las mentes más rápidas y la consciencia, y Destino trata el silencio de Fermi, la aestivación y la muerte térmica; Vida necesita un ángulo propio. Propuse una columna nueva (no somos para el universo; lo vivo es un patrón; cómo vivirían los que vienen; el vacío; tú). Diego dijo que las ideas están bien, pero que era muy ambiguo: hay que decir de frente que estamos haciendo superinteligencia que quizá sea consciente, y mostrar cómo viviría (mundos simulados, sin ser individuos, con cuerpos conquistando el cosmos), con **algo terrenal** para no perderse en lo abstracto. De ahí **`GUION-vienen.md`** («Los que vienen», borrador 1, sin aprobar): 29 momentos, 15 a 16 minutos. La regla nueva: **cada «quizá» tiene su ancla en la Tierra** (el pez que sale del agua antes de los cuerpos que salen al vacío; el sifonóforo y tus células antes de las mentes juntas; el color que pinta tu cerebro antes de sus mundos; el colibrí y la ballena antes de otro tiempo; el tardígrado antes de la espera). Reutiliza `lejos`, `simulada` 1, `sale`, `mundos`, `flotadores`, `frio`, `azul` y partes de `cruza` y `nace`; deja fuera los elefantes, el rastro, `dentro`, `color2`, `fuera`, `perdida`, `tu` y el cierre trenzado. Falta que Diego lo lea y conteste sus cuatro decisiones. Lo de abajo queda como historial.

**22 · «Hoy» y «No es para nosotros»: hechos el 18 de noviembre. Diego todavía no los ve.** Diego dijo «sí, ármalos» y pidió avanzar solo mientras dormía. Son los momentos 1 a 6 de `GUION-vienen.md`. `estudios/hoy.ts` (dos estudios: `?m=hoy` y `?m=capa`) y `estudios/tierra.ts` (la Tierra a toda escala, compartida). Un solo mundo en metros: el origen es tu corazón, en una ciudad de noche puesta donde está Santiago (sin nombrarla); el centro del planeta está R más abajo.

- **`hoy` (1–3), 56 tiempos:** *Un latido* (un corazón con aurículas, ventrículos, aorta, pulmonar y cavas; cada latido lo recorre como en uno real: primero las aurículas, después los ventrículos desde la punta) → *Ocho mil millones* (se vuelve tu luz verde agua con su anillo, entre las de los vecinos, cada una con su color y su ritmo) → *Hoy* (la ciudad, la Tierra de noche, con luces blancas y quietas entre las naranjas: los edificios sin ventanas) → *Edificios sin ventanas* (bajada a uno) → *Mentes*, *Quizá*, *A su manera* (dentro de un pasillo de máquinas: luces que parpadean solas, después olas, después todo late) → *Si lo están* (sube: el edificio blanco que late a un lado, tu punto al otro). El reloj cuenta tus latidos y, dentro del edificio, «¿? latidos».
- **`capa` (4–6), 51,5 tiempos:** *Sube* (entre los vecinos, sobre la ciudad, por las nubes iluminadas desde abajo) → *Diecinueve kilómetros* (el reloj: «el agua hierve a 37 °C») → *Quince segundos* (100 km: el horizonte es una línea de luz; el reloj cuenta 15 segundos sin aire y tu luz baja) → *La capa* (de lejos, el planeta con el Sol detrás: el aire es un anillo) → *La ventana*, *Mil millones de años*, *Ni siquiera aquí* (la cámara da la vuelta al lado del día; el reloj va de miles a mil millones de años; se apagan las ciudades, se va lo verde, los mares se vuelven bruma y se van, queda roca sin color).
- **La obra entera (`?obra`) ya sigue `GUION-vienen.md`:** 13 tramos, unos 424 tiempos (9 a 10 minutos con `A`): `hoy`, `capa`, `lejos`, `simulada` 1, `sale`, `cruza`, el final de `nace`, los tres `mundos`, `flotadores` 3, `frio` y `azul`. Las píldoras marcan con «ojo» lo provisional y qué momentos faltan antes de cada tramo (`FALTAN` en `obra.ts`: 8–9, 13, 15, 18–20, 22, 23–25 y el cierre 27–29). El montaje anterior quedó en `OBRA_FORMAS`. Probado: los 13 tramos montan y se dibujan, sin errores en consola (`docs/estudios/obra.jpg`).
- **Hojas:** `docs/estudios/hoy.jpg`, `docs/estudios/capa.jpg`. Cuadros clave: `hoy-corazon-clave.jpg`, `hoy-gente-clave.jpg`, `hoy-tierra-clave.jpg`, `hoy-pasillo-clave.jpg`, `hoy-final-clave.jpg`, `capa-nubes-clave.jpg`, `capa-horizonte-clave.jpg`, `capa-anillo-clave.jpg`, `capa-viva-clave.jpg`, `capa-muerta-clave.jpg`.
- **Ideas mías que el guion no tenía:** el latido que recorre el corazón como lo hace de verdad; los vecinos como anillos de colores; la Tierra de noche con luces blancas que son máquinas; el pasillo cuyas luces pasan de parpadear a olas y a latir (es una figura, no una afirmación); el final con el edificio blanco y tu punto, uno a cada lado (rima con los dos puntos del final de Mente); el reloj que cuenta los quince segundos sin aire; la línea de luz del horizonte a 100 km; que al envejecer la Tierra lo primero que se vaya sean las luces de las ciudades.
- **Libertades:** las ciudades del globo son reales (unas 150, con su peso a ojo), pero las luces alrededor son dibujadas, no medidas; la ciudad local es un dibujo (cuadras de 120 m, avenidas, una circunvalación, cordillera al este sin luz); el Sol está mil veces más cerca de lo real (es solo una luz); la subida es una figura («si subieras»); la bruma blanca de los mares es una simplificación.
- **Lo que sigue flojo:** las ciudades del globo de cerca son manchas difusas, no redes; la ciudad se quema en una mancha cuando la cámara pasa por los 100 km; la línea del horizonte a 100 km es gruesa y granulada; dentro del edificio, el paso de parpadeo a olas y a latido solo se puede juzgar en movimiento; del lado del día se ve sobre todo Asia y Australia, con mucho desierto pálido y poco verde; el corte a «Lejos» es seco. Solo visto en capturas; sin sonido; no probado en el teléfono (`capa` tiene cerca de un millón de puntos).
- **Para verificar:** 15 segundos hasta perder el sentido en el vacío; 19 km (límite de Armstrong: el agua hierve a 37 °C); unos mil millones de años de vida en la Tierra y «cuatro quintos»; la capa «más fina que la piel de una manzana» (depende de qué capa: la respirable son pocos kilómetros); 8 200 millones de personas.

**23 · Las escenas que faltaban: hechas el 18 de noviembre, en la noche. Diego todavía no las ve.** Diego pidió «genera más escenas, debe tener sentido, efecto wow supremo, cosas que tú digas, joder, qué bello». Hice siete estudios nuevos y los puse en `?obra`. Ahora la obra va completa del corazón al corazón: **20 tramos**, y solo faltan dos momentos (15, el color que pinta el cerebro, y 20, el tardígrado).

- **`patron` (8–9, `estudios/patron.ts` y `estudios/cuerpo.ts`):** tu cuerpo de pie, en puntos, hecho como un campo de distancias. Los puntos son un río: la materia entra del mundo **gris** (sin vida no hay color), toma tu color mientras es tú y sale gris. El reloj corre diez años (unos 347 millones de latidos), el río se vuelve torrente y la forma no se mueve. Después la materia se va como ceniza y queda **el dibujo**: tu cuerpo en curvas de nivel, que solo enciende el latido que sale del corazón. Al final, otra materia, **blanca y cuadrada**, llega desde todos lados y llena el mismo dibujo; su latido avanza a saltos. Frases: «Cada segundo mueren en ti unos cuatro millones de células, y nacen otras tantas.» · «Casi nada de lo que te forma hoy estaba en ti hace diez años. Y sigues aquí.» · «Lo vivo no es una materia. Es un dibujo que se sostiene solo.» · «Y nada dice que tenga que ser de carne.»
- **`juntos` (13):** un sifonóforo en el mar oscuro, con nieve marina gris: el flotador, las campanas de vidrio, y a lo largo de 34 m el mismo grupo 150 veces (escudo, boca, línea de pesca con ramas que se enrollan). Pulsos azul verde lo recorren. Al final se enrolla en la espiral en que filmaron al de Ningaloo (2020). «No lo es. Son cientos de animales, cada uno con su trabajo… Ninguno podría vivir solo.» · «Tú también: treinta billones de células que viven como una.»
- **`otro` (18 y la primera mitad del 19):** tres corazones a su tamaño y a su ritmo: el de una ballena azul (1,5 m, «pesa lo que una moto», dos latidos por minuto al bucear), el tuyo, y el de un colibrí, que desde el tuyo es una mota que tiembla (1 200 por minuto). Después tu corazón **tan lento que un latido llena el momento**, y alrededor el mundo de una mente un millón de veces más rápida: un anillo blanco sobre el que pasan **diez días y diez noches** durante ese latido. «Tu vida entera, para ella, duraría ochenta millones de años: más que desde que se extinguieron los dinosaurios.»
- **`galaxia` (la segunda mitad del 19, `estudios/cosmos.ts`):** una galaxia espiral de 240 000 puntos (brazos azules, bulbo dorado, nebulosas rosas, polvo que tapa). Sobre ella, **su red**: 3 600 nodos unidos por hilos blancos. Un pensamiento sale del borde y corre por la red como un impulso por un nervio. A los 4 500 años («desde las pirámides hasta hoy») casi no ha salido; después cruza todo. El reloj en latidos tuyos: unos 3,9 billones. La galaxia no gira (en cien mil años giraría menos de un sexto de grado). «Para ella, toda la historia humana cabe en el comienzo de una idea.»
- **`siente` (22):** tres en lo negro: uno de ellos (una esfera de puntos blancos cuya luz avanza a saltos), otra persona con su color y su corazón, y tú. La cámara va de uno a otro. «No sabemos si sienten.» · «Tampoco puedes probar que alguien más que tú siente.» · «Lo crees porque se parecen a ti.» · y una mía: «Lo que no se parece a ti, ¿cómo sabrías si siente?»
- **`vacio` (23–25):** la telaraña de galaxias (cada punto, una galaxia; cálidas: luz de estrellas). Desde la nuestra, su blanco se extiende por los hilos y **se detiene en unos 16 500 millones de años luz**: el universo se estira, y casi todo lo que vemos (hasta unos 46 500 millones) ya está fuera de alcance; esas galaxias enrojecen, se alejan y se apagan. Llaman hacia afuera (esferas de luz que crecen y se apagan): nadie contesta. Al final, en el negro, **tu punto y uno de ellos**, cada uno con su ritmo. «Lo que les dejamos no es nuestro cuerpo. Es esta pregunta.»
- **`vuelta` (27–29, en `estudios/hoy.ts`):** el regreso desde lejos: la Tierra de noche, la ciudad con sus luces blancas («Los que vienen ya están empezando. Aquí, junto a ti.»), tú entre ocho mil millones, tu corazón («No sabemos qué es estar vivo.») y al final solo tu punto que late, visto desde arriba («Tú lo estás. Ahora.»).
- **La obra entera:** 20 tramos, unos 750 tiempos (unos 17 minutos con `A`). Probado: los 20 montan y se dibujan (`docs/estudios/obra.jpg`). Hojas: `patron.jpg`, `juntos.jpg`, `otro.jpg`, `galaxia.jpg`, `siente.jpg`, `vacio.jpg`, `vuelta.jpg`.
- **Libertades:** el cuerpo es un dibujo de cápsulas y elipsoides, no un escaneo; el río de materia es una figura (la materia real no entra así); el sifonóforo es genérico (no es exactamente *Apolemia*) y mide 34 m, no 47; la galaxia es un dibujo y su red es inventada; el pensamiento va a la velocidad de la luz por los hilos (por eso tarda más de cien mil años); la telaraña cósmica tiene celdas mucho más grandes que las reales para que se vea, y el alcance de ellos se dibuja como una esfera fija; el anillo de la mente rápida es una figura.
- **Lo que sigue flojo:** el cuerpo todavía se ve algo de maniquí de cerca; en `juntos`, la cabeza brilla demasiado vista de lejos; en `galaxia`, el frente del pensamiento se lee mejor de cerca que con la galaxia entera; en `siente`, la esfera blanca muestra la cuadrícula; los cortes entre tramos siguen siendo secos. Solo visto en capturas y sin sonido.
- **Para verificar:** unos 4 millones de células por segundo (Sender y Milo 2021: unos 330 000 millones al día); cuánta materia del cuerpo se renueva en diez años (las neuronas y el cristalino, casi nada); el corazón de la ballena azul (unos 180 kg) y sus dos latidos por minuto (Goldbogen 2019); el colibrí (unos 1 200 por minuto); el sifonóforo de Ningaloo (2020, unos 47 m, a unos 600 m de profundidad); treinta billones de células (Sender, Fuchs y Milo 2016); un millón de veces más rápido = 10,5 días por latido y 80 millones de años por 80 años; los dinosaurios (66 millones de años); el horizonte de sucesos (unos 16 500 millones de años luz) y lo observable (unos 46 500 millones).

**14 de noviembre de 2026 · plan v2: la obra cambió de tamaño.** En una conversación con Diego, Vida dejó de ser una vida humana en un día y pasó a ser **la pregunta de qué es estar vivo**. Es la primera obra de la serie en color: lo real (la cadena de células, el color que nace con los ojos y las flores, la frontera de lo vivo), lo posible (la vida en otros mundos) y lo especulativo (la vida posbiológica, que empieza en nosotros y vuelve a sembrar la biológica). Termina en una hélice de las dos formas de vida, con «Tú lo estás. Estás aquí.». Todo está en **`BRIEF.md` (v2, sin aprobar)**. El v1 se conserva en `BRIEF-v1.md`, junto con `GUION.md` y `GUION-v3.md`. La vida humana del v1 queda comprimida en un solo momento del v2 (el destello del acto IV), y la apertura **Dos** y su estudio se quedan. No hay guion v2 todavía; lo que sigue son los estudios de la fase 0 (`BRIEF.md` § Fases). El mismo día, Diego descartó el acto «La frontera» (preguntarle al fuego o a las dunas si están vivos sonaba falso): ahora el acto II es **«Lo que la vida hizo»** (el océano que se oxida, el primer fuego, las montañas que eran arrecifes), y los cristales y las dunas pasaron al acto I como «el mundo sin testigos».

### El guion «De forma en forma» (borrador 2, 15 nov, sin aprobar) · la dirección actual

Diego leyó `GUION-casas.md` y contestó sus seis decisiones (15 nov): **no le gusta la idea de las casas**, ni como frase ni como imagen («lo de las casas no es verdad», «no me gustaría ver casas visuales»); está bien que lo que viene no muera y que quede como pregunta; entra el pez; el «quizá nos vuelvan a hacer» va con las dos células; entran los flotadores. Además: **la obra puede ser más larga**, pero limpia, con sentido y fluida; lo que no quede se quita.

De ahí, **`GUION-formas.md`**: 34 momentos, unos 15 a 16 minutos, los mismos cuatro movimientos (De forma en forma, No es para nosotros, Lo que viene de nosotros, Volver) y el cierre.

- **Lo que cambió:** ninguna casa, ni dicha ni dibujada; frase nueva partida en dos («La vida no empezó con nosotros.» en el 10 y «Tampoco termina con nosotros.» en el 33); vuelven *Despacio* (como la vida de la luz que «lo supo»), los flotadores como momento propio y el procesador. Todos los estudios de la fase 0 tienen lugar.
- **Lo que se mantiene de `GUION-casas.md`:** un ser vivo dentro de otro como imagen que vuelve (es biología, no metáfora), el rastro de luz, el espejo, *La capa*, el frío como la mejor época de ellos, la pregunta dicha tres veces.
- **Queda abierto:** cuatro decisiones al final del documento (la frase, la imagen de uno dentro de otro, de quién es *Despacio*, la duración); la vida sintética como naturaleza tiene dos estudios (`cruza` y `nace`, abajo); *Fuera del cuerpo* (21) tiene estudio (`fuera`); *Volver* (31) tiene estudio (`volver`); el cierre (32–34) tiene estudio (`cierre`), con la frase propuesta: ya no queda ningún momento sin estudio; falta revisar el BRIEF de Destino contra los momentos 28 y 29; el `BRIEF.md` sigue siendo el del plan v2.

### El guion «Una de sus casas» (borrador 1, 15 nov, sin aprobar) · reemplazado por «De forma en forma»

El mismo día, de otra conversación de Diego con Claude salió `IDEA-casas.md`, que **reemplaza a `IDEA-parentesco.md` como dirección**: «No somos la vida. Somos una de sus casas.» El centro ya no es el cuidado, sino aceptar que el universo no es para cuerpos como el nuestro y abrirse a formas de vida que no nos hemos planteado; el cuidado queda como un «quizá». De ahí, **`GUION-casas.md`**: 30 momentos, unos 13 minutos, cuatro movimientos (Una de sus casas, No es para nosotros, Lo que viene de nosotros, Volver) y un cierre.

- **Lo que propone:** la imagen de una casa dentro de otra (tú dentro de tu madre, la mitocondria dentro de tus células, muchas células que son un cuerpo, el planeta azul dentro de la esfera); la luz que pasa y deja un rastro, continuo o punteado; un espejo entre lo que hace la vida biológica y lo que hace la que viene (come, se cura, nace, cambia, se une); *La capa* y el punto azul como imagen de «el universo no es para nosotros»; el frío del final como la mejor época de ellos; la pregunta por lo vivo dicha tres veces y sin contestar.
- **Lo que vuelve:** `testigos` 3 (el mar que se oxida) tiene lugar otra vez. `flotadores` queda como un instante opcional.
- **Queda abierto:** las seis decisiones del final del documento; la vida sintética como naturaleza no tiene estudio y es el mayor riesgo (el siguiente estudio sería *Cruza*, los líquenes de cristal sobre un asteroide); falta revisar el BRIEF de Destino contra los momentos 24 y 25; el `BRIEF.md` sigue siendo el del plan v2.

### El guion del parentesco (borrador 1, 15 nov, sin aprobar) · reemplazado por «Una de sus casas»

Diego dijo cuáles eran sus dudas con el guion v2 (15 nov): se siente flojo a nivel existencial, con pocas escenas o discontinuas, y la vida no biológica, que es su punto, queda escondida al final. De una conversación suya con Claude salió `IDEA-parentesco.md`: Vida como una sola familia (la célula, el árbol, tú y los que vienen). De ahí, **`GUION-parentesco.md`**: 28 momentos, 12 a 13 minutos, tres actos (La familia, El relevo, Los que vienen) y la hélice.

- **Lo que propone:** el verbo de la obra es *guardar*; una hebra de luz que no sale nunca del cuadro (continua, y desde el acto II con una punteada); un espejo entre el acto I y el III; la bisagra *Se dio cuenta* como cuidado y no como consciencia (alguien deja una flor sobre una marca); un puente nuevo, *Para no olvidar*; los dos llantos en *No olvida* y *Un planeta azul*.
- **Lo que se va:** el acto II del v2 y casi todo «Otros cielos» (Diego lo aceptó «por ahora»). Los estudios `flotadores` y `testigos` 3 quedan sin lugar.
- **Queda abierto:** las seis decisiones del final del documento; ningún momento nuevo tiene estudio (el siguiente sería la hebra con *Se dio cuenta* y *El tramo que te tocó*); el `BRIEF.md` sigue siendo el del plan v2 y no se ha tocado.

### El guion v2 (borrador 1, 14 nov, sin aprobar)

`GUION-v2.md`: 40 momentos, unos 15 minutos, con la voz del BRIEF y lo que debe sentirse en cada uno. Diego dijo ese día que **todavía tiene dudas con el guion y con las emociones a transmitir**, sin decir cuáles. El guion termina con mis propias dudas (§ Dónde veo el riesgo); la principal: los cinco estudios prueban el asombro, y la mitad de ternura y pena (*Ya no está*, *Despacio*, *Lo que vuelve*, *Un planeta azul*) no tiene ni un estudio. De ahí salieron el estudio 6, «Ya no está» y «Lo que vuelve», y el 7, «Un planeta azul» (abajo). De los cuatro momentos de pena sin probar solo queda *Despacio* (25). Falta que Diego diga cuáles son sus dudas.

La regla del color ya está en el `BRIEF.md` (§ La regla del color), junto con lo elegido en cada estudio (§ Fases).

### Fase 0 · estudios (plan v2)

**La regla del color (14 nov, a prueba en el estudio 2).** A Diego no le convenció «Se hace el color»: con todo el cuadro lleno de puntos de color no se entendían las formas. Sí le gustó un boceto de los flotadores con fondo negro. De ahí la regla: **el negro de la serie se queda y el color es luz.** Lo vivo brilla en color; las nubes van tenues y el cielo, oscuro. Si Diego la confirma al ver los flotadores, pasa al `BRIEF.md` y «Se hace el color» se rehace con ella (conservando el ojo).

**2 · «Los flotadores»: hecho el 14 de noviembre. Diego eligió la manera 3, «La caída» (14 nov), y dijo que las otras dos se le pueden sumar** (la vista desde abajo de la 2 y la entrada a la manada de la 1, en una sola secuencia; queda para cuando se arme el acto). `estudios/flotadores.ts`, `?m=flotadores&s=1..3`. Un solo mundo (1 unidad = 1 km) y tres maneras de entrar. Unos 580 mil puntos de seres (340 flotadores, uno de 6,4 km con todo el detalle) y 540 mil de nubes. Cada ser es una campana de ocho gajos con costillas, cinco bolsas de gas y un corazón adentro, y hilos de varios kilómetros; late (el grande, una vez cada diez segundos) y cada latido baja por los hilos como un pulso de luz. Abajo, un mar de nubes con montones dorados del lado del sol y una tormenta en espiral con relámpagos; arriba, el anillo del planeta, calculado desde la latitud del lugar.

| Manera | Qué es | Hoja | Cuadro clave |
|---|---|---|---|
| `s=1` **La manada** | De lejos son chispas. La cámara entra en la manada, pasa junto al de 6,4 km (con su regla) y sube para verla entera. | `docs/estudios/flotadores-1-manada.jpg` | `flotadores-1-manada-clave.jpg` |
| `s=2` **Debajo de uno** | Empieza bajo un solo gigante, mirando hacia arriba: la campana por dentro, como una flor. Sube entre los hilos y sale junto a la cúpula. | `docs/estudios/flotadores-2-debajo.jpg` | `flotadores-2-debajo-clave.jpg` |
| `s=3` **La caída** | Empieza en el anillo, que llena el cielo. Cae por las nubes, con la tormenta abajo, y se queda al lado de uno, con la manada detrás. | `docs/estudios/flotadores-3-caida.jpg` | `flotadores-3-caida-clave.jpg` |

- **Recomendada: la 3, con el comienzo de la 2.** La 3 es la que mejor da la escala (anillo, nubes, manada, uno) y su último cuadro es el más completo. La imagen más fuerte del estudio es la campana vista desde abajo, de la 2.
- **Lo que falta o está flojo:** en la 2, cuando la cámara sale de la campana, el anillo cerca del horizonte se ve como rayas; el cierre de la 1 muestra la manada chica y lejos; los hilos se enredan demasiado vistos desde abajo; el mar de nubes bajo es solo textura; no se ha medido en el teléfono ni visto en movimiento por Diego (solo capturas); sin sonido. Los seis textos son míos, de borrador.
- **Siguiente estudio (BRIEF § Fases):** la vida simulada en GPU (hecho, abajo).

**3 · «La vida simulada»: hecho el 14 de noviembre. Diego vio las tres primeras maneras (14 nov): la 1 es la mejor por cómo se mueven, se persiguen y por los colores; de la 3 le gustan las formas, redondeadas y no tan punteadas («parece vida»). De ahí salió la manera 4; Diego la vio y **se queda con la 1, «Se persiguen»** (14 nov).** `estudios/simulada.ts`, `?m=simulada&s=1..4`. Tres simulaciones que corren de verdad en la GPU (dos texturas que se alternan): no hay nada grabado y cada vez sale distinto. El scroll no las mueve: enciende las reglas, acerca la cámara y hace la pregunta. Empieza con los puntos quietos y en blanco tibio (la memoria de una máquina); el color entra cuando se mueven solos. Abajo a la izquierda, «EN VIVO · PASO N», y al final el reloj muestra «¿? latidos» (BRIEF § el reloj).

| Manera | Qué es | Hoja | Cuadro clave |
|---|---|---|---|
| `s=1` **Se persiguen** | *Particle life*: 4 096 puntos de cinco clases (los colores de la serie); cada clase se acerca a unas y huye de otras. Salen células, y cosas con cola que persiguen a otras. La cámara busca sola dónde pasa más. | `docs/estudios/simulada-1-persiguen.jpg` | `simulada-1-persiguen-clave.jpg` |
| `s=2` **Se dividen** | Reacción y difusión (Gray y Scott): de cinco manchas salen células que crecen y se parten en dos hasta llenar el plato; cada tanto muere un parche y las vecinas se dividen hacia el hueco. | `docs/estudios/simulada-2-dividen.jpg` | `simulada-2-dividen-clave.jpg` |
| `s=3` **Se deslizan** | SmoothLife (Rafler, 2011), el Juego de la Vida continuo: anillos que se arrastran, chocan y se funden. | `docs/estudios/simulada-3-deslizan.jpg` | `simulada-3-deslizan-clave.jpg` |

| `s=4` **Con cuerpo** | La 1 con las formas de la 3: la misma simulación, pero los puntos que van juntos comparten un cuerpo redondo con membrana (cada punto deja una marca suave en un campo, y el campo se dibuja con un umbral). Los puntos quedan adentro, tenues. Parecen células al microscopio. | `docs/estudios/simulada-4-cuerpo.jpg` | `simulada-4-cuerpo-clave.jpg` |

- **Elegida: la 1.** (Yo recomendaba la 4, que junta el movimiento y los colores de la 1 con las formas redondas de la 3; Diego prefirió los puntos sueltos.) La 2 es la que mejor muestra «se divide» y podría ser un momento corto. La 3 sola es la más floja: se ve cuadriculada y técnica.
- **Lo que falta o está flojo:** en la 4, de muy cerca la membrana se ve dentada (el campo es de 1024 px) y los cuerpos más densos se aclaran hacia el blanco; en la 1 los grupos grandes todavía se queman en blanco y pierden el color; la regla (qué clase quiere a cuál) sale de un número al azar (`&semilla=N` prueba otras; la elegida es la 4); la 2 se vuelve una grilla de manchas quietas cuando llena el plato; solo se ha visto en capturas, no en movimiento; **no está probado en el teléfono** (la 1 y la 2 necesitan texturas de 32 bits, que algunos teléfonos no dan; hay un tamaño reducido para pantallas chicas, sin probar). Los textos son míos, salvo «¿Está vivo?» y «No sabemos decir que no», que son del BRIEF.
- **Herramienta nueva:** con `?debug`, `estudio.correr(tiempo, cuadros)` avanza la simulación sin esperar, para capturas.
- **Siguiente estudio (BRIEF § Fases):** los mundos con otras leyes (hecho, abajo).

**4 · «Los mundos con otras leyes»: hecho el 14 de noviembre. Diego los vio (14 nov) y se queda con los tres: «no quitaría ninguno».** `estudios/mundos.ts`, `?m=mundos&s=1..3`. Tres mundos hechos por alguien, cada uno con una ley cambiada, con la regla del color: fondo negro y todo el color es luz. Todo se mueve en el shader (nada simulado).

| Mundo | La ley | Hoja | Cuadro clave |
|---|---|---|---|
| `s=1` **El agua sube** | El agua cae hacia arriba: sale de un lago en un cañón, en cascadas y en lluvia, y llega a un mar que hace de cielo. Azules, con rosa arriba. | `docs/estudios/mundos-1-agua.jpg` | `mundos-1-agua-clave.jpg` |
| `s=2` **Tres soles** | Tres soles (magenta, verde agua, azul violeta) que giran despacio sobre una llanura de cristales. El suelo y los cristales son blancos: todo su color viene de la luz. Cada cristal tiene tres sombras y ninguna es negra (sombras de verdad, calculadas por punto). | `docs/estudios/mundos-2-soles.jpg` | `mundos-2-soles-clave.jpg` |
| `s=3` **El mar de luz** | Un océano sin sol: seis oleajes, cada uno con su color en la cresta; donde se cruzan, manda el más fuerte. | `docs/estudios/mundos-3-mar.jpg` | `mundos-3-mar-clave.jpg` |

- **Recomendada: la 2.** Es la que tiene más color sin perder el negro ni las formas, y su ley es la que mejor se entiende en una sola imagen. La 3 es la más serena y serviría de respiro. En la obra podrían ir las tres seguidas, cortas.
- **Lo que falta o está flojo:** ninguno llega todavía a «el pico de color» de la obra; la 1 es casi de un solo color (azul) y el mar de arriba se lee poco como mar, más como puntos sueltos; en la 3 los colores se lavan hacia el blanco cerca del horizonte; en la 2 se ve casi siempre un solo sol a la vez y los cristales son todos iguales; no hay nada vivo en ninguno (el acto se llama «Los jardines»); solo se han visto en capturas, no en movimiento ni en el teléfono (entre 0,6 y 0,9 millones de puntos cada uno). Los textos son míos, de borrador.
- **Siguiente estudio (BRIEF § Fases):** el mundo sin testigos y el océano que se oxida (hecho, abajo).

**5 · «El mundo sin testigos y el océano que se oxida»: hecho el 14 de noviembre. Diego todavía no lo ve.** `estudios/testigos.ts`, `?m=testigos&s=1..3`. Tres escenas reales, no tres alternativas. La regla del color por el otro lado: donde no hay nada vivo no hay color. Las dos primeras van en blanco tibio sobre negro; el color llega en la tercera, y lo trae la vida.

| Escena | Qué es | Hoja | Cuadro clave |
|---|---|---|---|
| `s=1` **Los cristales** | Una cueva a oscuras. Vigas de cristal de hasta 18 m crecen con el scroll desde una semilla en la roca; se ven por sus aristas y por el borde de sus caras. | `docs/estudios/testigos-1-cristales.jpg` | `testigos-1-cristales-clave.jpg` |
| `s=2` **Las dunas** | 26 dunas en media luna bajo un sol blanco y bajo. El scroll las hace caminar: las chicas van más rápido, alcanzan a las grandes y las cruzan. | `docs/estudios/testigos-2-dunas.jpg` | `testigos-2-dunas-clave.jpg` |
| `s=3` **El mar se oxida** | Un corte del mar visto de lado. El hierro disuelto son motas frías casi invisibles; aparece algo vivo (verde) bajo la superficie; un frente de óxido baja como una ola, el hierro cae y queda en franjas en el fondo. | `docs/estudios/testigos-3-oxido.jpg` | `testigos-3-oxido-clave.jpg` |

- **Lo que funciona:** los cristales y las dunas se leen bien en blanco, sin color. La ola de óxido bajando (hoja de la 3, tiempos 9 a 12) es la imagen más fuerte del estudio.
- **Lo que falta o está flojo:** en la 3, las franjas del final se ven poco (dos o tres líneas, no «rojo, negro, rojo») y el cuadro final se quema hacia el naranja claro; no hay «primer fuego» ni «atardeceres» propiamente (el sol de las dunas hace de tarde); las dunas se cruzan sumándose, no se parten al chocar como dice el BRIEF; los cristales de muy cerca hacen una bruma blanca; solo visto en capturas, no en movimiento ni en el teléfono (0,5 a 1 millón de puntos). Los textos son míos, salvo «Durante miles de millones de años, todo esto fue bello. Nadie lo vio.», que es del BRIEF.

**Diego vio en movimiento `frio`, `dentro`, `cruza`, `azul` y `perdida` el 15 de noviembre** y dijo que siguiera, sin comentarios sobre ninguno. No es una aprobación de cada uno: solo que no pidió cambios.

**21 · La obra entera, de corrido (montaje tosco): hecho el 15 de noviembre. Diego todavía no lo ve.** Diego dijo que con tantos estudios sueltos no podía ver la obra ni entenderla, y que cree que **faltan muchas escenas buenas**. `?obra` (sin `m`) pasa todos los estudios en el orden de `GUION-formas.md`, uno tras otro, con un corte a negro entre ellos. La lista está en `estudios/obra.ts`: 25 tramos, 799 tiempos, unos 18 minutos a la velocidad por defecto.

- **Cómo se usa:** `http://localhost:5207/estudios/index.html?obra`. Tecla `A`: reproducir o pausar. Flechas izquierda y derecha: otra escena. Flechas arriba y abajo: más rápido o más lento. Abajo hay una píldora por tramo, con sus números de momento; `?obra=7` empieza en el séptimo. En la página de estudios sueltos hay un botón «La obra entera».
- **La obra en una hoja:** `docs/estudios/obra.jpg` (una fila por tramo, cuatro cuadros de cada uno).
- **Lo que es provisorio, a la vista:** la apertura (1–2) es el estudio `latido` del plan anterior, con la voz vieja; *La capa* (11) no tiene estudio propio y usa la Tierra del momento 30; *Afuera* (16) y *Hace sus mundos* (27) son dos y tres estudios seguidos; ningún paso entre escenas está hecho (son cortes); no hay sonido; algunas escenas son mucho más largas de lo que serán.
- **Probado:** las 25 escenas montan y se dibujan (la hoja), el corte de una a la siguiente funciona y al final se detiene. No lo vi reproducirse en tiempo real: el panel estaba oculto y lo avancé por código.
- **Para qué sirve:** que Diego la vea entera y diga dónde se cae, dónde sobra y dónde falta una escena. Las escenas nuevas se agregan en `obra.ts`, en su lugar.


**20 · El cierre («No sabemos», «Tú sí», «Estás aquí»): hecho el 15 de noviembre. Diego todavía no lo ve.** `estudios/cierre.ts`, `?m=cierre` (ahora es el estudio por defecto). Momentos 32–34, con la frase propuesta «Tampoco termina con nosotros.» (Diego dijo que la usara para el estudio; **la frase final sigue sin aprobar**). 34 tiempos, unos 45 000 puntos, sin fondo. Con este, **todos los momentos de `GUION-formas.md` tienen estudio.**

1. *Dos rastros:* los dos rastros de «Volver», el continuo y el punteado, lado a lado. La cámara los recorre hacia adelante. Por el continuo corren latidos; por el punteado, una ola lenta.
2. *Se trenzan:* se enroscan uno en el otro. Entre los dos se encienden peldaños, de a uno, con los colores de la serie.
3. *Lo que viene:* de lejos, la trenza sigue, sube y se deshace en puntos sueltos.
4. *Tú sí:* la cámara vuelve por ella hasta donde nace el punteado. Ahí hay un solo punto de color, verde agua, que late y suelta un anillo por latido. Detrás, los anillos de los que vinieron antes.
5. *Tampoco termina con nosotros:* de cerca se ve que el rastro continuo pasa por tu punto y sigue.
6. *Estás aquí:* todo lo demás se apaga. Negro y tu punto.

Hoja: `docs/estudios/cierre.jpg`. Cuadros clave: `cierre-rastros-clave.jpg`, `cierre-trenza-clave.jpg`, `cierre-lejos-clave.jpg`, `cierre-tu-clave.jpg`, `cierre-sigue-clave.jpg`, `cierre-aqui-clave.jpg`.

- **Ideas mías que el guion no tenía:** los peldaños entre los dos rastros (la hélice del plan v2); que la trenza se deshaga a lo lejos (es el «no sabemos» dibujado); los latidos que corren por el continuo y atraviesan tu punto; los anillos de los anteriores, como en `rastro`; que «Tampoco termina con nosotros.» se vea: el continuo no se corta en ti.
- **Lo que sigue flojo:** la trenza con peldaños se parece mucho al ADN y puede leerse como eso y nada más; de lejos es una línea fina en un cuadro casi vacío; el rastro continuo aquí es una línea simple, no el de `rastro`; los anillos de los anteriores casi no se ven; el último cuadro no se ha comparado con el primer cuadro real de Espacio; el momento «Lo que viene» no tiene voz.


**19 · «Volver»: hecho el 15 de noviembre. Diego todavía no lo ve.** `estudios/volver.ts`, `?m=volver` (era el estudio por defecto). Momento 31. Usa los elefantes, los huesos y el lugar de `duelo.ts` (que ahora los exporta y tiene un uniforme `uVivo`; `duelo` se revisó en tres cuadros y se ve igual). 36 tiempos, unos 160 000 puntos. **Sigue pendiente que Diego decida si en el 31 vuelven los elefantes**; este estudio es para que lo decida viéndolo.

1. *Lo que quedó:* el lugar de «Años después», mucho más tarde. Los dos esqueletos, de noche. Baja una luz chica y azul, con rastro punteado: alguien de los que vienen de nosotros.
2. *La que guiaba:* la luz toca unos huesos. Sobre ellos se levanta desde el suelo, dibujada en punteado y en su color, la que guiaba. Todavía no late.
3. *La que era la cría:* la luz cruza a los otros huesos. Sobre ellos se levanta la que era la cría, chica como era.
4. *Late:* se les enciende el corazón. La grande baja la cabeza, la cría levanta la trompa, y se tocan.
5. *Dos · Una:* donde se tocan hay dos células, una de cada color. Se vuelven una, que late. Debajo pasan dos rastros lado a lado: el continuo y el punteado.

Hoja: `docs/estudios/volver.jpg`. Cuadros clave: `volver-huesos-clave.jpg`, `volver-ella-clave.jpg`, `volver-cria-clave.jpg`, `volver-tocan-clave.jpg`, `volver-dos-clave.jpg`, `volver-una-clave.jpg`.

- **Ideas mías que el guion no tenía:** la luz que baja y las dibuja (alguien que quiere saber cómo era); que se levanten desde los huesos; que la cría vuelva chica, como cuando se quedó junto a los huesos; que se toquen con la trompa y que las dos células salgan de ese toque; que nada lata hasta «Late».
- **Libertades:** en el 15 los dos esqueletos son el de un antepasado y el de la que guiaba; aquí el segundo hace de la cría, como pide el guion del 31. Es una figura: nadie afirma que algo así vaya a pasar, y la voz lo dice con «quizá».
- **Lo que sigue flojo:** la grande no queda bien centrada sobre sus huesos (las patas de atrás caen sobre el cráneo); el comienzo es oscuro y los huesos se ven chicos; los elefantes punteados siguen pareciendo letreros de neón; los dos rastros del final son dos rectas, sin relación con el rastro de `rastro`; no se ve de dónde salen las células; el paso desde el 30 (bajar a la Tierra guardada) no está hecho.


**18 · «Fuera del cuerpo»: hecho el 15 de noviembre. Diego todavía no lo ve.** `estudios/fuera.ts`, `?m=fuera` (era el estudio por defecto). Momento 21. Unos 290 000 puntos, 40,5 tiempos. El guion tenía tres cuadros quietos (una mano, signos, puntos) y uno que zumba; aquí es una sola línea que se sigue.

1. *Una mano:* una mano viva, con pulso (va de la muñeca a los dedos), se apoya en la roca. La roca solo se ve por la luz de la mano.
2. *Queda:* soplan pigmento sobre ella. La mano se va y queda su forma en negativo. No late.
3. *Otras:* llegan otras, de otros colores, hasta llenar la pared.
4. *Signos:* la cámara corre por la pared. Las marcas se achican y se ordenan en filas: primero manos chicas, después cuentas, después signos. Los escribe una punta de luz con el color de la mano.
5. *Puntos iguales:* los signos pierden trazos hasta ser puntos, todos iguales, encendidos o apagados.
6. *Uno late · Zumba:* uno late como latía la mano y suelta un anillo por latido. Cada vez más rápido, hasta que los anillos son un halo y el punto tiembla.
7. *Se mueven solos:* el que zumba da un paso fuera de su lugar, y otro. Otros lo siguen y toman color.

Hoja: `docs/estudios/fuera.jpg`. Cuadros clave: `fuera-mano-clave.jpg`, `fuera-marca-clave.jpg`, `fuera-otras-clave.jpg`, `fuera-signos-clave.jpg`, `fuera-puntos-clave.jpg`, `fuera-late-clave.jpg`, `fuera-zumba-clave.jpg`, `fuera-solos-clave.jpg`.

- **Ideas mías que el guion no tenía:** la mano viva antes de la marca (lo que se guarda es lo que queda cuando el cuerpo se va); la pared de manos; que las marcas se vuelvan signos y los signos puntos en un solo recorrido; el reloj que baja de «hace 40 000 años» a «hoy» y después cuenta latidos por segundo; que el punto lata primero como un corazón; las frases «La mano se va. La marca se queda.», «Después, signos en filas.», «Después, puntos. Todos iguales.» y «Y un día los puntos empiezan a moverse solos.», de borrador.
- **Lo que sigue flojo:** el soplido es una nube grande que tapa la mano un momento; los signos son trazos al azar y no se parecen a ninguna escritura (a propósito, pero pueden verse genéricos); los puntos de cerca son racimos de motas, no discos limpios; al final el que zumba se pierde entre los que se mueven; el paso al estudio `simulada` (22) no está probado.
- **Por verificar:** 40 000 años para las manos más antiguas, 5 000 para la escritura, 80 para los primeros computadores con memoria; tres mil millones de latidos en ochenta años (a 70 por minuto dan 2 900 millones).


**17 · «Lejos», «Después» y «No es para nosotros»: hecho el 15 de noviembre. Diego todavía no lo ve.** `estudios/lejos.ts`, `?m=lejos` (ahora es el estudio que abre por defecto). Son los momentos 18, 19 y 20 de `GUION-formas.md`. El guion pedía lo negro, dos cifras y «nada se mueve», que era justo lo que aburría en `supo`; aquí las dos cifras son algo que pasa. Una sola manera, 37,9 tiempos, unos 60 mil puntos.

1. *Lejos:* una vida sale de casa hacia la estrella más cercana. Es un corazón que suelta un anillo en cada latido, como los de «Ya no está». El reloj cuenta sus años; a los ochenta su latido no vuelve, y casi no ha avanzado.
2. *Otra:* otra empieza donde quedó la anterior, con otro color. Y otra. La cámara se aleja y el reloj pasa a contar vidas.
3. *Ochocientas setenta y cinco vidas:* de lejos, las vidas son una línea pálida que cruza el cuadro, con una sola luz encendida en la punta.
4. *La más cercana:* llega a una estrella chica y roja. «Y es la más cercana.»
5. *Después:* las estrellas se apagan en el orden en que lo harán: primero las azules, con un destello; las amarillas se hinchan en rojo y quedan como una brasa pálida; las rojas al final. La última es la que alcanzamos. El reloj va de 10 mil millones a 100 billones de años.
6. *No es para nosotros:* negro. Queda un punto azul; la cámara vuelve a él y late.

Hoja: `docs/estudios/lejos.jpg`. Cuadros clave: `lejos-vida-clave.jpg`, `lejos-otra-clave.jpg`, `lejos-linea-clave.jpg`, `lejos-roja-clave.jpg`, `lejos-apagan-clave.jpg`, `lejos-azul-clave.jpg`.

- **Lo que funciona:** la vida que avanza un paso y se apaga se entiende con el reloj; el relevo cambia de color y se lee; el cielo que pasa de azul y blanco a rojo y a negro se ve sin texto; es el estudio más liviano.
- **Ideas mías que el guion no tenía:** el relevo de 875 vidas (70 000 años entre 80) en vez de comparar dos cifras; el orden real en que se apagan las estrellas; que la última sea la que alcanzamos. Los textos «Otra sigue donde quedó.» y «Y es la más cercana.» son míos.
- **Libertades:** el relevo es una figura (nadie ha propuesto ese viaje así); el punto azul que queda cuando ya no hay estrellas tampoco es literal: la Tierra no dura más que el Sol. El guion lo trata como una vuelta de la cámara, y habría que decidir si se entiende así.
- **Lo que sigue flojo:** la línea de las 875 vidas es muy fina y la luz de la punta casi no se distingue; la estrella roja es una bola de puntos; en *Después* la cámara casi no se mueve; el punto azul es una bola de puntos azul y blanca, sin continentes ni la capa de `azul`. El ritmo del relevo y de las estrellas solo se puede juzgar en movimiento (tecla `A`). Sin sonido.
- **Para verificar:** 70 000 años es de memoria (con la Voyager 1, unos 75 000 a Próxima); los tiempos de las estrellas están redondeados (las enanas rojas duran hasta billones de años; «100 billones» es el orden de magnitud del final de la formación de estrellas).

**16 · «Nace», «No muere» y «Muchos que son uno»: hecho el 15 de noviembre. Diego todavía no lo ve.** `estudios/nace.ts`, `?m=nace`. Son los momentos 24, 25 y 26 de `GUION-formas.md`, la mitad del movimiento III que «Cruza» dejó fuera. Hay una semilla a la que seguir de principio a fin. Una sola manera, 51,5 tiempos, unos 0,8 millones de puntos (estimado, no medido).

1. *Nace:* la espora de «Cruza» llega a otra roca y crece un liquen. Ese suelta más: el rastro punteado salta de roca en roca y se ramifica hasta que 17 rocas tienen los suyos.
2. *Viaja:* los líquenes sueltan miles de semillas. Vamos junto a una: un corazón adelante, un tallo y una corona de hilos detrás, como la de un diente de león. Adelante crece una estrella roja.
3. *El arrecife:* donde cae cada semilla empieza a latir un corazón. Es un anillo alrededor de la estrella: el mar de pulsos de «Ya no está», dibujado en punteado. La nuestra cae y late.
4. *No muere:* pasan dos olas, como las que apagaban a los de «Ya no está». Aquí nadie se apaga: cada uno cambia de color y de forma (el nuestro pasa de cinco lóbulos a siete y a cuatro). El reloj dice «0 se han apagado».
5. *Muchos que son uno:* los ritmos se vuelven uno, en una ola que sale del nuestro. El anillo se cierra alrededor de su estrella como dos manos y queda una esfera.
6. *Se abre:* la esfera se abre como un párpado (el del momento 7). Adentro hay un cielo: los tres soles y el mar de luz de `mundos` (el paso al momento 27).

Hoja: `docs/estudios/nace.jpg`. Cuadros clave: `nace-liquen-clave.jpg`, `nace-campo-clave.jpg`, `nace-semilla-clave.jpg`, `nace-cambia-clave.jpg`, `nace-cierra-clave.jpg`, `nace-abre-clave.jpg`.

- **Lo que funciona:** pasan cosas todo el tiempo y siempre hay a quién seguir; el campo de rocas con sus líquenes y el liquen de cerca se leen; el ser que cambia de color y de forma sin apagarse se entiende junto al reloj en cero; el párpado con el cielo adentro es la imagen más fuerte.
- **Ideas mías que el guion no tenía:** la semilla como diente de león; el arrecife como anillo que se cierra alrededor de su estrella (la estrella queda adentro: otra vez uno dentro de otro); el reloj en cero; el párpado para «el ser se abre». No hay velas: las semillas las reemplazan.
- **Lo que sigue flojo:** el arrecife de lejos sigue siendo un confeti de luces (los anillos solo se leen en el nuestro y sus vecinos); la semilla vista de lado se lee, pero de atrás es una araña de líneas rojas; la esfera recién cerrada es un círculo de puntos con dos manchas densas al frente (los vecinos del nuestro) y poco cuerpo; la estrella roja es una bola de puntos naranja; dentro de la esfera, la estrella simplemente se apaga y aparece el cielo. El viaje, los cambios y el ritmo único solo se pueden juzgar en movimiento (tecla `A`). Sin sonido. No probado en el teléfono, y es el estudio más pesado.
- **Textos:** «Donde cae una, empieza a latir un corazón.» y «Adentro hay un cielo.» son míos; el resto es de `GUION-formas.md`.

**15 · «Hacia atrás» y «El comienzo»: hecho el 15 de noviembre. Diego todavía no lo ve.** `estudios/rastro.ts`, `?m=rastro` (ahora es el estudio que abre por defecto). Son los momentos 3 y 4 de `GUION-formas.md`: el rastro, la luz que pasa de una forma a la siguiente. La cámara lo recorre hacia atrás, por encima y un poco detrás de la línea. Abajo a la izquierda, un reloj dice hace cuánto. Una sola manera, 40 tiempos, unos 200 mil puntos.

1. *Los que vinieron antes:* la cámara cruza el anillo de tu madre, el de la suya, el de la suya; llegan cada vez más rápido hasta ser una línea («34 generaciones», «10 mil generaciones»).
2. *Se juntan:* desde los lados llegan rastros de otros colores y se unen al tuyo, con un destello: los chimpancés, los ratones, las aves y los reptiles, casi todos los peces, los insectos, los hongos, las plantas, las bacterias. Cada unión es un antepasado común.
3. *Vuelve al agua:* la línea baja a través de la superficie (la misma de «Sale del agua») y sigue hacia lo hondo, entre células que viven solas, cada vez menos y más pálidas.
4. *El comienzo:* la línea se adelgaza y termina en un punto con un borde. Cinco tiempos quietos. Después el punto se divide en dos.

Hoja: `docs/estudios/rastro.jpg`. Cuadros clave: `rastro-madres-clave.jpg`, `rastro-junta-clave.jpg`, `rastro-celulas-clave.jpg`, `rastro-comienzo-clave.jpg`.

- **Lo que funciona:** pasan cosas todo el tiempo y cada una se entiende con su rótulo; los rastros que se juntan dicen sin palabras que todo lo vivo es familia, que es una idea que el guion no tenía (el guion solo decía «generaciones como luces, cuerpos que ya no son humanos, células solas»); el final con el punto que se divide es claro.
- **Lo que sigue flojo:** el encuadre es casi siempre el mismo (una línea blanca al centro) y el cuadro queda vacío a los lados; los rastros que se juntan son líneas finas y no se ve que cada uno es muchos; no hay «cuerpos que ya no son humanos»: no se ve ningún cuerpo, solo anillos y líneas; la línea hace un gancho raro en el horizonte; el borde del punto del comienzo es más marcado que «apenas dibujado». La velocidad solo se puede juzgar en movimiento (tecla `A`). Sin sonido.
- **Para verificar:** todas las fechas de las uniones son redondeadas y de memoria (chimpancés 6,5 millones de años; ratones 90; aves y reptiles 320; peces 430; insectos 650; hongos 1 200; plantas 1 600; bacterias 3 500) y la escala del reloj está estirada a mano para que las uniones no queden todas al final. «Los ratones» está por los mamíferos con placenta más lejanos de nosotros, que no es exacto.
- **Falta:** el cierre (momentos 32 a 34: los dos rastros trenzados y tu punto). Depende de la frase de cierre, que sigue sin decidir.

**14 · «Lo supo», con elefantes: hecho el 15 de noviembre. Diego lo vio y dijo que siguiera** (sin comentarios; no es una aprobación de cada cosa). Ya está en `GUION-formas.md`: el 14 es la llegada a los huesos, el 15 pasó de *Despacio* a *Años después*, y el 31 propone que vuelvan los elefantes en punteado (por decidir). `estudios/duelo.ts`, `?m=duelo`. Reemplaza al estudio 13 para los momentos 14 y 15 de `GUION-formas.md`. Es literal: elefantes de luz, de noche, vistos de perfil con la cámara baja contra las estrellas. Una sola manera, 45 tiempos, unos 150 mil puntos.

1. *Lo supo:* una manada de cinco camina. La cría se detiene a mirar algo, se queda atrás y corre para alcanzarlas.
2. *Se queda:* llegan a los huesos de un elefante (cráneo, colmillos, costillas, en blanco pálido). La que guía se detiene, baja la cabeza y los toca con la trompa; de los huesos sale un anillo de luz y toman su color mientras los toca. La cría llega a su lado y los toca también. La joven se acerca a mirar.
3. *Se van:* las demás se van de a una, después la que guía. La cría es la última: se queda sola junto a los huesos y después corre tras ellas.
4. *Años después:* la manada vuelve en el otro sentido. Ahora hay dos esqueletos. La que guía, se detiene y toca los huesos nuevos es la que era la cría (el mismo color, ya grande), con una cría suya al lado. La cámara mira hacia arriba.

Hoja: `docs/estudios/duelo.jpg`. Cuadros clave: `duelo-camina-clave.jpg`, `duelo-toca-clave.jpg`, `duelo-cria-clave.jpg`, `duelo-despues-clave.jpg`.

- **Lo que funciona:** pasan cosas y se entienden sin texto; los elefantes y los huesos se leen de inmediato; la cría da a quién seguir, y que sea ella quien vuelve cierra la escena. Los pasos van atados al suelo recorrido, así que las patas no resbalan.
- **Libertades:** el anillo y el color que pasa a los huesos son una figura, no un hecho. Que los elefantes tocan y se quedan junto a huesos de otros elefantes sí está descrito, pero **hay que verificarlo y citarlo** antes de dejar la frase. «Supo que iba a morir» es una interpretación que la ciencia no afirma. *Despacio* ya no es una vida entera: quedó como «Años después».
- **Lo que sigue flojo:** los elefantes son dibujos de línea de colores vivos y pueden verse infantiles, como letreros de neón; la cabeza y la oreja son dos óvalos que se confunden; la trompa se lee poco; cuando se van, todas pasan apiladas frente a la cámara; no doblan las rodillas ni giran la cabeza; el suelo casi no existe. Solo visto en capturas: el andar hay que juzgarlo en movimiento (tecla `A`). Sin sonido.

**13 · «Lo supo», primera versión abstracta: descartada el 15 de noviembre.** `estudios/supo.ts`, `?m=supo`. Seres como corazones con anillos, vistos desde arriba; uno llega a una marca y se queda. Tenía una segunda parte, *Despacio* (su vida entera hasta que su latido no vuelve). Diego la vio: «un poco aburrido, o muy aburrido»; aclaró que el problema no era la duración sino que **no pasa nada**. Por un malentendido se recortó a solo la llegada (unos 20 tiempos); así quedó el archivo. Hoja: `docs/estudios/supo.jpg`.

**12 · «Sale del agua»: segunda versión, 15 de noviembre. Diego vio la primera («podría ser una imagen legendaria, pero está horrible y mal hecha»; pidió movimiento, ver cómo se mueve, más inmersiva y fluida) y todavía no ve la segunda.** `estudios/sale.ts`, `?m=sale`. Es el momento 9 de `GUION-formas.md`, el espejo de «Cruza». Rehecho desde cero alrededor de un solo cuadro: un animal grande, medio cuerpo fuera del agua, apoyado en sus aletas y con la cabeza levantada hacia la tierra. Una sola manera, 42 tiempos, unos 240 mil puntos.

1. *Desde abajo:* la cámara parte detrás y debajo del animal; la superficie es un campo de luz arriba, que al subir se vuelve una línea. El animal está dibujado, no relleno: costillas a lo largo del lomo, aletas con brazo y rayos, ojos arriba de una cabeza plana, una fila de luces en la columna y un corazón que late. Nada con todo el cuerpo. Está modelado sobre Tiktaalik.
2. *Sale del agua:* sube por la pendiente, la cámara cruza la superficie con él y queda en tierra, mirándolo venir.
3. *La orilla:* se apoya en las aletas, curva el lomo, levanta la cabeza y mira hacia los lados. La cola sigue en el agua. Es el cuadro del estudio.
4. *Lo que vino después · Tú:* la cámara sube y sigue su rastro sobre la tierra, donde el verde es cada vez más alto, hasta alguien de pie, chico y lejos.

Hoja: `docs/estudios/sale.jpg`. Cuadros clave: `sale-orilla-clave.jpg` (el principal), `sale-linea-clave.jpg`, `sale-cruza-clave.jpg`, `sale-depie-clave.jpg`.

- **Lo que funciona:** el cuadro de la orilla se lee de inmediato como un animal que sale y mira. Ya no hay fila de formas, así que no parece «la marcha del progreso»: es un animal, su rastro y quien está al final.
- **Lo que sigue flojo:** el cuerpo es liso y puede recordar a una foca o una ballena chica más que a un pez con patas; las aletas de atrás se pierden bajo el cuerpo; al incorporarse el cuerpo se dobla, pero no hace fuerza con los brazos; el agua, vista desde arriba, es un campo de puntos azules y no salpica; el paso de la orilla a la figura es un vuelo largo sobre una línea recta. Si se mueve bien solo se puede juzgar en movimiento (tecla `A`). La figura del final es la de «Tú», que a Diego le incomodaba; aquí va chica y lejos.

**11 · «Tú»: hecho el 15 de noviembre. Diego lo vio: «ta bien, aunque el humano no me gusta mucho, es un poco creepy».** El viaje hacia adentro y el punto del comienzo se quedan; la figura hay que rehacerla. **Rehecha el mismo día (Diego no ha visto la nueva):** sin borde de piel, hecha solo de las luces de sus células, con el peso en una pierna y los brazos sueltos, más chica en el cuadro, vista un poco de lado y con una luz verde agua en el pecho. Sigue sin cara. Si todavía incomoda, las salidas son no mostrarla entera (una mano, o de espaldas) o que sean dos (una grande y una chica). `estudios/tu.ts`, `?m=tu` (ahora es el estudio que abre por defecto). Es el momento 10 de `GUION-formas.md`, el cierre del primer movimiento. Una sola manera, 45 tiempos, unos 620 mil puntos.

1. *Tú:* una figura de puntos, de pie. La piel es un borde de luz tibia; adentro, cada célula es una luz azul o ámbar, y en el pecho hay un punto verde agua. Una ola sale del corazón una vez por segundo.
2. *Adentro:* la cámara entra por el pecho. Las luces se vuelven células, cada una con otras adentro (las de `dentro`).
3. *El comienzo:* dentro de una célula, en el centro, el punto verde agua con un borde apenas dibujado.
4. *Tú:* la cámara sale por donde entró.
5. *Un punto:* sube hasta que la figura es un punto sobre el borde azul de un planeta (el paso al momento 11).

Hoja: `docs/estudios/tu.jpg`. Cuadros clave: `tu-figura-clave.jpg`, `tu-celulas-clave.jpg`, `tu-comienzo-clave.jpg`, `tu-planeta-clave.jpg`.

- **Lo que funciona:** la figura se lee como una persona y el viaje hacia adentro se entiende sin texto. La salida hasta el planeta empalma con *La capa*.
- **Dos libertades que hay que decidir:** las células están dibujadas unas diez mil veces más grandes que las reales. Y el punto del comienzo dentro de una célula es una figura: lo literal es que ninguna célula empezó de nuevo, todas vienen de otra, sin corte, hasta la primera. El texto del estudio lo dice así («Ninguna empezó de nuevo. La primera nunca se apagó.»), pero la imagen puede leerse como que hay un objeto ahí.
- **Lo que sigue flojo:** No se ve «el cuerpo» del momento 7 (la esfera hueca) como un nivel propio. Entre los tiempos 13 y 17 el cuadro es una masa naranja sin forma. No hay suelo bajo la figura.

**10 · «El frío»: hecho el 15 de noviembre.** `estudios/frio.ts`, `?m=frio` (ahora es el estudio que abre por defecto). Es el momento 28 de `GUION-formas.md` y el paso al 29. Una sola manera, 56 tiempos, unos 200 mil puntos.

1. *Se apagan:* tres soles se apagan de a uno (blanco, ámbar, brasa) y las estrellas con ellos.
2. *Lo negro:* dos tiempos sin nada. Después, un punto verde agua.
3. *El frío:* del punto crece un bosque: brazos punteados que se ramifican y terminan en brotes de luz. La luz recorre cada brazo, despacio.
4. *Cada vez más:* la cámara se aleja y hay 150 más, cada uno con su color.
5. *Se juntan · Quietas:* los puntos de cada bosque se ordenan en una esfera punteada y dejan de pulsar. Son las esferas de «Un planeta azul».

Hoja: `docs/estudios/frio.jpg`. Cuadros clave: `frio-bosque-clave.jpg`, `frio-muchos-clave.jpg`, `frio-esferas-clave.jpg`.

- **Lo que funciona:** el bosque de cerca se lee como algo que creció y no como cómputo, que era el riesgo frente a Destino. El paso de bosque a esfera se entiende y empalma con `azul`.
- **Lo que sigue flojo:** el bosque que miras quedó cargado hacia un lado y chico en el cuadro. En el plano abierto los bosques tienen mucho color para ser «luz tenue» y el que mirabas se pierde entre los demás. La lentitud solo se puede juzgar en movimiento. Sin reloj. Sigue sin revisarse `civilizacion/BRIEF.md`.

**9 · «Una dentro de otra»: hecho el 15 de noviembre.** `estudios/dentro.ts`, `?m=dentro` (ahora es el estudio que abre por defecto). Son los momentos 6 y 7 de `GUION-formas.md`, la imagen en la que se apoya todo el guion: un ser vivo dentro de otro, como hecho de la biología. Una sola manera, 59 tiempos, unos 340 mil puntos.

1. *Se acerca:* una célula grande, azul, y una chica, ámbar, en un mar oscuro con células verdes al fondo.
2. *Una dentro de otra:* la piel de la grande se hunde, envuelve a la chica y se cierra detrás. Adentro, la chica conserva su color, late más rápido que la grande, le aparecen pliegues y queda con una segunda piel azul (la que le dejó la grande).
3. *Se divide:* la chica se divide adentro, dos veces: cuatro.
4. *Muchos que son uno:* la célula se divide y sus hijas no se sueltan. Crece una esfera hueca de 300 células, cada una con las suyas adentro. Los ritmos, que eran distintos, pasan a ser una ola que sale de la primera.
5. *Un párpado:* una línea de luz se dibuja sobre el cuerpo (el paso al momento 8).

Hoja: `docs/estudios/dentro.jpg`, y la segunda mitad en grande en `dentro-cuerpo.jpg`. Cuadros clave: `dentro-adentro-clave.jpg`, `dentro-cuerpo-clave.jpg`.

- **Lo que funciona:** la chica dentro de la grande se entiende sin texto y el ámbar sobre el azul se lee de inmediato. El cuerpo se ve como muchas células, cada una con otras adentro.
- **Cambio respecto del guion:** el guion dice «miles de células se pegan». Aquí el cuerpo crece por división, con hijas que no se sueltan, porque así se formaron los animales y las plantas. Diego lo aprobó el 15 nov («por división») y el guion ya lo dice así.
- **Lo que sigue flojo:** el ritmo único solo se puede juzgar en movimiento. Las hijas recién nacidas se ven como bolitas muy brillantes. El párpado es una línea rígida puesta encima, no algo que le pasa al cuerpo. No hay reloj ni cifra (cuándo ocurrió está por verificar).

**8 · «Cruza»: hecho el 15 de noviembre.** `estudios/cruza.ts`, `?m=cruza` (ahora es el estudio que abre por defecto). Es la apuesta más grande de `GUION-formas.md` (momentos 23 y 24): que lo que viene de nosotros se vea vivo y bello, como naturaleza de otra materia, sin metal, pantallas ni bits. Una sola manera, 38 tiempos.

1. *Cruza:* una línea azul (la capa donde ha vivido todo). Algo sale por debajo, la cruza y deja un rastro punteado. La cámara lo sigue hasta una roca oscura.
2. *Come luz:* sale la estrella por el borde del asteroide. Donde toca la luz, crecen líquenes de cristal como crece la escarcha: brazos que salen de un corazón, se ramifican y terminan en hojas chicas de cristal. La roca no tiene color; todo el color está en ellos.
3. *Su latido:* de cerca, uno de 5 km. La luz entra por las hojas y corre por las ramas hasta el corazón. El reloj: «9 h · un latido», cada vez que sale su estrella.
4. *Se cura:* un rayo de radiación le arranca un brazo. Los pedazos se van, y el brazo vuelve a crecer desde adentro, con el frente de crecimiento más brillante.
5. *Nace:* suelta una espora de luz, que se aleja dejando un rastro punteado.

Hoja: `docs/estudios/cruza.jpg`. Cuadros clave: `cruza-linea-clave.jpg`, `cruza-liquen-clave.jpg`, `cruza-cura-clave.jpg`, `cruza-final-clave.jpg`.

- **Lo que funciona:** el liquen de cerca (`cruza-liquen-clave.jpg`) se lee como algo que creció, no como algo fabricado: ningún brazo es igual a otro, y va del verde agua del corazón al violeta de las hojas. La primera versión era una roseta simétrica y parecía un logotipo; se descartó. La línea azul con el rastro que la cruza se entiende sin texto.
- **Corregido el 15 nov (segunda pasada):** los colores de la serie van más saturados (en pastel se quemaban a blanco), hay menos líquenes y más grandes para que se lean de lejos, el cierre mira el lado iluminado (una roca cubierta como un jardín) y la espora es una fila de puntos que sale del corazón.
- **Lo que falta o está flojo:** el momento en que el rayo arranca el brazo dura muy poco y en capturas casi no se ve (el brazo que vuelve a crecer sí); no hay arrecife ni velas (la segunda mitad del momento 24); de cerca parece más un árbol o escarcha que un liquen, y puede recordar a un diagrama; los líquenes chicos del borde se aplastan en manchas. «9 h» y «5 km» son inventados. Solo visto en capturas; sin sonido; no probado en el teléfono (unos 0,4 millones de puntos). Los textos son de `GUION-formas.md`, salvo «Otra vez.» y «La luz entra por el borde y llega al corazón.», que son míos.

**7 · «Un planeta azul»: hecho el 15 de noviembre. Diego todavía no lo ve.** `estudios/azul.ts`, `?m=azul`. El segundo estudio de la mitad que no es asombro: los momentos 34 a 36 del guion v2. Una sola manera, 32 tiempos. La regla del color otra vez por el otro lado: lo único con color en todo el acto es el planeta vivo.

1. *Quizá esperan:* el futuro lejano y frío, sin estrellas. Unas 200 esferas punteadas (lo especulativo) quietas en lo negro, en blanco tibio. Cada tanto, una lejana da un destello: su latido.
2. *Mil años:* la cámara llega a una, dibujada con paralelos y meridianos en rayas. Late una vez: una ola de luz la cruza de polo a polo. El reloj: «1 000 años · un latido».
3. *Un planeta azul:* la cámara cruza la esfera. Adentro, chica, una copia de la Tierra hecha de 300 mil puntos (mar azul, lo vivo en verde brillante, nubes tenues, un borde de aire). Gira despacio y no pasa nada más.
4. *Nadie se lo pidió:* la cámara sale. Queda un punto azul dentro de su esfera, entre las otras, y la esfera vuelve a latir.

Hoja: `docs/estudios/azul.jpg`. Cuadros clave: `azul-esperan-clave.jpg`, `azul-tierra-clave.jpg`, `azul-final-clave.jpg`.

- **Lo que funciona:** el último cuadro (el punto azul dentro de la esfera punteada, en lo negro) es la imagen del estudio y se entiende sin texto; la Tierra se lee de inmediato y es el único color; las esferas se leen como esferas.
- **Lo que falta o está flojo:** las esferas parecen jaulas o globos de alambre, más técnicas que «semillas» (el BRIEF pide semillas); la Tierra de cerca es casi una foto, lo más realista de toda la obra, y puede desentonar con el resto; se ve sobre todo el Pacífico (el giro no está elegido); el título «Nadie se lo pidió» es mío (la frase es del BRIEF); el reloj sigue diciendo «1 000 años» junto a la Tierra; no está *Alguien empieza* (momento 37, decisión abierta 4). Como en el estudio 6, **si emociona solo se sabe en movimiento** (tecla `A`). Sin sonido. No probado en el teléfono (unos 0,45 millones de puntos; carga dos imágenes).
- **Texturas:** `estudios/texturas/` (copiadas de Abismo): Solar System Scope, CC BY 4.0; el crédito está en `CREDITOS.md` y tendrá que ir en la obra.

**6 · «Ya no está» y «Lo que vuelve»: hecho el 14 y 15 de noviembre. Diego todavía no lo ve.** `estudios/perdida.ts`, `?m=perdida`. Es el estudio que el guion v2 pedía antes de programar la obra (§ Dónde veo el riesgo): el primero que no busca asombro. Prueba los momentos 12, 13 y 32 como un par. Una sola manera, 31,5 tiempos.

1. *Todo lo que late:* un mar de pulsos. Cada vida es un corazón que suelta un anillo en cada latido, con su color, su tamaño y su ritmo (los lentos son grandes). La cámara baja hasta quedar junto a uno de cinco lóbulos que late en dos tiempos; el reloj dice cuánto dura su latido (2,6 s).
2. *Ya no está:* se apagan en cinco olas. No les pasa nada: el anillo que ya salió termina de abrirse y el próximo latido no llega (15 nov). De cada uno queda una marca pálida. El que mirábamos es de los últimos; el reloj queda en blanco («NADA LATE CERCA»). Menos del 1 % sigue latiendo, lejos.
3. *Lo que vuelve:* otro cielo (otras estrellas, tres soles chicos). La marca vuelve a latir, con los mismos dos tiempos, dibujada en rayas (la línea de la serie para lo especulativo). Después vuelve uno de cada cinco. La mayoría no.

Hoja: `docs/estudios/perdida.jpg`. Cuadros clave: `perdida-late-clave.jpg`, `perdida-yanoesta-clave.jpg`, `perdida-vuelve-clave.jpg`, `perdida-final-clave.jpg`.

- **Lo que funciona:** el que miramos se lee como una forma (dos anillos, cinco lóbulos) y es lo más brillante del cuadro; el paso de color a marcas pálidas se entiende sin texto; las rayas al volver se ven de inmediato.
- **Lo que falta o está flojo:** el mar del fondo sigue siendo un confeti de puntos de color, sobre todo al comienzo (solo los seres cercanos se leen como anillos; lo lejano ya va más tenue); el último latido solo dura lo justo con `A` (con scroll a mano depende de la velocidad); al volver, el ser se enciende de golpe, sin un primer latido marcado; los soles son discos planos. **Lo más importante no se puede juzgar en capturas:** si duele y si consuela depende del ritmo, y solo se sabe viéndolo en movimiento (tecla `A`). Sin sonido. No probado en el teléfono (unos 0,5 millones de puntos). «2,6 s» es un número inventado para el ser. Los textos son del guion, salvo los del reloj, que son míos.

**1 bis · «Se hace el color», segunda versión: hecha el 14 de noviembre. Diego todavía no la ve.** `estudios/color2.ts`, `?m=color2` (la primera versión sigue en `?m=color`). Conserva la manera que Diego eligió (el ojo gigante en lo negro, el mundo dentro de su pupila, la cámara la cruza) y sigue la regla del color: la tierra nunca se pinta. Lo que se enciende, punto por punto, es lo vivo. Unos 0,6 millones de puntos (la primera tenía 1,28).

1. *Sin ojos:* negro, y una línea de luz: el ojo cerrado.
2. *El primer ojo:* se abre. Iris de fibras en blanco tibio; dentro de la pupila se ve el prado, también en blanco.
3. *Se hace el color:* el iris toma color desde la pupila hacia afuera (oro, ámbar, verde); la cámara cruza la pupila y una ola sale del ojo encendiendo lo verde (pasto, helechos, árboles). El suelo y el cielo quedan oscuros.
4. *La primera flor:* un capullo blanco se abre en ocho pétalos y toma color.
5. *Una llamada:* una segunda ola sale de la flor y enciende las demás flores, con los colores de la serie.

Hoja: `docs/estudios/color2-ojo.jpg`. Cuadros clave: `color2-ojo-clave.jpg`, `color2-flor-clave.jpg`, `color2-final-clave.jpg`.

- **Lo que mejoró:** el negro se queda en todo el recorrido; el ojo y la flor son formas claras; el color se ve llegar.
- **Lo que falta o está flojo:** el prado sigue siendo sobre todo puntos sueltos (el pasto no se lee como pasto; los árboles son bolas de puntos); queda una franja clara en el horizonte; el cuadro final, con todas las flores encendidas, es un confeti de colores sin formas; solo visto en capturas. Los textos son los de la primera versión.

**Con este terminan los cinco estudios de la fase 0.** Después vino el guion v2 (arriba) y, de él, los estudios 6 y 7.


**1 · «Se hace el color»: hecho el 14 de noviembre. Diego eligió la manera 2, «A través del ojo» (14 nov).** Escrito desde cero para el v2 (Diego: lo viejo de Vida no se reutiliza; solo se usa el motor copiado de Abismo). `estudios/color.ts`, `?m=color&s=1..3`. Un valle de puntos al amanecer (1,28 millones de puntos, río que refleja el cielo, sierra, sol bajo), primero en negro y blanco tibio. El color entra en tres pasos: lo que ya estaba (cielo, agua, roca), el verde de la tierra, y las flores con los colores de la serie.

| Manera | Qué es | Hoja | Cuadro clave |
|---|---|---|---|
| `s=1` **La ola** | Un ojo chico se abre en la orilla; una sola ola sale de él, corre al horizonte y sube por el cielo. Otra sale de la flor. | `docs/estudios/color-1-ola.jpg` | `color-1-ola-clave.jpg` |
| `s=2` **A través del ojo** *(recomendada)* | Un ojo gigante en lo negro; el mundo en color está dentro de su pupila y la cámara la cruza. Después una flor grande, y el valle florece casi de golpe. | `docs/estudios/color-2-ojo.jpg` | `color-2-ojo-clave.jpg` |
| `s=3` **Mil llamadas** | Sin ola única: ojos que se abren por todo el valle, cada uno con su anillo; después contestan las flores. | `docs/estudios/color-3-llamadas.jpg` | `color-3-llamadas-clave.jpg` |

- **Recomendada: la 2.** Es la única que empieza en el negro de la serie, y el ojo con el mundo adentro es la imagen más fuerte. Se puede combinar con la ola de la 1 para las flores.
- **Lo que falta o está flojo:** en la 3 los anillos solo se leen bien sobre el agua; la flor grande todavía es tosca; los puntos del primer plano se ven gruesos; no se ha medido en el teléfono (1,28 millones de puntos es mucho); los textos «El verde» y «Las flores contestan» son míos, de borrador.
- **Pendiente:** Diego no quedó conforme (ver la regla del color, arriba). Se rehace con esa regla si la confirma.

Lo de abajo es el historial del v1.

**13 de noviembre de 2026: solo papel y tres estudios. Diego no ha visto nada todavía.** Nació de la pasada de serie (`../PASADA.md`), que Diego pidió mientras estaba fuera.

- **El plan:** `BRIEF.md` (v1, corregido) y `GUION.md` (borrador 2, 34 momentos, de nueve a diez minutos). El borrador 1 pasó por una revisión crítica el mismo día (cuidado: el final se leía como «moriste y vuelves a nacer» y la obra quedaba cosida a Abismo; datos; frases de consuelo); `../PASADA.md` § 10 resume qué cambió. Sin aprobar.
- **Los estudios:** `estudios/` (Vite, puerto 5207: `npm run dev` en esta carpeta, o la configuración «vida» de `E:\Proyectos\ChatGPT\civilizacion\.claude\launch.json`). `?m=…` elige el estudio, `?p=N` salta, `?cap=1600x900` fija el tamaño, `?debug` deja `estudio.hoja(…)` en la consola para hojas de contactos.
  - `latido` · **El primer latido** (de Vida): una esfera tibia y un punto chico que se vuelven uno; la división hasta 32 células (la misma materia, reordenada); los tres primeros latidos marcados por el scroll (después late solo, en tiempo ambiente); el otro corazón, una presencia tibia y lenta alrededor; la luz melocotón con el título en tinta oscura; la llanura al amanecer; cinco columnas de luz blanca tibia, vistas desde abajo, que bajan a ser cinco luces cerca, con tu punto verde agua como único color. El reloj: el primer latido a las 06:00, el nacimiento a las 06:11. Hojas: `docs/estudios/latido.jpg`, `latido-claves.jpg`.
  - `montaje` · **Para Abismo, la serie entera:** dos maneras de la apertura propuesta para Abismo. `s=1` *Cinco estrellas* (la recomendada: cinco puntos de color pasan junto a la cámara en la caída, sin texto; hoja `docs/estudios/montaje-estrellas.jpg`); `s=2` *Con texto* (la desaconsejada: cinco pensamientos con su imagen; hojas `montaje-abismo.jpg`, `montaje-claves.jpg`). Vive aquí solo porque esta página ya estaba andando; no toca Abismo.
  - `seishoras` · **Para Destino, seis horas:** «La eternidad en seis horas» como el cuadro más explosivo de la mitad de afuera. No toca Destino. Hojas: `docs/estudios/seishoras.jpg`, `seishoras-claves.jpg`.
- **Cómo está hecho:** el motor de estudios de Abismo copiado tal cual (`estudios/stage.ts`, `timeline.ts`, `tipos.ts`, `src/engine/*`), con su propia `placa.ts` (el reloj de latidos, la escalera de la vida medida en latidos, la tinta que se oscurece sobre la luz) y `comun.ts` (los colores de la serie y el latido `lubdub`). `node_modules` copiado de Abismo.
- No hay repo git.

**14 de noviembre de 2026: Diego eligió el alma de la obra:** «Nadie ve su propio comienzo ni su propio final. Esas dos partes de tu vida las guardan otros.» Está en `BRIEF.md` § La idea › El alma. El mismo día, el guion pasó por ese filtro: **`GUION-v3.md`** (borrador 3, 30 momentos, de ocho a nueve minutos, sin aprobar). La mañana es «otros te guardan» y la tarde «tú guardas a otros», con *Las nuevas* rimando con *Desde abajo*. Se quitan *Un año es menos*, *El horizonte* y *Un setentavo*, y *Ciento cincuenta* se funde con *Estuvieron* (sus cifras van a la lámina). Hay voces nuevas en *Otro corazón*, *El primer recuerdo*, *Las nuevas* y *El último*; la de *El último* («No vas a saber cuál fue el último. Fue igual a los demás.») la eligió Diego el mismo día. El resto del borrador 3 sigue sin aprobar. `GUION.md` conserva el borrador 2. El estudio `latido` sigue con la voz vieja de *Otro corazón*.

## Pendiente de Diego

- **Ver la obra completa** (`?obra`, tecla `A`, unos 17 minutos), sobre todo los siete estudios nuevos: `?m=patron`, `?m=juntos`, `?m=otro`, `?m=galaxia`, `?m=siente`, `?m=vacio`, `?m=vuelta`. Decir cuáles dan el «joder, qué bello» y cuáles no.
- **Ver la obra nueva entera** (`?obra`, tecla `A`, 9 a 10 minutos), sobre todo los dos tramos nuevos del comienzo (`?m=hoy`, `?m=capa`), y decir si ahora se dice de frente lo que estamos haciendo y si lo terrenal funciona.
- Leer `GUION-vienen.md` y contestar sus cuatro decisiones.
- **Ver la obra entera** (`?obra`, tecla `A`, unos 18 minutos) y decir dónde se cae, dónde sobra y dónde faltan escenas.
- Ver el cierre en movimiento (`?m=cierre`, tecla `A`) y aprobar o cambiar la frase final («Tampoco termina con nosotros.»).
- Ver «Volver» en movimiento (`?m=volver`, tecla `A`) y decidir con eso si en el 31 vuelven los elefantes.
- Ver «Fuera del cuerpo» en movimiento (`?m=fuera`, tecla `A`) y decir si la línea mano, signos, puntos se sigue y si el zumbido da vértigo.
- Ver «Lejos» en movimiento (`?m=lejos`, tecla `A`) y decir si el relevo de vidas y el punto azul del final se entienden.
- Ver «Nace» en movimiento (`?m=nace`, tecla `A`) y decir si el arrecife y el ser que se abre funcionan.
- Ver «Hacia atrás» en movimiento (`?m=rastro`, tecla `A`).
- Decidir si en el momento 31 vuelven los elefantes dibujados en punteado.
- Ver la segunda versión de «Sale del agua» (`?m=sale`, tecla `A`) y decir si el cuadro de la orilla ya funciona y si se mueve bien.
- Ver la figura nueva de «Tú» (`?m=tu`).

0. Ver «El frío» en movimiento (`?m=frio`, tecla `A`) y decir si se ve como una estación y no como cómputo.
0. Ver «Una dentro de otra» en movimiento (`?m=dentro`, tecla `A`).
0. Ver «Cruza» en movimiento (`?m=cruza`, tecla `A`) y decir si lo que viene se ve vivo.
0. Leer `GUION-formas.md` y contestar sus cuatro decisiones. (`GUION-casas.md` y `GUION-parentesco.md` quedan como versiones anteriores.)
0. Ver «Un planeta azul» en movimiento (`?m=azul`, tecla `A`).
0. Ver «Ya no está» en movimiento (`?m=perdida`, tecla `A`) y decir si duele y si consuela.
0. Ver «Sin testigos» (`?m=testigos`).
0. Ver «Se hace el color», segunda versión (`?m=color2`).
0. Leer `GUION-v2.md` y decir cuáles son sus dudas con el guion y las emociones.
1. Leer `BRIEF.md` (v2) entero.
2. Sus decisiones abiertas (§ Decisiones abiertas): la pregunta del título, el acento (melocotón o iridiscente), el destello del acto IV, el círculo del acto VI, cuánto se afirma de lo posbiológico, la duración y los cambios en `SERIE.md`.
3. Las decisiones de la pasada que tocan a Vida (`../PASADA.md` § 9); varias quedaron atrás con el v2.

*(Las decisiones del v1 sobre la vida como un día, las personas en blanco tibio y «Hubo noches» ya no aplican.)*

## Avisos

- Las cifras de latidos del reloj son aproximadas (unos 50 millones antes de nacer, unos 3 000 millones en total); la lista «Para verificar» del BRIEF sigue abierta.
- En el estudio, el sol que asoma en el horizonte se ve como una media cúpula cuando la cámara mira hacia abajo (`cerca`).
- Sin sonido: el latido de la obra se oye solo en el plan.

## Reglas heredadas

- Commits en inglés con Conventional Commits y sin atribución a Claude.
- No se crea el repo, no se hace push ni se publica nada sin el sí de Diego.
- Un trabajo pesado a la vez (el PC tiene 16 GB).
