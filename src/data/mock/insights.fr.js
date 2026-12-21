/**
 * MOCK DATA — French versions of the sample articles, keyed by slug.
 * Same rules as insights.js: sample content only, to be reviewed before publishing.
 * Fields given here replace the English ones; anything omitted falls back to English.
 */
const author = { name: '[Nom de l’auteur]', role: '[Poste, Vyomaris]' }

export const insightsFr = {
  'sred-is-not-a-grant': {
    title: 'La RS&DE n’est pas une subvention : pourquoi la distinction compte',
    excerpt: 'Les incitatifs fiscaux et les subventions fonctionnent très différemment, du moment où l’on présente une demande à leur influence mutuelle. Voici une comparaison en langage clair.',
    author,
    body: [
      { type: 'p', text: 'L’un des malentendus les plus courants est de croire que la RS&DE est une subvention gouvernementale. Ce n’est pas le cas. Le programme de la recherche scientifique et du développement expérimental (RS&DE) est un incitatif fiscal fédéral administré par l’Agence du revenu du Canada. Cette différence influe sur presque tous les aspects de votre démarche.' },
      { type: 'h2', text: 'Le fonctionnement de la RS&DE' },
      { type: 'p', text: 'La RS&DE se réclame dans votre déclaration de revenus, pour des travaux déjà réalisés. Si les travaux et les dépenses connexes sont admissibles, vous pourriez obtenir des crédits d’impôt à l’investissement, qui peuvent réduire l’impôt à payer et, pour certains demandeurs, être remboursables. Il n’y a pas de concours pour une enveloppe fixe : l’admissibilité est déterminée par les règles.' },
      { type: 'h2', text: 'Le fonctionnement des subventions' },
      { type: 'p', text: 'On présente généralement une demande de subvention ou de contribution avant ou pendant un projet. Ces programmes sont souvent concurrentiels, discrétionnaires et assortis de périodes de dépôt; les demandeurs retenus signent habituellement une entente comportant des obligations de reddition de comptes.' },
      { type: 'blockquote', text: 'La RS&DE récompense les travaux admissibles que vous avez réalisés. Les subventions financent les travaux que vous proposez de réaliser.' },
      { type: 'h2', text: 'Pourquoi c’est important si vous utilisez les deux' },
      { type: 'ul', items: ['L’aide gouvernementale, y compris de nombreuses subventions, peut réduire les dépenses admissibles à la RS&DE.', 'Le moment diffère : une demande de subvention regarde vers l’avenir, une demande de RS&DE vers le passé.', 'Les attentes en matière de documentation diffèrent, mais de bons dossiers de projet servent dans les deux cas.'] },
      { type: 'p', text: 'Planifier les deux ensemble, plutôt que séparément, vous évite les mauvaises surprises. Vérifiez toujours les règles en vigueur auprès de l’autorité compétente ou d’un conseiller qualifié.' },
    ],
  },
  'documenting-rd-in-agile-teams': {
    title: 'Documenter la R-D au sein d’équipes logicielles agiles',
    excerpt: 'Les sprints, les billets et les demandes de fusion contiennent déjà une bonne partie des preuves dont une demande de RS&DE a besoin. L’astuce consiste à consigner l’incertitude au moment où elle survient.',
    author,
    body: [
      { type: 'p', text: 'Les équipes logicielles produisent une trace remarquable de preuves : billets, branches, notes de conception, bancs d’essai et analyses post-mortem. Ce qui manque souvent, c’est le fil qui relie ces preuves à une incertitude technologique et à une investigation systématique.' },
      { type: 'h2', text: 'Consigner l’incertitude, pas seulement la tâche' },
      { type: 'p', text: 'Un billet intitulé « implanter une couche de cache » décrit une tâche. Une note qui explique pourquoi les approches courantes devaient échouer compte tenu de vos contraintes, et ce que vous avez essayé, décrit une investigation.' },
      { type: 'ul', items: ['Étiquetez les travaux qui comportent de véritables inconnues techniques.', 'Consignez les hypothèses et les expériences utilisées pour les vérifier.', 'Conservez les résultats, y compris les échecs : ce sont aussi des preuves.', 'Rattachez les relevés de temps à ces projets.'] },
      { type: 'p', text: 'De petites habitudes constantes tout au long de l’année sont bien plus simples que de reconstituer l’histoire des mois plus tard.' },
    ],
  },
  'preparing-a-funding-ready-roadmap': {
    title: 'Préparer une feuille de route produit prête pour le financement',
    excerpt: 'Les évaluateurs recherchent la clarté : le problème, l’innovation, le plan et l’équipe. Une feuille de route bien structurée répond aux quatre.',
    author,
    body: [
      { type: 'p', text: 'De nombreuses demandes de financement posent des questions semblables en des termes différents. Une feuille de route préparée en fonction de ces questions rend chaque demande plus rapide et plus cohérente.' },
      { type: 'h2', text: 'Quatre éléments à clarifier' },
      { type: 'ul', items: ['Le problème et les personnes qui le vivent.', 'Ce qui est nouveau ou innovant dans votre approche.', 'Les jalons, le budget et les ressources.', 'La capacité de l’équipe à livrer.'] },
      { type: 'p', text: 'Les critères et les périodes de dépôt des programmes changent souvent; consultez toujours les lignes directrices en vigueur avant de présenter une demande.' },
    ],
  },
  'automation-before-ai': {
    title: 'L’automatisation avant l’IA : corriger d’abord le flux de travail',
    excerpt: 'Beaucoup d’organisations se tournent vers l’IA alors que leur véritable goulot d’étranglement est un processus manuel et fragmenté. Commencez par le flux de travail.',
    author,
    body: [
      { type: 'p', text: 'Les outils intelligents donnent leurs meilleurs résultats sur des données propres et des processus bien compris. Lorsque les flux de travail sont manuels et les données dispersées, l’automatisation et l’intégration classiques procurent habituellement les premiers gains, et les plus importants.' },
      { type: 'h2', text: 'Une séquence concrète' },
      { type: 'ul', items: ['Cartographier le flux de travail actuel et ses transferts.', 'Éliminer la double saisie grâce à l’intégration.', 'Automatiser les étapes fondées sur des règles.', 'Évaluer ensuite où l’IA apporte une valeur mesurable.'] },
    ],
  },
  'grant-loan-or-equity': {
    title: 'Subvention, prêt ou capitaux propres : un cadre de décision pour les entreprises en croissance',
    excerpt: 'Chaque type de financement demande quelque chose de différent en retour. Un cadre simple pour choisir celui qui convient à votre décision.',
    author,
    body: [
      { type: 'p', text: 'Le financement est rarement sans conditions. Les subventions comportent des règles d’admissibilité et des rapports, les prêts un remboursement, et les capitaux propres un partage de la propriété. Le bon choix dépend de l’usage des fonds et du moment où vous en avez besoin.' },
      { type: 'h2', text: 'Questions à se poser' },
      { type: 'ul', items: ['Le projet correspond-il à ce qu’un programme public vise à soutenir?', 'L’entreprise pourrait-elle rembourser un prêt si la croissance était plus lente que prévu?', 'Quelle part de propriété et de contrôle êtes-vous prêt à partager?', 'Quand les fonds doivent-ils arriver, et quand chaque option pourrait-elle réellement être versée?'] },
    ],
  },
  'what-cra-means-by-technological-uncertainty': {
    title: 'Ce que signifie concrètement « incertitude technologique »',
    excerpt: 'L’incertitude est au cœur de l’admissibilité à la RS&DE. Voici comment l’aborder — et ce qu’elle n’est pas.',
    author,
    body: [
      { type: 'p', text: 'Au sens de la RS&DE, il y a généralement incertitude technologique lorsqu’on ne sait pas si un objectif peut être atteint, ou comment, à partir de la technologie ou de la base de connaissances généralement accessibles.' },
      { type: 'h2', text: 'Ce qu’elle n’est pas' },
      { type: 'ul', items: ['Une incertitude liée au coût, à l’échéancier ou à la demande du marché.', 'Une difficulté qu’un praticien compétent pourrait résoudre selon les pratiques courantes.', 'L’apprentissage d’une technologie nouvelle pour votre équipe, mais bien maîtrisée ailleurs.'] },
      { type: 'p', text: 'Consultez les lignes directrices actuelles de l’ARC pour les définitions faisant autorité.' },
    ],
  },
}
