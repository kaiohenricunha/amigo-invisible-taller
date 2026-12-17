// Spanish (Rioplatense, voseo): the default language. {name}-style placeholders are filled with fill().
export const es = {
  metaTitle: "Amigo invisible",
  metaDescription: "Organizá el amigo invisible de tu equipo en 1 minuto.",
  ogAlt: "Amigo invisible: sumate al sorteo de tu equipo",
  ogText: "Te invitaron al sorteo. Sumate en un toque, sin registro.",
  switchLabel: "Idioma",

  homeTitle: "Amigo invisible",
  homeTagline: "Armá el amigo invisible de tu equipo en 1 minuto. Sin registro, sin vueltas, con mucha onda.",
  homeCreate: "Crear grupo",
  homeDemo: "Ver demo",

  createTitle: "Crear grupo",
  createGroupHeading: "🎄 El grupo",
  createName: "Nombre del grupo",
  createDate: "Fecha del intercambio",
  createBudgetHeading: "💸 Presupuesto",
  createAmount: "Monto",
  createCurrency: "Moneda",
  createYouHeading: "🎅 Vos",
  createOrganizer: "Tu nombre (organizador)",
  createSubmit: "Crear grupo",
  createPending: "Creando...",
  createdHeading: "🎉 ¡Grupo creado!",
  createdInvite: "Link de invitación: compartilo en Slack",
  createdAdmin: "Tu link de organizador: guardalo y no lo compartas",
  copy: "Copiar link",
  copied: "¡Copiado!",

  joinIntro: "🎁 ¡Te invitaron al amigo invisible! 🎄",
  joinClosedHeading: "🔒 Sorteo hecho",
  joinClosed: "El sorteo ya se hizo: ya no te podés sumar a este grupo.",
  joinMyLink: "Ya te sumaste: ver tu página",
  joinYouHeading: "🎅 Vos",
  joinName: "Tu nombre",
  joinWishlist: "🎁 Tu lista de deseos",
  joinWishlistHint: "Hasta 3 ideas: la primera es obligatoria.",
  joinWish1: "Un libro de cocina",
  joinWish2: "Algo para el mate",
  joinWish3: "Una planta",
  joinWishLabel: "Deseo {n}",
  joinDislikesHeading: "🙅 Mejor no",
  joinDislikes: "Cosas que no me gustan",
  joinDislikesPlaceholder: "Tazas, perfumes...",
  joinSubmit: "Sumarme",
  joinPending: "Sumándote...",

  orgBy: "Organiza: {name}",
  orgJoined: "Se sumaron {n}",
  orgDrawHeading: "🎲 Sorteo",
  orgDrawn: "¡Sorteo hecho! Cada uno ve a quién le regala en su link personal.",
  orgReady: "Cuando estén todos, sorteá. El sorteo es uno solo y no se puede rehacer.",
  orgDraw: "Sortear",
  orgDrawing: "Sorteando...",

  meHello: "¡Hola, {name}!",
  meGroup: "Estás en {group}.",
  meDate: "Intercambio: {date}",
  meWaiting:
    "Cuando el organizador haga el sorteo, acá vas a ver a quién le regalás. Guardá este link (también queda guardado en este navegador).",
  revealTap: "Tocá para descubrir a quién le regalás",
  revealYouGot: "Te tocó:",
  revealWishlist: "Su lista de deseos",
  revealBudget: "Presupuesto:",
  ideasHeading: "Ideas de regalo",
  ideasButton: "✨ Ideas de regalo con IA",
  ideasPending: "Pensando ideas…",

  demoTitle: "Demo",
  demoMissing: "La demo todavía no está cargada. Corré npm run db:seed-demo.",

  errNameRequired: "Poné un nombre para el grupo.",
  errBudget: "El presupuesto tiene que ser mayor a 0.",
  errCurrency: "Elegí una moneda válida.",
  errDate: "Elegí la fecha del intercambio.",
  errOrganizer: "Poné tu nombre como organizador.",
  errYourName: "Poné tu nombre.",
  errWish: "Escribí al menos un deseo.",
  errInvite: "Este link de invitación no existe.",
  errJoinClosed: "El sorteo ya se hizo: ya no te podés sumar.",
  errDuplicate: 'Ya hay alguien llamado "{name}" en el grupo. Probá con tu apellido.',
  errAdmin: "Este link de organizador no existe.",
  errAlreadyDrawn: "El sorteo ya se hizo.",
  errTooFew: "Hacen falta al menos {n} personas para sortear.",
  errChanged: "Algo cambió mientras sorteabas. Recargá la página y probá de nuevo.",
  errNoDraw: "Todavía no hay sorteo.",
  errIdeas: "No pudimos pensar ideas ahora. Probá de nuevo en un ratito.",

  ideasPrompt: `Sos un amigo argentino con mucha onda ayudando en un amigo invisible de trabajo.
Proponé exactamente 5 ideas de regalo concretas que cuesten como máximo {budget} {currency}.
Basate en su lista de deseos y evitá todo lo que no le gusta.
Para cada idea, escribí una frase corta y graciosa en español rioplatense (voseo).

Lista de deseos:
{wishlist}

No le gusta:
{dislikes}`,
  ideasNoDislikes: "(nada en particular)",
};

export type Dict = typeof es;
