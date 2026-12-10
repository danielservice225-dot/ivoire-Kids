import { Peuple } from '../types/ivoire';

export interface PeoplePathDay {
  title: string;
  theme: string;
  objective: string;
  discovery: string;
  activity: string;
  question: string;
  choices: string[];
  answer: string;
}

const sharedDays = (name: string, region: string, family: string, language: string, craft: string, music: string, historyFocus: string, researchNote: string): PeoplePathDay[] => {
const baseDays: PeoplePathDay[] = [
  { title: 'Mon peuple et ma région', theme: 'Identité et territoire', objective: 'Situer le peuple et découvrir sa diversité.', discovery: `${name} est présenté dans les sources nationales parmi les communautés de Côte d’Ivoire. Son implantation est notamment associée à ${region}. Les familles, les villages et les parcours individuels peuvent être différents. ${researchNote}`, activity: 'Sur une carte, retrouve la région citée. Demande à un adulte de te montrer une ville ou un village lié à ta famille.', question: 'Que faut-il retenir quand on découvre un peuple ?', choices: ['Tous les membres vivent exactement pareil', 'Un peuple a une histoire et des pratiques diverses', 'Une seule ville représente tout le monde'], answer: 'Un peuple a une histoire et des pratiques diverses' },
  { title: 'Les mots et la langue', theme: 'Langue et transmission', objective: 'Comprendre que la langue se transmet et peut avoir des variantes.', discovery: `La langue associée à ce parcours est ${language}. Les prononciations et expressions peuvent varier selon les localités et les familles : les mots doivent être confirmés avec des locuteurs compétents avant d’être enseignés.`, activity: 'Avec un parent ou un locuteur, apprends une salutation, fais-la répéter à Gaston et note qui l’a vérifiée.', question: 'Qui peut confirmer la prononciation d’un mot local ?', choices: ['Un locuteur compétent de la communauté', 'Une traduction automatique seule', 'Une personne qui ne connaît pas la langue'], answer: 'Un locuteur compétent de la communauté' },
  { title: 'La famille et la mémoire', theme: 'Transmission orale', objective: 'Découvrir comment les souvenirs se transmettent entre générations.', discovery: `Les récits familiaux, les noms de lieux et les souvenirs des aînés sont des pistes précieuses pour documenter ${name}. Un témoignage est une source à dater et à attribuer, pas une vérité générale sur toutes les familles.`, activity: 'Interroge un adulte avec son accord : « Quel souvenir de ton enfance aimerais-tu transmettre ? »', question: 'Comment présenter un témoignage ?', choices: ['Comme le vécu d’une personne identifiée', 'Comme une règle valable pour tous', 'Sans préciser d’où il vient'], answer: 'Comme le vécu d’une personne identifiée' },
  { title: 'Les arts et les savoir-faire', theme: 'Patrimoine matériel', objective: 'Observer les objets, les matières et les gestes artisanaux.', discovery: `Ce parcours propose une enquête autour de ${craft}. Les techniques, les significations et les personnes qui les pratiquent doivent être documentées localement avant de devenir une leçon définitive.`, activity: 'Dessine un objet ou un savoir-faire de ta famille. Ajoute le nom de l’artisan ou de la personne qui t’a expliqué son usage.', question: 'Que faut-il faire avant d’expliquer la signification d’un objet ?', choices: ['Vérifier auprès de personnes et de sources fiables', 'Inventer une légende', 'Supposer que le sens est identique partout'], answer: 'Vérifier auprès de personnes et de sources fiables' },
  { title: 'Les sons, musiques et danses', theme: 'Patrimoine vivant', objective: 'Écouter et décrire sans réduire une culture à un seul rythme.', discovery: `La piste musicale de cette étape est ${music}. Les usages, noms d’instruments, contextes de représentation et éventuelles règles communautaires doivent être confirmés auprès de praticiens.`, activity: 'Écoute un extrait autorisé avec un adulte. Décris le rythme, les sons et ce que tu ressens sans prétendre que tous les membres de la communauté dansent de la même façon.', question: 'Pour documenter une musique traditionnelle, que faut-il préciser ?', choices: ['Son contexte et la source qui l’explique', 'Seulement le nom supposé', 'Une généralisation sur toute la communauté'], answer: 'Son contexte et la source qui l’explique' },
  { title: 'Histoire et lieux de mémoire', theme: 'Repères historiques', objective: 'Distinguer les faits historiques, les récits et les hypothèses.', discovery: `Cette journée ouvre une enquête sur ${historyFocus}. Les dates, les événements et les personnages seront ajoutés uniquement lorsqu’ils sont corroborés par des documents historiques ou des témoignages attribués.`, activity: 'Choisis un lieu de mémoire lié à cette histoire. Avec un adulte, cherche une deuxième source indépendante qui confirme les informations.', question: 'Comment vérifier une information historique ?', choices: ['La comparer à plusieurs sources fiables', 'La répéter parce qu’elle est populaire', 'La publier sans vérifier'], answer: 'La comparer à plusieurs sources fiables' },
  { title: 'Je révise et je raconte', theme: 'Révision et partage', objective: 'Relier les découvertes et expliquer ce qui reste à vérifier.', discovery: `Tu as exploré ${name}, sa région, la langue, la mémoire familiale, les arts, les musiques et les repères historiques. Une bonne découverte culturelle distingue toujours les faits documentés des éléments encore à confirmer.`, activity: 'Prépare une mini-présentation de trois choses apprises et d’une question que tu aimerais poser à un locuteur, un artisan ou un historien.', question: 'Que doit faire Ivoire Kids avec une information culturelle non vérifiée ?', choices: ['La signaler comme à vérifier', 'La présenter comme un fait certain', 'La transformer en tradition inventée'], answer: 'La signaler comme à vérifier' },
];
const extraTopics: PeoplePathDay[] = ([
  ['Les noms des lieux', 'Géographie locale', 'Repérer les noms des quartiers, villages et cours d’eau.', 'Avec un adulte, note trois noms de lieux et demande leur origine.'],
  ['Les aliments du quotidien', 'Cuisine et alimentation', 'Découvrir les aliments et les façons de les préparer dans différentes familles.', 'Dessine un repas de ta famille et demande qui t’a appris à le préparer.'],
  ['Les plantes et les paysages', 'Environnement', 'Observer les plantes, les saisons et les paysages autour des lieux de vie.', 'Dessine une plante locale et demande son nom à une personne qui la connaît.'],
  ['Les vêtements et les matières', 'Vêtements et textile', 'Observer les vêtements, les matières et les occasions où ils sont portés.', 'Repère un tissu ou un vêtement et demande comment il est fabriqué.'],
  ['Les jeux des enfants', 'Jeux et enfance', 'Recueillir les jeux auxquels les enfants jouent ou jouaient.', 'Demande à un adulte de t’apprendre un jeu de son enfance.'],
  ['Les métiers et les savoir-faire', 'Vie quotidienne', 'Découvrir les métiers présents dans les familles et les villages.', 'Dessine un métier et explique l’outil utilisé avec l’aide d’un adulte.'],
  ['L’eau et les espaces naturels', 'Territoire et nature', 'Comprendre le rôle des rivières, lagunes, forêts et autres espaces.', 'Sur une carte, repère un espace naturel proche de la région étudiée.'],
  ['Les maisons et les constructions', 'Architecture', 'Observer les matériaux et les formes des habitations sans généraliser.', 'Dessine une maison observée et demande quels matériaux ont été utilisés.'],
  ['Les marchés et les échanges', 'Économie locale', 'Découvrir comment les personnes échangent des produits et des savoir-faire.', 'Avec un adulte, identifie trois produits vendus sur un marché local.'],
  ['La vie collective', 'Organisation communautaire', 'Comprendre les rôles des familles, associations et responsables locaux.', 'Demande à un adulte comment les habitants s’organisent pour un projet commun.'],
  ['Les fêtes et les rencontres', 'Célébrations', 'Découvrir les occasions de rassemblement et leurs significations documentées.', 'Demande quelles fêtes sont célébrées dans ta famille et pourquoi.'],
  ['Les chants et les voix', 'Expression orale', 'Écouter les voix, les langues et les formes de chant avec respect.', 'Écoute un chant autorisé avec un adulte et note les sons entendus.'],
  ['Les récits et les personnages', 'Contes', 'Découvrir comment les histoires transmettent des idées et des souvenirs.', 'Demande à un adulte de raconter une histoire qu’il accepte de partager.'],
  ['Les proverbes et les conseils', 'Sagesse orale', 'Comprendre qu’un proverbe doit être expliqué dans son contexte.', 'Note un proverbe avec l’accord de la personne et demande son sens.'],
  ['Les langues à l’écrit', 'Écriture et alphabets', 'Découvrir les façons d’écrire et de noter les langues locales.', 'Demande à un locuteur ou à un enseignant quelles ressources écrites existent.'],
  ['Les savoirs de la nature', 'Connaissances locales', 'Découvrir les connaissances liées aux saisons, aux plantes et aux animaux.', 'Observe un élément de la nature et demande comment il est nommé localement.'],
  ['Protéger le patrimoine', 'Transmission et respect', 'Comprendre pourquoi certains savoirs doivent être partagés avec précaution.', 'Demande quelles informations peuvent être partagées publiquement et lesquelles ne le peuvent pas.'],
  ['Comparer deux sources', 'Esprit critique', 'Apprendre à comparer un document et un témoignage.', 'Trouve deux sources sur un même sujet avec l’aide d’un adulte et note leurs différences.'],
  ['Préparer une petite exposition', 'Création', 'Organiser les découvertes avec leurs sources et leurs auteurs.', 'Choisis un objet, une photo autorisée ou un dessin et écris sa provenance.'],
  ['Les échanges entre communautés', 'Rencontres et échanges', 'Découvrir comment les peuples se rencontrent et partagent des expériences sans perdre leurs particularités.', 'Avec un adulte, trouve un exemple documenté de rencontre ou d’échange entre communautés.'],
  ['Présenter et transmettre', 'Bilan', 'Partager ses apprentissages sans parler à la place de toute une communauté.', 'Présente trois découvertes, cite tes sources et indique une question qui reste ouverte.'],
] as [string, string, string, string][]).map(([title, theme, objective, activity], index) => ({
  title, theme, objective,
  discovery: `Enquête ${index + 8} du parcours ${name} : cette étape invite à recueillir des informations locales. Les exemples, noms et significations doivent être confirmés par les personnes concernées et recoupés avec des sources fiables avant d’être présentés comme des faits.`,
  activity,
  question: 'Quelle est la meilleure façon de documenter cette découverte ?',
  choices: ['Demander à une personne compétente et vérifier les sources', 'Inventer une réponse plausible', 'Généraliser à toutes les familles'],
  answer: 'Demander à une personne compétente et vérifier les sources',
}));
return [...baseDays, ...extraTopics];
};

