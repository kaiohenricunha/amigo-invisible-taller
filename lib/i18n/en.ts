import type { Dict } from "./es";

export const en: Dict = {
  metaTitle: "Secret Santa",
  metaDescription: "Set up your team's Secret Santa in 1 minute.",
  ogAlt: "Secret Santa: join your team's draw",
  ogText: "You're invited to the draw. Join in a snap, no sign-up.",
  switchLabel: "Language",

  homeTitle: "Secret Santa",
  homeTagline: "Set up your team's Secret Santa in 1 minute. No sign-up, no fuss, lots of fun.",
  homeCreate: "Create group",
  homeDemo: "See demo",

  createTitle: "Create group",
  createGroupHeading: "🎄 The group",
  createName: "Group name",
  createDate: "Exchange date",
  createBudgetHeading: "💸 Budget",
  createAmount: "Amount",
  createCurrency: "Currency",
  createYouHeading: "🎅 You",
  createOrganizer: "Your name (organizer)",
  createSubmit: "Create group",
  createPending: "Creating...",
  createdHeading: "🎉 Group created!",
  createdInvite: "Invite link: share it on Slack",
  createdAdmin: "Your organizer link: keep it and don't share it",
  copy: "Copy link",
  copied: "Copied!",

  joinIntro: "🎁 You're invited to the Secret Santa! 🎄",
  joinClosedHeading: "🔒 Draw done",
  joinClosed: "The draw already happened: you can't join this group anymore.",
  joinMyLink: "You're in: see your page",
  joinYouHeading: "🎅 You",
  joinName: "Your name",
  joinWishlist: "🎁 Your wishlist",
  joinWishlistHint: "Up to 3 ideas: the first one is required.",
  joinWish1: "A cookbook",
  joinWish2: "Something for tea time",
  joinWish3: "A plant",
  joinWishLabel: "Wish {n}",
  joinDislikesHeading: "🙅 Better not",
  joinDislikes: "Things I don't like",
  joinDislikesPlaceholder: "Mugs, perfume...",
  joinSubmit: "Join",
  joinPending: "Joining...",

  orgBy: "Organizer: {name}",
  orgJoined: "{n} joined",
  orgDrawHeading: "🎲 Draw",
  orgDrawn: "Draw done! Everyone sees who they're giving to on their personal link.",
  orgReady: "Once everyone's in, run the draw. It happens only once and can't be redone.",
  orgDraw: "Draw names",
  orgDrawing: "Drawing...",

  meHello: "Hi, {name}!",
  meGroup: "You're in {group}.",
  meDate: "Exchange: {date}",
  meWaiting:
    "Once the organizer runs the draw, you'll see here who you're giving to. Save this link (it's also saved in this browser).",
  revealTap: "Tap to find out who you're giving to",
  revealYouGot: "You got:",
  revealWishlist: "Their wishlist",
  revealBudget: "Budget:",
  ideasHeading: "Gift ideas",
  ideasButton: "✨ AI gift ideas",
  ideasPending: "Thinking up ideas…",

  demoTitle: "Demo",
  demoMissing: "The demo isn't loaded yet. Run npm run db:seed-demo.",

  errNameRequired: "Give the group a name.",
  errBudget: "The budget has to be more than 0.",
  errCurrency: "Pick a valid currency.",
  errDate: "Pick the exchange date.",
  errOrganizer: "Add your name as the organizer.",
  errYourName: "Add your name.",
  errWish: "Write at least one wish.",
  errInvite: "This invite link doesn't exist.",
  errJoinClosed: "The draw already happened: you can't join anymore.",
  errDuplicate: 'Someone called "{name}" is already in the group. Try adding your last name.',
  errAdmin: "This organizer link doesn't exist.",
  errAlreadyDrawn: "The draw already happened.",
  errTooFew: "You need at least {n} people to run the draw.",
  errChanged: "Something changed while you were drawing. Reload the page and try again.",
  errNoDraw: "No draw yet.",
  errIdeas: "We couldn't come up with ideas right now. Try again in a bit.",

  ideasPrompt: `You're a fun, warm friend helping out with a work Secret Santa.
Suggest exactly 5 concrete gift ideas that cost at most {budget} {currency}.
Base them on their wishlist and avoid everything they don't like.
For each idea, write a short, funny line in English.

Wishlist:
{wishlist}

Doesn't like:
{dislikes}`,
  ideasNoDislikes: "(nothing in particular)",
};
