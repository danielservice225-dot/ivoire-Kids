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
  source?: { label: string; url: string };
}

const sharedDays = (id: string, name: string, region: string, family: string, language: string, craft: string, music: string, historyFocus: string, researchNote: string): PeoplePathDay[] => {
const baseDays: PeoplePathDay[] = [
  { title: 'Mon peuple et ma région', theme: 'Identité et territoire', objective: 'Situer le peuple et découvrir sa diversité.', discovery: `${name} est présenté dans les sources nationales parmi les communautés de Côte d’Ivoire. Son implantation est notamment associée à ${region}. Les familles, les villages et les parcours individuels peuvent être différents. ${researchNote}`, activity: 'Sur une carte, retrouve la région citée. Demande à un adulte de te montrer une ville ou un village lié à ta famille.', question: 'Que faut-il retenir quand on découvre un peuple ?', choices: ['Tous les membres vivent exactement pareil', 'Un peuple a une histoire et des pratiques diverses', 'Une seule ville représente tout le monde'], answer: 'Un peuple a une histoire et des pratiques diverses' },
  { title: 'Les mots et la langue', theme: 'Langue et transmission', objective: 'Comprendre que la langue se transmet et peut avoir des variantes.', discovery: `La langue associée à ce parcours est ${language}. Les prononciations et expressions peuvent varier selon les localités et les familles : les mots doivent être confirmés avec des locuteurs compétents avant d’être enseignés.`, activity: 'Avec un parent ou un locuteur, apprends une salutation, fais-la répéter à Gaston et note qui l’a vérifiée.', question: 'Qui peut confirmer la prononciation d’un mot local ?', choices: ['Un locuteur compétent de la communauté', 'Une traduction automatique seule', 'Une personne qui ne connaît pas la langue'], answer: 'Un locuteur compétent de la communauté' },
  { title: 'La famille et la mémoire', theme: 'Transmission orale', objective: 'Découvrir comment les souvenirs se transmettent entre générations.', discovery: `Les récits familiaux, les noms de lieux et les souvenirs des aînés sont des pistes précieuses pour documenter ${name}. Un témoignage est une source à dater et à attribuer, pas une vérité générale sur toutes les familles.`, activity: 'Interroge un adulte avec son accord : « Quel souvenir de ton enfance aimerais-tu transmettre ? »', question: 'Comment présenter un témoignage ?', choices: ['Comme le vécu d’une personne identifiée', 'Comme une règle valable pour tous', 'Sans préciser d’où il vient'], answer: 'Comme le vécu d’une personne identifiée' },
  { title: 'Les arts et les savoir-faire', theme: 'Patrimoine matériel', objective: 'Observer les objets, les matières et les gestes artisanaux.', discovery: `Ce parcours propose une enquête autour de ${craft}. Les techniques, les significations et les personnes qui les pratiquent doivent être documentées localement avant de devenir une leçon définitive.`, activity: 'Dessine un objet ou un savoir-faire de ta famille. Ajoute le nom de l’artisan ou de la personne qui t’a expliqué son usage.', question: 'Que faut-il faire avant d’expliquer la signification d’un objet ?', choices: ['Vérifier auprès de personnes et de sources fiables', 'Inventer une légende', 'Supposer que le sens est identique partout'], answer: 'Vérifier auprès de personnes et de sources fiables' },
  { title: 'Les sons, musiques et danses', theme: 'Patrimoine vivant', objective: 'Écouter et décrire sans réduire une culture à un seul rythme.', discovery: `La piste musicale de cette étape est ${music}. Les usages, noms d’instruments, contextes de représentation et éventuelles règles communautaires doivent être confirmés auprès de praticiens.`, activity: 'Écoute un extrait autorisé avec un adulte. Décris le rythme, les sons et ce que tu ressens sans prétendre que tous les membres de la communauté dansent de la même façon.', question: 'Pour documenter une musique traditionnelle, que faut-il préciser ?', choices: ['Son contexte et la source qui l’explique', 'Seulement le nom supposé', 'Une généralisation sur toute la communauté'], answer: 'Son contexte et la source qui l’explique' },
  { title: 'Histoire et lieux de mémoire', theme: 'Repères historiques', objective: 'Distinguer les faits historiques, les récits et les hypothèses.', discovery: `Cette journée ouvre une enquête sur ${historyFocus}. Les dates, les événements et les personnages seront ajoutés uniquement lorsqu’ils sont corroborés par des documents historiques ou des témoignages attribués.`, activity: 'Choisis un lieu de mémoire lié à cette histoire. Avec un adulte, cherche une deuxième source indépendante qui confirme les informations.', question: 'Comment vérifier une information historique ?', choices: ['La comparer à plusieurs sources fiables', 'La répéter parce qu’elle est populaire', 'La publier sans vérifier'], answer: 'La comparer à plusieurs sources fiables' },
  { title: 'Je révise et je raconte', theme: 'Révision et partage', objective: 'Relier les découvertes et expliquer ce qui reste à vérifier.', discovery: `Tu as exploré ${name}, sa région, la langue, la mémoire familiale, les arts, les musiques et les repères historiques. Une bonne découverte culturelle distingue toujours les faits documentés des éléments encore à confirmer.`, activity: 'Prépare une mini-présentation de trois choses apprises et d’une question que tu aimerais poser à un locuteur, un artisan ou un historien.', question: 'Que doit faire Ivoire Kids avec une information culturelle non vérifiée ?', choices: ['La signaler comme à vérifier', 'La présenter comme un fait certain', 'La transformer en tradition inventée'], answer: 'La signaler comme à vérifier' },
];
const extraTopics: [string, string, string, string][] = [
  ['Les noms des lieux', 'Géographie locale', 'Repérer des lieux et comprendre pourquoi les cartes doivent être contextualisées.', 'Sur une carte, retrouve un lieu cité dans la découverte et demande à un adulte ce qu’il en sait.'],
  ['Les tissus et les métiers à tisser', 'Artisanat textile', 'Observer les matières, les gestes et les différences entre techniques textiles.', 'Dessine les étapes du tissage après avoir regardé une démonstration ou une image autorisée.'],
  ['Les motifs et leurs significations', 'Arts visuels', 'Comprendre qu’un motif peut avoir un sens précis dans un contexte donné.', 'Observe un motif et note les questions à poser à un artisan avant d’en expliquer le sens.'],
  ['Les objets et les gestes', 'Savoir-faire', 'Relier un objet à la personne qui le fabrique et à son usage documenté.', 'Dessine un objet et indique qui t’a expliqué son usage.'],
  ['Les sons et les instruments', 'Patrimoine vivant', 'Écouter et décrire sans attribuer un instrument à tout un peuple sans preuve.', 'Écoute un extrait autorisé avec un adulte et décris trois sons.'],
  ['Les récits de famille', 'Mémoire orale', 'Distinguer un témoignage personnel d’une histoire valable pour toute une communauté.', 'Demande à un proche un souvenir qu’il accepte de partager et note son nom avec son accord.'],
  ['Les mots de la langue', 'Langue et transmission', 'Découvrir la diversité des langues et des variantes locales.', 'Demande à un locuteur compétent de confirmer un mot et sa prononciation.'],
  ['Les paysages du territoire', 'Environnement', 'Relier les lieux de vie aux paysages sans enfermer les habitants dans un seul mode de vie.', 'Repère une rivière, une lagune, une forêt ou une savane sur une carte.'],
  ['Les plantes et les savoirs locaux', 'Nature', 'Comprendre que les connaissances sur les plantes ont des usages et des limites.', 'Dessine une plante et demande son nom à une personne qui la connaît.'],
  ['Les aliments et les cuisines', 'Alimentation', 'Découvrir des pratiques culinaires familiales sans prétendre qu’un plat est partagé par tous.', 'Raconte une recette familiale avec l’accord de la personne qui te l’a transmise.'],
  ['Les jeux et les apprentissages', 'Enfance', 'Observer comment les jeux transmettent des règles, des mots et des savoir-faire.', 'Apprends un jeu à un adulte ou à un camarade et explique ses règles.'],
  ['Les marchés et les échanges', 'Histoire et économie', 'Comprendre que les échanges relient les communautés et les régions.', 'Repère trois produits sur un marché et demande d’où ils viennent.'],
  ['Les maisons et les matériaux', 'Architecture', 'Observer les constructions en tenant compte du climat, des matériaux et des époques.', 'Dessine une maison observée et identifie ses matériaux avec un adulte.'],
  ['Les fêtes et les rencontres', 'Vie collective', 'Étudier une célébration à partir de sources et de personnes qui la connaissent.', 'Demande quelles fêtes sont importantes dans ta famille et pourquoi.'],
  ['Les chants et les paroles', 'Expression orale', 'Comprendre que les chants ont des contextes, des auteurs et parfois des règles de partage.', 'Écoute un chant autorisé et demande qui peut expliquer son contexte.'],
  ['Les proverbes et les conseils', 'Sagesse orale', 'Interpréter un proverbe avec la personne qui le transmet.', 'Note un proverbe avec permission et demande un exemple de son usage.'],
  ['Les personnes qui transmettent', 'Transmission', 'Reconnaître le rôle des locuteurs, artisans, artistes, familles et chercheurs.', 'Choisis une personne ressource et prépare deux questions respectueuses.'],
  ['Les mots qui changent selon les lieux', 'Diversité linguistique', 'Comprendre qu’une langue peut avoir des variétés et des prononciations différentes.', 'Compare deux prononciations confirmées par des locuteurs de localités différentes.'],
  ['Lire une carte et une source', 'Esprit critique', 'Vérifier l’origine, la date et l’auteur d’une information.', 'Compare une carte et un texte ; relève une information commune et une différence.'],
  ['Préparer une exposition', 'Création', 'Présenter une découverte avec sa provenance et ses limites.', 'Crée une petite affiche avec un dessin, une légende et le nom de ta source.'],
  ['Partager sans généraliser', 'Respect et bilan', 'Présenter ce qui est documenté et signaler ce qui reste à confirmer.', 'Présente trois faits sourcés et une question encore ouverte.'],
];

const PEOPLE_EVIDENCE: Record<string, { fact: string; source: { label: string; url: string } }[]> = {
  baoule: [
    { fact: 'Le pays baoulé s’est formé au fil d’une histoire de migrations et d’intégrations de populations ; il ne faut donc pas raconter une origine unique et simple.', source: { label: 'IRD – Géographie historique du pays baoulé', url: 'https://horizon.documentation.ird.fr/exl-doc/pleins_textes/pleins_textes_5/b_fdi_16-17/22668.pdf' } },
    { fact: 'Le tissage traditionnel du pagne en Côte d’Ivoire est inscrit par l’UNESCO depuis 2023 ; le dossier décrit notamment des pagnes tissés par des communautés baoulé.', source: { label: 'UNESCO – Savoir-faire traditionnels liés au tissage du pagne', url: 'https://ich.unesco.org/fr/RL/les-savoir-faire-traditionnels-lies-au-tissage-du-pagne-en-cote-d-ivoire-01949' } },
    { fact: 'Le Goli est présenté dans les ressources patrimoniales ivoiriennes parmi les masques et danses ; ses usages doivent être expliqués dans leur contexte local.', source: { label: 'Culture.ci – Masques et danses', url: 'https://culture.ci/patrimoine/masques-et-danses/' } },
    { fact: 'Les sources institutionnelles situent les Baoulé dans l’ensemble akan, notamment dans le Centre et autour de la région de Bouaké ; les limites culturelles ne sont pas des frontières fermées.', source: { label: 'Délégation ivoirienne auprès de l’UNESCO – Histoire', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' } },
    { fact: 'Le Baoulé figure parmi les principales langues locales apprises pendant l’enfance en Côte d’Ivoire, selon les résultats ESACI 2025 publiés par l’ANStat.', source: { label: 'ANStat – ESACI 2025, langues locales', url: 'https://www.anstat.ci/assets/publications/files/File_val_indicateur_20261130112139_55eb45450e5c1616.pdf' } },
    { fact: 'L’histoire du Centre ivoirien est marquée par des déplacements et des rencontres entre communautés ; les récits doivent être datés et comparés aux travaux historiques.', source: { label: 'Histoire.ci – Peuplements et organisations précoloniales', url: 'https://histoire.ci/prehistoire-peuplements-et-organisations-politiques-precoloniales/' } },
    { fact: 'Les pagnes, les arts et les fêtes ne sont pas identiques dans toutes les familles baoulé : les pratiques varient selon les localités, les artisans et les générations.', source: { label: 'Culture.ci – Peuples et langues', url: 'https://culture.ci/patrimoine/peuples-et-langues/' } },
    { fact: 'Culture.ci décrit l’adjoss comme une danse de réjouissance associée au pays baoulé ; il faut la distinguer du Goli et respecter les contextes où elle est pratiquée.', source: { label: 'Culture.ci – Rythmes des terroirs', url: 'https://culture.ci/patrimoine/rythmes-traditionnels/' } },
  ],
  senoufo: [
    { fact: 'Les Sénoufo sont situés dans le Nord ivoirien, notamment autour de Korhogo, dans l’ensemble gur selon les repères institutionnels.', source: { label: 'Délégation ivoirienne auprès de l’UNESCO – Histoire', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' } },
    { fact: 'Le dossier UNESCO sur le tissage du pagne décrit le travail du coton et la décoration de certaines toiles sénoufo avec des spatules et des peintures naturelles.', source: { label: 'UNESCO – Savoir-faire traditionnels liés au tissage du pagne', url: 'https://ich.unesco.org/fr/RL/les-savoir-faire-traditionnels-lies-au-tissage-du-pagne-en-cote-d-ivoire-01949' } },
    { fact: 'Des recherches consacrées à Fakaha, près de Korhogo, étudient les vêtements et toiles peints ainsi que leurs transformations.', source: { label: 'Revue-IRS – Vêtement à peinture de Fakaha', url: 'https://revue-irs.com/index.php/home/article/view/724' } },
    { fact: 'Le Poro est documenté comme une institution importante dans certaines communautés sénoufo ; son étude doit respecter les savoirs réservés et les personnes concernées.', source: { label: 'Senang – Portail du patrimoine sénoufo', url: 'https://senoufo.org/fr' } },
    { fact: 'Le Sénoufo figure parmi les principales langues locales apprises pendant l’enfance selon l’ANStat ; les variétés et les prononciations doivent être confirmées localement.', source: { label: 'ANStat – ESACI 2025, langues locales', url: 'https://www.anstat.ci/assets/publications/files/File_val_indicateur_20261130112139_55eb45450e5c1616.pdf' } },
    { fact: 'Les ressources patrimoniales ivoiriennes documentent les savoir-faire artisanaux et les toiles de Korhogo ; chaque objet doit être présenté avec son contexte et son artisanat.', source: { label: 'Culture.ci – Savoir-faire et artisanat', url: 'https://culture.ci/patrimoine/savoir-faire/' } },
    { fact: 'Le Nord ivoirien comprend plusieurs peuples et langues : « Sénoufo » ne désigne pas une culture uniforme ni une seule variété linguistique.', source: { label: 'Culture.ci – Peuples et langues', url: 'https://culture.ci/patrimoine/peuples-et-langues/' } },
    { fact: 'Culture.ci présente le boloye, associé aux Sénoufo de la région de Korhogo, comme une danse masquée accompagnée notamment de balafons et de tambours.', source: { label: 'Culture.ci – Rythmes des terroirs', url: 'https://culture.ci/patrimoine/rythmes-traditionnels/' } },
  ],
  bete: [
    { fact: 'Les sources historiques situent des communautés bété dans le triangle Daloa-Gagnoa-Soubré ; ces repères géographiques ne résument pas toutes les histoires familiales.', source: { label: 'Délégation ivoirienne auprès de l’UNESCO – Histoire', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' } },
    { fact: 'Les travaux de recherche distinguent des réalités linguistiques et sociales entre les régions de Daloa, Gagnoa et d’autres localités bété.', source: { label: 'IRD – Ethnicité et histoire chez les Bété', url: 'https://horizon.documentation.ird.fr/exl-doc/pleins_textes/divers18-06/00391.pdf' } },
    { fact: 'L’étude de Denise Paulme consacrée aux Bété de Daloa est une source ethnographique historique ; elle doit être lue en tenant compte de sa date et de son terrain.', source: { label: 'Persée – Denise Paulme, étude des Bété de Daloa', url: 'https://www.persee.fr/doc/jafr_0037-9166_1964_num_34_2_1473' } },
    { fact: 'Frédéric Bruly Bouabré a créé un système d’écriture pour la langue bété ; son travail montre que les langues ivoiriennes peuvent aussi être étudiées et écrites.', source: { label: 'Culture.ci – Peuples et langues', url: 'https://culture.ci/patrimoine/peuples-et-langues/' } },
    { fact: 'Le Bété appartient à l’ensemble krou dans les classifications ethnolinguistiques souvent utilisées pour présenter la diversité ivoirienne.', source: { label: 'Culture.ci – Peuples et langues', url: 'https://culture.ci/patrimoine/peuples-et-langues/' } },
    { fact: 'Les recherches sur le pays bété de Gagnoa apportent un éclairage géographique et historique situé ; elles ne doivent pas être généralisées à toutes les localités.', source: { label: 'Persée – Étude géographique du pays Bété de Gagnoa', url: 'https://www.persee.fr/doc/rgpso_0035-3221_1943_num_14_2_4509' } },
    { fact: 'Les langues bété possèdent des variétés locales : un mot entendu à Daloa ne doit pas être automatiquement présenté comme identique à celui de Gagnoa ou Soubré.', source: { label: 'IRD – Ethnicité et histoire chez les Bété', url: 'https://horizon.documentation.ird.fr/exl-doc/pleins_textes/divers18-06/00391.pdf' } },
    { fact: 'Culture.ci décrit le ziglibithy comme un rythme de danse bété lié à la région de Daloa, modernisé dans les années 1970 par Ernesto Djédjé.', source: { label: 'Culture.ci – Rythmes des terroirs', url: 'https://culture.ci/patrimoine/rythmes-traditionnels/' } },
  ],
  'malinke-dioula': [
    { fact: 'Les sources institutionnelles distinguent les Malinké et les Dioula dans l’ensemble mandé du Nord ; les deux noms ne sont pas des synonymes automatiques.', source: { label: 'Délégation ivoirienne auprès de l’UNESCO – Histoire', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' } },
    { fact: 'Le Dioula est utilisé comme langue véhiculaire dans de nombreuses situations d’échange, y compris au-delà des zones où il est langue familiale.', source: { label: 'Culture.ci – Peuples et langues', url: 'https://culture.ci/patrimoine/peuples-et-langues/' } },
    { fact: 'Une étude universitaire examine le peuplement malinké autour de Boundiali ; elle permet d’aborder les migrations à partir d’un lieu et d’une recherche précise.', source: { label: 'Université de Lomé – Peuplement malinké de Boundiali', url: 'https://www.ajol.info/index.php/jrsul/article/view/196643' } },
    { fact: 'L’UNESCO décrit des savoir-faire de tissage de pagnes pratiqués par des communautés malinké en Côte d’Ivoire.', source: { label: 'UNESCO – Savoir-faire traditionnels liés au tissage du pagne', url: 'https://ich.unesco.org/fr/RL/les-savoir-faire-traditionnels-lies-au-tissage-du-pagne-en-cote-d-ivoire-01949' } },
    { fact: 'Le Malinké et le Dioula appartiennent au domaine mandé du Nord dans les classifications courantes, mais leurs usages et identifications dépendent des contextes.', source: { label: 'Culture.ci – Peuples et langues', url: 'https://culture.ci/patrimoine/peuples-et-langues/' } },
    { fact: 'Les réseaux commerciaux et les mobilités ont contribué à diffuser le Dioula comme langue de communication ; cela ne signifie pas que tous les locuteurs ont la même identité.', source: { label: 'Histoire.ci – Peuplements et organisations précoloniales', url: 'https://histoire.ci/prehistoire-peuplements-et-organisations-politiques-precoloniales/' } },
    { fact: 'L’ANStat distingue les langues Dioula et Malinké dans ses résultats sur les langues apprises pendant l’enfance, ce qui rappelle qu’il faut les nommer avec précision.', source: { label: 'ANStat – ESACI 2025, langues locales', url: 'https://www.anstat.ci/assets/publications/files/File_val_indicateur_20261130112139_55eb45450e5c1616.pdf' } },
    { fact: 'Culture.ci mentionne le kurubi parmi les rythmes associés aux communautés malinké et dioula, notamment à Odienné, Kong et Bondoukou, dans le contexte des dernières nuits du Ramadan.', source: { label: 'Culture.ci – Rythmes des terroirs', url: 'https://culture.ci/patrimoine/rythmes-traditionnels/' } },
  ],
  dan: [
    { fact: 'Les Dan, également appelés Yacouba dans plusieurs sources, sont situés dans l’Ouest montagneux, notamment autour de Man.', source: { label: 'Délégation ivoirienne auprès de l’UNESCO – Histoire', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' } },
    { fact: 'Les Dan sont classés parmi les Mandé du Sud ; cette classification linguistique ne signifie pas que toutes les communautés dan ont les mêmes pratiques.', source: { label: 'Culture.ci – Peuples et langues', url: 'https://culture.ci/patrimoine/peuples-et-langues/' } },
    { fact: 'Les ressources patrimoniales ivoiriennes décrivent des masques et danses dan ; leurs rôles sont liés à des contextes précis et doivent être expliqués par des personnes compétentes.', source: { label: 'Culture.ci – Masques et danses', url: 'https://culture.ci/patrimoine/masques-et-danses/' } },
    { fact: 'L’ANStat recense le Yacouba/Dan parmi les langues locales apprises pendant l’enfance ; les noms et variétés doivent être confirmés avec les locuteurs.', source: { label: 'ANStat – ESACI 2025, langues locales', url: 'https://www.anstat.ci/assets/publications/files/File_val_indicateur_20261130112139_55eb45450e5c1616.pdf' } },
    { fact: 'Les paysages de l’Ouest comprennent des zones montagneuses et forestières ; il faut distinguer les descriptions géographiques des stéréotypes sur les habitants.', source: { label: 'Délégation ivoirienne auprès de l’UNESCO – Histoire', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' } },
    { fact: 'Les masques ne sont pas de simples objets décoratifs : les sources patrimoniales les présentent dans des pratiques sociales et artistiques situées.', source: { label: 'Culture.ci – Masques et danses', url: 'https://culture.ci/patrimoine/masques-et-danses/' } },
    { fact: 'Les communautés dan vivent dans un espace de rencontres avec d’autres peuples de l’Ouest ; une carte doit montrer les voisinages sans effacer les identités locales.', source: { label: 'Histoire.ci – Peuplements et organisations précoloniales', url: 'https://histoire.ci/prehistoire-peuplements-et-organisations-politiques-precoloniales/' } },
    { fact: 'Les ressources patrimoniales décrivent plusieurs masques dan et leurs rôles propres ; ces pratiques ne doivent pas être réduites à un seul masque ou à une seule cérémonie.', source: { label: 'Culture.ci – Masques et danses', url: 'https://culture.ci/patrimoine/masques-et-danses/' } },
  ],
  ebrie: [
    { fact: 'Les Atchan/Tchaman, souvent appelés Ébrié dans des sources extérieures, vivent dans la région lagunaire autour d’Abidjan ; le nom employé doit être expliqué.', source: { label: 'EthniAfrica – Noms et références sur les Atchan/Tchaman', url: 'https://ethniafrica.com/fr/atlas/peuples/PPL_EBRIE' } },
    { fact: 'Une étude universitaire décrit l’organisation des générations et classes d’âge chez les Tchaman ; ses résultats doivent être rapportés avec leur contexte et leur date.', source: { label: 'Étude universitaire – Organisation des générations Tchaman', url: 'https://escholarship.org/content/qt5xq9m6nm/qt5xq9m6nm.pdf' } },
    { fact: 'La région lagunaire est un espace de circulation, de pêche et d’échanges ; les pratiques doivent être documentées village par village.', source: { label: 'Délégation ivoirienne auprès de l’UNESCO – Histoire', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' } },
    { fact: 'Les sources utilisent plusieurs appellations — Atchan, Tchaman, Kyaman et Ébrié — dont l’histoire et les usages ne sont pas toujours identiques.', source: { label: 'EthniAfrica – Noms et références sur les Atchan/Tchaman', url: 'https://ethniafrica.com/fr/atlas/peuples/PPL_EBRIE' } },
    { fact: 'Les peuples lagunaires sont souvent classés dans l’ensemble akan, mais les communautés de la lagune ont leurs histoires et leurs langues propres.', source: { label: 'Culture.ci – Peuples et langues', url: 'https://culture.ci/patrimoine/peuples-et-langues/' } },
    { fact: 'Les systèmes de générations et de classes d’âge constituent un sujet d’étude documenté chez les Tchaman ; il ne faut pas confondre ce système avec celui de tous les peuples ivoiriens.', source: { label: 'Étude universitaire – Organisation des générations Tchaman', url: 'https://escholarship.org/content/qt5xq9m6nm/qt5xq9m6nm.pdf' } },
    { fact: 'Abidjan et les villages lagunaires sont liés par des transformations urbaines et des mobilités ; les témoignages des habitants complètent les cartes et les études.', source: { label: 'Culture.ci – Peuples et langues', url: 'https://culture.ci/patrimoine/peuples-et-langues/' } },
    { fact: 'Culture.ci cite le sidiki parmi les rythmes liés aux fêtes de génération chez les Ébrié et les Akyé ; ce repère concerne des contextes lagunaires précis.', source: { label: 'Culture.ci – Rythmes des terroirs', url: 'https://culture.ci/patrimoine/rythmes-traditionnels/' } },
  ],
  we: [
    { fact: 'Les sources institutionnelles situent les Wê, avec les Guéré et Wobé, dans l’Ouest ivoirien autour de Guiglo et Man.', source: { label: 'Délégation ivoirienne auprès de l’UNESCO – Histoire', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' } },
    { fact: 'Une étude de l’IRD montre que les appellations Guéré et Wobé ont une histoire complexe ; le terme Wê doit être présenté avec prudence et contexte.', source: { label: 'IRD – Mise en place des populations Guéré et Wobé', url: 'https://horizon.documentation.ird.fr/exl-doc/pleins_textes/pleins_textes_4/sci_hum/01552.pdf' } },
    { fact: 'Les Wê sont généralement rattachés à l’ensemble krou dans les présentations ethnolinguistiques de la Côte d’Ivoire.', source: { label: 'Culture.ci – Peuples et langues', url: 'https://culture.ci/patrimoine/peuples-et-langues/' } },
    { fact: 'Les termes Guéré, Wobé et Wê ne doivent pas être utilisés comme s’ils avaient toujours eu le même sens dans toutes les périodes et localités.', source: { label: 'IRD – Mise en place des populations Guéré et Wobé', url: 'https://horizon.documentation.ird.fr/exl-doc/pleins_textes/pleins_textes_4/sci_hum/01552.pdf' } },
    { fact: 'Les ressources patrimoniales ivoiriennes documentent les masques et danses dans plusieurs communautés ; pour les Wê, les usages doivent être confirmés localement.', source: { label: 'Culture.ci – Masques et danses', url: 'https://culture.ci/patrimoine/masques-et-danses/' } },
    { fact: 'L’Ouest forestier est un espace de diversité et de voisinage entre plusieurs peuples ; les cartes doivent montrer cette pluralité.', source: { label: 'Histoire.ci – Peuplements et organisations précoloniales', url: 'https://histoire.ci/prehistoire-peuplements-et-organisations-politiques-precoloniales/' } },
    { fact: 'Les histoires locales des communautés wê ne peuvent pas être réduites à une seule chronologie : les recherches et les traditions orales doivent être comparées.', source: { label: 'IRD – Mise en place des populations Guéré et Wobé', url: 'https://horizon.documentation.ird.fr/exl-doc/pleins_textes/pleins_textes_4/sci_hum/01552.pdf' } },
    { fact: 'Culture.ci présente le tématé comme une danse associée aux communautés Wê, notamment Guéré et Wobé ; ses significations doivent être replacées dans les contextes locaux.', source: { label: 'Culture.ci – Rythmes des terroirs', url: 'https://culture.ci/patrimoine/rythmes-traditionnels/' } },
  ],
  koulango: [
    { fact: 'Les Koulango sont situés dans le Nord-Est ivoirien, notamment dans la région de Bouna, selon les repères institutionnels.', source: { label: 'Délégation ivoirienne auprès de l’UNESCO – Histoire', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' } },
    { fact: 'Une monographie du District du Zanzan documente l’histoire et les communautés de la région de Bouna, dont les Koulango.', source: { label: 'District du Zanzan – Monographie régionale', url: 'https://geo.mab-ci.com/sigadt/etudes_mono/2015/PEMEDCI_ZANZAN_1.%20Rapport%20de%20monographie_VDEF.pdf' } },
    { fact: 'Le dossier UNESCO sur le tissage du pagne cite les communautés koulango parmi celles qui pratiquent des savoir-faire traditionnels de tissage.', source: { label: 'UNESCO – Savoir-faire traditionnels liés au tissage du pagne', url: 'https://ich.unesco.org/fr/RL/les-savoir-faire-traditionnels-lies-au-tissage-du-pagne-en-cote-d-ivoire-01949' } },
    { fact: 'Les Koulango sont souvent classés dans l’ensemble gur ou voltaïque, aux côtés d’autres peuples du Nord et du Nord-Est.', source: { label: 'Culture.ci – Peuples et langues', url: 'https://culture.ci/patrimoine/peuples-et-langues/' } },
    { fact: 'L’histoire de Bouna comprend des relations entre plusieurs communautés et des organisations politiques locales ; la monographie régionale permet de travailler sur ces contacts.', source: { label: 'District du Zanzan – Monographie régionale', url: 'https://geo.mab-ci.com/sigadt/etudes_mono/2015/PEMEDCI_ZANZAN_1.%20Rapport%20de%20monographie_VDEF.pdf' } },
    { fact: 'Les pratiques textiles varient d’une communauté à l’autre : l’UNESCO décrit des techniques et des matières spécifiques plutôt qu’un pagne unique pour tout le pays.', source: { label: 'UNESCO – Savoir-faire traditionnels liés au tissage du pagne', url: 'https://ich.unesco.org/fr/RL/les-savoir-faire-traditionnels-lies-au-tissage-du-pagne-en-cote-d-ivoire-01949' } },
    { fact: 'Le Nord-Est ivoirien est un espace de diversité où vivent notamment Koulango, Lobi et d’autres communautés ; une carte doit rendre visibles ces voisinages.', source: { label: 'Délégation ivoirienne auprès de l’UNESCO – Histoire', url: 'https://unesco.diplomatie.gouv.ci/histoire.php' } },
    { fact: 'Culture.ci mentionne le yagba parmi les rythmes de réjouissance et de célébration agricole associés aux communautés Koulango et Lobi du Nord-Est.', source: { label: 'Culture.ci – Rythmes des terroirs', url: 'https://culture.ci/patrimoine/rythmes-traditionnels/' } },
  ],
};

const groupEvidence = PEOPLE_EVIDENCE[id] || [{ fact: `Les informations propres à ${name} doivent être documentées avant publication ; aucune donnée d’un autre peuple ne sera réutilisée.`, source: { label: 'Présidence de la République – Notre patrimoine', url: 'https://www.presidence.ci/la-cote-divoire/notre-patrimoine-2/' } }];
const extraDays = extraTopics.map(([title, theme, objective, activity], index) => {
  const item = groupEvidence[index % groupEvidence.length];
  return {
    title, theme, objective,
    discovery: item.fact + ' Cette information décrit un repère documenté, pas une règle valable pour toutes les familles. Compare-la avec une autre source ou avec un témoignage local attribué.',
    activity,
    question: 'Que nous apprend cette source ?',
    choices: ['Un repère documenté à replacer dans son contexte', 'Une règle identique pour toutes les familles', 'Une information à répéter sans vérifier'],
    answer: 'Un repère documenté à replacer dans son contexte',
    source: item.source,
  };
});
return [...baseDays, ...extraDays];
};

export const PEOPLE_LEARNING_PATHS: Record<string, PeoplePathDay[]> = {
  baoule: sharedDays('baoule', 'Peuple Baoulé', 'Centre de la Côte d’Ivoire, notamment autour de Bouaké et Yamoussoukro', 'Akan', 'baoulé', 'tissage et pagnes', 'musiques et danses communautaires', 'les migrations et les formations historiques des communautés baoulé', 'Une étude publiée dans le Journal des Africanistes décrit la formation progressive du pays baoulé au XVIIIe siècle et souligne la diversité des populations intégrées.'),
  senoufo: sharedDays('senoufo', 'Peuple Sénoufo', 'Nord de la Côte d’Ivoire, notamment autour de Korhogo et Boundiali', 'Gur', 'sénoufo, dont le cebaara selon les localités', 'toiles, sculpture et artisanat', 'balafon et pratiques musicales locales', 'les sociétés, les territoires et les transformations historiques du Nord', 'Des recherches récentes documentent le vêtement peint de Fakaha, près de Korhogo, et ses transformations dans le temps.'),
  bete: sharedDays('bete', 'Peuple Bété', 'Centre-Ouest, notamment autour de Gagnoa, Daloa et Soubré', 'Krou', 'bété (avec des variétés locales)', 'artisanat, objets et pratiques locales', 'tambours, chants et danses selon les localités', 'les communautés bété et l’histoire du Centre-Ouest', 'Les travaux de l’IRD et de Denise Paulme rappellent que les réalités linguistiques et sociales peuvent différer entre Daloa, Gagnoa et Soubré : il ne faut pas présenter les Bété comme un ensemble uniforme.'),
  'malinke-dioula': sharedDays('malinke-dioula', 'Communautés Malinké et Dioula', 'Nord-Ouest et plusieurs centres urbains et commerciaux du pays', 'Mandé du Nord', 'malinké et dioula (à distinguer selon le contexte)', 'artisanat et architecture historique', 'traditions orales et musiques mandingues', 'les réseaux d’échanges, les villes et les histoires locales malinké et dioula', 'La Présidence distingue des implantations malinké autour d’Odienné et des réseaux dioula liés historiquement au commerce ; les deux termes ne doivent pas être utilisés comme synonymes automatiques.'),
  dan: sharedDays('dan', 'Peuple Dan (Yacouba)', 'Ouest montagneux, notamment autour de Man et Danané', 'Mandé du Sud', 'dan', 'ponts de lianes et savoir-faire locaux', 'masques, échassiers et musiques selon les contextes', 'les communautés dan et les histoires des régions montagneuses', 'La Délégation ivoirienne auprès de l’UNESCO situe les Dan/Yacouba dans le Mandé du Sud ; des ressources patrimoniales décrivent plusieurs rôles de masques dan, dans leurs contextes propres.'),
  ebrie: sharedDays('ebrie', 'Peuple Ébrié / Atchan (Tchaman)', 'Région lagunaire autour d’Abidjan et de Bingerville', 'Akan lagunaire', 'atchan / tchaman (variétés à documenter)', 'pirogues, pêche et savoir-faire lagunaires', 'Fatchué et expressions culturelles locales', 'les villages lagunaires et leur histoire', 'Une étude universitaire consacrée aux Tchaman décrit une organisation sociale en générations et classes d’âge ; les détails varient selon les villages et doivent être contextualisés.'),
  we: sharedDays('we', 'Peuples Wê (Guéré et Wobé)', 'Ouest et Centre-Ouest, notamment autour de Guiglo, Duékoué et Bangolo', 'Krou', 'wê, avec des variétés à distinguer', 'masques et artisanats locaux', 'Glaé et autres expressions musicales à documenter', 'les communautés wê et les histoires du Grand Ouest', 'Une étude de l’IRD montre que les appellations Guéré et Wobé ont une histoire complexe et rapporte le terme Wê dans des traditions orales : les noms doivent être expliqués avec précision.'),
  koulango: sharedDays('koulango', 'Peuple Koulango', 'Nord-Est, notamment autour de Bouna et Bondoukou', 'Gur', 'koulango', 'poterie, objets et savoir-faire locaux', 'chants et musiques des communautés koulango', 'le royaume de Bouna et les histoires du Nord-Est', 'La monographie du District du Zanzan décrit la place historique des Koulango dans la région de Bouna et les interactions avec d’autres communautés du Nord-Est.'),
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
  PEOPLE_LEARNING_PATHS[peuple.id] || sharedDays(peuple.id, peuple.name, peuple.region, peuple.family, peuple.language, peuple.craft, peuple.music, 'les histoires locales à documenter', 'Les informations de cette fiche doivent être recherchées et validées avec des sources fiables.');
