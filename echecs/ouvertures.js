/* Ouvertures en profondeur : plans, réponses quand l'adversaire dévie, pièges. Lignes contrôlées par Stockfish (fabriqué par contenu/ouv.build.js) */
{
const PLUS = {
"Partie italienne":{"p":["Te1, h3, cavalier b1-d2-f1-g3, puis d4 au bon moment. Le cavalier en g3 rêve de la case f5.","Fa7 pour garder le fou, h6 et Te8, puis Fe6 pour échanger le bon fou blanc. Quand c’est possible, d5 libère tout."],"v":[["e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1 d6 a4","S’il sort d’abord le cavalier, réponds d3 : tu gardes exactement le même plan, sans entrer dans les complications."],["e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6 dxe5 dxe5 Qxd8+ Bxd8 Nc3","Défense hongroise, très prudente. Il te laisse le centre : prends-le avec d4, et garde une petite avance tranquille."],["e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O","Un piège ! Ne prends surtout pas e5. Échange les cavaliers, roque, et son pion d4 deviendra faible."],["e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nf6 Nc3","Un coup lent comme h6 mérite une réponse énergique : d4 ouvre le centre pendant qu’il n’est pas développé."]],"g":[["e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#","Voilà ce qui arrive si tu prends e5 : la dame attaque deux choses à la fois, et tu es mat étouffé au 7e coup."],["e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 d5 Ne7 e5 Ne4 d6","Si les Noirs reculent leur fou au lieu de donner échec en b4, tes pions du centre balaient leurs cavaliers."]]},
"Partie espagnole":{"p":["Construire le centre avec d4, puis cavalier b1-d2-f1-g3 et fou en c2 : tout se tourne vers l’aile roi.","Tenir e5 à tout prix, puis jouer à l’aile dame : Ca5 et c5, ou la manœuvre Cb8-d7 de Breyer."],"v":[["e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4","Contre la berlinoise, cette réponse simple évite l’échange des dames et te garde un petit avantage d’espace."],["e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 c3","L’espagnole ouverte : il prend e4 pour jouer actif. Reprends l’espace avec e5 et surveille la case d4."],["e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 O-O Be7 Re1","Il défend passivement. Prends le centre avec d4 et développe-toi naturellement."],["e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 d5 Nxe5 dxe4 Nxc6 Qg5 Qe2","Un gambit agressif. Sors ton cavalier, ne panique pas : dame en e2 et l’initiative est à toi."]],"g":[["e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4 c5 Qd5 Be6 Qc6+ Bd7 Qd5 c4","L’arche de Noé : les pions a6, b5 et c4 enferment ton fou b3. Dans cette ligne, ne reprends pas en d4 avec la dame."],["e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nxe5 Qd4 Nf3 Qxe4+","Le pion e5 n’est pas gratuit : la dame noire le regagne tout de suite. Ne compte pas dessus."]]},
"Espagnole, défense berlinoise":{"p":["Utiliser la majorité de pions à l’aile roi : f4, g4, f5. Le roi noir au centre est la cible.","Roi en c8 ou e8, fou en e6, pions c5 et b6 : le bloc est indestructible, et la paire de fous parlera plus tard."],"v":[["e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O O-O d6","Beaucoup évitent la finale avec d3. Développe-toi comme dans une italienne : fou actif, roque, centre solide."],["e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6","Position symétrique et saine. Ton fou en f6 chasse la tour et regarde d4."],["e4 e5 Nf3 Nc6 Bb5 Nf6 Nc3 Bb4 O-O O-O d3 d6","Transposition dans les quatre cavaliers : imite, reste solide, et tu égalises facilement."]],"g":[["e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Ne7 Nxe5 c6 Bc4 Qa5+","Le piège de Mortimer : tu as l’air de donner e5, mais si le fou recule en c4, ta dame gagne le cavalier. Et s’il répond cavalier c4, ne prends pas le fou tout de suite, car il ferait mat en d6 : joue d’abord d6."]]},
"Partie écossaise":{"p":["Le pion e5 gêne les Noirs. Développe vite, c4 pour chasser le cavalier, puis roque du côté qui convient.","Attaquer e5 avec toutes les pièces, jouer Fa6 et viser les cases foncées."],"v":[["e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4","Le fou attaque ton cavalier : soutiens-le avec Fe3 et c3, puis roque."],["e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5","La dame gourmande. Laisse-lui le pion e4 : ton cavalier saute en b5 et son roi ne pourra plus roquer."],["e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bg5","En échangeant, il place ta dame au centre et aucun cavalier ne peut la chasser. Développe-toi."]],"g":[["e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Nge7 Nxc6 Bxe3 Nxd8 Bxf2+ Kxf2 Kxd8","Un oubli fréquent des Noirs : après l’échange en c6, leur dame est perdue contre un seul pion."]]},
"Défense des deux cavaliers":{"p":["Garder le pion de plus et finir le développement sans se laisser déborder.","Chasser les pièces blanches avec gain de temps : h6, e4, Fd6. L’initiative vaut largement le pion."],"v":[["e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1 d6","S’il joue tranquille, joue tranquille : fou en e7, roque, d6. Tout est solide."],["e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qa5","Il ouvre le centre. Prends e4, rends le fou, et ta dame trouve un bon refuge en a5."],["e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Nxe4 d5","La « fourchette au centre » : tu donnes un cavalier, tu en récupères un avec d5. Un petit truc à connaître absolument."]],"g":[["e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3","L’attaque Fegatello, le foie grillé ! Reprendre en d5 avec le cavalier offre une attaque terrible à l’adversaire : ton roi se retrouve en e6. Joue 5…Ca5."]]},
"Gambit du roi":{"p":["Récupérer f4, ouvrir la colonne f, viser f7 avec le fou c4 et la tour.","Garder le pion si possible, sinon le rendre au bon moment avec d5 pour se développer."],"v":[["e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2","Il refuse. Construis ton grand centre avec c3 et d4."],["e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2","Le contre-gambit Falkbeer. Attaque tout de suite le pion e4 avec d3."],["e4 e5 f4 exf4 Nf3 d6 d4 g5 h4 g4 Ng1","La défense de Fischer. Ton cavalier rentre chez lui, mais les pions noirs sont très avancés : attaque-les un par un."],["e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O","La défense moderne. Développe vite et roque : la colonne f est ton atout."]],"g":[["e4 e5 f4 Bc5 fxe5 Qh4+ g3 Qxe4+","Après 2…Fc5, le pion e5 est empoisonné : la dame donne échec et ramasse ta tour ou e4. Joue Cf3 d’abord."]]},
"Partie viennoise":{"p":["f4, puis la colonne f et le fou en c4 ou b5. Le cavalier c3 soutient e4.","Réagir au centre avec d5 : c’est le remède à presque tous les gambits."],"v":[["e4 e5 Nc3 Nc6 Bc4 Nf6 d3 Bc5 f4","Contre Cc6, prends le temps de sortir le fou, puis lance f4."],["e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 d6 d4","S’il prend en f4, e5 renvoie son cavalier à la maison. Tu as gagné beaucoup de temps."],["e4 e5 Nc3 Bc5 Nf3 d6 d4 exd4 Nxd4 Nf6 Be2","Attaque le fou en ouvrant le centre : tu obtiens une partie très saine."]],"g":[["e4 e5 Nc3 Nf6 f4 exf4 e5 Qe7 Qe2 Ng8 Nf3 d6 Nd5","S’il cherche à clouer e5 avec la dame, ton cavalier saute en d5 et attaque dame et c7."]]},
"Défense Petroff":{"p":["Garder un petit avantage de développement et attaquer le cavalier e4 avec c4 et Te1.","Soutenir le cavalier e4, roquer, puis échanger les pièces. Tu es solide partout."],"v":[["e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7","Contre d4, prends e4 puis défie tout de suite le cavalier e5."],["e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7","Il double ses pions pour roquer du grand côté. Reste souple : roque, puis Cd7 et c6."],["e4 e5 Nf3 Nf6 Nc3 Nc6 d4 exd4 Nxd4 Bb4","Tu transposes dans les quatre cavaliers : cloue le cavalier et prépare d5."],["e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 g6 Nc3 Kg7","Le gambit Cochrane : un cavalier contre deux pions et ton roi. Ne prends surtout pas e4, car dame h5 échec gagnerait. Mets ton roi à l’abri avec g6 et roi g7 : tu as une pièce de plus."]],"g":[["e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+","À ne JAMAIS faire : reprendre en e4 tout de suite. Le cavalier s’écarte et ta dame est perdue."]]},
"Sicilienne Najdorf":{"p":["f3, Dd2, grand roque et avalanche de pions g4-h4, ou jeu positionnel autour de d5.","b5, Fb7, Cbd7, tour en c8 : pression sur la colonne c, et d5 dès que c’est possible."],"v":[["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7","La variante la plus aiguë. Ce placement est la base : dame c7, cavalier d7, puis b5."],["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O","Contre le fou en e2, chasse le cavalier avec e5 : ton jeu est facile et sain."],["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 Bb3 b5 O-O Be7","Le fou vise f7 et e6 : bouche sa diagonale avec e6, puis gagne de l’espace avec b5."],["e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nf6","Il évite la théorie avec un échec. Échange les fous et développe-toi tranquillement."]],"g":[["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 h6 Bh4 g5 fxg5 Nfd7 Nxe6 fxe6 Qh5+ Kf8 Bb5","L’attaque de Göteborg, 1955 : trois Argentins sont tombés le même jour dans ce sacrifice. N’ouvre pas ton roi avec g5 sans connaître la suite par cœur."]]},
"Sicilienne Dragon":{"p":["Fh6 pour échanger le fou g7, h4-h5 pour ouvrir la colonne h, et mat.","Tour en c8, cavalier en c4 ou e5, sacrifice de qualité en c3 : il faut arriver le premier."],"v":[["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O O-O Be3 Nc6","Version calme : petit roque des deux côtés. Joue d5 ou a5-a4 selon l’occasion."],["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5","S’il roque sans Fc4, réponds immédiatement au centre : d5 !"],["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 f4 Nc6 Nxc6 bxc6 e5 Nd7","La variante Levenfish est pleine de pièges. Cc6 est la réponse la plus sûre."]],"g":[["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 f4 Bg7 e5 dxe5 fxe5 Ng4 Bb5+ Kf8 Ne6+","Contre 6.f4, le fou en g7 tombe dans un piège : la dame noire est perdue."]]},
"Sicilienne Sveshnikov":{"p":["Occuper d5 pour toujours, puis attaquer les pions a6 et b5 avec a4 ou c3-Cc2-b4.","Paire de fous, colonne f après gxf6 et f5 : l’activité compense le trou en d5."],"v":[["e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5 exd5 Nb8 c4 Be7","Il change la structure. Ton cavalier passe par d7, et ta majorité à l’aile roi avancera avec f5."],["e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nf3 Bb4","Si le cavalier recule en f3, cloue l’autre : e4 est attaqué et tu es déjà très bien."],["e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5","La Rossolimo évite la Sicilienne ouverte. Fou en g7, puis prends le contrôle de d4."]],"g":[["e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5 exd5 Ne7 c3 a6 Qa4","Le cavalier b5 semble attrapé, mais il est défendu par une menace de mat en d6 ! Après Cd5, joue plutôt Cb8."]]},
"Sicilienne Alapin":{"p":["Centre avec d4, pièces actives : fou en d3 ou c4, cavalier en c3 après l’échange. Tu auras souvent un pion isolé actif.","Bloquer d5, échanger des pièces, et prouver que le pion d4 est faible."],"v":[["e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 Bc4 Nb6 Bb3","Chasse le cavalier avec e5, puis développe-toi avec gain de temps."],["e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3","Tu arrives dans la Française, variante d’avance : même plan, espace à l’aile roi."],["e4 c5 c3 d6 d4 Nf6 Bd3","Il te laisse le centre. Protège e4 et profite de l’espace."],["e4 c5 c3 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O","Il bloque d4. Joue comme dans une italienne : le fou c4 est excellent."]],"g":[["e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Nc3 Bxf3 gxf3 Qxd4 Qxd4 Nxd4 Nb5","Le pion d4 paraît gratuit, mais après les échanges ton cavalier attaque d4 et c7 à la fois."]]},
"Française classique":{"p":["Espace et attaque à l’aile roi : f4, Cf3, dame en g4 ou h5.","c5 et Cc6 contre d4, puis f6 contre e5. Le fou c8 sortira par d7 ou b7."],"v":[["e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4 f6","La variante Tarrasch. Même recette : la base avec c5, puis la tête avec f6."],["e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O","La variante d’échange. Ton problème de fou a disparu : développe-toi, la position est égale."],["e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 cxd4 Nxd4 Bc5","La variante Steinitz. Attaque d4 avec tout ce que tu as."],["e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6","S’il avance tout de suite, quatre pièces vont se jeter sur d4."]],"g":[["e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 h4 Bxg5 hxg5 Qxg5 Nh3 Qe7 Nf4","L’attaque Alekhine-Chatard : le pion h4 est un appât. Tu peux le prendre, mais les Blancs auront une forte initiative. Le plus simple est de le refuser : cavalier c6."]]},
"Française, variante d’avance":{"p":["Tenir d4, puis attaquer à l’aile roi où pointe la chaîne. Fou en d3 ou e2, roque, h4 parfois.","Presser d4 avec cavalier c6, dame b6 et cavalier f5, puis f6."],"v":[["e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5 Bb2","Il attaque d4 une fois de plus : le fou b2 vient la défendre, et b4 te donne de l’espace."],["e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 Nbd2","Il ferme l’aile dame. Joue de l’autre côté : g3, h4, fou en h3."],["e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 O-O Nf5","Développe-toi simplement et garde d4 bien protégé."],["e4 e6 d4 d5 e5 b6 c3 Qd7 Nf3 Ba6 Bxa6 Nxa6 O-O","Il prépare l’échange de son mauvais fou avec dame d7. Laisse-le faire : ton avantage d’espace demeure."]],"g":[["e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 Nxd4 Qxd4 Bb5+","Le pion d4 semble pendre… mais l’échec à la découverte gagne la dame noire."],["e4 e6 d4 d5 e5 b6 c3 Ba6 Bxa6 Nxa6 Qa4+","S’il échange les fous sans préparation, dame a4 donne échec et attaque le cavalier a6 en même temps : il tombe."]]},
"Défense Caro-Kann":{"p":["h4-h5 pour gagner de l’espace, puis grand roque et cavalier e5.","e6, Cgf6, grand ou petit roque, puis la poussée libératrice c5."],"v":[["e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5","La variante d’avance. Sors le fou AVANT e6, puis attaque la base avec c5."],["e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4","La variante d’échange. Fou en g4, e6, et prépare l’attaque de minorité avec b5."],["e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4","L’attaque Panov : il aura un pion isolé. Bloque d5 et échange des pièces."],["e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 e6","Les deux cavaliers. Donne le fou contre le cavalier : ta structure est un roc."],["e4 c6 d4 d5 f3 e6 Nc3 Bb4","La variante fantaisie. Ne prends pas en e4 : cloue le cavalier et frappe au centre."]],"g":[["e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6 Nd6#","Si tu choisis 4…Cd7, méfie-toi de De2 : le pion e7 est cloué, et le cavalier donne un mat étouffé !"]]},
"Défense scandinave":{"p":["Développement rapide : Cf3, Fc4, Fd2 avec menace de Cd5 à la découverte.","c6 et e6 pour un mur solide, fou en f5, cavalier d7, grand ou petit roque."],"v":[["e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6","S’il n’attaque pas la dame, cloue le cavalier et prépare le grand roque."],["e4 d5 e5 c5 c3 Nc6 d4 Bf5","Il ferme : c’est une Française avec ton fou DEHORS. Excellent pour toi."],["e4 d5 exd5 Qxd5 d4 e5 dxe5 Qxd1+ Kxd1 Nc6","Contre d4 immédiat, e5 égalise tout de suite et son roi perd le roque."],["e4 d5 exd5 Qxd5 Nc3 Qa5 b4 Qxb4 Rb1 Qd6","Un gambit douteux. Prends, recule calmement, et garde ton pion de plus."]],"g":[["e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6 Ne5","Le fou en g4 peut se faire chasser et enfermer. C’est pour cela qu’on préfère f5 après c6."]]},
"Défense Pirc":{"p":["Attaque directe : e5, ou Dd2, Fh6 et h4-h5.","Frapper le centre au bon moment avec c5 ou e5, et utiliser le fou g7."],"v":[["e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O c6","Le système classique. Prépare b5, puis e5."],["e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5","L’attaque avec Dd2. Ne roque pas trop vite : contre-attaque d’abord avec b5."],["e4 d6 d4 Nf6 Nc3 g6 Bg5 Bg7 Qd2 c6","Même principe : c6 et b5 avant de décider où va ton roi."]],"g":[["e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 cxd6 Nxe4 dxe7 Nxc3","S’il mange tous tes pions, reprends en e4, puis en c3 : la dame a5 et le fou g7 se réveillent, et tu récupères tout avec une belle activité."]]},
"Défense Alekhine":{"p":["Garder l’espace gagné sans trop s’étirer.","Attaquer les pions avancés avec d6, Fg4, Cc6 et c5 : plus ils sont loin, plus ils sont faibles."],"v":[["e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5","L’attaque des quatre pions. Développe-toi vite et vise d4 : son centre est immense, donc fragile."],["e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 exd6 Nc3 Be7","La variante d’échange. Position calme, un peu serrée : roque, Cc6, Ff6."],["e4 Nf6 Nc3 d5 exd5 Nxd5 Bc4 Nb6 Bb3 Nc6","S’il défend e4 au lieu d’avancer, prends le centre avec d5."]],"g":[["e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5 Nxe5 Nd7 Nxf7 Kxf7 Qh5+ Ke6 c4","Le cavalier en d7 permet un sacrifice en f7. Connu et dangereux : joue plutôt g6 ou c6."]]},
"Gambit dame refusé":{"p":["Pression sur c et d5 : Tc1, minorité b4-b5 dans la variante d’échange, ou centre avec e4.","Libérer le jeu par c5 ou dxc4 suivi de e5, et trouver une place au fou c8 par b6 et b7."],"v":[["d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Qc2 O-O Bd3 Nbd7","La variante d’échange. Ton fou c8 est libéré. Joue Te8, Cf8, Ce4 : attaque à l’aile roi."],["d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5","Le fou en f4. Réponds tout de suite c5 : ton jeu devient facile."],["d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O dxc4","La catalane. Prends c4 au bon moment et rends-le contre un développement facile."]],"g":[["d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8","Le piège de l’éléphant : le pion d5 n’est pas gratuit, tu gagnes une pièce entière."]]},
"Gambit dame accepté":{"p":["e4 dès que possible, tours en d1 et e1, poussée d5.","c5, a6 et b5 : développer le fou en b7 et jouer contre d4."],"v":[["d4 d5 c4 dxc4 Nf3 a6 e3 b5 a4 Bb7 axb5 axb5 Rxa8 Bxa8 b3","Il s’accroche au pion. a4 puis b3 : sa chaîne se défait et tu récupères tout."],["d4 d5 c4 dxc4 Nf3 Nf6 e3 Bg4 Bxc4 e6 h3 Bh5 Nc3","Il cloue ton cavalier. Reprends c4 et développe-toi : ton centre est meilleur."],["d4 d5 c4 dxc4 Nf3 c5 d5 e6 Nc3 exd5 Qxd5","S’il frappe en c5, passe en d5 : tu gagnes de l’espace."]],"g":[["d4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3","Le piège le plus vieux du monde : la dame attaque la tour a8, et rien ne peut la sauver sans perdre une pièce."]]},
"Défense slave":{"p":["Récupérer c4, prendre le centre avec e4.","Fou en f5 dehors, e6, Fb4 : contrôler e4 et garder une structure en béton."],"v":[["d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Nf3 Nc6 Bf4 Bf5","La variante d’échange : symétrique. Copie ses coups raisonnables et reste vigilant sur b5 et c7."],["d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4 Bg6","Il joue calmement : sors ton fou avant e6. S’il le chasse, recule en g6, la colonne h s’ouvrira pour toi."],["d4 d5 c4 c6 Nc3 Nf6 Nf3 dxc4 e4 b5 e5 Nd5","Le gambit Geller. Garde le pion et place ton cavalier en d5."]],"g":[["d4 d5 c4 c6 Nf3 Nf6 Nc3 Bf5 cxd5 cxd5 Qb3","Sortir le fou trop tôt, sans avoir pris en c4, laisse b7 sans défense. C’est pour cela qu’on joue dxc4 d’abord."]]},
"Système de Londres":{"p":["Ce5, f4, Dame en f3 ou h5 : attaque sur le roi. Ou e4 au bon moment.","c5 et Db6 contre b2, puis échange du fou f4."],"v":[["d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3","Contre l’est-indienne : h3 garde une case à ton fou en h2, et fou en e2."],["d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3","Il attaque b2 : propose l’échange des dames. S’il prend, la colonne a s’ouvre pour ta tour."],["d4 d5 Bf4 Bf5 e3 e6 c4","S’il t’imite, profite du trait : c4 attaque son centre et b7 devient sensible."],["d4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Ngf3 Bxg3 hxg3","S’il échange en g3, reprends avec le pion h : ta tour h1 a maintenant une route vers son roi."]],"g":[["d4 d5 Bf4 Nf6 e3 c5 c3 Qb6 Qb3 c4 Qxb6 axb6 Na3 e6 Nb5","Après l’échange des dames, ton cavalier file en b5 et vise c7 : il devra se défendre avec cavalier a6. Beaucoup de joueurs l’oublient."]]},
"Partie catalane":{"p":["Récupérer c4, puis pression sur la grande diagonale et l’aile dame.","Développer le fou c8 en b7 ou d7, jouer c5 pour neutraliser le fou g2."],"v":[["d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 Nbd7 Nbd2 b6 e4","La catalane fermée : prépare tranquillement e4, ta grande poussée."],["d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 a6 O-O Nc6 e3","Il prend tôt et s’accroche. e3 puis De2 récupèrent le pion sans hâte."],["d4 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2 d5 Nf3 O-O O-O","L’échec n’est qu’un détour : ton fou en d2 est un peu moins bien, rien de grave."]],"g":[["d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 b5 a4 c6 axb5 cxb5 Ne5 Nd5 Nc3","Garder le pion avec b5 ouvre la grande diagonale à ton fou : tu as une vraie pression en échange du pion."]]},
"Défense nimzo-indienne":{"p":["Utiliser la paire de fous et avancer au centre avec f3 et e4.","Doubler les pions c, puis les attaquer : c5, Cc6, Ca5, Fa6."],"v":[["d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 d5","La variante classique : il évite les pions doublés. Tu es mieux développé, ouvre le centre."],["d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 Nc6 Bd3 O-O","La variante Sämisch : il te donne ce que tu voulais. Attaque c4 pendant toute la partie."],["d4 Nf6 c4 e6 Nc3 Bb4 f3 d5 a3 Bxc3+ bxc3 c5","Il prépare e4 : frappe le centre immédiatement."],["d4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 Bh4 c5 d5 d6","La variante de Leningrad. Structure bloquée : tes cavaliers seront heureux."]],"g":[["d4 Nf6 c4 e6 Nc3 Bb4 Bd2 O-O e3 d5 Nf3 c5 a3 Bxc3 Bxc3 Ne4","Une bonne habitude : ton cavalier saute en e4 et attaque le fou c3, sa meilleure pièce."]]},
"Défense ouest-indienne":{"p":["e4 dès que possible, ou pression sur la grande diagonale.","Contrôler e4 avec le fou b7 et le cavalier f6, puis d5 ou c5."],"v":[["d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 Nxd5","Il empêche Fb4. Joue d5 et garde e4 sous contrôle."],["d4 Nf6 c4 e6 Nf3 b6 e3 Bb7 Bd3 d5 O-O Bd6","Version tranquille : même mise en place des deux côtés. Pense à Ce4."],["d4 Nf6 c4 e6 Nf3 b6 Nc3 Bb4 Bg5 Bb7 e3 h6 Bh4","Tu mélanges nimzo et ouest-indienne : cloue c3 et surveille e4."]],"g":[["d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O Nc3 Ne4 Qc2 Nxc3 Qxc3","L’échange en c3 est une bonne façon d’empêcher e4 pour de bon."]]},
"Défense est-indienne":{"p":["c5 à l’aile dame, ouvrir la colonne c et entrer en c7.","f5, f4, g5, g4 : l’avalanche sur le roi."],"v":[["d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 Nge2 Nc6","La variante Sämisch. Attaque d4 avec c5 : même un pion donné se récupère en activité."],["d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6","Les quatre pions. Mine son centre des deux côtés : c5, puis e6."],["d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5","Le système avec g3 : plus calme. Joue e5, puis a5 et exd4 au bon moment."],["d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5 dxe5 Qxd8 Rxd8 Bg5 Re8","Il échange les dames pour t’endormir. La finale est égale : cavalier en a6 puis c5."]],"g":[["d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5 dxe5 Qxd8 Rxd8 Nxe5 Nxe4","S’il croit gagner le pion e5, tu prends e4 : ton fou g7 attaque le cavalier e5. Égalité facile."]]},
"Défense Grünfeld":{"p":["Soutenir le grand centre et pousser d5 au bon moment.","Bombarder d4 : c5, Cc6, Fg4, Da5."],"v":[["d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 a6","La variante russe. Prépare b5 et c5 : sa dame devra encore bouger."],["d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 c5 dxc5 Qa5","Le fou en f4. Réponds c5 et Da5 : tu récupères le pion avec de l’activité."],["d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O Bg4","La variante d’échange classique : toutes tes pièces visent d4."]],"g":[["d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 O-O Ne2 b6 h4","Attention à l’attaque h4-h5 si tu joues trop lentement : c5 d’abord, toujours."]]},
"Benoni moderne":{"p":["Avancer e5, ou installer un cavalier en c4 contre d6.","Majorité à l’aile dame : a6, b5, c4. Et tour en e8 contre e4."],"v":[["d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 Nf3 g6 e4 Bg7 Be2 O-O O-O Re8","La variante classique. Attaque e4, joue Ca6-c7, puis b5."],["d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Bb5+ Nfd7","La plus dangereuse. Ce recul étrange du cavalier est obligatoire : retiens-le."],["d4 Nf6 c4 c5 Nf3 cxd4 Nxd4 e6","S’il refuse d’avancer, tu obtiens une position confortable de type anglaise."]],"g":[["d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Bb5+ Nbd7 e5","Interposer l’AUTRE cavalier perd : e5 ouvre tout devant ton roi."]]},
"Défense hollandaise":{"p":["c4, Cc3, e4 : ouvrir le centre pendant que le roi noir est un peu découvert.","Fd6 ou mur de pierre avec d5, dame en e8-h5, attaque sur le roi."],"v":[["d4 f5 e4 fxe4 Nc3 Nf6 Bg5 Nc6","Le gambit Staunton. Accepte, puis développe-toi vite au lieu de garder le pion à tout prix."],["d4 f5 Nc3 d5 Bg5 Nf6 Bxf6 exf6","Il veut jouer e4 : empêche-le avec d5. Ta structure est solide et tu as la paire de fous."],["d4 f5 Bg5 g6 Nc3 Bg7","Le fou en g5 est gênant. Place le tien en g7 et n’essaie pas de chasser le sien trop vite."]],"g":[["d4 f5 Bg5 h6 Bh4 g5 Bg3 f4 e3 h5 Bd3 Rh6 Qxh5+ Rxh5 Bg6#","Voici pourquoi on ne pousse pas ses pions du roi : mat au 8e coup !"]]},
"Partie anglaise":{"p":["Pression sur la grande diagonale, Tb1 et b4-b5 à l’aile dame.","Centre avec e5 et d5, ou système symétrique."],"v":[["c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O d4","L’anglaise symétrique. Tu as le trait : ouvre le centre avec d4."],["c4 Nf6 Nc3 e6 Nf3 d5 d4","Il joue comme dans un gambit dame : transpose, tu connais déjà."],["c4 e6 Nf3 d5 g3 Nf6 Bg2 Be7 O-O O-O d4","Tu arrives dans la catalane, une très bonne version."],["c4 e5 Nc3 Bb4 Nd5 Be7 d4","S’il cloue trop tôt, ton cavalier saute en d5 avec gain de temps."]],"g":[["c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nxc3 bxc3 e4 Bxe4","Un pion avancé sans soutien tombe : reste attentif aux cadeaux."]]},
"Ouverture Réti":{"p":["e4 préparé par Cbd2 et Te1, ou c4 pour attaquer d5 de côté.","Construire un centre raisonnable et le soutenir."],"v":[["Nf3 d5 g3 c5 Bg2 Nc6 O-O Nf6 d4","S’il prend tout le centre, frappe avec d4 : une Grünfeld avec un coup de plus."],["Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O d4 d6 c4","Contre l’est-indienne, prends le centre avec d4 et c4."],["Nf3 d5 g3 Nf6 Bg2 Bf5 O-O e6 d3 Be7 Nbd2 O-O Qe1","La dame en e1 soutient e4 : le fou f5 devra reculer."]],"g":[["Nf3 d5 c4 d4 b4 g6 Bb2 Bg7 d3","Si le pion d avance, b4 et Fb2 l’attaquent de tous les côtés : il deviendra une cible."]]}
};
const NEUF = [
{"n":"Partie des quatre cavaliers","k":"e4 e5","c":1,"d":1,"m":"e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5","i":"Développer toutes ses pièces avant de se battre. Difficile de se tromper.","w":"Fg5 crée un vrai clouage : pense à Cd5 ensuite.","p":["Fg5 et Cd5 pour exploiter le clouage, ou d4 pour ouvrir.","Imiter tant que c’est sain, puis casser la symétrie avec Fxc3 et De7."],"v":[["e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Ba4 Bc5 Nxe5 O-O Nd3","La variante Rubinstein : il donne un pion pour l’activité. Prends, puis reviens en sécurité."],["e4 e5 Nf3 Nc6 Nc3 g6 d4 exd4 Nxd4 Bg7 Be3","S’il ne sort pas son cavalier, ouvre le centre avec d4 : tu es mieux développé que lui."]],"g":[["e4 e5 Nf3 Nc6 Nc3 Nf6 Bc4 Nxe4 Nxe4 d5","Avec le fou en c4 au lieu de b5, tu permets la fourchette au centre : à éviter."]]},
{"n":"Gambit Evans","k":"e4 e5","c":1,"d":3,"m":"e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O","i":"Un pion b contre deux temps et un grand centre. L’attaque préférée du XIXe siècle.","w":"N’essaie pas de récupérer le pion : joue Db3, Fa3, Te1.","p":["Db3 contre f7, Fa3 pour empêcher le roque, colonnes ouvertes.","Rendre le pion au bon moment avec d6 et Cf6, puis roquer."],"v":[["e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 a6 Nc3 Nf6 Nd5","Il refuse. Gagne de l’espace avec a4 et vise d5."],["e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Nxe5 Nxc4 Nxc4","La défense la plus sûre. Tu récupères ton pion avec un très beau centre."]],"g":[["e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O dxc3 Qb3 Qf6 e5 Qg6 Nxc3","S’il prend tous les pions, tes pièces sortent toutes seules, et son roi reste au centre."]]},
{"n":"Défense Philidor","k":"e4 e5","c":-1,"d":2,"m":"e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O","i":"« Les pions sont l’âme des échecs », disait Philidor. Solide et un peu serrée.","w":"Joue c6 et Dc7, puis attends le bon moment pour b5 ou d5.","p":["Garder l’espace, a4 pour empêcher b5, puis Te1 et h3.","c6, Dc7, b5 et Fb7 : tenir e5 et préparer d5."],"v":[["e4 e5 Nf3 d6 Bc4 Be7 d4 exd4 Nxd4 Nf6 Nc3 O-O","Contre Fc4, développe d’abord le fou : f7 est protégé après le roque."],["e4 e5 Nf3 d6 d4 Nf6 dxe5 Nxe4 Qd5 Nc5 Bg5 Qd7","Il ouvre le centre. Ces coups sont précis : retiens Cc5 et Dd7."]],"g":[["e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#","Le mat de Légal : clouer un cavalier ne veut pas dire qu’il ne bougera pas !"]]},
{"n":"Gambit écossais","k":"e4 e5","c":1,"d":2,"m":"e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7","i":"Au lieu de reprendre en d4, tu développes. Rapide et piquant.","w":"Si 4…Fc5, joue c3 : tu retrouves l’italienne avec le centre ouvert.","p":["Fxc6 puis f3 pour chasser le cavalier e4, ou roque et f4.","Fc5 et roque, jouer sur d4 et f2."],"v":[["e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3 Nf6 cxd4 Bb4+ Nc3 Nxe4 O-O","Position d’attaque, un peu risquée : tu donnes un pion pour ouvrir la colonne e sur son roi."],["e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bb4+ c3 dxc3 O-O","S’il s’empiffre, roque : ton avance de développement est énorme."]],"g":[["e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 Ng5 Nh6 Qh5","Attaquer f7 trop tôt ne marche pas contre un bon joueur : développe-toi d’abord."]]},
{"n":"Sicilienne Taimanov","k":"e4 c5","c":-1,"d":3,"m":"e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6","i":"Souple : la dame en c7 surveille tout, et tu choisis ton plan plus tard.","w":"b5 et Fb7, ou Fb4 pour attaquer e4 : garde les deux options.","p":["Grand roque et attaque, ou petit roque et f4.","b5, Fb7, Fb4, colonne c."],"v":[["e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nb5 d6 c4 Nf6 N1c3 a6 Na3","L’étau de Maroczy. Mise en place du hérisson : b6, Fb7, patience."],["e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be2 a6 O-O Nf6","Version calme. Pense à Fb4 pour faire pression sur e4."]],"g":[["e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Nxc6 bxc6 e5 Qc7 f4 d5","S’il échange et avance, ton centre devient très solide : d5 !"]]},
{"n":"Sicilienne Kan","k":"e4 c5","c":-1,"d":2,"m":"e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Bc5 Nb3 Be7 O-O d6","i":"a6 d’abord : tu empêches Cb5 et tu restes très souple.","w":"Mets-toi en hérisson si les Blancs jouent c4.","p":["c4 pour étouffer, ou attaque avec f4.","Dc7, b6, Fb7, Cbd7 : le hérisson attend son heure."],"v":[["e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 c4 Nf6 Nc3 Bb4","Contre c4, cloue tout de suite le cavalier : e4 est attaqué."],["e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Nc3 Qc7 Bd3 Nf6 O-O Bc5","Développement naturel : le fou chasse le cavalier d4."]],"g":[]},
{"n":"Sicilienne Scheveningen","k":"e4 c5","c":-1,"d":3,"m":"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Be2 Be7 O-O O-O Be3 Nc6","i":"Deux pions en d6 et e6 : un petit centre qui tient tout. La favorite du jeune Kasparov.","w":"Attention à l’attaque Keres, 6.g4.","p":["f4, Dame e1-g3, attaque sur le roi.","a6, Dc7, b5, puis d5 ou e5 au bon moment."],"v":[["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 g4 h6 h4 Nc6","L’attaque Keres. h6 ralentit les pions blancs, puis contre-attaque au centre."],["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 f4 a6 Be2 Be7 O-O O-O","L’attaque avec f4. Développe-toi et roque d’abord, puis joue dame c7, b5 et fou b7."]],"g":[]},
{"n":"Dragon accéléré","k":"e4 c5","c":-1,"d":2,"m":"e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 d6","i":"Le fou g7 sans perdre un temps : souvent, d5 est jouable en un seul coup.","w":"Le seul vrai problème : l’étau avec c4.","p":["Étau de Maroczy avec c4, ou attaque avec f3 et Dd2.","d5 en un coup si possible, sinon a5-a4 et jeu sur les cases foncées."],"v":[["e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 O-O Be2 d6","L’étau de Maroczy. Échange des pièces, joue Fd7, a5 et Cc5."],["e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Nxc6 bxc6 e5 Ng8 f4","S’il cherche à te bousculer, recule tranquillement en g8. Tu reviendras par h6, et son pion e5 deviendra une cible."]],"g":[["e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O f3 Qb6 Bb3 Nxe4","f3 trop tôt permet une jolie tactique sur la grande diagonale."]]},
{"n":"Sicilienne fermée","k":"e4 c5","c":1,"d":2,"m":"e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3 e5 Qd2","i":"Pas de d4 : tu fermes le jeu et tu prépares une attaque lente à l’aile roi.","w":"f4, Cf3, h3, g4 : les pions partent quand le centre est calme.","p":["f4, Cf3, roque, puis f5 et attaque.","Tour en b8 et b5-b4 à l’aile dame."],"v":[["e4 c5 Nc3 e6 g3 d5 exd5 exd5 Bg2 Nf6 Nge2","S’il joue d5, échange puis attaque ce pion."],["e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5","L’attaque Grand Prix : f4 tout de suite, fou en b5 ou c4, et on attaque."]],"g":[]},
{"n":"Gambit Morra","k":"e4 c5","c":1,"d":3,"m":"e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O","i":"Un pion contre deux colonnes ouvertes et un développement éclair.","w":"De2, Td1, Fe3 : toutes tes pièces ont une case toute trouvée.","p":["De2, Td1, e5 ! Tout ouvrir avant que les Noirs ne soient prêts.","e6, a6, Dc7, Cf6 : se développer sans rien concéder, et gagner la finale."],"v":[["e4 c5 d4 cxd4 c3 Nf6 e5 Nd5 Nf3 Nc6 Bc4 Nb6 Bb3","Il refuse : tu arrives dans l’Alapin, que tu connais."],["e4 c5 d4 cxd4 c3 d5 exd5 Qxd5 cxd4 Nc6 Nf3","Même histoire : centre et développement contre un pion isolé."]],"g":[["e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6 e5 dxe5 Qxd8+ Nxd8 Nb5 Rb8 Nxe5","Un piège classique : après l’échange des dames, tes cavaliers sautent partout."]]},
{"n":"Française Winawer","k":"Semi-ouvertes","c":-1,"d":4,"m":"e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7","i":"Tu donnes ton bon fou pour abîmer ses pions. Combat garanti.","w":"Tes cases foncées sont faibles : ton contre-jeu doit être rapide.","p":["Dg4 contre g7, a4 et Fa3 sur les cases foncées.","c4 ou cxd4, Cbc6, grand roque, attaque sur c3 et c2."],"v":[["e4 e6 d4 d5 Nc3 Bb4 exd5 exd5 Bd3 Nc6 a3 Be7 Nf3 Bg4","La variante d’échange : ton fou de cases claires est libéré. Recule l’autre en e7 et développe-toi simplement."],["e4 e6 d4 d5 Nc3 Bb4 a3 Bxc3+ bxc3 dxe4 Qg4 Nf6 Qxg7 Rg8 Qh6","Il donne un pion pour ouvrir le jeu. Rends la monnaie avec un développement rapide."]],"g":[]},
{"n":"Défense moderne","k":"Semi-ouvertes","c":-1,"d":3,"m":"e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5","i":"Cousine de la Pirc, sans exposer le cavalier : tu gardes toutes les options.","w":"Ne laisse pas les Blancs construire sans réagir : b5, c5 ou e5.","p":["Grand centre et attaque avec h4.","a6, b5, Fb7, Cd7, c5 : grignoter de côté."],"v":[["e4 g6 d4 Bg7 c4 d6 Nc3 Nc6 Be3 e5","Il prend beaucoup d’espace : frappe d4 avec Cc6 et e5."],["e4 g6 d4 Bg7 Nf3 d6 Bc4 Nf6 Qe2 O-O","Développement classique : roque, puis c6 et d5."]],"g":[["e4 g6 d4 Bg7 Nf3 d6 Bc4 Nd7 Bxf7+ Kxf7 Ng5+ Ke8 Ne6","Le cavalier en d7 trop tôt est un vieux piège : la dame noire est prise au filet."]]},
{"n":"Défense semi-slave","k":"d4 d5","c":-1,"d":4,"m":"d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5","i":"La Slave ET le gambit dame refusé : un triangle de pions en béton, puis une explosion à l’aile dame.","w":"dxc4 et b5 au moment où son fou a déjà joué : tu gagnes un temps.","p":["e4 pour ouvrir le centre.","b5, Fb7, a6 et c5 : le fou b7 devient un monstre."],"v":[["d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bxf6 Qxf6","Contre Fg5, h6 règle la question : tu obtiens la paire de fous."],["d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Qc2 Bd6 Bd3 O-O","La variante avec Dc2. Fd6, roque, puis dxc4 et e5."]],"g":[]},
{"n":"Défense Tarrasch","k":"d4 d5","c":-1,"d":2,"m":"d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O","i":"Tu acceptes un pion isolé en échange de pièces libres et actives.","w":"Relis la leçon sur le pion isolé : c’est exactement ta partie.","p":["Bloquer d4, attaquer d5.","Pièces actives, cavalier en e4, pression sur la colonne e."],"v":[["d4 d5 c4 e6 Nc3 c5 cxd5 exd5 dxc5 d4 Na4 b5 cxb6 axb6","S’il prend c5, avance d4, puis ouvre l’aile dame avec b5 : son cavalier est au bord, et tes pièces ont des lignes."],["d4 d5 c4 e6 Nf3 c5 e3 Nf6 Nc3 Nc6 a3 cxd4 exd4 Be7","Version symétrique : c’est lui qui aura le pion isolé."]],"g":[]},
{"n":"Gambit Benko","k":"d4 Cf6","c":-1,"d":3,"m":"d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 g6 Nc3 Bxa6 e4 Bxf1 Kxf1 d6","i":"Un pion pour deux colonnes ouvertes : la pression dure jusqu’en finale.","w":"Tours en a8 et b8, fou en g7 : tes pièces se placent toutes seules.","p":["Rendre le jeu lent, protéger b2 et a2, avancer e5 plus tard.","Db6 ou Da5, tours en a8 et b8, cavalier d7-e5-c4."],"v":[["d4 Nf6 c4 c5 d5 b5 cxb5 a6 b6 Qxb6 Nc3 d6 e4 g6","Il rend le pion. Reprends et place-toi comme dans une Benoni."],["d4 Nf6 c4 c5 d5 b5 Nf3 g6 cxb5 a6","S’il refuse, continue ton plan : fou en g7, pression sur c4 et b2."]],"g":[]},
{"n":"Gambit de Budapest","k":"d4 Cf6","c":-1,"d":2,"m":"d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 e3 Ngxe5","i":"Une surprise : tu donnes e5 pour le récupérer avec un développement actif.","w":"Récupère le pion e5, puis échange les bonnes pièces.","p":["Garder l’espace et la case d5.","Fb4+, De7, reprendre e5, tour en a6 parfois !"],"v":[["d4 Nf6 c4 e5 dxe5 Ng4 Nf3 Bc5 e3 Nc6 Be2 Ngxe5","S’il développe son cavalier, vise f2 avec Fc5, puis récupère e5."],["d4 Nf6 c4 e5 dxe5 Ng4 e4 Nxe5 f4 Ng6 Nf3 Bb4+","Il prend tout l’espace : ses pions sont avancés, donc fragiles."]],"g":[["d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 axb4 Nd3#","Le mat de Kieninger : s’il prend ton fou, un cavalier donne mat étouffé !"]]},
{"n":"Défense bogo-indienne","k":"d4 Cf6","c":-1,"d":2,"m":"d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7 g3 Nc6 Bg2 Bxd2+ Nbxd2 d6 O-O e5","i":"Un échec, un échange, un développement facile. Peu de théorie.","w":"Après l’échange des fous de cases foncées, mets tes pions dessus : d6 et e5.","p":["Espace et petit avantage durable.","d6, e5, a5, roque : structure solide."],"v":[["d4 Nf6 c4 e6 Nf3 Bb4+ Nbd2 b6 a3 Bxd2+ Bxd2 Bb7","Contre Cbd2, donne le fou et contrôle e4 avec l’autre."],["d4 Nf6 c4 e6 Nf3 Bb4+ Nc3 O-O","S’il s’interpose avec le cavalier, tu es dans la nimzo-indienne."]],"g":[]},
{"n":"Attaque Trompowsky","k":"d4 Cf6","c":1,"d":2,"m":"d4 Nf6 Bg5 Ne4 Bf4 d5 e3 c5 Bd3 cxd4 Bxe4 dxe4 exd4","i":"Tu sors le fou au 2e coup et tu évites toutes les défenses indiennes d’un seul coup.","w":"Si e6, joue e4 et prends le centre.","p":["f3 et e4, ou doubler ses pions en f6.","c5 et Db6 contre b2."],"v":[["d4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nf3","Tu donnes la paire de fous contre un très beau centre."],["d4 Nf6 Bg5 d5 Bxf6 exf6 e3 Bd6 c4","Double ses pions, puis attaque d5."],["d4 Nf6 Bg5 c5 Bxf6 gxf6 d5","Sa structure est abîmée : ferme et profite de l’espace."]],"g":[]},
{"n":"Attaque est-indienne","k":"Flanc","c":1,"d":2,"m":"e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O Re1 b5 e5 Nd7","i":"La même mise en place contre presque tout, puis e5 et attaque du roi.","w":"e5, Cf1, h4, Cf1-h2-g4 : Fischer a gagné des chefs-d’œuvre ainsi.","p":["e5, h4, Cf1-h2-g4, Ff4 : attaque lente mais puissante.","Aller vite à l’aile dame : b5, a5, b4."],"v":[["e4 c5 Nf3 e6 d3 Nc6 g3 d5 Nbd2 Nf6 Bg2 Be7 O-O","Contre la Sicilienne avec e6 : exactement la même construction."],["e4 e6 d3 d5 Nd2 dxe4 dxe4 e5 Ngf3 Nc6 c3","S’il échange, tu gardes une position saine et facile."]],"g":[]},
{"n":"Système Colle","k":"d4 d5","c":1,"d":1,"m":"d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5 Bxc5 e4","i":"Une mise en place simple, puis la bombe : e4 !","w":"Après e4, tous tes pièces visent le roi : pense au sacrifice en h7.","p":["dxc5 et e4, puis attaque avec De2 et e5.","Empêcher e4, ou jouer e5 le premier."],"v":[["d4 d5 Nf3 Nf6 e3 Bf5 c4 e6 Nc3 c6 Nh4","S’il sort son fou, change de plan : c4 et vise b7."],["d4 Nf6 Nf3 g6 e3 Bg7 Be2 O-O O-O d6 c4","Contre le fou en g7, le Colle perd son mordant : joue c4 et prends l’espace."]],"g":[]}
];
const poser = O => { for (const o of O) Object.assign(o, PLUS[o.n]); O.push(...NEUF); };
if (typeof module !== 'undefined' && module.exports) module.exports = poser; else poser(OUV);
}
/* Toutes les lignes en notation machine : numéro de l'ouverture, puis les coups */
const LIGNESO = `0:e2e4e7e5g1f3b8c6f1c4f8c5c2c3g8f6d2d3d7d6e1g1e8g8
0:e2e4e7e5g1f3b8c6f1c4g8f6d2d3f8e7e1g1e8g8f1e1d7d6a2a4
0:e2e4e7e5g1f3b8c6f1c4f8e7d2d4d7d6d4e5d6e5d1d8e7d8b1c3
0:e2e4e7e5g1f3b8c6f1c4c6d4f3d4e5d4e1g1
0:e2e4e7e5g1f3b8c6f1c4h7h6d2d4e5d4f3d4g8f6b1c3
1:e2e4e7e5g1f3b8c6f1b5a7a6b5a4g8f6e1g1f8e7f1e1b7b5a4b3d7d6c2c3e8g8h2h3
1:e2e4e7e5g1f3b8c6f1b5g8f6e1g1f6e4f1e1e4d6f3e5f8e7b5f1c6e5e1e5e8g8d2d4
1:e2e4e7e5g1f3b8c6f1b5a7a6b5a4g8f6e1g1f6e4d2d4b7b5a4b3d7d5d4e5c8e6c2c3
1:e2e4e7e5g1f3b8c6f1b5d7d6d2d4c8d7b1c3g8f6e1g1f8e7f1e1
1:e2e4e7e5g1f3b8c6f1b5f7f5b1c3f5e4c3e4d7d5f3e5d5e4e5c6d8g5d1e2
2:e2e4e7e5g1f3b8c6f1b5g8f6e1g1f6e4d2d4e4d6b5c6d7c6d4e5d6f5d1d8e8d8
2:e2e4e7e5g1f3b8c6f1b5g8f6d2d3f8c5c2c3e8g8e1g1d7d6
2:e2e4e7e5g1f3b8c6f1b5g8f6e1g1f6e4f1e1e4d6f3e5f8e7b5f1c6e5e1e5e8g8d2d4e7f6
2:e2e4e7e5g1f3b8c6f1b5g8f6b1c3f8b4e1g1e8g8d2d3d7d6
3:e2e4e7e5g1f3b8c6d2d4e5d4f3d4g8f6d4c6b7c6e4e5d8e7d1e2f6d5
3:e2e4e7e5g1f3b8c6d2d4e5d4f3d4f8c5c1e3d8f6c2c3g8e7f1c4
3:e2e4e7e5g1f3b8c6d2d4e5d4f3d4d8h4b1c3f8b4f1e2h4e4d4b5
3:e2e4e7e5g1f3b8c6d2d4e5d4f3d4c6d4d1d4d7d6b1c3g8f6c1g5
4:e2e4e7e5g1f3b8c6f1c4g8f6f3g5d7d5e4d5c6a5c4b5c7c6d5c6b7c6b5e2h7h6
4:e2e4e7e5g1f3b8c6f1c4g8f6d2d3f8e7e1g1e8g8f1e1d7d6
4:e2e4e7e5g1f3b8c6f1c4g8f6d2d4e5d4e1g1f6e4f1e1d7d5c4d5d8d5b1c3d5a5
4:e2e4e7e5g1f3b8c6f1c4g8f6b1c3f6e4c3e4d7d5
5:e2e4e7e5f2f4e5f4g1f3g7g5h2h4g5g4f3e5
5:e2e4e7e5f2f4f8c5g1f3d7d6c2c3g8f6d2d4e5d4c3d4c5b4c1d2
5:e2e4e7e5f2f4d7d5e4d5e5e4d2d3g8f6d3e4f6e4g1f3f8c5d1e2
5:e2e4e7e5f2f4e5f4g1f3d7d6d2d4g7g5h2h4g5g4f3g1
5:e2e4e7e5f2f4e5f4g1f3d7d5e4d5g8f6f1c4f6d5e1g1
6:e2e4e7e5b1c3g8f6f2f4d7d5f4e5f6e4g1f3f8e7
6:e2e4e7e5b1c3b8c6f1c4g8f6d2d3f8c5f2f4
6:e2e4e7e5b1c3g8f6f2f4e5f4e4e5f6g8g1f3d7d6d2d4
6:e2e4e7e5b1c3f8c5g1f3d7d6d2d4e5d4f3d4g8f6f1e2
7:e2e4e7e5g1f3g8f6f3e5d7d6e5f3f6e4d2d4d6d5f1d3b8c6e1g1f8e7
7:e2e4e7e5g1f3g8f6d2d4f6e4f1d3d7d5f3e5b8d7
7:e2e4e7e5g1f3g8f6f3e5d7d6e5f3f6e4b1c3e4c3d2c3f8e7
7:e2e4e7e5g1f3g8f6b1c3b8c6d2d4e5d4f3d4f8b4
7:e2e4e7e5g1f3g8f6f3e5d7d6e5f7e8f7d2d4g7g6b1c3f7g7
8:e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3a7a6c1e3e7e5d4b3c8e6
8:e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3a7a6c1g5e7e6f2f4f8e7d1f3d8c7e1c1b8d7
8:e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3a7a6f1e2e7e5d4b3f8e7e1g1e8g8
8:e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3a7a6f1c4e7e6c4b3b7b5e1g1f8e7
8:e2e4c7c5g1f3d7d6f1b5c8d7b5d7d8d7e1g1g8f6
9:e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3g7g6c1e3f8g7f2f3e8g8d1d2b8c6
9:e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3g7g6f1e2f8g7e1g1e8g8c1e3b8c6
9:e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3g7g6c1e3f8g7f2f3e8g8d1d2b8c6e1c1d6d5
9:e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3g7g6f2f4b8c6d4c6b7c6e4e5f6d7
10:e2e4c7c5g1f3b8c6d2d4c5d4f3d4g8f6b1c3e7e5d4b5d7d6c1g5a7a6b5a3b7b5
10:e2e4c7c5g1f3b8c6d2d4c5d4f3d4g8f6b1c3e7e5d4b5d7d6c3d5f6d5e4d5c6b8c2c4f8e7
10:e2e4c7c5g1f3b8c6d2d4c5d4f3d4g8f6b1c3e7e5d4f3f8b4
10:e2e4c7c5g1f3b8c6f1b5g7g6e1g1f8g7f1e1e7e5
11:e2e4c7c5c2c3d7d5e4d5d8d5d2d4g8f6g1f3e7e6f1d3
11:e2e4c7c5c2c3g8f6e4e5f6d5d2d4c5d4g1f3b8c6f1c4d5b6c4b3
11:e2e4c7c5c2c3e7e6d2d4d7d5e4e5b8c6g1f3
11:e2e4c7c5c2c3d7d6d2d4g8f6f1d3
11:e2e4c7c5c2c3e7e5g1f3b8c6f1c4g8f6d2d3f8e7e1g1
12:e2e4e7e6d2d4d7d5b1c3g8f6c1g5f8e7e4e5f6d7g5e7d8e7f2f4e8g8
12:e2e4e7e6d2d4d7d5b1d2g8f6e4e5f6d7f1d3c7c5c2c3b8c6g1e2c5d4c3d4f7f6
12:e2e4e7e6d2d4d7d5e4d5e6d5g1f3g8f6f1d3f8d6e1g1e8g8
12:e2e4e7e6d2d4d7d5b1c3g8f6e4e5f6d7f2f4c7c5g1f3b8c6c1e3c5d4f3d4f8c5
12:e2e4e7e6d2d4d7d5e4e5c7c5c2c3b8c6g1f3d8b6
13:e2e4e7e6d2d4d7d5e4e5c7c5c2c3b8c6g1f3d8b6a2a3
13:e2e4e7e6d2d4d7d5e4e5c7c5c2c3b8c6g1f3d8b6a2a3g8h6b2b4c5d4c3d4h6f5c1b2
13:e2e4e7e6d2d4d7d5e4e5c7c5c2c3b8c6g1f3d8b6a2a3c5c4b1d2
13:e2e4e7e6d2d4d7d5e4e5c7c5c2c3b8c6g1f3c8d7f1e2g8e7e1g1e7f5
13:e2e4e7e6d2d4d7d5e4e5b7b6c2c3d8d7g1f3c8a6f1a6b8a6e1g1
14:e2e4c7c6d2d4d7d5b1c3d5e4c3e4c8f5e4g3f5g6h2h4h7h6g1f3b8d7
14:e2e4c7c6d2d4d7d5e4e5c8f5g1f3e7e6f1e2c6c5
14:e2e4c7c6d2d4d7d5e4d5c6d5f1d3b8c6c2c3g8f6c1f4c8g4
14:e2e4c7c6d2d4d7d5e4d5c6d5c2c4g8f6b1c3e7e6g1f3f8b4
14:e2e4c7c6b1c3d7d5g1f3c8g4h2h3g4f3d1f3e7e6
14:e2e4c7c6d2d4d7d5f2f3e7e6b1c3f8b4
15:e2e4d7d5e4d5d8d5b1c3d5a5d2d4g8f6g1f3c7c6f1c4c8f5
15:e2e4d7d5e4d5d8d5g1f3c8g4f1e2b8c6
15:e2e4d7d5e4e5c7c5c2c3b8c6d2d4c8f5
15:e2e4d7d5e4d5d8d5d2d4e7e5d4e5d5d1e1d1b8c6
15:e2e4d7d5e4d5d8d5b1c3d5a5b2b4a5b4a1b1b4d6
16:e2e4d7d6d2d4g8f6b1c3g7g6f2f4f8g7g1f3e8g8f1d3b8a6
16:e2e4d7d6d2d4g8f6b1c3g7g6g1f3f8g7f1e2e8g8e1g1c7c6
16:e2e4d7d6d2d4g8f6b1c3g7g6c1e3c7c6d1d2b7b5
16:e2e4d7d6d2d4g8f6b1c3g7g6c1g5f8g7d1d2c7c6
17:e2e4g8f6e4e5f6d5d2d4d7d6g1f3c8g4f1e2e7e6
17:e2e4g8f6e4e5f6d5d2d4d7d6c2c4d5b6f2f4d6e5f4e5b8c6c1e3c8f5
17:e2e4g8f6e4e5f6d5d2d4d7d6c2c4d5b6e5d6e7d6b1c3f8e7
17:e2e4g8f6b1c3d7d5e4d5f6d5f1c4d5b6c4b3b8c6
18:d2d4d7d5c2c4e7e6b1c3g8f6c1g5f8e7e2e3e8g8g1f3b8d7
18:d2d4d7d5c2c4e7e6b1c3g8f6c4d5e6d5c1g5f8e7e2e3c7c6d1c2e8g8f1d3b8d7
18:d2d4d7d5c2c4e7e6b1c3g8f6g1f3f8e7c1f4e8g8e2e3c7c5d4c5e7c5
18:d2d4d7d5c2c4e7e6g1f3g8f6g2g3f8e7f1g2e8g8e1g1d5c4
19:d2d4d7d5c2c4d5c4g1f3g8f6e2e3e7e6f1c4c7c5e1g1a7a6
19:d2d4d7d5c2c4d5c4g1f3a7a6e2e3b7b5a2a4c8b7a4b5a6b5a1a8b7a8b2b3
19:d2d4d7d5c2c4d5c4g1f3g8f6e2e3c8g4f1c4e7e6h2h3g4h5b1c3
19:d2d4d7d5c2c4d5c4g1f3c7c5d4d5e7e6b1c3e6d5d1d5
20:d2d4d7d5c2c4c7c6g1f3g8f6b1c3d5c4a2a4c8f5e2e3e7e6f1c4f8b4
20:d2d4d7d5c2c4c7c6c4d5c6d5b1c3g8f6g1f3b8c6c1f4c8f5
20:d2d4d7d5c2c4c7c6g1f3g8f6e2e3c8f5b1c3e7e6f3h4f5g6
20:d2d4d7d5c2c4c7c6b1c3g8f6g1f3d5c4e2e4b7b5e4e5f6d5
21:d2d4d7d5c1f4g8f6e2e3c7c5c2c3b8c6b1d2e7e6g1f3f8d6f4g3
21:d2d4g8f6c1f4g7g6e2e3f8g7g1f3e8g8f1e2d7d6h2h3
21:d2d4d7d5c1f4c7c5e2e3b8c6c2c3d8b6d1b3
21:d2d4d7d5c1f4c8f5e2e3e7e6c2c4
21:d2d4d7d5c1f4g8f6e2e3e7e6b1d2f8d6f4g3e8g8f1d3c7c5c2c3b8c6g1f3d6g3h2g3
22:d2d4g8f6c2c4e7e6g2g3d7d5f1g2f8e7g1f3e8g8e1g1d5c4d1c2a7a6
22:d2d4g8f6c2c4e7e6g2g3d7d5f1g2f8e7g1f3e8g8e1g1c7c6d1c2b8d7b1d2b7b6e2e4
22:d2d4g8f6c2c4e7e6g2g3d7d5f1g2d5c4g1f3a7a6e1g1b8c6e2e3
22:d2d4g8f6c2c4e7e6g2g3f8b4c1d2b4e7f1g2d7d5g1f3e8g8e1g1
23:d2d4g8f6c2c4e7e6b1c3f8b4e2e3e8g8f1d3d7d5g1f3c7c5e1g1
23:d2d4g8f6c2c4e7e6b1c3f8b4d1c2e8g8a2a3b4c3c2c3d7d5
23:d2d4g8f6c2c4e7e6b1c3f8b4a2a3b4c3b2c3c7c5e2e3b8c6f1d3e8g8
23:d2d4g8f6c2c4e7e6b1c3f8b4f2f3d7d5a2a3b4c3b2c3c7c5
23:d2d4g8f6c2c4e7e6b1c3f8b4c1g5h7h6g5h4c7c5d4d5d7d6
24:d2d4g8f6c2c4e7e6g1f3b7b6g2g3c8a6b2b3f8b4c1d2b4e7
24:d2d4g8f6c2c4e7e6g1f3b7b6a2a3c8b7b1c3d7d5c4d5f6d5
24:d2d4g8f6c2c4e7e6g1f3b7b6e2e3c8b7f1d3d7d5e1g1f8d6
24:d2d4g8f6c2c4e7e6g1f3b7b6b1c3f8b4c1g5c8b7e2e3h7h6g5h4
25:d2d4g8f6c2c4g7g6b1c3f8g7e2e4d7d6g1f3e8g8f1e2e7e5e1g1b8c6
25:d2d4g8f6c2c4g7g6b1c3f8g7e2e4d7d6f2f3e8g8c1e3c7c5g1e2b8c6
25:d2d4g8f6c2c4g7g6b1c3f8g7e2e4d7d6f2f4e8g8g1f3c7c5d4d5e7e6
25:d2d4g8f6c2c4g7g6g1f3f8g7g2g3e8g8f1g2d7d6e1g1b8d7b1c3e7e5
25:d2d4g8f6c2c4g7g6b1c3f8g7e2e4d7d6g1f3e8g8f1e2e7e5d4e5d6e5d1d8f8d8c1g5d8e8
26:d2d4g8f6c2c4g7g6b1c3d7d5c4d5f6d5e2e4d5c3b2c3f8g7g1f3c7c5
26:d2d4g8f6c2c4g7g6b1c3d7d5g1f3f8g7d1b3d5c4b3c4e8g8e2e4a7a6
26:d2d4g8f6c2c4g7g6b1c3d7d5c1f4f8g7e2e3c7c5d4c5d8a5
26:d2d4g8f6c2c4g7g6b1c3d7d5c4d5f6d5e2e4d5c3b2c3f8g7f1c4c7c5g1e2b8c6c1e3e8g8e1g1c8g4
27:d2d4g8f6c2c4c7c5d4d5e7e6b1c3e6d5c4d5d7d6e2e4g7g6
27:d2d4g8f6c2c4c7c5d4d5e7e6b1c3e6d5c4d5d7d6g1f3g7g6e2e4f8g7f1e2e8g8e1g1f8e8
27:d2d4g8f6c2c4c7c5d4d5e7e6b1c3e6d5c4d5d7d6e2e4g7g6f2f4f8g7f1b5f6d7
27:d2d4g8f6c2c4c7c5g1f3c5d4f3d4e7e6
28:d2d4f7f5g2g3g8f6f1g2e7e6g1f3f8e7e1g1e8g8c2c4d7d6
28:d2d4f7f5e2e4f5e4b1c3g8f6c1g5b8c6
28:d2d4f7f5b1c3d7d5c1g5g8f6g5f6e7f6
28:d2d4f7f5c1g5g7g6b1c3f8g7
29:c2c4e7e5b1c3g8f6g1f3b8c6g2g3d7d5c4d5f6d5f1g2d5b6
29:c2c4c7c5b1c3b8c6g2g3g7g6f1g2f8g7g1f3g8f6e1g1e8g8d2d4
29:c2c4g8f6b1c3e7e6g1f3d7d5d2d4
29:c2c4e7e6g1f3d7d5g2g3g8f6f1g2f8e7e1g1e8g8d2d4
29:c2c4e7e5b1c3f8b4c3d5b4e7d2d4
30:g1f3d7d5g2g3g8f6f1g2c7c6e1g1c8g4d2d3b8d7
30:g1f3d7d5g2g3c7c5f1g2b8c6e1g1g8f6d2d4
30:g1f3g8f6g2g3g7g6f1g2f8g7e1g1e8g8d2d4d7d6c2c4
30:g1f3d7d5g2g3g8f6f1g2c8f5e1g1e7e6d2d3f8e7b1d2e8g8d1e1
31:e2e4e7e5g1f3b8c6b1c3g8f6f1b5f8b4e1g1e8g8d2d3d7d6c1g5
31:e2e4e7e5g1f3b8c6b1c3g8f6f1b5c6d4b5a4f8c5f3e5e8g8e5d3
31:e2e4e7e5g1f3b8c6b1c3g7g6d2d4e5d4f3d4f8g7c1e3
32:e2e4e7e5g1f3b8c6f1c4f8c5b2b4c5b4c2c3b4a5d2d4e5d4e1g1
32:e2e4e7e5g1f3b8c6f1c4f8c5b2b4c5b6a2a4a7a6b1c3g8f6c3d5
32:e2e4e7e5g1f3b8c6f1c4f8c5b2b4c5b4c2c3b4e7d2d4c6a5f3e5a5c4e5c4
33:e2e4e7e5g1f3d7d6d2d4g8f6b1c3b8d7f1c4f8e7e1g1e8g8
33:e2e4e7e5g1f3d7d6f1c4f8e7d2d4e5d4f3d4g8f6b1c3e8g8
33:e2e4e7e5g1f3d7d6d2d4g8f6d4e5f6e4d1d5e4c5c1g5d8d7
34:e2e4e7e5g1f3b8c6d2d4e5d4f1c4g8f6e4e5d7d5c4b5f6e4f3d4c8d7
34:e2e4e7e5g1f3b8c6d2d4e5d4f1c4f8c5c2c3g8f6c3d4c5b4b1c3f6e4e1g1
34:e2e4e7e5g1f3b8c6d2d4e5d4f1c4f8b4c2c3d4c3e1g1
35:e2e4c7c5g1f3e7e6d2d4c5d4f3d4b8c6b1c3d8c7c1e3a7a6d1d2g8f6
35:e2e4c7c5g1f3e7e6d2d4c5d4f3d4b8c6d4b5d7d6c2c4g8f6b1c3a7a6b5a3
35:e2e4c7c5g1f3e7e6d2d4c5d4f3d4b8c6b1c3d8c7f1e2a7a6e1g1g8f6
36:e2e4c7c5g1f3e7e6d2d4c5d4f3d4a7a6f1d3f8c5d4b3c5e7e1g1d7d6
36:e2e4c7c5g1f3e7e6d2d4c5d4f3d4a7a6c2c4g8f6b1c3f8b4
36:e2e4c7c5g1f3e7e6d2d4c5d4f3d4a7a6b1c3d8c7f1d3g8f6e1g1f8c5
37:e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3e7e6f1e2f8e7e1g1e8g8c1e3b8c6
37:e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3e7e6g2g4h7h6h2h4b8c6
37:e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3e7e6f2f4a7a6f1e2f8e7e1g1e8g8
38:e2e4c7c5g1f3b8c6d2d4c5d4f3d4g7g6b1c3f8g7c1e3g8f6f1c4e8g8c4b3d7d6
38:e2e4c7c5g1f3b8c6d2d4c5d4f3d4g7g6c2c4f8g7c1e3g8f6b1c3e8g8f1e2d7d6
38:e2e4c7c5g1f3b8c6d2d4c5d4f3d4g7g6b1c3f8g7c1e3g8f6d4c6b7c6e4e5f6g8f2f4
39:e2e4c7c5b1c3b8c6g2g3g7g6f1g2f8g7d2d3d7d6c1e3e7e5d1d2
39:e2e4c7c5b1c3e7e6g2g3d7d5e4d5e6d5f1g2g8f6g1e2
39:e2e4c7c5b1c3d7d6f2f4b8c6g1f3g7g6f1b5
40:e2e4c7c5d2d4c5d4c2c3d4c3b1c3b8c6g1f3d7d6f1c4e7e6e1g1
40:e2e4c7c5d2d4c5d4c2c3g8f6e4e5f6d5g1f3b8c6f1c4d5b6c4b3
40:e2e4c7c5d2d4c5d4c2c3d7d5e4d5d8d5c3d4b8c6g1f3
41:e2e4e7e6d2d4d7d5b1c3f8b4e4e5c7c5a2a3b4c3b2c3g8e7d1g4d8c7
41:e2e4e7e6d2d4d7d5b1c3f8b4e4d5e6d5f1d3b8c6a2a3b4e7g1f3c8g4
41:e2e4e7e6d2d4d7d5b1c3f8b4a2a3b4c3b2c3d5e4d1g4g8f6g4g7h8g8g7h6
42:e2e4g7g6d2d4f8g7b1c3d7d6c1e3a7a6d1d2b7b5
42:e2e4g7g6d2d4f8g7c2c4d7d6b1c3b8c6c1e3e7e5
42:e2e4g7g6d2d4f8g7g1f3d7d6f1c4g8f6d1e2e8g8
43:d2d4d7d5c2c4c7c6g1f3g8f6b1c3e7e6e2e3b8d7f1d3d5c4d3c4b7b5
43:d2d4d7d5c2c4c7c6g1f3g8f6b1c3e7e6c1g5h7h6g5f6d8f6
43:d2d4d7d5c2c4c7c6g1f3g8f6b1c3e7e6e2e3b8d7d1c2f8d6f1d3e8g8
44:d2d4d7d5c2c4e7e6b1c3c7c5c4d5e6d5g1f3b8c6g2g3g8f6f1g2f8e7e1g1e8g8
44:d2d4d7d5c2c4e7e6b1c3c7c5c4d5e6d5d4c5d5d4c3a4b7b5c5b6a7b6
44:d2d4d7d5c2c4e7e6g1f3c7c5e2e3g8f6b1c3b8c6a2a3c5d4e3d4f8e7
45:d2d4g8f6c2c4c7c5d4d5b7b5c4b5a7a6b5a6g7g6b1c3c8a6e2e4a6f1e1f1d7d6
45:d2d4g8f6c2c4c7c5d4d5b7b5c4b5a7a6b5b6d8b6b1c3d7d6e2e4g7g6
45:d2d4g8f6c2c4c7c5d4d5b7b5g1f3g7g6c4b5a7a6
46:d2d4g8f6c2c4e7e5d4e5f6g4c1f4b8c6g1f3f8b4b1d2d8e7e2e3g4e5
46:d2d4g8f6c2c4e7e5d4e5f6g4g1f3f8c5e2e3b8c6f1e2g4e5
46:d2d4g8f6c2c4e7e5d4e5f6g4e2e4g4e5f2f4e5g6g1f3f8b4
47:d2d4g8f6c2c4e7e6g1f3f8b4c1d2d8e7g2g3b8c6f1g2b4d2b1d2d7d6e1g1e6e5
47:d2d4g8f6c2c4e7e6g1f3f8b4b1d2b7b6a2a3b4d2c1d2c8b7
47:d2d4g8f6c2c4e7e6g1f3f8b4b1c3e8g8
48:d2d4g8f6c1g5f6e4g5f4d7d5e2e3c7c5f1d3c5d4d3e4d5e4e3d4
48:d2d4g8f6c1g5e7e6e2e4h7h6g5f6d8f6g1f3
48:d2d4g8f6c1g5d7d5g5f6e7f6e2e3f8d6c2c4
48:d2d4g8f6c1g5c7c5g5f6g7f6d4d5
49:e2e4e7e6d2d3d7d5b1d2g8f6g1f3c7c5g2g3b8c6f1g2f8e7e1g1e8g8f1e1b7b5e4e5f6d7
49:e2e4c7c5g1f3e7e6d2d3b8c6g2g3d7d5b1d2g8f6f1g2f8e7e1g1
49:e2e4e7e6d2d3d7d5b1d2d5e4d3e4e6e5g1f3b8c6c2c3
50:d2d4d7d5g1f3g8f6e2e3e7e6f1d3c7c5c2c3b8c6b1d2f8d6e1g1e8g8d4c5d6c5e3e4
50:d2d4d7d5g1f3g8f6e2e3c8f5c2c4e7e6b1c3c7c6f3h4
50:d2d4g8f6g1f3g7g6e2e3f8g7f1e2e8g8e1g1d7d6c2c4`;
/* Noms français des ouvertures : position, camp au trait, nom */
const NOMSO = `rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w|Partie ouverte
rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b|Partie ouverte
r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w|Partie ouverte
r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b|Partie espagnole
r1bqkbnr/1ppp1ppp/p1B5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b|Espagnole, variante d’échange
r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 w|Espagnole fermée
r1bq1rk1/2p1bppp/p1n2n2/1p1pp3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w|Espagnole, attaque Marshall
r1bq1rk1/2p1bppp/p2p1n2/np2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 w|Espagnole fermée, variante Tchigorine
rnbq1rk1/2p1bppp/p2p1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 w|Espagnole fermée, variante Breyer
r2q1rk1/1bp1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 w|Espagnole fermée, variante Zaïtsev
r1bqkb1r/1ppp1ppp/p1n5/4p3/B3n3/5N2/PPPP1PPP/RNBQ1RK1 w|Espagnole ouverte
r2qkb1r/1bpp1ppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQ1RK1 w|Espagnole, variante d’Arkhangelsk
r1bqkbnr/1pp2ppp/p1np4/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w|Espagnole, défense Steinitz différée
r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w|Espagnole, défense berlinoise
r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w|Espagnole, défense Steinitz
r1bqkbnr/pppp2pp/2n5/1B2pp2/4P3/5N2/PPPP1PPP/RNBQK2R w|Espagnole, gambit Schliemann
r1bqkbnr/pppp1ppp/8/1B2p3/3nP3/5N2/PPPP1PPP/RNBQK2R w|Espagnole, défense Bird
r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQK2R w|Espagnole, défense classique
r1bqkb1r/ppppnppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w|Espagnole, défense Cozio
r1bqkbnr/pppp1p1p/2n3p1/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w|Espagnole, défense du fianchetto
r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b|Partie italienne
r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b|Partie italienne, giuoco piano
r1bqk1nr/pppp1ppp/2n5/2b1p3/1PB1P3/5N2/P1PP1PPP/RNBQK2R b|Gambit Evans
r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w|Défense des deux cavaliers
r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w|Contre-attaque Traxler
r1bqkb1r/ppp2Npp/2n5/3np3/2B5/8/PPPP1PPP/RNBQK2R b|Attaque Fegatello
r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w|Défense hongroise
r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b|Partie écossaise
r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b|Gambit écossais
r1bqkbnr/pppp1ppp/2n5/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b|Gambit Göring
r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b|Partie des trois cavaliers
r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w|Partie des quatre cavaliers
r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b|Quatre cavaliers, variante écossaise
r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b|Partie Ponziani
rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w|Défense Petroff
rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w|Défense Philidor
rnbqkbnr/pppp2pp/8/4pp2/4P3/5N2/PPPP1PPP/RNBQKB1R w|Gambit letton
rnbqkbnr/ppp2ppp/8/3pp3/4P3/5N2/PPPP1PPP/RNBQKB1R w|Gambit éléphant
rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w|Défense Damiano
rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b|Gambit du roi
rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPP2PP/RNBQKBNR w|Gambit du roi accepté
rnbqk1nr/pppp1ppp/8/2b1p3/4PP2/8/PPPP2PP/RNBQKBNR w|Gambit du roi refusé
rnbqkbnr/ppp2ppp/8/3pp3/4PP2/8/PPPP2PP/RNBQKBNR w|Contre-gambit Falkbeer
rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b|Partie viennoise
rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b|Gambit viennois
rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b|Partie du fou
rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b|Partie du centre
rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b|Gambit danois
rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b|Sortie précoce de la dame
rnbqkbnr/pppp1ppp/8/4p3/4P3/5Q2/PPPP1PPP/RNB1KBNR b|Sortie précoce de la dame
rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w|Défense sicilienne
rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b|Sicilienne ouverte
rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w|Sicilienne Najdorf
rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b|Najdorf, attaque anglaise
rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b|Najdorf, attaque Fischer-Sozine
rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w|Sicilienne Dragon
rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b|Dragon, attaque yougoslave
rnbqkb1r/pp3ppp/3ppn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w|Sicilienne Scheveningen
rnbqkb1r/pp3ppp/3ppn2/8/3NP1P1/2N5/PPP2P1P/R1BQKB1R b|Scheveningen, attaque Keres
r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w|Sicilienne classique
r1bqkb1r/pp2pppp/2np1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b|Sicilienne, attaque Richter-Rauzer
r1bqkb1r/pp2pppp/2np1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b|Sicilienne, attaque Sozine
r1bqkb1r/pp1p1ppp/2n2n2/4p3/3NP3/2N5/PPP2PPP/R1BQKB1R w|Sicilienne Sveshnikov
r1bqkbnr/pp1p1ppp/2n5/4p3/3NP3/8/PPP2PPP/RNBQKB1R w|Sicilienne Kalashnikov
r1bqkbnr/pp1ppp1p/2n3p1/8/3NP3/8/PPP2PPP/RNBQKB1R w|Dragon accéléré
r1bqkbnr/pp1ppp1p/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R b|Dragon accéléré, étau de Maroczy
r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w|Sicilienne Taimanov
rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w|Sicilienne Kan
rnbqk2r/pp1p1ppp/4pn2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w|Sicilienne, variante du clouage
r1bqkb1r/pp1p1ppp/2n1pn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w|Sicilienne des quatre cavaliers
r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b|Sicilienne, attaque Rossolimo
rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b|Sicilienne, attaque de Moscou
rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b|Sicilienne Alapin
rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b|Sicilienne fermée
r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b|Sicilienne, attaque Grand Prix
rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b|Sicilienne, attaque Grand Prix
rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b|Sicilienne, gambit au centre
rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b|Gambit Morra
rnbqkbnr/pp1ppppp/8/2p5/1P2P3/8/P1PP1PPP/RNBQKBNR b|Sicilienne, gambit de l’aile
rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b|Sicilienne, attaque du fou c4
rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w|Sicilienne hyper-accélérée
rnbqkb1r/pp1ppppp/5n2/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w|Sicilienne, variante Nimzowitsch
rnbqkbnr/1p1ppppp/p7/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w|Sicilienne O’Kelly
rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w|Défense française
rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b|Française, variante d’avance
rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b|Française, variante d’échange
rnbqkbnr/ppp2ppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w|Française, variante d’échange
rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b|Française, variante Tarrasch
rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w|Française, variante Winawer
rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w|Française, variante classique
rnbqk2r/ppp2ppp/4pn2/3p2B1/1b1PP3/2N5/PPP2PPP/R2QKBNR w|Française, variante MacCutcheon
rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b|Française, variante Steinitz
rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w|Française, variante Rubinstein
rnbqkbnr/pppp1ppp/4p3/8/4P3/3P4/PPP2PPP/RNBQKBNR b|Française, attaque est-indienne
rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w|Défense Caro-Kann
rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b|Caro-Kann, variante d’avance
rnbqkbnr/pp2pppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w|Caro-Kann, variante d’échange
rnbqkbnr/pp2pppp/8/3p4/2PP4/8/PP3PPP/RNBQKBNR b|Caro-Kann, attaque Panov
rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w|Caro-Kann, variante classique
r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w|Caro-Kann, variante Karpov
rnbqkbnr/pp2pppp/2p5/3p4/3PP3/5P2/PPP3PP/RNBQKBNR b|Caro-Kann, variante fantaisie
rnbqkbnr/pp2pppp/2p5/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b|Caro-Kann, deux cavaliers
rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w|Défense scandinave
rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w|Scandinave moderne
rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w|Défense Pirc
rnbqkb1r/ppp1pp1p/3p1np1/8/3PPP2/2N5/PPP3PP/R1BQKBNR b|Pirc, attaque autrichienne
rnbqkbnr/pppppp1p/6p1/8/4P3/8/PPPP1PPP/RNBQKBNR w|Défense moderne
rnbqkb1r/pppppppp/5n2/8/4P3/8/PPPP1PPP/RNBQKBNR w|Défense Alekhine
rnbqkb1r/ppp1pppp/1n1p4/4P3/2PP1P2/8/PP4PP/RNBQKBNR b|Alekhine, attaque des quatre pions
r1bqkbnr/pppppppp/2n5/8/4P3/8/PPPP1PPP/RNBQKBNR w|Défense Nimzowitsch
rnbqkbnr/p1pppppp/1p6/8/4P3/8/PPPP1PPP/RNBQKBNR w|Défense Owen
rnbqkbnr/1ppppppp/p7/8/4P3/8/PPPP1PPP/RNBQKBNR w|Défense Saint-Georges
rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w|Partie du pion dame
rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b|Gambit dame
rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w|Gambit dame accepté
rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w|Gambit dame refusé
rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w|Gambit dame refusé, variante d’échange
r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w|Gambit dame refusé, variante orthodoxe
rnbq1rk1/p1p1bpp1/1p2pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w|Gambit dame refusé, variante Tartakower
rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b|Gambit dame refusé, fou en f4
rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w|Défense Tarrasch
rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w|Défense semi-Tarrasch
rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w|Défense Ragozine
rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w|Défense slave
rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w|Slave, variante d’échange
rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w|Slave, variante principale
rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w|Défense semi-slave
r1bqkb1r/p2n1ppp/2p1pn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w|Semi-slave, variante de Meran
rnbqkb1r/pp3ppp/2p1pn2/6B1/2pP4/2N2N2/PP2PPPP/R2QKB1R w|Semi-slave, variante Botvinnik
rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w|Contre-gambit Albin
r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w|Défense Tchigorine
rn1qkbnr/ppp1pppp/8/3p1b2/2PP4/8/PP2PPPP/RNBQKBNR w|Défense balte
rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b|Système de Londres
rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b|Système de Londres
rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b|Système de Londres
rnbqkb1r/pppp1ppp/4pn2/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b|Système de Londres
rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b|Système de Londres
rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b|Système Colle
rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b|Attaque Richter-Veresov
rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b|Partie du pion dame, Cc3
rnbqkbnr/ppp1pppp/8/3p4/3PP3/8/PPP2PPP/RNBQKBNR b|Gambit Blackmar-Diemer
rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w|Défense indienne
rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR w|Défense indienne
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR w|Défense nimzo-indienne
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR b|Nimzo-indienne, variante Rubinstein
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PPQ1PPPP/R1B1KBNR b|Nimzo-indienne, variante classique
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/P1N5/1P2PPPP/R1BQKBNR b|Nimzo-indienne, variante Sämisch
rnbqk2r/pppp1ppp/4pn2/6B1/1bPP4/2N5/PP2PPPP/R2QKBNR b|Nimzo-indienne, variante de Leningrad
rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w|Défense ouest-indienne
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w|Défense bogo-indienne
rnbqkb1r/pppp1ppp/4pn2/8/2PP4/6P1/PP2PP1P/RNBQKBNR b|Partie catalane
rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/6P1/PP2PP1P/RNBQKBNR b|Partie catalane
rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b|Partie catalane
rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w|Défense est-indienne
rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w|Est-indienne, variante classique
r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w|Est-indienne, variante Mar del Plata
rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2P2/PP4PP/R1BQKBNR b|Est-indienne, variante Sämisch
rnbqk2r/ppp1ppbp/3p1np1/8/2PPPP2/2N5/PP4PP/R1BQKBNR b|Est-indienne, attaque des quatre pions
rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b|Est-indienne, variante du fianchetto
rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w|Défense Grünfeld
rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b|Grünfeld, variante d’échange
rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b|Grünfeld, variante russe
rnbqkb1r/pp1ppppp/5n2/2p5/2PP4/8/PP2PPPP/RNBQKBNR w|Défense Benoni
rnbqkb1r/pp1p1ppp/4pn2/2pP4/2P5/8/PP2PPPP/RNBQKBNR w|Benoni moderne
rnbqkb1r/p2ppppp/5n2/1ppP4/2P5/8/PP2PPPP/RNBQKBNR w|Gambit Benko
rnbqkbnr/pp1ppppp/8/2p5/3P4/8/PPP1PPPP/RNBQKBNR w|Défense Benoni
rnbqkb1r/pppp1ppp/5n2/4p3/2PP4/8/PP2PPPP/RNBQKBNR w|Gambit de Budapest
rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/8/PP2PPPP/RNBQKBNR w|Vieille défense indienne
rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b|Attaque Trompowsky
rnbqkb1r/pppp1ppp/4pn2/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b|Attaque Torre
rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b|Attaque Torre
rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR w|Défense hollandaise
rnbqkb1r/ppppp2p/5np1/5p2/3P4/6P1/PPP1PPBP/RNBQK1NR w|Hollandaise, variante de Leningrad
rnbqkb1r/ppp3pp/4pn2/3p1p2/2PP4/6P1/PP2PPBP/RNBQK1NR w|Hollandaise, mur de pierre
rnbqkbnr/ppppp1pp/8/5p2/3PP3/8/PPP2PPP/RNBQKBNR b|Gambit Staunton
rnbqkbnr/p1pppppp/8/1p6/3P4/8/PPP1PPPP/RNBQKBNR w|Défense polonaise
rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b|Partie anglaise
rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w|Anglaise, sicilienne inversée
rnbqkbnr/pp1ppppp/8/2p5/2P5/8/PP1PPPPP/RNBQKBNR w|Anglaise symétrique
rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b|Ouverture Réti
rnbqkbnr/ppp1pppp/8/3p4/8/5NP1/PPPPPP1P/RNBQKB1R b|Réti, système est-indien
rnbqkbnr/pppppppp/8/8/8/6P1/PPPPPP1P/RNBQKBNR b|Ouverture avec fianchetto roi
rnbqkbnr/pppppppp/8/8/8/1P6/P1PPPPPP/RNBQKBNR b|Ouverture Larsen
rnbqkbnr/pppppppp/8/8/5P2/8/PPPPP1PP/RNBQKBNR b|Ouverture Bird
rnbqkbnr/pppp1ppp/8/4p3/5P2/8/PPPPP1PP/RNBQKBNR w|Gambit From
rnbqkbnr/pppppppp/8/8/1P6/8/P1PPPPPP/RNBQKBNR b|Ouverture Sokolsky
rnbqkbnr/pppppppp/8/8/6P1/8/PPPPPP1P/RNBQKBNR b|Ouverture Grob
rnbqkbnr/pppppppp/8/8/8/2N5/PPPPPPPP/R1BQKBNR b|Ouverture du cavalier dame
rnbqkbnr/pppppppp/8/8/8/4P3/PPPP1PPP/RNBQKBNR b|Ouverture Van’t Kruijs
rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b|Ouverture du pion roi
rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b|Ouverture du pion dame
rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w|Gambit dame refusé
rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w|Gambit dame refusé
rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b|Gambit dame refusé
rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w|Gambit dame refusé
rnbqk1nr/ppp1bppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w|Gambit dame refusé
rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b|Gambit dame refusé
rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b|Gambit dame
rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b|Partie du pion dame
rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w|Partie du pion dame
rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b|Partie du pion dame
rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b|Système Colle
rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w|Défense slave
rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w|Défense slave
rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b|Défense slave
rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b|Défense slave
rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b|Défense indienne
rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w|Défense est-indienne
rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR w|Défense est-indienne
rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w|Défense est-indienne
rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w|Défense est-indienne
rnbqkbnr/pppppp1p/6p1/8/3P4/8/PPP1PPPP/RNBQKBNR w|Défense moderne
rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w|Défense française
rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w|Défense Caro-Kann
rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w|Défense Pirc
rnbqk1nr/ppp1ppbp/3p2p1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w|Défense moderne
r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w|Défense sicilienne
rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w|Défense sicilienne
rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w|Défense sicilienne
r1bqkbnr/pp1ppppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b|Sicilienne ouverte
rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b|Sicilienne ouverte
rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b|Sicilienne ouverte
rnbqkbnr/pppp1ppp/4p3/8/2P5/8/PP1PPPPP/RNBQKBNR w|Partie anglaise
rnbqkb1r/pppppppp/5n2/8/2P5/8/PP1PPPPP/RNBQKBNR w|Partie anglaise
rnbqkbnr/pp1ppppp/2p5/8/2P5/8/PP1PPPPP/RNBQKBNR w|Partie anglaise
rnbqkbnr/pppppp1p/6p1/8/2P5/8/PP1PPPPP/RNBQKBNR w|Partie anglaise
rnbqkb1r/pppppppp/5n2/8/2P5/2N5/PP1PPPPP/R1BQKBNR b|Partie anglaise
rnbqkbnr/pp1ppppp/8/2p5/2P5/5N2/PP1PPPPP/RNBQKB1R b|Anglaise symétrique
rnbqkbnr/ppp1pppp/8/3p4/8/5N2/PPPPPPPP/RNBQKB1R w|Ouverture Réti
rnbqkb1r/pppppppp/5n2/8/8/5N2/PPPPPPPP/RNBQKB1R w|Ouverture Réti
rnbqkbnr/ppp1pppp/8/3p4/2P5/5N2/PP1PPPPP/RNBQKB1R b|Ouverture Réti
rnbqkb1r/ppp1pppp/5n2/3p4/8/5NP1/PPPPPPBP/RNBQK2R b|Réti, système est-indien
r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w|Partie italienne
r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b|Partie italienne
r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b|Partie italienne
r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w|Partie italienne
r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b|Partie italienne`;
