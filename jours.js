
const jours = {
  1: {
    titre: "La convocation mystérieuse",

    histoire: "Le 1er décembre commence comme une journée ordinaire au Pôle Nord. Enfin... aussi ordinaire qu’une journée au Pôle Nord puisse l’être. Les lutins emballent les cadeaux. Les rennes s’entraînent au décollage. Les machines ronronnent dans la grande fabrique...\n\nTon petit déjeuner est presque terminé… quand tu aperçois une enveloppe mystérieuse. Un flocon argenté remplace le timbre. À l'intérieur, tu découvres une carte avec un message tout aussi mystérieux.\n\n« Nous avons repéré tes talents. Ils pourraient être utiles au Pôle Nord. Si tu acceptes cette convocation, déchiffre le message ci-dessous et découvre où tu dois te rendre. Tu as jusqu’à ce soir. »\n\nPas de signature. Pas d’explication. Juste une étrange série de symboles.\n\nQui peut bien envoyer ce genre de courrier ?\n\n",

    complements: [
      {
        type: "enigme",
        titre: "🧩 Code Pig Pen",
        contenu: "Déchiffre le message pour savoir où tu dois te rendre.",
        image: "images/Jour1_enigme.png",
        reponse: "La cabane des lutins",
        messageSucces: "Aussitôt le message déchiffré, tu te rends à la cabane des lutins cachée derrière le grand sapin du village. À l’intérieur, une lutine portant un pull rouge t’attend. Elle semble ravie de te voir… ou peut-être est-ce simplement parce qu’elle vient de retrouver son chocolat chaud !\n\n« Ah ! Te voilà enfin !  Je suis chargée du recrutement pour le Bureau des Affaires Secrètes du Pôle Nord. Nous recherchons de nouvelles recrues. Mais attention : aimer Noël ne suffit pas. Il va falloir nous prouver ce que tu sais faire !\n\n Si tu acceptes de passer les épreuves, reviens ici demain. Et surtout, ne parle de cette convocation à personne… C’est une affaire secrète, après tout ! ",
        messageErreur: "Pas tout à fait ! Essaie encore."
      }
    ],

    cadeau: 6
  },

  2: {
    titre: "Le sens de l'observation",
    imageHistoire: "images/Jour2_fiche_1_tampon.png",
    histoire: "Le lendemain, tu retournes à la cabane où la lutine recruteuse t'attend. Elle te conduit dans une salle étrange où sont entassés des objets en tout genre : des jouets, des boîtes, des outils, des peluches, des rubans et même un canard en plastique coiffé d'un bonnet de Noël.\n\n« Première règle d'une bonne agente : savoir observer. Ici, un détail peut faire toute la différence entre une mission réussie et une catastrophe ! Pour cette épreuve, vous allez devoir faire preuve d'observation… et peut-être apprendre à faire confiance.»\n\nAlors que tu observes la pièce, une autre jeune fille entre. Il s'agit d'une autre candidate au recrutement.\n\nLa lutine recruteuse vous explique que vous allez passer une épreuve d'observation. Elle vous demande combien d'ours en peluche sont cachés dans la pièce.\n\nAprès quelques secondes de réflexion, vous vous concertez et vous vous exclamez en même temps : « Cinq !»\n\nLa lutine recruteuse examine votre réponse avec attention.\n\n« Bravo ! Vous avez compris qu'une agente ne doit pas seulement savoir observer. Elle doit aussi savoir écouter les autres et rassembler les informations dont elle dispose. Au Pôle Nord, c'est une qualité précieuse.»\n\nElle ajoute, en soupirant :\n\n« Il arrive que des objets disparaissent, que des documents changent de place… ou que certains lutins jurent avoir rangé quelque chose alors qu'ils l'ont laissé dans le réfrigérateur. Ne me demandez pas comment j'ai retrouvé les clés du traîneau la semaine dernière…»\n\nLa lutine inscrit un premier point sur ta fiche de candidature. Une épreuve réussie !",

    complements: [
        {
        type: "anecdote",
        titre: "🌟Le savais-tu ?",
        contenu: "Le vrai pôle Nord ? Il se trouve au milieu de l'océan Arctique, sur une banquise, et non sur un continent.",
        }

    ],

    cadeau: 8
  },

  3: {
    titre: "Le laboratoire des codes",

    histoire: "Après l'épreuve d'observation, la lutine recruteuse vous conduit dans un laboratoire rempli de machines, d'écrans et de boutons colorés.\n\nUn lutin informaticien surgit de derrière un ordinateur, les cheveux en bataille.\n\n« J'ai préparé un message codé pour tester vos capacités. Enfin, je crois. J'ai peut-être changé le code hier soir. Ou avant-hier. Bref, débrouillez-vous ! »\n\nLe lutin vous tend des feuilles sur lesquelles les lettres de l'alphabet sont rangées dans un ordre étrange.\n\nTu observes attentivement ta feuille. Les lettres semblent avoir été remplacées par des symboles selon une règle précise… mais laquelle ?\n\nTu te tournes vers l'autre candidate. Peut-être que vos deux feuilles, qui ne sont pas tout à fait identiques, vous permettront de percer ce mystère !",

    complements: [
      {
        type: "enigme",
        titre: "🧩 Message secret",
        contenu: "Déchiffre le message pour découvrir où se trouve ta prochaine mission.",
        image: "images/Jour3_message_crypte.png",
        reponse: "Atelier",
        messageSucces: "Le lutin informaticien est épaté.\n\n« Excellent ! Vous êtes bien plus efficaces que le service informatique. Bon, c'est vrai que le service informatique, c'est moi. »\n\nLa lutine recruteuse consulte vos fiches et y appose un nouveau tampon.\n\n« Très bien ! Vous savez maintenant observer et décrypter des messages. Je vous attends demain, sans faute, à l'atelier de fabrication des jouets. Et je vous conseille de mettre des chaussures solides… on ne sait jamais ce qui peut tomber de ces machines ! »",
        messageErreur: "Oups, ce n'est pas ça ! Vérifie les correspondances entre les lettres et les symboles, puis essaie encore."
      }
    ],

    cadeau: 15
  },

  4: {
    titre: "L'atelier en panne (1/2)",
    imageHistoire: "images/Jour4_atelier.png",
    histoire: "À peine as-tu franchi la porte de l'atelier des jouets qu'un vacarme terrible retentit.\n\nCLAC ! CLANG ! PLOUF !\n\nLe tapis roulant s'arrête brusquement. Des peluches s'empilent les unes sur les autres. Une boîte de grelots se renverse sur le sol et dévale les escaliers dans un tintement assourdissant.\n\n« Attention ! Ça va encore tomber ! » crie une voix au fond de l'atelier.\n\nBarnabé, le responsable de la fabrication des jouets, arrive en courant. Il est couvert de graisse, de poussière et de paillettes. Une petite roue dentée est coincée dans ses cheveux.\n\n« C'est la catastrophe ! La machine de mise en service refuse de fonctionner. Sans elle, impossible de préparer correctement les jouets avant leur emballage ! Et si les cadeaux ne sont pas prêts à temps, le Père Noël va encore me demander pourquoi les rennes sont plus efficaces que mon équipe… »\n\nIl pousse un énorme soupir, puis vous regarde avec espoir.\n\n« Vous êtes les candidates envoyées par la recruteuse, c'est ça ? Tant mieux ! Si vous arrivez à comprendre comment remettre cette machine en marche, je ferai un rapport très favorable sur vos compétences. Enfin… si elle ne nous explose pas à la figure avant. »\n\nBarnabé vous tend une notice de mise en service. Malheureusement, toutes les pages ont été mélangées ! Il les a probablement fait tomber en essayant de réparer la machine.\n\nUne note, écrite en gros caractères rouges, attire ton attention :\n\n« ATTENTION : ne jamais mettre la machine sous tension avant d'avoir remis le mécanisme en place et vérifié le tapis roulant ! »",

    complements: [
      {
        type: "blague",
        titre: "❓Devinette du jour",
        contenu: "Qu'est-ce qui tombe en hiver et qui ne se relève jamais ?",
        reponse: "La neige"
      }
    ],

    cadeau: 19
  },

 5: {
    titre: "L'atelier en panne (2/2)",

    histoire: "Avec ton acolyte, vous vous concertez et vous vous mettez au travail. Avec un peu de logique et de patience, vous réussissez à remettre les feuilles dans le bon ordre et à trouver le code de mise en service de la machine.\n\nBarnabé tape le code sur le boîtier et relance la machine.\n\nBZZZZZZZ… CLAC… CLAC… CLAC…\n\nLe tapis roulant redémarre enfin ! Les peluches recommencent à défiler et les jouets sont de nouveau acheminés vers la zone d'emballage.\n\nBarnabé pousse un soupir de soulagement.\n\n« Parfait ! Enfin… presque parfait. La machine vient d'emballer trois ours en peluche dans le même carton. Et je crois qu'un quatrième est parti avec les grelots. On verra ça demain. »\n\nPuis il baisse soudain la voix et regarde autour de lui.\n\n« Entre nous, j'ai vu quelque chose d'étrange hier. Un lutin transportait une enveloppe rouge vers le bureau de Madame Capucine. Il avait l'air pressé… et regardait sans cesse derrière lui. Je ne sais pas ce qu'il y avait dedans, mais il avait vraiment l'air de ne pas vouloir être remarqué. »\n\nLa lutine recruteuse, qui a tout entendu, note soigneusement l'information dans votre dossier.\n\n« Intéressant… Mais ne vous dispersez pas. Vous avez encore une dernière épreuve à réussir demain. Après cela, nous verrons si vous êtes prêtes à rejoindre officiellement notre équipe. »\n\nElle appose un troisième tampon sur vos fiches de candidature.",

    complements: [
        {
        type: "activite",
        titre: "🎨 Atelier créatif",
        contenu: "Fabrique une décoration de Noël pour décorer ta maison ",
        image: "images/Jour5_boule_noel.png",
        materiel: [
            "Du carton",
            "Des feutres",
            "Du ruban de couleur",
            "Une perforatrice"  
        ],

        etapes: [
            "Découpe un cercle dans le carton.",
            "Fais des trous tout le tour à l'aide de la perforatrice.",
            "Décore la boule avec de jolis dessins.",
            "Passe le ruban dans les trous et laisse une boucle pour l'accrocher.",
            "Ta décoration est prête ! Il ne te reste plus qu'à lui trouver une jolie place dans la maison."
        ]
        }

    ],

    cadeau: 3
  },

  6: {
    titre: "L'épreuve finale (1/2)",
    imageHistoire: "images/Jour6_epreuve_finale.png",
    histoire: "Pour ce dernier jour, tu es convoquée dans une salle secrète du Bureau des Affaires Secrètes du Pôle Nord.\n\nAu centre de la pièce trône une boîte métallique fermée par un cadenas à quatre chiffres. Sur son couvercle, une inscription attire ton attention :\n\n« Seules les personnes capables de réfléchir avant d'agir pourront ouvrir cette boîte. »\n\nLa lutine recruteuse se tient à côté, les bras croisés.\n\n« Vous avez appris à observer, à décoder et à résoudre des problèmes. Aujourd'hui, nous allons vérifier que vous savez utiliser ces compétences pour résoudre une dernière énigme. Vous devrez réfléchir soigneusement avant de composer le code. La boîte ne s'ouvrira pas si vous vous trompez !»\n\nElle pose deux enveloppes sur la table, chacune portant le nom d'une candidate.",

    complements: [
        {
        type: "anecdote",
        titre: "🌟Le savais-tu ?",
        contenu: "La fête de la Saint-Nicolas est célébrée chaque année le 6 décembre, principalement dans l'est de la France (Alsace, Lorraine, Vosges), en Belgique, aux Pays-Bas, en Suisse et dans d'autres pays d'Europe centrale. Elle marque le début des festivités de fin d'année.",
        }

    ],

    cadeau: 14
  },

  7: {
    titre: "L'épreuve finale (2/2)",

    histoire: "« À vous de jouer ! »\n\nTu prends l'enveloppe à ton nom et l'ouvres. À l'intérieur, tu découvres un parchemin sur lequel figurent les chiffres de 0 à 9, chacun associé à un symbole mystérieux. Plusieurs pièces de puzzle s'échappent de l’enveloppe.\n\nUne note précise que les symboles permettent de retrouver le code du cadenas.",

    complements: [
      {
        type: "enigme",
        titre: "🧩 Code secret",
        contenu: "Trouve le code du cadenas pour découvrir ce que contient le coffre.",
        image: "images/Jour7_code_cadenas.png",
        reponse: "0512",
        messageSucces: "CLIC ! Le cadenas s'ouvre enfin. À l'intérieur de la boîte, tu découvres deux badges officiels, deux cartes d'agentes et une lettre portant le sceau du Père Noël.\n\nLa lutine recruteuse sourit et te remet ta carte.\n\n« Félicitations ! Tu as réussi toutes épreuves. Tu es désormais officiellement Agente Spéciale du Bureau des Affaires Secrètes du Pôle Nord ! »\n\nElle reprend aussitôt son sérieux.\n\n« Ta formation est terminée. Mais je préfère te prévenir : les missions que tu vas recevoir ne seront pas toujours aussi simples que ces exercices. Il faudra parfois enquêter, interroger des témoins et suivre des pistes inattendues. »\n\nÀ cet instant, un lutin entre en trombe dans la salle.\n\n« Madame ! Le Père Noël réclame ses nouvelles agentes ! Il y a un problème urgent au bureau et il a besoin de vous immédiatement ! »\n\nLa recruteuse soupire, puis vous tend une dernière enveloppe.\n\n« Eh bien… votre première mission commence plus tôt que prévu. Rendez-vous demain dans le bureau du Père Noël. Et préparez-vous : cette fois, ce ne sera plus un exercice ! »",
        messageErreur: "Pas si vite ! Le cadenas ne s'ouvrira pas au hasard. Vérifiez la correspondance des symboles et l'ordre des pièces."
      }
    ],

    cadeau: 7
  },

  8: {
    titre: "La liste disparue (1/2)",
    imageHistoire: "images/Jour8_carte_agente.png",
    histoire: "Vous arrivez, intriguées, dans le bureau du Père Noël. C'est le chaos ! Des dossiers sont éparpillés sur le sol, des tiroirs restent grands ouverts et plusieurs piles de papiers menacent de s'écrouler.\n\nAu milieu de ce désordre, le Père Noël fait les cent pas en se tirant la barbe.\n\n« C'est une catastrophe ! Une véritable catastrophe ! »\n\nIl se retourne vers vous, les yeux écarquillés.\n\nLa grande liste des cadeaux a disparu ! Pas une petite liste de rien du tout. LA LISTE ! Celle qui contient les milliers de noms, les adresses et surtout… la correspondance entre chaque enfant et son cadeau. Sans elle, impossible de savoir qui doit recevoir quoi !\n\nIl fouille ses tiroirs. Rien. Il retourne ses dossiers. Toujours rien. Il regarde même dans le réfrigérateur.\n\n« Mais qu'est-ce qu'elle ferait dans le réfrigérateur, enfin ?! »\n\nIl referme la porte en soupirant, puis se tourne vers vous.\n\n« Ah, mes nouvelles agentes ! J'ai besoin de vous ! J'avais encore cette liste hier soir… Enfin, je crois. Ou peut-être ce matin ? Oh là là, je ne sais même plus ! »",

    complements: [
      {
        type: "blague",
        titre: "😉 Blague du jour",
        contenu: "Deux bonhommes de neige discutent. L'un demande :\n\n« Tu ne trouves pas qu'il fait chaud aujourd'hui ? »\n\nL'autre répond :\n\n« Si, je commence à avoir le nez qui coule ! »",
      }
    ],

    cadeau: 17
  },

 9: {
    titre: "La liste disparue (2/2)",

    histoire: "Le Père Noël est tellement affolé qu'il en perd ses mots.\n\n« Il faut que je vous explique… J'ai vu… enfin, je voulais… la carte… dans… euh… »\n\nVous tendez l'oreille. Au milieu de ses bafouillements, vous parvenez à distinguer quelques mots. Peut-être y a-t-il là une première piste ?\n\nTu observes le Père Noël et essaies de comprendre ce qu'il raconte. Malgré ses bafouillements, tu réussis à capter trois mots : « carte… Pôle Nord… armoire ».\n\nTu regardes ta collègue, intriguée, puis tu demandes :\n\n« La carte du Pôle Nord se trouve dans l'armoire ? »\n\n« La carte du Pôle Nord ! s'écrie le Père Noël. Mais oui ! Elle doit être dans mon armoire ! »\n\nIl se précipite vers un grand meuble, ouvre les portes et commence à déplacer des piles de documents, quelques boîtes poussiéreuses et un vieux bonnet de Noël.\n\n« Ah, la voilà ! »\n\nIl brandit une grande carte du Pôle Nord, couverte de petits dessins, de noms de lieux et de chemins mystérieux.\n\n« Elle ne me dira peut-être pas où se trouve ma liste, mais elle pourrait vous aider à retrouver les endroits où j'ai travaillé hier. Avec un peu de chance, vous découvrirez une piste ! »\n\nIl vous tend la carte, puis ajoute d'un air soudain très sérieux :\n\n« Une dernière chose : ne touchez à rien d'autre dans ce bureau. Enfin… sauf si vous pensez que c'est utile. Et si vous trouvez un chocolat chaud, il est à moi ! »\n\nVous échangez un regard amusé. L'enquête commence à peine, et le Père Noël semble déjà avoir besoin d'un peu de repos.\n\nVotre première mission officielle est lancée : retrouver la grande liste des cadeaux avant qu'il ne soit trop tard !",

    complements: [
        {
        type: "activite",
        titre: "🎨 Atelier créatif",
        contenu: "Décore les vitres de la maison avec de jolis dessins de Noël !",
        image: "images/Jour9_dessins_vitres.png",
        materiel: [
            "Des feutres Posca"  
        ],

        etapes: [
            "Choisis tes motifs préférés, puis dessine directement sur les vitres ou les portes du meuble.",
            "Laisse sécher et admire ta décoration !"
        ]
        }

    ],

    cadeau: 23
  },

  10: {
    titre: "La destination mystérieuse",

    histoire: "Tu déplies la grande carte du Pôle Nord sur le bureau du Père Noël. Elle est couverte de petits dessins : l'écurie des rennes, le bureau de Madame Capucine, le centre de tri du courrier, la fabrique de jouets…\n\n« Voilà ! s'exclame le Père Noël. C'est une carte très précise. Tous les endroits où je suis passé hier y figurent. Enfin… normalement. »\n\nTu observes attentivement les différents lieux. Mais par lequel commencer ?\n\nLe Père Noël se gratte la tête.\n\n« Je me souviens avoir rendu visite à plusieurs lutins hier. J'ai notamment discuté avec Barnabé… Mais impossible de me rappeler où ! »\n\nSoudain, tu remarques un petit symbole dessiné sur la carte, accompagné d'un message que tu n'avais pas vu jusqu'ici.\n\nUne énigme est cachée au dos de la carte…",

    complements: [
      {
        type: "enigme",
        titre: "🧩Où se trouve notre prochaine destination ?",
        contenu: "Je suis un endroit où ça travaille sans arrêt.\n\nOn y entend des marteaux, des scies et parfois quelques jurons.\n\nDes lutins s'activent du matin au soir pour fabriquer des merveilles.\n\nDes poupées, des trains et des ours en peluche y prennent vie.\n\nSi tu veux retrouver Barnabé, c'est ici qu'il faut aller !\n\nQui suis-je ?",
        image: "images/Jour10_carte_pole_nord.png",
        reponse: "fabrique de jouets",
        messageSucces: "« La fabrique de jouets ! s'exclame ta collègue. Mais bien sûr ! Barnabé y travaille ! »\n\nTu repères le petit dessin de l'usine sur la carte et traces un cercle autour.\n\n« Bonne piste, agentes ! » lance le Père Noël. « Barnabé a peut-être vu quelque chose hier. Il a une mémoire incroyable… enfin, sauf quand il s'agit de ranger ses outils ! »\n\nVous voilà donc en route vers la fabrique de jouets. Avec un peu de chance, Barnabé pourra vous aider à retrouver la liste disparue.",
        messageErreur: "Hmm… Ce n'est pas encore la bonne destination ! Relis bien les indices : quels sont les objets fabriqués dans cet endroit ? Et surtout, qui cherches-tu à retrouver ?"
      }
    ],

    cadeau: 4
  },

   11: {
    titre: "En route vers la fabrique !",
    imageHistoire: "images/Jour11_rues_pole_nord.png",
    histoire: "Tu ranges soigneusement la carte dans ton sac et quittes le bureau du Père Noël avec ta camarade. Direction : la fabrique de jouets !\n\nAvant de partir, vous prenez le temps de vous admirez dans le miroir du bureau du Père Noël. Pixel porte un joli pull vert avec une tête de koala dessinée dessus et un legging rouge. Elle a toujours l'air de réfléchir à quelque chose, même quand elle ne dit rien.\n\nBidouille, elle, a choisi un pull rouge et un legging vert. Un serre-tête orné de deux grandes oreilles de lapin complète sa tenue. Elles bougent au moindre mouvement de sa tête, ce qui lui donne un air encore plus espiègle !\n\nDehors, le froid te saisit aussitôt les joues. Tu remontes ton écharpe et enfonces tes mains dans tes poches. Une fine couche de neige recouvre les chemins et crisse sous tes bottes à chaque pas.\n\nLe village est en pleine effervescence. Des lutins courent dans tous les sens, les bras chargés de paquets. Certains décorent les façades avec des guirlandes lumineuses, tandis que d'autres accrochent des étoiles aux fenêtres. Au-dessus de vos têtes, quelques flocons dansent doucement dans l'air.\n\nUne délicieuse odeur de cannelle et de pain d'épices flotte dans les rues. Elle vient sans doute de la petite boulangerie que vous dépassez. \n\nPlus vous approchez de la fabrique, plus le bruit devient important. D'abord quelques petits coups de marteau, puis des grincements, des cliquetis et le ronronnement de grosses machines. Une grande cheminée crache une fumée blanche qui se mêle aux flocons.\n\nEnfin, vous y êtes !\n\nDevant vous se dresse un immense bâtiment aux fenêtres éclairées. À l'intérieur, on aperçoit des lutins qui s'activent autour de longues tables. Une enseigne indique : FABRIQUE DE JOUETS – ENTRÉE DES VISITEURS.",

    complements: [
        {
        type: "anecdote",
        titre: "🌟Le savais-tu ?",
        contenu: "Sais-tu pourquoi le renne est souvent représenté avec un nez rouge ?\n\nLes rennes ont un nez richement vascularisé qui les aide à réguler sa température dans le froid, il est donc souvent rouge.",
        }

    ],

    cadeau: 18
  },

   12: {
    titre: "Une drôle de mémoire",

    histoire: "À peine entrées dans la fabrique, vous êtes accueillies par un vacarme assourdissant. Des marteaux tapent, des machines tournent et des lutins transportent des jouets dans tous les sens.\n\nAu milieu de cette agitation, vous reconnaissez Barnabé. Il est penché sur une machine, une clé à molette à la main.\n\n« Barnabé ! Nous avons besoin de vous ! » lances-tu.\n\nLe chef de la fabrique relève la tête et manque de faire tomber ses lunettes.\n\n« Encore vous ?! Vous tombez bien, j'ai justement une machine qui fait un bruit bizarre. Enfin… vous venez pour autre chose ? »\n\nVous lui expliquez que vous recherchez la grande liste des cadeaux et que le Père Noël pense l'avoir perdue. Barnabé se gratte la barbe.\n\n« La liste ? Attendez… Hier, le Père Noël est passé ici. Il cherchait quelque chose, mais je ne me souviens plus exactement quoi. Il avait l'air pressé. Il m'a même demandé si j'avais vu une enveloppe rouge. »\n\nTu échanges un regard avec ta collègue.\n\n« Une enveloppe rouge ? » répètes-tu. « Ce ne serait pas celle dont nous a parlé le Père Noël ? »\n\nBarnabé réfléchit encore.\n\n« Ah ! Ça me revient ! Il m'a dit qu'il devait passer voir Madame Capucine. Elle sait toujours où se trouvent les documents importants. Si quelqu'un peut vous aider, c'est bien elle ! »\n\nUne nouvelle piste se dessine. Vous remerciez Barnabé et consultez votre carte.\n\nDirection le bureau de Madame Capucine !",

    complements: [
        {
        type: "recette",
        titre: "🍪Les sablés de Noël",
        contenu: "Prépare de délicieux sablés de Noël",
        image: "images/Jour12_sables_noel.png",
        ingredients: [
            "125 grammes de beurre mou",
            "250 grammes de farine",
            "2 petits œufs (ou 1 gros)",
            "125 grammes de sucre en poudre",
            "zeste de citron ou épices"  
        ],

        preparation: [
            "Battre le beurre pour qu'il devienne presque mousseux.",
            "Ajouter les œufs, le sucre et battre pendant 10 min.",
            "Ajouter la farine et le zeste (ou les épices) et former une pâte à la main, faire une boule et mettre un peu au frigo si on a le temps.",
            "Préchauffer le four à 150°C.",
            "Sortir la pâte du frigo et l'étaler sur 1/2 cm d'épaisseur sur un plan de travail légèrement fariné.",
            "Avec des formes d'emporte-pièce de motifs de Noël, découper des petits biscuits et les déposer sur une plaque garnie d'une feuille de papier sulfurisé.",
            "Faire cuire 10 min environ. les biscuits vont durcir en refroidissant, donc ne pas s'étonner s'ils sont encore un peu mous à la fin de la cuisson."
        ]
        }

    ],

    cadeau: 22
  },

  13: {
    titre: "Le bureau de Madame Capucine",
    imageHistoire: "images/Jour13_bureau_capucine.png",
    histoire: "Le bureau de Madame Capucine se trouve dans un petit bâtiment décoré de guirlandes dorées. Une plaque, parfaitement alignée sur la porte, indique : « Secrétariat général du Pôle Nord ».\n\nTu frappes doucement à la porte.\n\n« Entrez ! Mais attention à ne rien déplacer ! »\n\nÀ l'intérieur, tout est parfaitement rangé. Les crayons sont classés par couleur, les dossiers sont alignés au millimètre et chaque document possède une étiquette.\n\nDerrière son bureau, Madame Capucine vous observe par-dessus ses lunettes.\n\n« Que puis-je faire pour vous, jeunes agentes ? »\n\nVous lui expliquez votre mission. À l'évocation de la liste des cadeaux, elle se redresse aussitôt.\n\n« La grande liste ? Le Père Noël m'a effectivement rendu visite hier. Il cherchait un document et m'a demandé de vérifier plusieurs dossiers. Mais je n'ai pas vu sa grande liste. »\n\nElle ouvre un tiroir et sort un petit carnet.\n\n« En revanche, j'ai noté quelque chose d'étrange. Il m'a demandé si un certain colis avait bien été envoyé au centre de tri. Il parlait d'un document qui devait arriver… ou partir. Je ne sais plus très bien. »\n\nElle tourne quelques pages.\n\n« Voilà ! Le centre de tri du courrier ! Marcelin s'occupe parfois des colis qui arrivent au Pôle Nord. Il pourra peut-être vous renseigner. »\n\nVous la remerciez. L'enquête continue !",

    complements: [
      {
        type: "blague",
        titre: "❓Devinette du jour",
        contenu: "Comment appelle-t-on un chat tombé dans un pot de peinture à Noël ?",
        reponse: "Un chat-peint de Noël ! 😄"
      }
    ],

    cadeau: 2
  },

14: {
    titre: "La trace de l’enveloppe rouge",

    histoire: "« Le centre de tri du courrier est un endroit très animé. Des lutins s'affairent autour de grandes tables, des sacs de lettres s'empilent près des murs et des petits chariots transportent des paquets dans tous les sens.\n\n« Encore une journée interminable… Toujours des colis, toujours des paquets ! Et personne ne pense jamais à me laisser une pause ! »\n\nVous vous approchez.\n\n« Bonjour ! Vous êtes Marcelin ? »\n\n« Ça dépend. Qui demande ? »\n\nVous lui expliquez votre enquête et que vous suivez la piste d'une enveloppe rouge dont Barnabé a parlé. Marcelin soupire.\n\n« Une enveloppe rouge ? Attendez… Ça me dit quelque chose ! Le Père Noël m'a justement demandé hier si elle était bien passée par ici. »\n\nMarcelin pose son registre sur une table et tourne plusieurs pages en marmonnant.\n\n« Voyons… lettres prioritaires… courriers urgents… livraisons spéciales… Ah ! La voilà ! Elle est bien arrivée au centre de tri. Je l'ai même confiée à Berthe, notre cigogne chargée des transports particuliers. »\n\nTu te penches sur le registre.\n\n« Et où l'a-t-elle emportée ? »\n\nMarcelin fronce les sourcils.\n\n« C'est justement ce que je ne retrouve pas. Sur le registre, il est seulement indiqué qu'elle devait rejoindre le point de départ des livraisons spéciales. Mais lequel ? Avec toutes ces destinations, je m'y perds un peu… »",

    complements: [
      {
        type: "enigme",
        titre: "🧩 Pistes emmêlées",
        contenu: "Marcelin te tend une illustration.\n\n« Voilà les trois endroits où Berthe aurait pu déposer l'enveloppe. Mais je ne me souviens plus lequel était le bon… À toi de suivre les chemins pour le découvrir ! »",
        image: "images/Jour14_labyrinthe.png",
        reponse: "quai des départs",
        messageSucces: "« C'est le quai des départs ! » t'exclames-tu en montrant le chemin qui mène à l'enveloppe.\n\n« Mais oui ! Comment ai-je pu oublier ? » répond Marcelin en se tapant le front.\n\nIl referme son registre et vous indique le chemin.\n\n« Berthe doit encore être là-bas. Si quelqu'un peut vous dire où l'enveloppe a été transportée, c'est bien elle ! »\n\nVous remerciez Marcelin et vous vous mettez en route. L'enquête avance… et cette enveloppe rouge semble décidément cacher quelque chose d'important !",
        messageErreur: "Ce n'est pas le bon chemin ! Essaie de suivre les traits depuis chaque destination jusqu'à l'enveloppe rouge."
      }
    ],

    cadeau: 20
  },

   15: {
    titre: "Un renne pas très coopératif",
    imageHistoire: "images/Jour15_gerard_le_renne.png",
    histoire: "Sur le chemin du quai des départs, vous passez devant les écuries. Une grande pancarte indique : « Attention, rennes au repos ».\n\nÀ l'intérieur, plusieurs rennes se reposent tranquillement dans la paille. L'un d'eux vous observe d'un air particulièrement renfrogné.\n\n« Qu'est-ce que vous voulez encore ? » grogne-t-il.\n\nVous lui expliquez que vous êtes à la recherche de la liste des cadeaux.\n\n« La liste ? Encore cette histoire ? De mon temps, le Père Noël savait très bien où il rangeait ses affaires ! »\n\nVous découvrez qu'il s'agit de Gérard, un ancien renne du traîneau, désormais à la retraite.\n\n« J'ai vu le Père Noël hier, poursuit-il. Il traversait la cour en direction du centre de tri. Il avait l'air très pressé. Je lui ai demandé s'il avait besoin d'aide, mais il m'a répondu qu'il devait absolument retrouver quelque chose avant la tournée. »\n\n« Vous savez ce qu'il cherchait ? » demandes-tu.\n\nGérard remue les oreilles.\n\n« Pas la moindre idée ! Mais il me semble qu'il parlait des réserves. En tout cas, ne comptez pas sur moi pour aller vérifier ! J'ai pris ma retraite pour une bonne raison. »\n\nVous le remerciez malgré son mauvais caractère et reprenez votre chemin vers le quai des départs. Vous avez maintenant une nouvelle piste : les réserves !",

    complements: [
        {
        type: "anecdote",
        titre: "🌟Le savais-tu ?",
        contenu: "Les rennes sont parfaitement adaptés au froid ! Leurs sabots changent selon les saisons : en hiver, leurs coussinets se rétractent et leurs sabots deviennent plus durs. Cela leur permet de mieux accrocher sur la neige et la glace.",
        }

    ],

    cadeau: 24
  },

   16: {
    titre: "Berthe et son chargement mystérieux",

    histoire: "Vous arrivez enfin au quai des départs. C'est un grand bâtiment animé où les livraisons sont préparées avant de quitter le Pôle Nord. Des caisses sont empilées devant un immense hangar et plusieurs lutins s'activent autour de petits chariots.\n\nUne cigogne vérifie des étiquettes sur les colis. Elle porte une écharpe à rayures et un petit bonnet qui semble toujours prêt à s'envoler.\n\n« Bonjour ! Vous êtes Berthe ? »\n\n« C'est bien moi ! Mais faites vite, j'ai encore trois livraisons à terminer avant le déjeuner. »\n\nVous lui racontez votre enquête et lui demandez si elle a transporté une enveloppe pour le Père Noël.\n\n« Oh oui ! Une grande enveloppe rouge ! Le Père Noël me l'a confiée hier. Il m'a demandé de la déposer dans les réserves, à l'endroit où l'on conserve les documents importants. »\n\nElle consulte son carnet de livraison.\n\n« Mais je ne sais pas ce qu'elle contenait. Je n'ai pas le droit d'ouvrir le courrier, vous comprenez ! »\n\nElle vous indique une rangée de grandes armoires métalliques.\n\n« Vous devriez regarder par là. Je suis certaine de l'avoir déposée dans cette zone. »\n\nVous voilà avec une nouvelle piste ! La lettre rouge du Père Noël pourrait bien contenir quelque chose d'important… Il ne vous reste plus qu'à la retrouver !",

    complements: [
        {
        type: "activite",
        titre: "🎨 Le père noël dans la cheminée",
        contenu: "Fabrique une petite décoration de Noël rigolote !",
        image: "images/Jour16_cheminee.png",
        materiel: [
            "1 rouleau de papier toilette",
            "Du papier rouge",
            "Du papier blanc",
            "1 feutre noir",
            "Des ciseaux",
            "De la colle",
            "1 règle (facultatif)"
        ],

        etapes: [
            "Dans le papier rouge, découpe un rectangle suffisamment grand pour recouvrir le rouleau de papier toilette. Prévois environ 1 cm supplémentaire de chaque côté pour pouvoir rabattre le papier à l'intérieur du rouleau.",
            "À l'aide d'une règle ou à main levée, dessine des briques sur le papier rouge avec le feutre noir.",
            "Enroule le papier autour du rouleau et colle-le. Rabats les bords à l'intérieur pour cacher le carton.",
            "Dans le papier rouge, découpe deux jambes et un petit sac pour le Père Noël. Colorie les pieds en noir. Dans le papier blanc, découpe de petites bandes pour faire la fourrure des bottes, puis colle-les sur les jambes.",
            "Colle les jambes à l'intérieur du rouleau, de manière à ce qu'elles dépassent de la cheminée.",
            "Pour terminer, colle le petit sac sur le bord de la cheminée.",
            "Et voilà ! Le Père Noël semble coincé dans la cheminée… Espérons qu'il ne soit pas trop pressé de repartir ! 🎅"
        ]
        }

    ],

    cadeau: 1
  },

  17: {
    titre: "Le biscuit qui en savait trop",
    imageHistoire: "images/Jour17_reserve.png",
    histoire: "Dans les réserves, vous découvrez des étagères remplies de décorations, de vieux jouets et de cartons soigneusement étiquetés.\n\nVous cherchez la fameuse enveloppe lorsque vous entendez une petite voix :\n\n« Psst ! Par ici ! »\n\nSur une étagère, un biscuit en pain d'épices vous observe. Il lui manque un petit morceau sur le côté de la tête et il porte une drôle de touffe de cheveux en sucre.\n\n« Vous cherchez quelque chose ? Parce que moi, j'ai tout vu ! Enfin… presque tout. Je me présente : Biscotto ! »\n\nVous lui expliquez que vous recherchez une enveloppe rouge.\n\n« Ah ! Celle que le Père Noël a déposée ici hier ? Je l'ai vu faire ! Il était tellement pressé qu'il a failli me marcher dessus ! Heureusement, je suis un biscuit très agile. »\n\n« Vous savez ce qu'il y avait dedans ? » demandes-tu.\n\nBiscotto prend un air mystérieux.\n\n« Pas vraiment. Mais j'ai entendu le Père Noël dire quelque chose comme : “Il faut que je vérifie que tout est bien enregistré.” »\n\nVous froncez les sourcils.\n\n« Enregistré ? Qu'est-ce que cela veut dire ? »\n\nBiscotto hausse les épaules.\n\n« Je ne sais pas. Moi, je suis plutôt spécialisé dans les miettes ! »\n\nVous riez tous les trois.\n\nSoudain, Biscotto désigne une petite étiquette tombée au sol. Elle porte un nom : « Service informatique ».\n\n« Je crois que ça vient de l'enveloppe ! Elle était juste à côté quand le Père Noël l'a déposée. »\n\nVoilà une piste que vous n'aviez pas encore explorée !",

    complements: [
      {
        type: "blague",
        titre: "❓Devinette du jour",
        contenu: "Qu'est-ce qui a des aiguilles mais ne sait pas coudre ?",
        reponse: "Le sapin de Noël 😄"
      }
    ],

    cadeau: 13
  },

18: {
    titre: "Au cœur du service informatique",

    histoire: "Vous suivez les indications de la carte jusqu'à un bâtiment un peu à l'écart du village.\n\nÀ l'intérieur, l'ambiance est très différente de celle de la fabrique. Des écrans clignotent, des câbles courent le long des murs et de petites lumières scintillent sur d'étranges machines.\n\nUn lutin est installé devant trois écrans. Il tape tellement vite sur son clavier que vous avez du mal à suivre ses mouvements.\n\n« Bonjour ! Nous cherchons le service informatique. »\n\nLe lutin ne lève même pas les yeux.\n\n« Vous y êtes. Qu'est-ce qui ne fonctionne plus ? »\n\nVous lui expliquez que vous êtes à la recherche de la grande liste des cadeaux du Père Noël. Vous lui montrez l'étiquette trouvée dans les réserves et lui racontez votre rencontre avec Biscotto.\n\nCette fois, le lutin s'arrête de taper.\n\n« Attendez… Vous avez retrouvé l'enveloppe rouge ? »\n\nVous lui expliquez que vous ne l'avez pas encore trouvée, mais que Biscotto a vu le Père Noël la déposer dans les réserves, juste à côté de cette étiquette.\n\nLe lutin se gratte la tête.\n\n« Ah ! Je crois que je commence à comprendre. Le Père Noël est effectivement passé me voir hier. Il voulait vérifier que toutes les informations étaient bien à jour. »\n\n« Quelles informations ? » demandes-tu.\n\n« Eh bien… les informations concernant les enfants, leurs adresses et les cadeaux prévus pour chacun d'eux ! Tout cela est enregistré dans notre système. »\n\nVous échangez un regard surpris.\n\n« Mais alors… la grande liste du Père Noël ? » demandes-tu intriguée.\n\nLe lutin sourit.\n\n« Bien sûr ! Elle est dans notre système informatique. C'est même moi qui m'occupe de la mettre à jour ! »\n\nIl se retourne vers ses écrans et commence à pianoter.\n\n« Voyons… Je vais vérifier que tout est en ordre. »\n\nSoudain, son sourire disparaît.\n\n« Il y a quelque chose que je ne comprends pas. Je vais devoir vérifier quelques petites choses. Mais pour cela, il me faut accéder à un autre dossier… »",

    complements: [
      {
        type: "enigme",
        titre: "🧩 Mot de passe",
        contenu: "« Oh non ! J'ai encore oublié mon mot de passe ! » s'exclame-t-il. « Heureusement, j'ai préparé une charade pour m'en souvenir. Vous pourriez m'aider ? »",
        image: "images/Jour18_mot_de_passe.png",
        reponse: "Chaussette",
        messageSucces: "« Ah mais oui !! Comment ai-je pu oublier ? Merci pour votre aide»\n\nLe lutin informaticien se tourne vers vous.\n\nIl entre son mot de passe et ouvre le dossier. Son visage devient soudain très sérieux.\n\n« Hmm… Il y a effectivement quelque chose d'étrange. Je vais mener ma petite enquête de mon côté. Revenez demain, je pense que j'aurai du nouveau. »\n\nVous quittez le bâtiment avec encore plus de questions qu'en arrivant. La liste existe bel et bien… mais pourquoi le Père Noël semble-t-il l'avoir oubliée ?",
        messageErreur: "Oups ! Relis bien la charade pour trouver le mot de passe."
      }
    ],

    cadeau: 16
  },

  19: {
    titre: "Une liste, mais laquelle ?",

    histoire: "Le lendemain, vous retournez au service informatique.\n\nLe lutin est toujours devant ses écrans. Cette fois, il semble beaucoup plus détendu. Il sirote un chocolat chaud tout en faisant défiler des lignes sur son ordinateur.\n\n« Ah ! Vous revoilà ! J'ai vérifié plusieurs dossiers et je pense avoir trouvé quelque chose. »\n\nIl fait pivoter son écran vers vous.\n\n« Regardez : les noms des enfants, leurs adresses et les cadeaux prévus pour chacun. Tout est bien là ! »\n\nVous vous penchez pour observer l'écran.\n\n« Mais… c'est la liste ? » demandes-tu.\n\n« C'est une partie des informations, oui. Mais je dois encore vérifier qu'il s'agit bien de la dernière version. Vous savez, le Père Noël modifie parfois ses choix au dernier moment ! »\n\nIl clique sur plusieurs fenêtres, ouvre un dossier, puis un autre.\n\n« C'est étrange… Le Père Noël est bien venu consulter la liste hier. Pourtant, il m'a demandé où se trouvait son exemplaire papier. »\n\nVous vous regardez, intriguées.\n\n« Son exemplaire papier ? » répètes-tu.\n\n« Oui, il voulait emporter la liste avec lui. Je lui ai expliqué qu'il pouvait l'imprimer directement depuis son ordinateur, mais il avait l'air complètement perdu. Il m'a même demandé où je rangeais les listes une fois imprimées ! »\n\nIl hausse les épaules.\n\n« Je n'ai pas vraiment eu le temps de m'en occuper. J'avais beaucoup de travail. »\n\nIl se gratte la tête, puis retourne à son écran.\n\n« Bon, je vais vérifier les différentes versions. Il ne faudrait surtout pas que le Père Noël utilise une ancienne liste ! »\n\nVous commencez à vous demander si le Père Noël ne se serait pas trompé quelque part…\n\nEt si la liste qu'il cherche depuis le début était déjà sous ses yeux ?",

    complements: [
        {
        type: "recette",
        titre: "🍪Les cookies du Père Noël",
        contenu: "Prépare les véritables cookies du Père Noël",
        image: "images/Jour19_cookie.png",
        ingredients: [
            "1 œuf",
            "85 grammes de sucre",
            "85 grammes de beurre mou",
            "150 grammes de farine",
            "100 grammes de pépites de chocolat",
            "1 sachet de sucre vanillé",
            "1 cuillère à café de levure chimique",
            "1/2 cuillère à café de sel"  
        ],

        preparation: [
            "Préchauffer le four à 180°C.",
            "Malaxer le beurre avec le sucre.",
            "Ajouterl'œuf et le sucre vanillé.",
            "Verser progressivement la farine, la levure chimique, le sel et les pépites de chocolat. Mélanger bien.",
            "À l'aide de deux cuillères à soupe ou simplement avec les mains, former des noix de pâte et les disposer sur une plaque en les espaçant car elles s'étaleront à la cuisson.",
            "Cuire 8 à 10 minutes à 180°C. Il faut les sortir dès que les contours commencent à brunir."
        ]
        }

    ],

    cadeau: 10
  },

  20: {
    titre: "Le dernier document",
    imageHistoire: "images/Jour20_bureau_lutin.png",
    histoire: "Le lutin vous explique qu'il existe plusieurs versions de la liste : une ancienne, une version provisoire et une version définitive.\n\n« Pour être certains de retrouver la bonne, il faut vérifier la date de la dernière mise à jour. »\n\nIl ouvre un dossier et fait apparaître un document intitulé « Liste des cadeaux – Version définitive ».\n\n« Voilà ! C'est bien celle-ci. Regardez, elle a été mise à jour hier. C'est donc la dernière version ! »\n\nVous observez les informations affichées à l'écran. Tout semble parfaitement en ordre.\n\n« C'est curieux… » murmures-tu. « Pourquoi le Père Noël aurait-il besoin de chercher une liste qui est déjà ici ? »\n\nLe lutin hausse les épaules.\n\n« Il faudrait lui demander. Mais avant, je voudrais vérifier une dernière chose. »\n\nIl ouvre un autre dossier et parcourt plusieurs documents.\n\n« Ah ! J'ai retrouvé une note laissée par le Père Noël. Regardez… Il y a écrit : “Préparer une copie de la liste pour la tournée.” »\n\nVous vous regardez, intriguées.\n\n« Une copie ? Mais pourquoi ne pas simplement consulter la liste sur son ordinateur ? » demandes-tu.\n\nLe lutin réfléchit un instant.\n\n« C'est une bonne question… Peut-être qu'il voulait emporter une version imprimée avec lui. Mais dans ce cas, où est-elle passée ? »\n\nVous commencez à comprendre que la liste n'a peut-être jamais disparu… C'est peut-être simplement le Père Noël qui ne sait plus où la chercher !",

    complements: [
        {
        type: "anecdote",
        titre: "🌟Le savais-tu ?",
        contenu: "Dans certaines traditions, on raconte que Saint Nicolas aurait déposé des pièces d'or dans des chaussettes mises à sécher près d'une cheminée. Cette légende aurait contribué à la tradition des chaussettes de Noël !",
        }

    ],

    cadeau: 12
  },

  21: {
    titre: "Une liste bien gardée",
    imageHistoire: "images/Jour21_verif_liste.png",
    histoire: "Le lutin vous confie une dernière mission : vérifier que toutes les informations de la liste sont bien complètes.\n\n« Avant de tirer des conclusions, je voudrais être certain qu'aucun renseignement ne manque. Vous allez pouvoir m'aider ! »\n\nIl sort d'une grande chemise cartonnée un petit dossier contenant plusieurs noms, des adresses et des références de cadeaux.\n\n« Je voudrais que vous compariez ces informations avec la liste affichée à l'écran. Il ne faudrait surtout pas qu'un enfant soit oublié dans la tournée du Père Noël ! »\n\nVous vous installez chacune à une petite table et commencez votre vérification. Vous passez les documents en revue, ligne après ligne, en prenant soin de ne rien oublier. Les noms semblent tous présents. Les adresses aussi. Même les références des cadeaux correspondent parfaitement !\n\n« Tout est bon de notre côté ! » annoncez-vous fièrement.\n\nLe lutin pousse un soupir de soulagement.\n\n« Excellent ! La liste est complète et à jour. Au moins, nous savons qu'il n'y a aucun problème de ce côté-là. »\n\nVous rassemblez les feuilles et vous apprêtez à refermer le dossier lorsqu'une petite mention, tout en bas du document, attire votre attention :\n\n« Dernière sauvegarde : effectuée automatiquement. »\n\nVous relisez la phrase. Automatiquement ?\n\n« Qu'est-ce que ça veut dire ? » demandes-tu.\n\nLe lutin sourit.\n\n« Cela signifie que l'ordinateur enregistre tout seul les modifications apportées à la liste. Pas besoin de penser à sauvegarder son travail : le système s'en charge ! »\n\nVous échangez un regard. Voilà une information intéressante…\n\nMais elle ne vous explique toujours pas pourquoi le Père Noël est persuadé d'avoir perdu sa liste.",

    complements: [
      {
        type: "blague",
        titre: "❓Devinette du jour",
        contenu: "Que dit un sapin de Noël qui arrive en retard le soir du réveillon ?",
        reponse: "Je vais encore me faire enguirlander."
      }
    ],

    cadeau: 5
  },

  22: {
    titre: "Une vieille décision oubliée",
    imageHistoire: "images/Jour22_lutin_tiroir.png",
    histoire: "Le lutin fouille dans un tiroir rempli de dossiers, de vieux papiers et de quelques objets dont vous préférez ne pas connaître l'utilité.\n\n« Ah ! Je crois que je viens de retrouver quelque chose qui pourrait nous aider ! Je savais bien que j'avais conservé ça quelque part… Ah ! Le voilà ! »\n\nIl pose devant vous un document un peu jauni, avec une écriture familière.\n\n« C'est une ancienne note du Père Noël. Elle date de plusieurs années. Regardez ce qu'il avait écrit ! »\n\nVous lisez à voix haute :\n\n« À partir de maintenant, plus besoin de transporter la liste partout. Tout sera enregistré et sauvegardé dans le système informatique ! »\n\nVous vous regardez, puis éclatez de rire.\n\n« Mais alors… le Père Noël avait lui-même décidé d'abandonner les grandes listes papier ! » t'exclames-tu.\n\nLe lutin acquiesce.\n\n« Exactement ! Depuis, toutes les informations sont conservées dans l'ordinateur. Il n'a plus besoin de transporter une énorme liste avec lui. »\n\nTout commence à devenir beaucoup plus clair… Le Père Noël semble avoir oublié qu'il avait lui-même décidé de ne plus utiliser de version papier ! Vous tenez enfin votre explication. Il ne reste plus qu'à retourner voir le Père Noël et à lui montrer cette fameuse note. L'affaire est presque résolue, agentes !",

    complements: [
        {
        type: "anecdote",
        titre: "🌟Le savais-tu ?",
        contenu: "La tradition du sapin décoré s'est développée en Europe, notamment dans les régions germanophones, avant de se répandre dans de nombreux pays. Autrefois, on le décorait avec des pommes, des noix et des friandises. Les boules de Noël en verre sont apparues plus tard !",
        }

    ],

    cadeau: 21
  },

23: {
    titre: "La dernière preuve",

    histoire: "Vous reprenez le chemin du bureau du Père Noël, avec le dossier sous le bras et la vieille note soigneusement rangée à l'intérieur.\n\nEn arrivant, vous trouvez le Père Noël en train de fouiller dans ses tiroirs. Plusieurs feuilles dépassent, un crayon roule sous le bureau et une pile de courriers menace de tomber.\n\n« Ah ! Vous voilà ! Alors ? Vous avez retrouvé ma liste ? »\n\n« Pas exactement… mais nous avons découvert quelque chose ! »\n\nVous lui expliquez que la liste est bien enregistrée dans le système informatique, qu'elle est complète et qu'elle est même sauvegardée automatiquement. Puis vous lui montrez la vieille note qu'il avait écrite quelques années auparavant.\n\nLe Père Noël la lit attentivement.\n\n« À partir de maintenant, plus besoin de transporter la liste partout. Tout sera enregistré et sauvegardé dans le système informatique ! »\n\nIl reste silencieux quelques secondes. Puis il se frappe le front.\n\n« Mais bien sûr ! La liste numérique ! Comment ai-je pu oublier ? »\n\nIl se met à rire.\n\n« Voilà des années que je ne transporte plus cette énorme liste ! Je crois que j'ai tellement paniqué que j'ai complètement oublié qu'elle existait sur l'ordinateur ! »",

    complements: [
      {
        type: "enigme",
        titre: "🧩 Résumé",
        contenu: "Le Père Noël regarde la note, puis vous regarde.\n\n« En résumé, je cherchais une liste __________, alors que celle-ci était enregistrée dans mon __________. J'avais simplement oublié qu'elle était devenue __________.»",
        image: "images/Jour23_pere_noel.png",
        reponse: "C",
        messageSucces: "« Bravo agentes ! Vous avez réussi à résoudre cette affaire alors que moi, je cherchais partout un document qui n'avait même pas disparu ! »",
        messageErreur: "Relis bien les propositions pour trouver la bonne."
      }
    ],

    cadeau: 11
  },
  

  24: {
    titre: "L'affaire est classée !",
    imageHistoire: "images/Jour24_joyeux_noel.png",
    histoire: "Le lendemain, vous êtes convoquées une dernière fois au bureau du Père Noël.\n\nEn ouvrant la porte, vous découvrez une drôle de scène : Barnabé essaie de déplacer une pile de dossiers, Madame Capucine remet des papiers dans des chemises, Marcelin râle parce qu'on lui a demandé de transporter trois cartons, et le lutin du service informatique cherche désespérément une prise pour brancher une guirlande lumineuse.\n\nQuant au Père Noël, il est assis derrière son bureau, avec un bonnet de travers et une tasse de chocolat chaud à la main.\n\n« Ah ! Mes agentes ! Entrez, entrez ! »\n\nVous éclatez de rire en découvrant tout ce petit monde.\n\n« Nous avons décidé de faire un peu de rangement avant les fêtes », explique Madame Capucine. « Mais je crois que nous avons encore beaucoup de travail ! »\n\n« Oh, ça va ! » répond le Père Noël. « Le plus important, c'est que la liste soit retrouvée ! »\n\nTous les personnages qui vous ont aidées pendant l'enquête sont réunis : Barnabé, Madame Capucine, Marcelin, Gérard, Biscotto et même le lutin du service informatique.\n\nLe Père Noël prend la parole.\n\n« Mes chères agentes, grâce à vous, nous avons retrouvé la grande liste des cadeaux… ou plutôt, nous avons découvert qu'elle n'avait jamais été perdue ! »\n\nTout le monde éclate de rire.\n\n« Vous avez fait preuve d'observation, de logique, de patience et surtout d'un excellent esprit d'équipe. Vous avez suivi toutes les pistes, interrogé les témoins et réussi à résoudre cette affaire ! Le Bureau des Affaires Secrètes du Pôle Nord est très fier de ses agentes ! »\n\nPuis il ajoute, avec un clin d'œil :\n\n« Et maintenant, j'ai une dernière mission pour vous : profiter de Noël ! Car après toutes ces aventures, vous l'avez bien mérité. »\n\nLa fête peut commencer. Les lutins chantent, les rennes s'impatientent, Barnabé a déjà goûté trois biscuits et Biscotto essaie discrètement de récupérer quelques miettes.\n\nUne délicieuse odeur de biscuits flotte dans le village et les lumières scintillent partout.\n\nL'affaire de la liste disparue est officiellement classée.",

    complements: [
        {
        type: "anecdote",
        titre: "🎅 🎄 🎁 ⛄ ❄️ 🎅 🎄 🎁 ⛄ ",
        contenu: "Joyeux Noël, agentes ! 🎄",
        }

    ],

    cadeau: 9
  }

};