export const PEOPLE_LEARNING_PATHS: Record<string, PeoplePathDay[]> = {
  baoule: sharedDays('Peuple Baoulé', 'Centre de la Côte d’Ivoire, notamment autour de Bouaké et Yamoussoukro', 'Akan', 'baoulé', 'tissage et pagnes', 'musiques et danses communautaires', 'les migrations et les formations historiques des communautés baoulé', 'Une étude publiée dans le Journal des Africanistes décrit la formation progressive du pays baoulé au XVIIIe siècle et souligne la diversité des populations intégrées.'),
  senoufo: sharedDays('Peuple Sénoufo', 'Nord de la Côte d’Ivoire, notamment autour de Korhogo et Boundiali', 'Gur', 'sénoufo, dont le cebaara selon les localités', 'toiles, sculpture et artisanat', 'balafon et pratiques musicales locales', 'les sociétés, les territoires et les transformations historiques du Nord', 'Des recherches récentes documentent le vêtement peint de Fakaha, près de Korhogo, et ses transformations dans le temps.'),
  bete: sharedDays('Peuple Bété', 'Centre-Ouest, notamment autour de Gagnoa, Daloa et Soubré', 'Krou', 'bété (avec des variétés locales)', 'artisanat, objets et pratiques locales', 'tambours, chants et danses selon les localités', 'les communautés bété et l’histoire du Centre-Ouest', 'Les travaux de l’IRD et de Denise Paulme rappellent que les réalités linguistiques et sociales peuvent différer entre Daloa, Gagnoa et Soubré : il ne faut pas présenter les Bété comme un ensemble uniforme.'),
  'malinke-dioula': sharedDays('Communautés Malinké et Dioula', 'Nord-Ouest et plusieurs centres urbains et commerciaux du pays', 'Mandé du Nord', 'malinké et dioula (à distinguer selon le contexte)', 'artisanat et architecture historique', 'traditions orales et musiques mandingues', 'les réseaux d’échanges, les villes et les histoires locales malinké et dioula', 'La Présidence distingue des implantations malinké autour d’Odienné et des réseaux dioula liés historiquement au commerce ; les deux termes ne doivent pas être utilisés comme synonymes automatiques.'),
  dan: sharedDays('Peuple Dan (Yacouba)', 'Ouest montagneux, notamment autour de Man et Danané', 'Mandé du Sud', 'dan', 'ponts de lianes et savoir-faire locaux', 'masques, échassiers et musiques selon les contextes', 'les communautés dan et les histoires des régions montagneuses', 'La Délégation ivoirienne auprès de l’UNESCO situe les Dan/Yacouba dans le Mandé du Sud ; des ressources patrimoniales décrivent plusieurs rôles de masques dan, dans leurs contextes propres.'),
  ebrie: sharedDays('Peuple Ébrié / Atchan (Tchaman)', 'Région lagunaire autour d’Abidjan et de Bingerville', 'Akan lagunaire', 'atchan / tchaman (variétés à documenter)', 'pirogues, pêche et savoir-faire lagunaires', 'Fatchué et expressions culturelles locales', 'les villages lagunaires et leur histoire', 'Une étude universitaire consacrée aux Tchaman décrit une organisation sociale en générations et classes d’âge ; les détails varient selon les villages et doivent être contextualisés.'),
  we: sharedDays('Peuples Wê (Guéré et Wobé)', 'Ouest et Centre-Ouest, notamment autour de Guiglo, Duékoué et Bangolo', 'Krou', 'wê, avec des variétés à distinguer', 'masques et artisanats locaux', 'Glaé et autres expressions musicales à documenter', 'les communautés wê et les histoires du Grand Ouest', 'Une étude de l’IRD montre que les appellations Guéré et Wobé ont une histoire complexe et rapporte le terme Wê dans des traditions orales : les noms doivent être expliqués avec précision.'),
  koulango: sharedDays('Peuple Koulango', 'Nord-Est, notamment autour de Bouna et Bondoukou', 'Gur', 'koulango', 'poterie, objets et savoir-faire locaux', 'chants et musiques des communautés koulango', 'le royaume de Bouna et les histoires du Nord-Est', 'La monographie du District du Zanzan décrit la place historique des Koulango dans la région de Bouna et les interactions avec d’autres communautés du Nord-Est.'),
};

