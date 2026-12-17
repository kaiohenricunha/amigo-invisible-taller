// Seeds the /demo groups, one per language: 8 fictional people, already drawn, gift ideas pre-generated.
// Re-running replaces the demo groups.
import { randomBytes } from "node:crypto";
import { neon } from "@neondatabase/serverless";

const token = () => randomBytes(24).toString("base64url");

// Each person gives to the next one (the last gives to the first).
// `ideas` are the ideas for this person, shown to whoever gives to them.
const people = [
  {
    name: "Valen",
    wishlist: ["Auriculares con cancelación de ruido", "Un libro de ciencia ficción", "Plantas para el escritorio"],
    dislikes: "Tazas con frases",
    ideas: [
      ["Un potus en maceta de cerámica", "Fácil de cuidar, como un deploy un viernes... bueno, no tanto."],
      ["\"Proyecto Hail Mary\" de Andy Weir", "Para que se vaya al espacio sin salir del sillón."],
      ["Tapones para los oídos de espuma premium", "La cancelación de ruido versión presupuesto, che."],
      ["Un kit de suculentas mini", "Tres plantitas que sobreviven hasta a las dailies."],
      ["Un señalador de metal con forma de cohete", "Así no dobla la puntita de la hoja, que es un crimen."],
    ],
  },
  {
    name: "Nico",
    wishlist: ["Yerba orgánica", "Un mate de calabaza", "Stickers para la notebook"],
    dislikes: "Chocolate amargo",
    ideas: [
      ["Un mate de calabaza curado con bombilla", "Ya viene curado, no tenés que esperar ni un sprint."],
      ["Un kilo de yerba orgánica", "Para que el mate del lunes no sea un trámite."],
      ["Pack de stickers de programación", "La notebook también merece tener personalidad."],
      ["Un yerbero y azucarero de lata", "Ordenadito, como un repo con buen README."],
      ["Un termo de 1 litro", "Agua a 80° todo el día, sin ir y venir a la cocina."],
    ],
  },
  {
    name: "Flor",
    wishlist: ["Cuaderno punteado", "Lapiceras de colores", "Velas aromáticas"],
    dislikes: "Perfumes",
    ideas: [
      ["Un cuaderno punteado A5 de tapa dura", "Para que sus wireframes tengan casa propia."],
      ["Set de 10 lapiceras de gel de colores", "Un color por cada stakeholder, ni uno más."],
      ["Una vela de soja de vainilla", "Aroma rico, cero perfume: leímos tu lista, eh."],
      ["Un juego de washi tapes", "Decorar el bullet journal también es productividad."],
      ["Un portalápices de madera", "Porque las lapiceras no se ordenan solas."],
    ],
  },
  {
    name: "Tomi",
    wishlist: ["Un teclado mecánico", "Café de especialidad", "Medias divertidas"],
    dislikes: "Ropa de talle único",
    ideas: [
      ["250 g de café de especialidad en grano", "Combustible oficial para cerrar tickets."],
      ["Tres pares de medias con dibujitos", "Lo único divertido de las reuniones de las 9."],
      ["Un set de keycaps de colores", "El teclado mecánico entero no entraba, pero arrancamos por algo."],
      ["Una prensa francesa chica", "Para que el café de especialidad tenga el trato que merece."],
      ["Un mousepad grande", "Así el teclado nuevo, cuando llegue, ya tiene dónde vivir."],
    ],
  },
  {
    name: "Juli",
    wishlist: ["Un juego de mesa", "Rompecabezas de 1000 piezas", "Vino Malbec"],
    dislikes: "Cosas de plástico",
    ideas: [
      ["Un Malbec de Mendoza", "Para brindar cuando por fin cierre el sprint."],
      ["Rompecabezas de 1000 piezas de un mapa antiguo", "Más difícil que entender el legacy, pero más lindo."],
      ["Un juego de cartas rápido para 2 a 6 personas", "Ideal para el after: reglas cortas, peleas largas."],
      ["Un sacacorchos de madera y metal", "Cero plástico, cien por ciento elegancia."],
      ["Una tabla de madera para picada", "Porque el Malbec solo se siente solo."],
    ],
  },
  {
    name: "Mati",
    wishlist: ["Pelota de fútbol", "Botella térmica", "Una gorra"],
    dislikes: "Gadgets que hay que cargar",
    ideas: [
      ["Una pelota de fútbol número 5", "Para el picadito de los jueves, sin excusas."],
      ["Una botella térmica de acero", "Agua fría todo el partido, y no se carga con USB."],
      ["Una gorra lisa de gabardina", "Para el sol del picadito o para esconder el pelo de la daily."],
      ["Un inflador de mano con aguja", "Una pelota desinflada es un bug en producción."],
      ["Muñequeras de toalla", "Estilo retro, cero batería, cien por ciento facha."],
    ],
  },
  {
    name: "Sofi",
    wishlist: ["Libros de Cortázar", "Señaladores", "Té en hebras"],
    dislikes: "Dulce de leche",
    ideas: [
      ["\"Historias de cronopios y de famas\"", "Para leer en el colectivo y reírse sola."],
      ["Una lata de té en hebras con frutos rojos", "Rico, calentito, y sin dulce de leche (respetamos, no entendemos)."],
      ["Un set de señaladores de cuero", "Para no perder la página entre rayuela y rayuela."],
      ["Un infusor de té de acero", "Adiós saquitos, hola hebras con estilo."],
      ["\"Rayuela\" en edición de bolsillo", "Se puede leer en cualquier orden, como los PRs."],
    ],
  },
  {
    name: "Lucas",
    wishlist: ["Una suculenta", "Cerveza artesanal", "Un cubo Rubik"],
    dislikes: "Corbatas",
    ideas: [
      ["Una suculenta en maceta de barro", "Necesita menos atención que un microservicio."],
      ["Un pack de 4 cervezas artesanales", "IPA, APA, stout y una sorpresa: degustación de viernes."],
      ["Un cubo Rubik speed 3x3", "Para pensar mientras compila."],
      ["Un vaso cervecero de vidrio grueso", "La artesanal no se toma de la lata, por favor."],
      ["Un cubo espejo 3x3", "El Rubik, pero en dificultad jefe final."],
    ],
  },
];

