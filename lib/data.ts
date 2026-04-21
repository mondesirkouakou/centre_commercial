import type { Sector } from '@/types'

// Unsplash photo IDs — supermarché / centre commercial
const U = (id: string, w = 600, h = 400) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`

export const sectors: Sector[] = [
  {
    id: 'vivrier',
    name: 'Espace Vivrier',
    slug: 'vivrier',
    description: 'Découvrez nos activités alimentaires',
    icon: '🛒',
    // Étal de fruits et légumes en supermarché
    image: U('1488459716781-31db52582fe9'),
    activities: [
      {
        id: 'fruits-legumes',
        name: 'Fruits et Légumes',
        icon: '🍎',
        // Rayon fruits & légumes coloré
        image: U('1542838132-92c53300491e', 400, 300),
        stands: [
          {
            id: 'stand-jb',
            name: 'Le Jardin Bio',
            description: 'Produits biologiques certifiés, cultivés localement et récoltés à maturité.',
            location: 'Allée A – Stand 12',
            status: 'Disponible',
            // Panier de légumes bio
            image: U('1610832958506-aa56368176cf', 150, 120),
          },
          {
            id: 'stand-fn',
            name: 'Frais & Nature',
            description: 'Tomates, salades et légumes frais livrés chaque matin depuis la ferme.',
            location: 'Allée A – Stand 13',
            status: 'Réservé',
            // Tomates fraîches
            image: U('1558618666-fcd25c85cd64', 150, 120),
          },
          {
            id: 'stand-vf',
            name: 'Verdure Fraîche',
            description: 'Herbes aromatiques, salades et légumes verts de saison.',
            location: 'Allée A – Stand 14',
            status: 'Disponible',
            // Légumes verts / salade
            image: U('1540420773420-3366772f4999', 150, 120),
          },
        ],
      },
      {
        id: 'cereales',
        name: 'Produits Céréaliers',
        icon: '🌾',
        // Rayon boulangerie / céréales
        image: U('1509440159596-0249088772ff', 400, 300),
        stands: [
          {
            id: 'stand-mb',
            name: 'Moulin Bio',
            description: "Farines, semoules et céréales complètes issues de l'agriculture biologique.",
            location: 'Allée B – Stand 5',
            status: 'Disponible',
            image: U('1509440159596-0249088772ff', 150, 120),
          },
          {
            id: 'stand-bc',
            name: 'Blé & Compagnie',
            description: 'Pains artisanaux, viennoiseries et produits céréaliers variés.',
            location: 'Allée B – Stand 6',
            status: 'Disponible',
            image: U('1568702846914-96b305d2aaeb', 150, 120),
          },
          {
            id: 'stand-gs',
            name: 'Grenier du Sahel',
            description: 'Mil, sorgho, fonio et céréales traditionnelles africaines.',
            location: 'Allée B – Stand 7',
            status: 'Réservé',
            image: U('1499636136210-6f4ee915583e', 150, 120),
          },
        ],
      },
      {
        id: 'viandes-poissons',
        name: 'Viandes & Poissons',
        icon: '🥩',
        // Rayon boucherie / poissonnerie
        image: U('1607623814075-e51df1bdc82f', 400, 300),
        stands: [
          {
            id: 'stand-bc2',
            name: 'Boucherie Centrale',
            description: 'Viandes de bœuf, poulet et agneau fraîches, découpées à la demande.',
            location: 'Allée C – Stand 2',
            status: 'Disponible',
            image: U('1607623814075-e51df1bdc82f', 150, 120),
          },
          {
            id: 'stand-pm',
            name: 'Poissonnerie Marine',
            description: 'Poissons frais et fruits de mer livrés chaque jour depuis la côte.',
            location: 'Allée C – Stand 3',
            status: 'Disponible',
            image: U('1534482421-64566f976cfa', 150, 120),
          },
          {
            id: 'stand-cf',
            name: 'Charcuterie Fine',
            description: 'Saucisses artisanales, jambons et charcuteries de qualité supérieure.',
            location: 'Allée C – Stand 4',
            status: 'Réservé',
            image: U('1608198093002-ad4e005484ec', 150, 120),
          },
        ],
      },
      {
        id: 'produits-laitiers',
        name: 'Produits Laitiers',
        icon: '🧀',
        // Rayon fromage / laitage
        image: U('1486297678162-eb2a19b0a32d', 400, 300),
        stands: [
          {
            id: 'stand-lf',
            name: 'La Fromagerie',
            description: 'Fromages affinés, yaourts artisanaux et crèmes fraîches locales.',
            location: 'Allée D – Stand 1',
            status: 'Disponible',
            image: U('1486297678162-eb2a19b0a32d', 150, 120),
          },
          {
            id: 'stand-yb',
            name: 'Yaourt & Bio',
            description: 'Yaourts nature et aromatisés, laits fermentés et desserts lactés bio.',
            location: 'Allée D – Stand 2',
            status: 'Réservé',
            image: U('1550583724-b2692b85b150', 150, 120),
          },
          {
            id: 'stand-ll',
            name: 'Lait du Littoral',
            description: "Lait frais, beurre et produits laitiers issus d'élevages locaux.",
            location: 'Allée D – Stand 3',
            status: 'Disponible',
            image: U('1550583724-b2692b85b150', 150, 120),
          },
        ],
      },
    ],
  },
  {
    id: 'textile',
    name: 'Espace Textile',
    slug: 'textile',
    description: 'Mode et vêtements pour tous',
    icon: '👗',
    // Rayon vêtements / boutique mode
    image: U('1441984904996-e0b6ba687e04'),
    activities: [
      {
        id: 'vetements-femme',
        name: 'Vêtements Femme',
        icon: '👗',
        image: U('1567401893765-2590d694fd2a', 400, 300),
        stands: [
          { id: 'stand-ef', name: 'Élégance Féminine',    description: 'Robes, tailleurs et tenues habillées pour femme.', location: 'Niveau 1 – Stand 10', status: 'Disponible', image: U('1567401893765-2590d694fd2a', 150, 120) },
          { id: 'stand-ms', name: 'Mode & Style',         description: 'Collections tendance pour femme moderne.', location: 'Niveau 1 – Stand 11', status: 'Réservé',    image: U('1558769132-cb1aea458c5e', 150, 120) },
          { id: 'stand-pc', name: 'Prêt-à-Porter Chic',  description: 'Pièces élégantes et accessibles du quotidien.', location: 'Niveau 1 – Stand 12', status: 'Disponible', image: U('1558769132-cb1aea458c5e', 150, 120) },
        ],
      },
      {
        id: 'vetements-homme',
        name: 'Vêtements Homme',
        icon: '👔',
        image: U('1490114538077-0a7f8cb49891', 400, 300),
        stands: [
          { id: 'stand-hm', name: 'Homme Moderne',      description: 'Chemises, pantalons et costumes pour homme.', location: 'Niveau 1 – Stand 20', status: 'Disponible', image: U('1490114538077-0a7f8cb49891', 150, 120) },
          { id: 'stand-ct', name: 'Costumes & Tenues',  description: 'Tenues formelles et costumes sur mesure.', location: 'Niveau 1 – Stand 21', status: 'Disponible', image: U('1490114538077-0a7f8cb49891', 150, 120) },
          { id: 'stand-sm', name: 'Sport Mode',         description: 'Vêtements de sport et tenues casual.', location: 'Niveau 1 – Stand 22', status: 'Réservé',    image: U('1490114538077-0a7f8cb49891', 150, 120) },
        ],
      },
      {
        id: 'accessoires',
        name: 'Accessoires',
        icon: '👜',
        image: U('1548036161-9e35ade04e7c', 400, 300),
        stands: [
          { id: 'stand-mc', name: 'Maroquinerie Centrale', description: 'Sacs, portefeuilles et articles en cuir.', location: 'Niveau 2 – Stand 5', status: 'Disponible', image: U('1548036161-9e35ade04e7c', 150, 120) },
          { id: 'stand-bb', name: 'Bijoux & Bracelets',   description: 'Bijoux fantaisie et accessoires tendance.', location: 'Niveau 2 – Stand 6', status: 'Disponible', image: U('1535632066927-ab7c9ab60908', 150, 120) },
          { id: 'stand-cs', name: 'Ceintures & Sacs',     description: 'Ceintures, sacs à main et bagagerie.', location: 'Niveau 2 – Stand 7', status: 'Réservé',    image: U('1548036161-9e35ade04e7c', 150, 120) },
        ],
      },
      {
        id: 'chaussures',
        name: 'Chaussures',
        icon: '👟',
        image: U('1542291026-7eec264c27ff', 400, 300),
        stands: [
          { id: 'stand-sc', name: 'Sneakers Corner',  description: 'Baskets et chaussures de sport de grandes marques.', location: 'Niveau 2 – Stand 15', status: 'Disponible', image: U('1542291026-7eec264c27ff', 150, 120) },
          { id: 'stand-pt', name: 'Pointure Trend',   description: 'Chaussures tendance pour femme et homme.', location: 'Niveau 2 – Stand 16', status: 'Réservé',    image: U('1542291026-7eec264c27ff', 150, 120) },
          { id: 'stand-el', name: 'Escarpins Luxe',   description: 'Chaussures habillées et escarpins élégants.', location: 'Niveau 2 – Stand 17', status: 'Disponible', image: U('1542291026-7eec264c27ff', 150, 120) },
        ],
      },
    ],
  },
  {
    id: 'fitness',
    name: 'Espace Fitness',
    slug: 'fitness',
    description: 'Sport et bien-être au quotidien',
    icon: '💪',
    // Salle de sport moderne
    image: U('1534438327276-14e5300c3a48'),
    activities: [
      {
        id: 'salle-sport',
        name: 'Salle de Sport',
        icon: '🏋️',
        image: U('1571019614242-c5c5dee9f50b', 400, 300),
        stands: [
          { id: 'stand-mg', name: 'Muscle & Gym',     description: 'Musculation, cardio et entraînements collectifs.', location: 'Niveau 3 – Salle A', status: 'Disponible', image: U('1571019614242-c5c5dee9f50b', 150, 120) },
          { id: 'stand-pc2', name: 'Performance Club', description: 'Coaching personnalisé et programmes d\'entraînement.', location: 'Niveau 3 – Salle B', status: 'Réservé',    image: U('1534438327276-14e5300c3a48', 150, 120) },
          { id: 'stand-pb', name: 'Power Box',        description: 'Boxe, arts martiaux et sports de combat.', location: 'Niveau 3 – Salle C', status: 'Disponible', image: U('1534438327276-14e5300c3a48', 150, 120) },
        ],
      },
      {
        id: 'yoga-pilates',
        name: 'Yoga & Pilates',
        icon: '🧘',
        image: U('1544367577-be93821bdcac', 400, 300),
        stands: [
          { id: 'stand-yz', name: 'Yoga Zen',              description: 'Cours de yoga pour tous niveaux, zen et bien-être.', location: 'Niveau 3 – Studio 1', status: 'Disponible', image: U('1544367577-be93821bdcac', 150, 120) },
          { id: 'stand-ph', name: 'Pilates Harmonie',      description: 'Pilates en groupe ou individuel pour tonifier le corps.', location: 'Niveau 3 – Studio 2', status: 'Disponible', image: U('1544367577-be93821bdcac', 150, 120) },
          { id: 'stand-mm', name: 'Méditation & Mouvement', description: 'Séances de méditation guidée et relaxation.', location: 'Niveau 3 – Studio 3', status: 'Réservé',    image: U('1544367577-be93821bdcac', 150, 120) },
        ],
      },
      {
        id: 'natation',
        name: 'Natation',
        icon: '🏊',
        image: U('1575429198097-0414ec08e8cd', 400, 300),
        stands: [
          { id: 'stand-ac', name: 'Aqua Club',       description: 'Cours de natation pour adultes et enfants.', location: 'Niveau -1 – Piscine', status: 'Disponible', image: U('1575429198097-0414ec08e8cd', 150, 120) },
          { id: 'stand-ae', name: 'Aqua Évasion',    description: 'Aquagym et activités aquatiques en groupe.', location: 'Niveau -1 – Bassin',  status: 'Réservé',    image: U('1575429198097-0414ec08e8cd', 150, 120) },
          { id: 'stand-wf', name: 'Waterfall Fitness', description: 'Fitness aquatique intensif et ludique.', location: 'Niveau -1 – Zone Aqua', status: 'Disponible', image: U('1575429198097-0414ec08e8cd', 150, 120) },
        ],
      },
      {
        id: 'arts-martiaux',
        name: 'Arts Martiaux',
        icon: '🥋',
        image: U('1555597673-b21d5c935865', 400, 300),
        stands: [
          { id: 'stand-kd', name: 'Karaté Dojo',      description: 'Cours de karaté pour enfants et adultes.', location: 'Niveau 3 – Dojo',   status: 'Disponible', image: U('1555597673-b21d5c935865', 150, 120) },
          { id: 'stand-jj', name: 'Judo & Jiu-Jitsu', description: 'Judo, jiu-jitsu et self-défense.', location: 'Niveau 3 – Tatami', status: 'Disponible', image: U('1555597673-b21d5c935865', 150, 120) },
          { id: 'stand-mb2', name: 'MMA Box',          description: 'Mixed Martial Arts et boxe pieds-poings.', location: 'Niveau 3 – Ring',   status: 'Réservé',    image: U('1555597673-b21d5c935865', 150, 120) },
        ],
      },
    ],
  },
  {
    id: 'medical',
    name: 'Centre Médical',
    slug: 'medical',
    description: 'Soins et santé pour toute la famille',
    icon: '⚕️',
    // Cabinet médical / clinique
    image: U('1579684385127-1ef15d508118'),
    activities: [
      {
        id: 'medecine-generale',
        name: 'Médecine Générale',
        icon: '🩺',
        image: U('1551076805-e1869033e561', 400, 300),
        stands: [
          { id: 'stand-cg', name: 'Cabinet Général',    description: 'Consultations médicales générales et suivis.', location: 'Aile Médicale – Cabinet 1', status: 'Disponible', image: U('1551076805-e1869033e561', 150, 120) },
          { id: 'stand-cp', name: 'Clinique du Plateau', description: 'Consultations spécialisées et examens médicaux.', location: 'Aile Médicale – Cabinet 2', status: 'Réservé',    image: U('1551076805-e1869033e561', 150, 120) },
          { id: 'stand-sm2', name: 'Santé & Médecine',   description: 'Médecine préventive et bilans de santé.', location: 'Aile Médicale – Cabinet 3', status: 'Disponible', image: U('1551076805-e1869033e561', 150, 120) },
        ],
      },
      {
        id: 'dentisterie',
        name: 'Dentisterie',
        icon: '🦷',
        image: U('1588776814546-1ffdd1f8c04f', 400, 300),
        stands: [
          { id: 'stand-ds', name: 'Dental Smile',              description: 'Soins dentaires et blanchiment des dents.', location: 'Aile Médicale – Cabinet 5', status: 'Disponible', image: U('1588776814546-1ffdd1f8c04f', 150, 120) },
          { id: 'stand-ob', name: 'Orthodontie Beau Sourire',  description: 'Orthodontie, appareils dentaires et gouttières.', location: 'Aile Médicale – Cabinet 6', status: 'Disponible', image: U('1588776814546-1ffdd1f8c04f', 150, 120) },
          { id: 'stand-dr', name: 'Dentaire Reflex',           description: 'Chirurgie dentaire et implants.', location: 'Aile Médicale – Cabinet 7', status: 'Réservé',    image: U('1588776814546-1ffdd1f8c04f', 150, 120) },
        ],
      },
      {
        id: 'pharmacie',
        name: 'Pharmacie',
        icon: '💊',
        image: U('1583947215259-38e31be8751f', 400, 300),
        stands: [
          { id: 'stand-ph2', name: 'Pharmacie Centrale', description: 'Médicaments, compléments alimentaires et parapharmacie.', location: 'Aile Médicale – Pharmacie 1', status: 'Disponible', image: U('1583947215259-38e31be8751f', 150, 120) },
          { id: 'stand-pv', name: 'Para & Vitamines',    description: 'Vitamines, compléments et produits de bien-être.', location: 'Aile Médicale – Pharmacie 2', status: 'Réservé',    image: U('1583947215259-38e31be8751f', 150, 120) },
          { id: 'stand-pn', name: 'PharmaNature',        description: 'Phytothérapie, produits naturels et homéopathie.', location: 'Aile Médicale – Pharmacie 3', status: 'Disponible', image: U('1583947215259-38e31be8751f', 150, 120) },
        ],
      },
      {
        id: 'ophtalmologie',
        name: 'Ophtalmologie',
        icon: '👁️',
        image: U('1574169208507-84a5b626c1b7', 400, 300),
        stands: [
          { id: 'stand-oc', name: 'Optique Clarté',  description: 'Lunettes de vue, lentilles et examens de la vue.', location: 'Aile Médicale – Cabinet 10', status: 'Disponible', image: U('1574169208507-84a5b626c1b7', 150, 120) },
          { id: 'stand-vs', name: 'Vision Santé',    description: 'Bilan visuel complet et optique médicale.', location: 'Aile Médicale – Cabinet 11', status: 'Disponible', image: U('1574169208507-84a5b626c1b7', 150, 120) },
          { id: 'stand-lo', name: 'Les Opticiens',   description: 'Large choix de montures et verres correcteurs.', location: 'Aile Médicale – Cabinet 12', status: 'Réservé',    image: U('1574169208507-84a5b626c1b7', 150, 120) },
        ],
      },
    ],
  },
]
