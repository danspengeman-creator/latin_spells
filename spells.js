// Spell data. o = origin: "latin" (Latin roots) | "mix" (mash-up) | "other" (not Latin)
// la = the Latin words behind the spell, lam = what those Latin words mean
// en = the English phrase that gets spoken, does = what the spell does
window.CATEGORIES = [
  { id: "everyday", label: "Everyday Magic" },
  { id: "duel", label: "Duelling & Defence" },
  { id: "fix", label: "Healing & Fixing" },
  { id: "dark", label: "Dark Arts" }
];

window.SPELLS = [
  // ---------- Everyday Magic ----------
  { n: "Lumos", c: "everyday", o: "latin", la: "lumen", lam: "light", en: "Light!", does: "Lights up the tip of your wand." },
  { n: "Lumos Maxima", c: "everyday", o: "mix", la: "lumen + maximus", lam: "light + greatest", en: "Greatest light!", does: "Makes a much bigger and brighter light." },
  { n: "Nox", c: "everyday", o: "latin", la: "nox", lam: "night", en: "Night!", does: "Switches off the light from Lumos." },
  { n: "Accio", c: "everyday", o: "latin", la: "accio", lam: "I summon", en: "I summon!", does: "Zooms an object straight to you." },
  { n: "Wingardium Leviosa", c: "everyday", o: "mix", la: "wing + arduus + levis", lam: "wing + high + light", en: "Lift it up lightly!", does: "Makes an object float in the air.", note: "A mash-up of English and Latin. Remember the tip: say levi-OH-sa." },
  { n: "Alohomora", c: "everyday", o: "other", la: "Not Latin", lam: "", en: "Friendly to thieves!", does: "Unlocks doors.", note: "J.K. Rowling said it comes from a West African dialect." },
  { n: "Aguamenti", c: "everyday", o: "mix", la: "aqua", lam: "water", en: "Water!", does: "Shoots a stream of water from your wand.", note: "Sounds like Latin aqua and Spanish agua." },
  { n: "Incendio", c: "everyday", o: "latin", la: "incendo", lam: "I set on fire", en: "I set on fire!", does: "Makes fire burst from your wand." },
  { n: "Silencio", c: "everyday", o: "latin", la: "silentium", lam: "silence", en: "Silence!", does: "Makes a noisy creature go quiet." },
  { n: "Sonorus", c: "everyday", o: "latin", la: "sonorus", lam: "loud and ringing", en: "Loud and ringing!", does: "Makes your voice super loud." },
  { n: "Quietus", c: "everyday", o: "latin", la: "quietus", lam: "quiet", en: "Quiet!", does: "Brings a magically loud voice back to normal." },
  { n: "Muffliato", c: "everyday", o: "mix", la: "muffle + the Latin ending -ato", lam: "to dampen sound", en: "Muffle it!", does: "Fills nearby ears with a buzz so nobody can listen in." },
  { n: "Avis", c: "everyday", o: "latin", la: "avis", lam: "bird", en: "Bird!", does: "Conjures a flock of birds." },
  { n: "Orchideous", c: "everyday", o: "mix", la: "orchis", lam: "orchid", en: "Orchid!", does: "Makes a bunch of flowers pop out of your wand.", note: "Orchid comes from an old Greek word that Latin borrowed." },
  { n: "Geminio", c: "everyday", o: "latin", la: "geminus", lam: "twin", en: "Twin!", does: "Makes an exact copy of an object." },
  { n: "Evanesco", c: "everyday", o: "latin", la: "evanesco", lam: "I vanish", en: "I vanish!", does: "Makes things disappear." },
  { n: "Aparecium", c: "everyday", o: "latin", la: "apparere", lam: "to appear", en: "Appear!", does: "Shows secret or invisible writing." },
  { n: "Engorgio", c: "everyday", o: "other", la: "Not Latin", lam: "", en: "Swell up!", does: "Makes things grow bigger.", note: "It sounds like the French word engorger, which means to swell." },
  { n: "Reducio", c: "everyday", o: "latin", la: "reduco", lam: "I bring back or reduce", en: "Reduce!", does: "Shrinks things back down to size." },
  { n: "Glisseo", c: "everyday", o: "other", la: "Not Latin", lam: "", en: "Slide!", does: "Turns a staircase into a slide.", note: "It comes from the French word glisser, which means to slide." },
  { n: "Serpensortia", c: "everyday", o: "mix", la: "serpens", lam: "snake", en: "Snake!", does: "Makes a snake shoot out of your wand.", note: "Serpens is Latin for snake. The ending is Rowling's own invention." },
  { n: "Vipera Evanesca", c: "everyday", o: "latin", la: "vipera + evanesco", lam: "viper + I vanish", en: "Viper, vanish!", does: "Makes a conjured snake disappear." },
  { n: "Obscuro", c: "everyday", o: "latin", la: "obscuro", lam: "I darken", en: "I darken!", does: "Puts a blindfold over someone's eyes." },
  { n: "Flagrate", c: "everyday", o: "latin", la: "flagrare", lam: "to blaze", en: "Blaze!", does: "Draws glowing lines of fire in the air." },
  { n: "Impervius", c: "everyday", o: "latin", la: "impervius", lam: "cannot be passed through", en: "Cannot be passed through!", does: "Makes water slide right off things like glasses." },
  { n: "Legilimens", c: "everyday", o: "mix", la: "legere + mens", lam: "to read + mind", en: "Mind reader!", does: "Lets a wizard peek into someone's thoughts." },
  { n: "Homenum Revelio", c: "everyday", o: "mix", la: "homo + revelo", lam: "human + I reveal", en: "I reveal the humans!", does: "Shows if there are people nearby." },
  { n: "Obliviate", c: "everyday", o: "latin", la: "oblivisci", lam: "to forget", en: "Make forget!", does: "Wipes a memory away." },
  { n: "Riddikulus", c: "everyday", o: "latin", la: "ridiculus", lam: "laughable", en: "Laughable!", does: "Turns a scary Boggart into something funny." },
  { n: "Expecto Patronum", c: "everyday", o: "mix", la: "expecto + patronus", lam: "I await + protector", en: "I await a protector!", does: "Calls up a silvery guardian to chase away Dementors." },
  { n: "Fidelius", c: "everyday", o: "latin", la: "fidelis", lam: "faithful", en: "Faithful!", does: "Hides a secret inside one trusted person." },

  // ---------- Duelling & Defence ----------
  { n: "Expelliarmus", c: "duel", o: "mix", la: "expellere + arma", lam: "to drive out + weapons", en: "Drive out the weapons!", does: "Knocks the wand right out of your opponent's hand.", note: "Two real Latin words squished together." },
  { n: "Stupefy", c: "duel", o: "latin", la: "stupefacere", lam: "to make stunned", en: "Stun!", does: "Stuns your opponent." },
  { n: "Protego", c: "duel", o: "latin", la: "protego", lam: "I protect", en: "I protect!", does: "Puts up an invisible shield." },
  { n: "Petrificus Totalus", c: "duel", o: "mix", la: "petra + totus", lam: "rock + whole", en: "Totally turned to stone!", does: "Makes someone stiff as a board.", note: "Petra is an old Greek word for rock." },
  { n: "Impedimenta", c: "duel", o: "latin", la: "impedimenta", lam: "obstacles", en: "Obstacles!", does: "Slows down or stops whatever is chasing you." },
  { n: "Confundo", c: "duel", o: "latin", la: "confundo", lam: "I confuse", en: "I confuse!", does: "Makes someone muddled and mixed up." },
  { n: "Levicorpus", c: "duel", o: "mix", la: "levis + corpus", lam: "light + body", en: "Lift the body!", does: "Hoists someone up into the air by the ankle." },
  { n: "Liberacorpus", c: "duel", o: "mix", la: "libero + corpus", lam: "I free + body", en: "Free the body!", does: "Lets someone down after Levicorpus." },
  { n: "Rictusempra", c: "duel", o: "mix", la: "rictus + semper", lam: "open mouth + always", en: "Always grinning!", does: "Makes someone laugh like they are being tickled." },
  { n: "Locomotor Mortis", c: "duel", o: "mix", la: "locus + motor + mortis", lam: "place + mover + of death", en: "Death to moving!", does: "Locks someone's legs together." },
  { n: "Densaugeo", c: "duel", o: "mix", la: "densus + augeo", lam: "thick + I increase", en: "Make thicker!", does: "Makes someone's teeth grow too long." },
  { n: "Furnunculus", c: "duel", o: "latin", la: "furunculus", lam: "boil", en: "Boils!", does: "Gives someone itchy boils." },
  { n: "Incarcerous", c: "duel", o: "latin", la: "incarcero", lam: "I imprison", en: "I imprison!", does: "Wraps someone up in ropes." },
  { n: "Confringo", c: "duel", o: "latin", la: "confringo", lam: "I smash to pieces", en: "I smash to pieces!", does: "Makes things explode." },
  { n: "Diffindo", c: "duel", o: "latin", la: "diffindo", lam: "I split apart", en: "I split apart!", does: "Cuts or tears things open." },
  { n: "Reducto", c: "duel", o: "latin", la: "reduco", lam: "I bring back or reduce", en: "Reduce!", does: "Blasts solid things into pieces." },
  { n: "Expulso", c: "duel", o: "latin", la: "expello", lam: "I drive out", en: "I drive out!", does: "Makes things blow up." },
  { n: "Depulso", c: "duel", o: "latin", la: "depello", lam: "I drive away", en: "I drive away!", does: "Sends an object flying away from you." },
  { n: "Oppugno", c: "duel", o: "latin", la: "oppugno", lam: "I attack", en: "I attack!", does: "Sends conjured birds swooping at a target." },
  { n: "Cave Inimicum", c: "duel", o: "latin", la: "cave + inimicus", lam: "beware + enemy", en: "Beware of the enemy!", does: "Puts up a warning shield around a camp." },
  { n: "Finite Incantatem", c: "duel", o: "latin", la: "finire + incantare", lam: "to end + to enchant", en: "End the spell!", does: "Stops the effect of many other spells." },
  { n: "Prior Incantato", c: "duel", o: "latin", la: "prior + incantare", lam: "earlier + to enchant", en: "The earlier spell!", does: "Shows the last spell a wand cast." },
  { n: "Duro", c: "duel", o: "latin", la: "durus", lam: "hard", en: "Hard!", does: "Turns something into stone." },
  { n: "Immobulus", c: "duel", o: "latin", la: "immobilis", lam: "unmovable", en: "Unmovable!", does: "Freezes things right where they are." },
  { n: "Repello Muggletum", c: "duel", o: "mix", la: "repello + muggle", lam: "I drive back + Muggle", en: "I drive back Muggles!", does: "Keeps non-magic people away from a place." },

  // ---------- Healing & Fixing ----------
  { n: "Reparo", c: "fix", o: "latin", la: "reparo", lam: "I repair", en: "I repair!", does: "Mends broken things." },
  { n: "Oculus Reparo", c: "fix", o: "latin", la: "oculus + reparo", lam: "eye + I repair", en: "Repair the eye!", does: "Fixes broken glasses." },
  { n: "Tergeo", c: "fix", o: "latin", la: "tergeo", lam: "I wipe clean", en: "I wipe clean!", does: "Sucks up dirt and mess." },
  { n: "Scourgify", c: "fix", o: "mix", la: "scour + the Latin ending -ify", lam: "to scrub", en: "Scrub clean!", does: "Cleans up messes." },
  { n: "Episkey", c: "fix", o: "other", la: "Not Latin", lam: "", en: "Repair!", does: "Heals small injuries like a broken nose.", note: "It comes from a Greek word that means to repair." },
  { n: "Ferula", c: "fix", o: "latin", la: "ferula", lam: "rod or staff", en: "Rod!", does: "Makes a splint and bandages for a hurt arm or leg." },
  { n: "Anapneo", c: "fix", o: "other", la: "Not Latin", lam: "", en: "I breathe in!", does: "Clears the throat of someone who is choking.", note: "It comes from a Greek word that means to breathe in." },
  { n: "Rennervate", c: "fix", o: "mix", la: "re + nervus", lam: "again + nerve", en: "Wake up again!", does: "Wakes someone up after a stunning spell." },

  // ---------- Dark Arts ----------
  { n: "Sectumsempra", c: "dark", o: "mix", la: "secare + semper", lam: "to cut + always", en: "Always cutting!", does: "A dangerous cutting curse that Snape invented." },
  { n: "Imperio", c: "dark", o: "latin", la: "impero", lam: "I command", en: "I command!", does: "Takes over someone's mind. It is one of the three Unforgivable Curses." },
  { n: "Crucio", c: "dark", o: "latin", la: "cruciare", lam: "to torture", en: "I torture!", does: "Causes terrible pain. It is one of the three Unforgivable Curses." },
  { n: "Avada Kedavra", c: "dark", o: "other", la: "Not Latin", lam: "", en: "Let the thing be destroyed!", does: "The darkest curse of all. It is one of the three Unforgivable Curses.", note: "Rowling said it comes from ancient Aramaic and is linked to the word abracadabra." }
];
