// Chaque groupe contient 4 niveaux successifs, du plus simple au plus subtil.
// Format : mot commun / imposteur / indice de Mister White
const lists = {
"Quotidien":`Lit/Canapé/Oreiller;Stylo/Pinceau/Encre;Savon/Dentifrice/Mousse;Porte/Fenêtre/Clé
Montre/Réveil/Aiguille;Lampe/Bougie/Abat-jour;Chaise/Tabouret/Dossier;Sac/Valise/Bretelle
Four/Micro-ondes/Grille;Balai/Aspirateur/Manche;Cahier/Carnet/Page;Rideau/Store/Tringle
Tasse/Mug/Anse;Douche/Bain/Pommeau;Couette/Couverture/Housse;Classeur/Dossier/Anneaux`,
"Football":`Ballon/Maillot/Cuir;Stade/Gymnase/Tribune;But/Corner/Filet;Arbitre/Gardien/Sifflet
Penalty/Coup franc/Surface;Défenseur/Attaquant/Tacle;Entraîneur/Capitaine/Banc;Supporter/Remplaçant/Écharpe
Carton jaune/Carton rouge/Avertissement;Hors-jeu/Faute/Drapeau;Touche/Corner/Mains;Dribble/Feinte/Crochet
Lucarne/Poteau/Angle;Passe décisive/Centre/Finition;Prolongations/Temps additionnel/Fatigue;Volée/Demi-volée/Reprise`,
"Cuisine":`Pizza/Burger/Mozzarella;Pomme/Banane/Pépin;Chocolat/Bonbon/Cacao;Frites/Pâtes/Huile
Crêpe/Gaufre/Poêle;Sushi/Maki/Riz;Croissant/Brioche/Beurre;Soupe/Salade/Louche
Spaghetti/Tagliatelles/Fourchette;Tacos/Burrito/Galette;Miel/Sirop/Ruche;Café/Thé/Grain
Coca-Cola/Pepsi/Canette;Mayonnaise/Aïoli/Œuf;Lime/Citron jaune/Zeste;Sorbet/Glace/Fruit`,
"Jeux vidéo":`Manette/Clavier/Joystick;Console/Ordinateur/Salon;Course/Combat/Chrono;Écran/Casque/Pixel
Minecraft/Terraria/Cube;Rocket League/FC/Boost;Fortnite/Apex/Construction;Mario/Sonic/Plombier
Boss/Mini-boss/Barre de vie;Guilde/Équipe/Emblème;Quête/Mission/Récompense;Skin/Armure/Apparence
Lag/Chute de FPS/Réseau;Clavier mécanique/Clavier à membrane/Switch;Sauvegarde/Checkpoint/Progression;Lobby/Salon privé/Attente`,
"Cinéma et séries":`Cinéma/Théâtre/Pop-corn;Film/Série/Générique;Caméra/Micro/Objectif;Acteur/Réalisateur/Costume
Comédie/Parodie/Rire;Horreur/Thriller/Cri;Cascade/Bagarre/Doublure;Scénario/Roman/Dialogue
Épisode/Chapitre/Saison;Bande-annonce/Publicité/Extrait;Sous-titres/Doublage/Lecture;Décor/Plateau/Accessoire
Préquelle/Flashback/Origine;Remake/Reboot/Adaptation;Caméo/Figurant/Surprise;Documentaire/Reportage/Narration`,
"Animés":`Ninja/Pirate/Discrétion;Dragon/Démon/Écailles;Sabre/Arc/Lame;Titan/Géant/Mur
Chakra/Ki/Énergie;Manga/Animé/Tome;Sensei/Élève/Entraînement;Shuriken/Kunaï/Étoile
Tournoi/Examen/Finale;Clan/Guilde/Héritage;Transformation/Fusion/Métamorphose;Héros/Rival/Courage
Opening/Ending/Refrain;Arc/Saison/Intrigue;Filler/Hors-série/Pause;Pouvoir/Technique/Potentiel`,
"Voyages":`Plage/Montagne/Sable;Avion/Train/Turbulences;Paris/Tokyo/Tour;Désert/Jungle/Dune
Hôtel/Camping/Réception;Passeport/Billet/Tampon;Rome/Athènes/Colisée;Île/Presqu’île/Bateau
Londres/Manchester/Bus rouge;Madrid/Barcelone/Capitale;Valise/Sac à dos/Roulettes;Port/Marina/Quai
Berlin/Munich/Mur;Lisbonne/Porto/Tramway;Amsterdam/Venise/Vélo;Auberge/Chalet/Dortoir`,
"Animaux":`Chat/Chien/Moustache;Aigle/Requin/Serres;Serpent/Grenouille/Venin;Panda/Koala/Bambou
Lion/Tigre/Crinière;Cheval/Âne/Selle;Baleine/Dauphin/Jet;Poule/Canard/Œuf
Abeille/Guêpe/Miel;Loup/Renard/Meute;Ours/Grizzli/Hibernation;Lapin/Lièvre/Terrier
Crocodile/Alligator/Marais;Guépard/Léopard/Sprint;Chouette/Hibou/Nuit;Phoque/Otarie/Banquise`,
"École":`École/Hôpital/Classe;Crayon/Ciseaux/Mine;Tableau/Bureau/Craie;Professeur/Directeur/Cours
Examen/Devoir/Note;Récréation/Vacances/Cloche;Cantine/Cafétéria/Plateau;Gymnastique/Natation/Tapis
Stage/Apprentissage/Entreprise;Diplôme/Certificat/Cérémonie;Algèbre/Géométrie/Inconnue;Retard/Absence/Excuse
Oral/Exposé/Jury;Gomme/Correcteur/Erreur;Révision/Répétition/Mémoire;Semestre/Trimestre/Bulletin`,
"Métiers":`Pompier/Boulanger/Lance;Médecin/Pilote/Blouse;Policier/Serveur/Badge;Dentiste/Coiffeur/Fraise
Architecte/Maçon/Plan;Infirmier/Chirurgien/Piqûre;Cuisinier/Pâtissier/Toque;Juge/Avocat/Marteau
Journaliste/Présentateur/Article;Menuisier/Charpentier/Meuble;Peintre/Dessinateur/Toile;Chanteur/Musicien/Voix
Développeur/Informaticien/Code;Comptable/Banquier/Bilan;Réalisateur/Producteur/Tournage;Mécanicien/Garagiste/Moteur`,
"Voitures":`Voiture/Moto/Volant;Camion/Vélo/Remorque;Garage/Autoroute/Outils;Roue/Moteur/Pneu
Frein/Accélérateur/Disque;Taxi/Bus/Compteur;Essence/Diesel/Pompe;Capot/Coffre/Moteur
Ferrari/Lamborghini/Rouge;BMW/Audi/Calandre;Circuit/Rallye/Tour;Phare/Clignotant/Nuit
Turbo/Compresseur/Pression;Jante/Enjoliveur/Aluminium;Berline/Coupé/Portière;Radar/Caméra/Flash`,
"Musique":`Guitare/Batterie/Corde;Piano/Trompette/Touche;Concert/Radio/Foule;Rap/Opéra/Rime
Violoncelle/Violon/Archet;DJ/Chanteur/Platine;Festival/Concert/Bracelet;Album/Single/Pochette
Basse/Guitare électrique/Grave;Flûte/Clarinette/Souffle;Couplet/Refrain/Paroles;Studio/Scène/Mixage
Tempo/Rythme/Métronome;Remix/Reprise/Version;Mélodie/Harmonie/Air;Vinyle/Disque/Sillon`,
"Suisse":`Fondue/Chocolat/Caquelon;Jura/Genève/Doubs;Ski/Randonnée/Neige;Montre/Fromage/Horlogerie
Raclette/Fondue/Patate;Berne/Zurich/Ours;Lausanne/Genève/Métro;Alpes/Jura/Sommet
Porrentruy/Delémont/Château;Ajoie/Franches-Montagnes/Damassine;Léman/Lac de Neuchâtel/Jet d’eau;Gruyère/Emmental/Meule
Saint-Ursanne/Porrentruy/Pont;Courgenay/Fontenais/Gilberte;CFF/BLS/Quai;Cervin/Jungfrau/Pyramide`,
"Entre potes":`Fête/Sieste/Invités;Barbecue/Pique-nique/Braise;Football/Bowling/Équipe;Photo/Message/Flash
Blague/Prank/Chute;Rumeur/Secret/Bouche;Gage/Défi/Punition;Retard/Lapin/Montre
Dossier/Anecdote/Honte;Vocal/Appel/Micro;Selfie/Portrait/Bras;Débat/Dispute/Argument
Vu/Laissé en attente/Lecture;Alibi/Excuse/Témoin;Pote/Meilleur ami/Confiance;Promesse/Pari/Engagement`,
"After dark":`Bar/Discothèque/Comptoir;Minuit/Aube/Horloge;Piste de danse/Terrasse/Spot;Rendez-vous/Anniversaire/Bouquet
Flirt/Crush/Regard;Karaoké/Blind test/Micro;Soirée/After/Invitation;Taxi/Bus de nuit/Chauffeur
Baiser/Câlin/Lèvres;Pyjama/Peignoir/Sommeil;Ex/Amour de vacances/Souvenir;Slow/Tango/Étreinte
Jalousie/Possessivité/Soupçon;Match/Like/Profil;Romance/Passion/Bougie;Confidence/Aveu/Oreille`
};
const renames={'Football':'Football et FIFA','Animés':'Animés et mangas','Entre potes':'Soirée entre potes'};
for(const [old,label] of Object.entries(renames)){lists[label]=lists[old];delete lists[old]}
const extra={
'Football et FIFA':`FIFA/PES/Manette;Pack/Coffre/Cartes
Ultimate Team/Carrière/Collectif;Messi/Ronaldo/Argentine
SBC/Évolution/Défi;FUT Champions/Rivals/Week-end
Carte TOTY/Carte TOTS/Année;Marché des transferts/Enchères/Crédits`,
'Animés et mangas':`Naruto/Luffy/Ninja;Pikachu/Évoli/Éclair
One Piece/Fairy Tail/Pirates;Dragon Ball/Naruto/Cristal
Sharingan/Byakugan/Pupille;Death Note/Bakuman/Carnet
Nen/Chakra/Aura;Bankai/Shikai/Libération`,
'Jeux vidéo':`Minecraft/Terraria/Cube;Fortnite/Apex Legends/Construction
Rocket League/Trackmania/Ballon;Mario Kart/Crash Team Racing/Carapace
Palworld/Pokémon/Capture;Valorant/Counter-Strike/Agent
Boost/Turbo/Recharge;Battle pass/Boutique/Paliers`,
'Suisse':`Jura/Valais/Canton;Fondue/Raclette/Caquelon
Porrentruy/Delémont/Ajoie;Genève/Lausanne/Jet d’eau
Saint-Ursanne/Saignelégier/Doubs;CFF/CarPostal/Rail
Tête de Moine/Gruyère/Girolle;Courgenay/Fontenais/Gilberte`,
'Soirée entre potes':`Pizza/Kebab/Livraison;Enceinte/Casque/Volume
Playlist/Blind test/Morceaux;Billard/Fléchettes/Queue
Action ou vérité/Je n’ai jamais/Question;Loup-garou/Mafia/Village
Dernier train/Taxi/Horaire;Squatteur/Invité/Canapé`,
'Marques':`Nike/Adidas/Virgule;Apple/Samsung/Pomme;Pepsi/Coca-Cola/Bleu
Mercedes/BMW/Étoile;Netflix/Disney+/Rouge;IKEA/Conforama/Suède
Rolex/Omega/Couronne;Lindt/Cailler/Lapin;PlayStation/Xbox/Triangle
Lacoste/Ralph Lauren/Crocodile;Red Bull/Monster/Ailes;Puma/Reebok/Félin`,
'Célébrités':`Taylor Swift/Ariana Grande/Tournée;Mbappé/Haaland/France;Shakira/Rihanna/Hanches
Roger Federer/Rafael Nadal/Bâle;Squeezie/Cyprien/GP Explorer;Eminem/Drake/Detroit
Zidane/Platini/Calvitie;Adele/Sia/Londres;MrBeast/Inoxtag/Défi
Stromae/Angèle/Maestro;Daft Punk/Justice/Casques;Chaplin/Buster Keaton/Canne`,
'Humour noir':`Cimetière/Manoir/Tombe;Fantôme/Zombie/Drap;Cercueil/Sarcophage/Bois
Testament/Héritage/Notaire;Vampire/Loup-garou/Ail;Corbillard/Limousine/Cortège
Pompes funèbres/Fleuriste/Couronne;Dernier repas/Banquet/Condamné;Épitaphe/Nécrologie/Gravure
Minute de silence/Hommage/Chronomètre;Assurance vie/Rente/Bénéficiaire;Mort de rire/Fou rire/Épitaphe`,
'Couples et relations':`Mariage/Fiançailles/Alliance;Bisou/Câlin/Joue;Bouquet/Chocolats/Roses
Premier rendez-vous/Rencard manqué/Stress;Rupture/Pause/Séparation;Valentin/Cupidon/Février
Lune de miel/Voyage en amoureux/Noces;Âme sœur/Meilleur ami/Destin;Complicité/Confiance/Clin d’œil
Relation à distance/Amour de vacances/Décalage horaire;Réconciliation/Pardon/Retrouvailles;Déclaration/Demande en mariage/Aveu`,
'Expressions françaises':`Poser un lapin/Faire faux bond/Rendez-vous;Donner sa langue au chat/Jeter l’éponge/Devinette;Avoir la pêche/Avoir la banane/Énergie
Tomber dans les pommes/Perdre la tête/Malaise;Avoir le cafard/Broyer du noir/Insecte;Prendre la mouche/Voir rouge/Susceptible
Coûter un bras/Valoir de l’or/Prix;Vendre la mèche/Cracher le morceau/Secret;Raconter des salades/Mener en bateau/Mensonge
Couper les ponts/Tourner la page/Contact;Faire chou blanc/Faire un flop/Échec;Avoir les pieds sur terre/Garder la tête froide/Réalisme`
};
for(const [key,rows] of Object.entries(extra)){
 const base=lists[key]?.split('\n');
 lists[key]=rows.split('\n').map((row,i)=>base?base[i]+';'+row:row).join('\n')
}
const bank=Object.entries(lists).flatMap(([category,rows])=>rows.split('\n').flatMap((row,level)=>row.split(';').map(s=>({category,level,words:s.split('/')}))));