// The same people in English, for the English demo group.
const peopleEn = [
  {
    name: "Valen",
    wishlist: ["Noise-cancelling headphones", "A sci-fi novel", "Desk plants"],
    dislikes: "Mugs with slogans",
    ideas: [
      ["A pothos in a ceramic pot", "Easy to care for, like a Friday deploy... well, almost."],
      ["\"Project Hail Mary\" by Andy Weir", "Space travel without leaving the couch."],
      ["Premium foam earplugs", "Noise cancelling, budget edition."],
      ["A mini succulent kit", "Three tiny plants that survive even the dailies."],
      ["A rocket-shaped metal bookmark", "No more folded page corners. That's a crime."],
    ],
  },
  {
    name: "Nico",
    wishlist: ["Organic loose-leaf tea", "A handmade tea cup", "Laptop stickers"],
    dislikes: "Dark chocolate",
    ideas: [
      ["A handmade ceramic tea cup", "Every sip feels like a long weekend."],
      ["A tin of organic loose-leaf tea", "So Monday's tea isn't just a chore."],
      ["A pack of coding stickers", "The laptop deserves a personality too."],
      ["A pair of tea and sugar tins", "Tidy, like a repo with a good README."],
      ["A 1-liter thermos", "Hot water all day, no trips to the kitchen."],
    ],
  },
  {
    name: "Flor",
    wishlist: ["Dotted notebook", "Colored pens", "Scented candles"],
    dislikes: "Perfume",
    ideas: [
      ["A hardcover A5 dotted notebook", "A proper home for all those wireframes."],
      ["A set of 10 colored gel pens", "One color per stakeholder, not one more."],
      ["A vanilla soy candle", "Smells great, zero perfume: we read your list."],
      ["A washi tape set", "Decorating the bullet journal counts as productivity."],
      ["A wooden pen holder", "Because pens don't tidy themselves."],
    ],
  },
  {
    name: "Tomi",
    wishlist: ["A mechanical keyboard", "Specialty coffee", "Fun socks"],
    dislikes: "One-size-fits-all clothes",
    ideas: [
      ["250 g of specialty coffee beans", "Official fuel for closing tickets."],
      ["Three pairs of patterned socks", "The only fun part of 9 a.m. meetings."],
      ["A set of colorful keycaps", "The whole keyboard didn't fit, but it's a start."],
      ["A small French press", "Specialty coffee deserves the royal treatment."],
      ["A large mousepad", "So the new keyboard has a home when it shows up."],
    ],
  },
  {
    name: "Juli",
    wishlist: ["A board game", "1000-piece puzzle", "Malbec wine"],
    dislikes: "Plastic stuff",
    ideas: [
      ["A Malbec from Mendoza", "For a toast when the sprint finally closes."],
      ["A 1000-piece antique map puzzle", "Harder than the legacy code, but prettier."],
      ["A quick card game for 2 to 6 players", "Perfect for after work: short rules, long fights."],
      ["A wood and metal corkscrew", "Zero plastic, all class."],
      ["A wooden cheese board", "Because Malbec gets lonely on its own."],
    ],
  },
  {
    name: "Mati",
    wishlist: ["A soccer ball", "Insulated water bottle", "A cap"],
    dislikes: "Gadgets that need charging",
    ideas: [
      ["A size 5 soccer ball", "For the Thursday pickup game, no excuses."],
      ["A steel insulated bottle", "Cold water the whole match, no USB required."],
      ["A plain cotton cap", "For the sun, or for hiding bed hair at the daily."],
      ["A hand pump with a needle", "A flat ball is a bug in production."],
      ["Terry cloth wristbands", "Retro style, zero battery, full swagger."],
    ],
  },
  {
    name: "Sofi",
    wishlist: ["Books by Cortázar", "Bookmarks", "Loose-leaf tea"],
    dislikes: "Caramel spreads",
    ideas: [
      ["\"Cronopios and Famas\"", "For laughing out loud on the bus."],
      ["A tin of berry loose-leaf tea", "Warm, tasty and caramel-free (we respect it, we don't get it)."],
      ["A set of leather bookmarks", "Never lose your page again."],
      ["A steel tea infuser", "Bye tea bags, hello loose leaf in style."],
      ["A pocket edition of \"Hopscotch\"", "Read it in any order, like PRs."],
    ],
  },
  {
    name: "Lucas",
    wishlist: ["A succulent", "Craft beer", "A Rubik's cube"],
    dislikes: "Ties",
    ideas: [
      ["A succulent in a clay pot", "Needs less attention than a microservice."],
      ["A 4-pack of craft beers", "IPA, APA, stout and a surprise: Friday tasting."],
      ["A 3x3 speed cube", "Something to solve while it compiles."],
      ["A thick glass beer mug", "Craft beer doesn't come from the can, please."],
      ["A 3x3 mirror cube", "The Rubik's cube, final-boss difficulty."],
    ],
  },
];