export const PEOPLE_PATH_SOURCE_LINKS = [
  { label: 'Présidence de la République – Notre patrimoine', url: 'https://www.presidence.ci/la-cote-divoire/notre-patrimoine-2/' },
  { label: 'Délégation ivoirienne auprès de l’UNESCO – Histoire et répartition des peuples', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' },
  { label: 'ANStat – RGPH 2021, langues et groupes ethniques', url: 'https://www.anstat.ci/assets/publications/files/rgpg_tom1.pdf' },
  { label: 'IRD – Savoirs et savoir-faire locaux', url: 'https://www.editions.ird.fr/open_access_download/1393/829' },
];

export const PEOPLE_SPECIFIC_SOURCES: Record<string, { label: string; url: string }[]> = {
  baoule: [
    { label: 'IRD – Géographie historique du pays baoulé', url: 'https://horizon.documentation.ird.fr/exl-doc/pleins_textes/pleins_textes_5/b_fdi_16-17/22668.pdf' },
    { label: 'Culture.ci – Masques et danses (Goli)', url: 'https://culture.ci/patrimoine/masques-et-danses/' },
  ],
  senoufo: [
    { label: 'Senang – Portail du patrimoine sénoufo', url: 'https://senoufo.org/fr' },
    { label: 'Revue-IRS – Vêtement à peinture de Fakaha', url: 'https://revue-irs.com/index.php/home/article/view/724' },
    { label: 'Culture.ci – Savoir-faire et toiles de Korhogo', url: 'https://culture.ci/patrimoine/savoir-faire/' },
  ],
  bete: [
    { label: 'IRD – Ethnicité et histoire chez les Bété', url: 'https://horizon.documentation.ird.fr/exl-doc/pleins_textes/divers18-06/00391.pdf' },
    { label: 'Persée – Denise Paulme, étude des Bété de Daloa', url: 'https://www.persee.fr/doc/jafr_0037-9166_1964_num_34_2_1473' },
    { label: 'Persée – Étude géographique du pays Bété de Gagnoa', url: 'https://www.persee.fr/doc/rgpso_0035-3221_1943_num_14_2_4509' },
  ],
  'malinke-dioula': [
    { label: 'Présidence – Repères sur les Malinké et les Dioula', url: 'https://www.presidence.ci/la-cote-divoire/notre-patrimoine-2/' },
    { label: 'Université de Lomé – Peuplement malinké de Boundiali', url: 'https://www.ajol.info/index.php/jrsul/article/view/196643' },
  ],
  dan: [
    { label: 'Culture.ci – Masques et danses Dan', url: 'https://culture.ci/patrimoine/masques-et-danses/' },
    { label: 'Délégation ivoirienne auprès de l’UNESCO – Repères historiques', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' },
  ],
  ebrie: [
    { label: 'Étude universitaire – Histoire et organisation des générations Tchaman', url: 'https://escholarship.org/content/qt5xq9m6nm/qt5xq9m6nm.pdf' },
    { label: 'EthniAfrica – Noms et sources sur les Atchan / Kyaman', url: 'https://ethniafrica.com/fr/atlas/peuples/PPL_EBRIE' },
  ],
  we: [
    { label: 'IRD – Mise en place des populations Guéré et Wobé', url: 'https://horizon.documentation.ird.fr/exl-doc/pleins_textes/pleins_textes_4/sci_hum/01552.pdf' },
    { label: 'Délégation ivoirienne auprès de l’UNESCO – Repères historiques', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' },
  ],
  koulango: [
    { label: 'Étude monographique officielle – District du Zanzan', url: 'https://geo.mab-ci.com/sigadt/etudes_mono/2015/PEMEDCI_ZANZAN_1.%20Rapport%20de%20monographie_VDEF.pdf' },
    { label: 'IRD – Essai de division régionale en Côte d’Ivoire', url: 'https://horizon.documentation.ird.fr/exl-doc/pleins_textes/divers12-08/13623.pdf' },
  ],
};

export const getPeoplePath = (peuple: Peuple): PeoplePathDay[] =>
  PEOPLE_LEARNING_PATHS[peuple.id] || sharedDays(peuple.name, peuple.region, peuple.family, peuple.language, peuple.craft, peuple.music, 'les histoires locales à documenter', 'Les informations de cette fiche doivent être recherchées et validées avec des sources fiables.');
