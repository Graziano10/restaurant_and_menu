import type { MenuItem, MenuCategory, MenuCategoryId } from '~/types'

export const useMenu = () => {
  const categories: MenuCategory[] = [
    {
      id: 'antipasti',
      label: 'Antipasti',
      labelEn: 'Starters',
      description: 'Prelibatezze per iniziare il vostro viaggio culinario',
      icon: '◆',
    },
    {
      id: 'primi',
      label: 'Primi Piatti',
      labelEn: 'First Courses',
      description: 'Paste fresche e risotti della grande tradizione italiana',
      icon: '◆',
    },
    {
      id: 'secondi',
      label: 'Secondi Piatti',
      labelEn: 'Main Courses',
      description: 'Carni pregiate e pesce freschissimo dal mercato',
      icon: '◆',
    },
    {
      id: 'contorni',
      label: 'Contorni',
      labelEn: 'Side Dishes',
      description: 'Verdure di stagione selezionate con cura',
      icon: '◆',
    },
    {
      id: 'dolci',
      label: 'Dolci',
      labelEn: 'Desserts',
      description: 'Dolcezze per concludere in bellezza',
      icon: '◆',
    },
    {
      id: 'vini',
      label: 'Carta dei Vini',
      labelEn: 'Wine List',
      description: 'Una selezione esclusiva di etichette italiane e internazionali',
      icon: '◆',
    },
  ]

  const menuItems: MenuItem[] = [
    // ── ANTIPASTI ──────────────────────────────────────────────────────────
    {
      id: 1,
      name: 'Carpaccio di Manzo al Tartufo',
      description:
        'Sottili fette di manzo Fassona, tartufo nero di Norcia, scaglie di Parmigiano Reggiano 36 mesi, rucola selvatica e olio EVO al tartufo bianco',
      price: 22,
      category: 'antipasti',
      tags: ['senza-glutine', 'firma'],
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
    },
    {
      id: 2,
      name: 'Burrata di Andria con Pomodori Confit',
      description:
        'Burrata cremosa delle Puglie, pomodori pendolini confit, basilico fresco, aceto balsamico di Modena IGP e pane carasau croccante',
      price: 18,
      category: 'antipasti',
      tags: ['vegetariano'],
      image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800&q=80',
    },
    {
      id: 3,
      name: 'Degustazione di Salumi e Formaggi',
      description:
        'Selezione di salumi artigianali: prosciutto di Parma 24 mesi, culatello di Zibello, coppa piacentina DOP. Formaggi stagionati con miele di castagno e confetture artigianali',
      price: 26,
      category: 'antipasti',
      tags: ['senza-glutine'],
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
    },
    {
      id: 4,
      name: 'Tartare di Gamberi Rossi di Mazara',
      description:
        'Gamberi rossi crudi di Mazara del Vallo, avocado cremoso, granita di limone di Sicilia, caviale di aringa e olio EVO Siciliano',
      price: 28,
      category: 'antipasti',
      tags: ['senza-glutine', 'firma'],
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80',
    },
    {
      id: 5,
      name: 'Zuppa di Cipolle di Tropea Gratinata',
      description:
        'Cipolle rosse di Tropea caramellate lentamente, brodo di manzo chiarificato, crostini al pane di semola, Gruyère e Parmigiano gratinati al forno',
      price: 16,
      category: 'antipasti',
      tags: ['vegetariano'],
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80',
    },

    // ── PRIMI PIATTI ───────────────────────────────────────────────────────
    {
      id: 6,
      name: 'Tagliolini al Ragù di Cinghiale',
      description:
        "Pasta all'uovo tirata a mano, ragù di cinghiale toscano stufato 6 ore con verdure di stagione, vino Chianti e erbe aromatiche, Parmigiano Reggiano grattugiato al tavolo",
      price: 24,
      category: 'primi',
      tags: ['firma'],
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    },
    {
      id: 7,
      name: "Risotto al Porcino e Tartufo Bianco d'Alba",
      description:
        "Risotto Carnaroli Riserva San Massimo, porcini freschi di montagna, tartufo bianco d'Alba grattugiato al momento, burro di malga e Parmigiano Reggiano 30 mesi",
      price: 32,
      category: 'primi',
      tags: ['vegetariano', 'senza-glutine', 'firma'],
      image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80',
    },
    {
      id: 8,
      name: 'Spaghetti alle Vongole Veraci',
      description:
        'Spaghetti trafilati al bronzo, vongole veraci di Orbetello, aglio di Nubia, peperoncino calabrese, prezzemolo fresco e vino bianco della Maremma',
      price: 22,
      category: 'primi',
      tags: [],
      image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&q=80',
    },
    {
      id: 9,
      name: 'Paccheri alla Norma con Ricotta Salata',
      description:
        'Paccheri di Gragnano IGP, melanzane fritte, pomodoro San Marzano DOP, basilico fresco, ricotta salata di pecora stagionata e olio EVO Siciliano',
      price: 20,
      category: 'primi',
      tags: ['vegetariano'],
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80',
    },
    {
      id: 10,
      name: 'Pappardelle al Ragù di Ossobuco',
      description:
        "Pappardelle all'uovo fresche, ragù di ossobuco di vitello alla milanese, gremolata di limone, prezzemolo e scorza d'arancia, Grana Padano 16 mesi",
      price: 26,
      category: 'primi',
      tags: ['firma'],
      image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=800&q=80',
    },

    // ── SECONDI PIATTI ─────────────────────────────────────────────────────
    {
      id: 11,
      name: 'Filetto di Chianina in Crosta di Erbe',
      description:
        'Filetto di Chianina IGP, crosta aromatica di erbe toscane, jus di arrosto al Brunello di Montalcino, patate soffiate al rosmarino e spinaci saltati al burro',
      price: 52,
      category: 'secondi',
      tags: ['senza-glutine', 'firma'],
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80',
    },
    {
      id: 12,
      name: 'Branzino al Sale con Olive Taggiasche',
      description:
        'Branzino selvaggio in crosta di sale Siciliano, olive Taggiasche, pomodorini datterini confit, capperi di Pantelleria e olio EVO della Riviera Ligure',
      price: 38,
      category: 'secondi',
      tags: ['senza-glutine'],
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80',
    },
    {
      id: 13,
      name: 'Agnello alla Scottadito con Gremolata',
      description:
        'Costolette di agnello di Zeri marinate alle erbe, gremolata di limone e prezzemolo, carciofi alla romana e purè di fave al pecorino',
      price: 42,
      category: 'secondi',
      tags: ['senza-glutine'],
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    },
    {
      id: 14,
      name: 'Petto di Piccione con Fegato Grasso',
      description:
        'Piccione di Bresse, foie gras di anatra al torchon, jus al Porto ruby, purè di sedano rapa al tartufo e cavolo nero croccante',
      price: 48,
      category: 'secondi',
      tags: ['senza-glutine', 'firma'],
      image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=800&q=80',
    },

    // ── CONTORNI ───────────────────────────────────────────────────────────
    {
      id: 15,
      name: 'Verdure Grigliate di Stagione',
      description:
        "Selezione di verdure di stagione grigliate alla brace, olio EVO toscano, sale Maldon e erbe aromatiche fresche dell'orto",
      price: 10,
      category: 'contorni',
      tags: ['vegano', 'senza-glutine'],
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    },
    {
      id: 16,
      name: 'Patate al Forno con Rosmarino e Aglio',
      description:
        'Patate di montagna al forno, rosmarino fresco, aglio in camicia, olio EVO e sale grosso di Cervia',
      price: 8,
      category: 'contorni',
      tags: ['vegano', 'senza-glutine'],
    },
    {
      id: 17,
      name: 'Spinaci Saltati al Burro di Malga',
      description: 'Spinaci freschi del nostro orto, burro di malga, aglio di Nubia e noce moscata',
      price: 9,
      category: 'contorni',
      tags: ['vegetariano', 'senza-glutine'],
    },
    {
      id: 18,
      name: 'Purè di Patate al Tartufo',
      description:
        'Purè vellutato di patate Kennebec, burro francese, latte intero e tartufo nero grattugiato',
      price: 12,
      category: 'contorni',
      tags: ['vegetariano', 'senza-glutine'],
    },

    // ── DOLCI ──────────────────────────────────────────────────────────────
    {
      id: 19,
      name: 'Tiramisù della Tradizione',
      description:
        'Savoiardi artigianali inzuppati nel caffè Kopi Luwak, crema al mascarpone Mauri, zabaione al Marsala e cacao di Modica in polvere',
      price: 14,
      category: 'dolci',
      tags: ['vegetariano', 'firma'],
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80',
    },
    {
      id: 20,
      name: 'Panna Cotta al Caramello Salato',
      description:
        'Panna cotta alla vaniglia Tahiti, caramello salato con fior di sale di Cervia, crumble al cacao e mandorle tostate',
      price: 12,
      category: 'dolci',
      tags: ['vegetariano', 'senza-glutine'],
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80',
    },
    {
      id: 21,
      name: 'Soufflé al Cioccolato Fondente',
      description:
        "Soufflé caldo al cioccolato Valrhona 70%, cuore coulant alla vaniglia Bourbon, gelato al fior di latte e pralinato alle nocciole del Piemonte (15 minuti d'attesa)",
      price: 16,
      category: 'dolci',
      tags: ['vegetariano', 'firma'],
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80',
    },
    {
      id: 22,
      name: 'Cannolo Siciliano Rivisitato',
      description:
        'Scorza croccante di cannolo fritta al momento, ricotta di pecora fresca, pistacchio di Bronte, arancia candita e cioccolato fondente 72%',
      price: 13,
      category: 'dolci',
      tags: ['vegetariano'],
      image: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=800&q=80',
    },
    {
      id: 23,
      name: 'Gelati Artigianali della Casa',
      description:
        'Tre palline di gelato prodotto in casa: cioccolato Valrhona, pistacchio di Bronte DOP, stracciatella, fiordilatte o sorbetto al limone di Sorrento',
      price: 10,
      category: 'dolci',
      tags: ['vegetariano', 'senza-glutine'],
    },

    // ── VINI ───────────────────────────────────────────────────────────────
    {
      id: 24,
      name: 'Brunello di Montalcino DOCG 2018',
      description:
        'Tenuta Poggio Antico — Sangiovese Grosso 100%. Rubino granato intenso, note di frutti rossi maturi, cuoio e tabacco. Perfetto con carni rosse e formaggi stagionati',
      price: 95,
      category: 'vini',
      subcategory: 'Rossi',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',
    },
    {
      id: 25,
      name: 'Barolo Riserva DOCG 2017',
      description:
        'Giacomo Conterno — Nebbiolo 100%. Il "Re dei vini italiani". Struttura tannica elegante, viola, rosa appassita, liquirizia e spezie orientali. Affinato 5 anni',
      price: 120,
      category: 'vini',
      subcategory: 'Rossi',
    },
    {
      id: 26,
      name: 'Tignanello IGT Toscana 2019',
      description:
        "Antinori — Sangiovese 80%, Cabernet Sauvignon 15%, Cabernet Franc 5%. Il Supertuscan per eccellenza. Ciliegia, mora, spezie e vaniglia. Finale lunghissimo",
      price: 110,
      category: 'vini',
      subcategory: 'Rossi',
    },
    {
      id: 27,
      name: 'Gaja Gaia & Rey Chardonnay 2020',
      description:
        'Angelo Gaja — Chardonnay 100%. Langhe DOC. Complessità e freschezza, agrumi, frutta bianca, fiori di acacia e note minerali. Affinamento in barrique',
      price: 85,
      category: 'vini',
      subcategory: 'Bianchi',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    },
    {
      id: 28,
      name: 'Franciacorta DOCG Brut Millesimato 2019',
      description:
        'Berlucchi — Chardonnay e Pinot Nero. Bollicine fini e persistenti, brioche, fiori bianchi e agrumi freschi. Ideale come aperitivo o con antipasti di pesce',
      price: 65,
      category: 'vini',
      subcategory: 'Bollicine',
    },
    {
      id: 29,
      name: 'Vermentino di Gallura DOCG 2022',
      description:
        "Sella & Mosca — Vermentino 100%. Paglierino luminoso, profumi di pesca bianca, fiori di ginestra, note salmastre e minerali. Freschissimo, ideale con il pesce",
      price: 42,
      category: 'vini',
      subcategory: 'Bianchi',
    },
    {
      id: 30,
      name: 'Amarone della Valpolicella DOCG 2016',
      description:
        "Allegrini — Corvina 70%, Corvinone 25%, Oseleta 5%. Appassimento 90 giorni. Visciola, cioccolato fondente, spezie dolci. Maestoso e longevo",
      price: 115,
      category: 'vini',
      subcategory: 'Rossi',
    },
  ]

  const getItemsByCategory = (categoryId: MenuCategoryId): MenuItem[] =>
    menuItems.filter((item) => item.category === categoryId)

  const getFeaturedItems = (): MenuItem[] =>
    menuItems.filter((item) => item.tags?.includes('firma') && item.image).slice(0, 3)

  const getSubcategories = (categoryId: MenuCategoryId): string[] => [
    ...new Set(
      menuItems
        .filter((item) => item.category === categoryId && item.subcategory)
        .map((item) => item.subcategory as string)
    ),
  ]

  return {
    categories,
    menuItems,
    getItemsByCategory,
    getFeaturedItems,
    getSubcategories,
  }
}