const groups = [
  { invite: "demo-taller", name: "Taller — Fin de año", people },
  { invite: "demo-taller-en", name: "Taller — Year-end party", people: peopleEn },
];

const sql = neon(process.env.DATABASE_URL);

// The invite tokens must match DEMO_INVITES in app/demo/page.tsx.
for (const { invite, name, people } of groups) {
  await sql.query("DELETE FROM groups WHERE invite_token = $1", [invite]);
  const [group] = await sql.query(
    `INSERT INTO groups (name, budget_amount, currency, exchange_date, invite_token, admin_token, organizer_name, drawn_at)
     VALUES ($3, 30000, 'ARS', '2026-12-23', $1, $2, 'Valen', now())
     RETURNING id`,
    [invite, token(), name],
  );

  const ids = [];
  for (let i = 0; i < people.length; i++) {
    const p = people[i];
    const receiver = people[(i + 1) % people.length];
    const ideas = receiver.ideas.map(([idea, line]) => ({ idea, line }));
    const [row] = await sql.query(
      `INSERT INTO participants (group_id, name, wishlist, dislikes, token, gift_ideas)
       VALUES ($1, $2, $3, $4, $5, $6::text::jsonb) RETURNING id`,
      [group.id, p.name, p.wishlist.join("\n"), p.dislikes, token(), JSON.stringify(ideas)],
    );
    ids.push(row.id);
  }
  for (let i = 0; i < ids.length; i++) {
    await sql.query("INSERT INTO matches (group_id, giver_id, receiver_id) VALUES ($1, $2, $3)", [
      group.id,
      ids[i],
      ids[(i + 1) % ids.length],
    ]);
  }
}
console.log("Demo ready at /demo");
