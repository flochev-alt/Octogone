// Contenu du fil Média — source des données locales et du seed Supabase
// (node scripts/generate-media-seed.mjs). Le site affiche ces données tout de suite,
// puis celles de la table Supabase media_posts si elle répond.
// Données vérifiées manuellement (recherches web) — à mettre à jour au fil des events.
// Chaque élément a une vraie date ISO : le tri chronologique et l'affichage de la date dans
// chaque langue sont automatiques. Les textes sont soit une chaîne (identique dans les 3 langues),
// soit un objet { fr, en, es } lu avec L().
// card = carte complète, dans l'ordre officiel (main event en premier) : a/b = les deux combattants
// (noms comme dans fightersData.js pour relier les fiches), cat = catégorie, belt = titre en jeu,
// part = "prelims" ou "early" (préliminaires, early prelims) ; sans part = carte principale.
// Seuls les combats confirmés par au moins deux sources y figurent.
export const UPCOMING = [
  {
    iso: "2027-01-16",
    name: "UFC Fight Night : Rodríguez vs. Garcia",
    location: "American Airlines Center, Dallas",
    main: {
      fr: "Yair Rodríguez vs. Steve Garcia (poids plume)",
      en: "Yair Rodríguez vs. Steve Garcia (featherweight)",
      es: "Yair Rodríguez vs. Steve Garcia (peso pluma)",
    },
    card: [
      { a: "Yair Rodríguez", b: "Steve Garcia", cat: "Poids plume" },
    ],
    fighters: ["Yair Rodríguez", "Steve Garcia"],
    highlight: true,
  },
  {
    iso: "2027-01-30",
    name: "UFC 336",
    location: "Scotiabank Arena, Toronto, Canada",
    main: {
      fr: "Joshua Van vs. Manel Kape — titre des poids mouches",
      en: "Joshua Van vs. Manel Kape — flyweight title",
      es: "Joshua Van vs. Manel Kape — título del peso mosca",
    },
    note: {
      fr: "En co-main event, Carlos Prates et Michael Morales se disputent le titre intérimaire des poids welters. Islam Makhachev, indisponible avant mi-2027, devrait affronter le vainqueur.",
      en: "In the co-main event, Carlos Prates and Michael Morales fight for the interim welterweight title. Islam Makhachev, out until mid-2027, is expected to face the winner.",
      es: "En el coestelar, Carlos Prates y Michael Morales disputan el título interino del peso wélter. Islam Makhachev, baja hasta mediados de 2027, debería enfrentarse al ganador.",
    },
    card: [
      { a: "Joshua Van", b: "Manel Kape", cat: "Poids mouche", belt: { fr: "Titre", en: "Title", es: "Título" } },
      { a: "Carlos Prates", b: "Michael Morales", cat: "Poids welter", belt: { fr: "Titre intérimaire", en: "Interim title", es: "Título interino" } },
    ],
    fighters: ["Joshua Van", "Manel Kape"],
    highlight: true,
  },
];

// "UFC Fight Night : X" garde l'espace avant les deux-points en français uniquement.
export const RECENT_CARDS = [
  {
    iso: "2026-12-12",
    name: "UFC 335",
    location: "T-Mobile Arena, Las Vegas",
    results: [
      { fight: "Diego Lopes def. Charles Oliveira", method: "KO", note: { fr: "Main event · titre BMF · R1, 0:58", en: "Main event · BMF title · R1, 0:58", es: "Main event · título BMF · R1, 0:58" } },
      { fight: "Alex Pereira def. Sergei Pavlovich", method: "KO", note: { fr: "Co-main event · R2, 2:28", en: "Co-main event · R2, 2:28", es: "Co-main event · R2, 2:28" } },
      { fight: "Brandon Moreno def. Charles Johnson", method: "Décision unanime", note: "29-28 x3" },
      { fight: "Jared Gordon def. King Green", method: "Décision unanime", note: "29-27 x3" },
      { fight: "Damian Pinas def. Christopher Ewert", method: "TKO", note: "R1, 2:31" },
      { fight: "Ethyn Ewing def. Kyler Phillips", method: "Décision unanime", note: "Prelims · 29-28, 29-28, 30-27" },
      { fight: "Michelle Montague def. Jacqueline Cavalcanti", method: "Soumission", note: { fr: "Early prelims · Kimura (soumission technique) · R2, 2:20", en: "Early prelims · Kimura (technical submission) · R2, 2:20", es: "Early prelims · Kimura (sumisión técnica) · R2, 2:20" } },
      { fight: "Angela Hill def. Shanelle Dyer", method: "Décision unanime", note: "Early prelims · 29-28 x3" },
    ],
    note: {
      fr: "Diego Lopes met KO Charles Oliveira en 58 secondes et prend le titre BMF. Alex Pereira renverse Sergei Pavlovich au 2e round. Brandon Moreno bat Charles Johnson aux points.",
      en: "Diego Lopes knocked out Charles Oliveira in 58 seconds to take the BMF title. Alex Pereira came back to stop Sergei Pavlovich in round 2. Brandon Moreno outpointed Charles Johnson.",
      es: "Diego Lopes noqueó a Charles Oliveira en 58 segundos y se llevó el título BMF. Alex Pereira remontó para detener a Sergei Pavlovich en el segundo asalto. Brandon Moreno venció a los puntos a Charles Johnson.",
    },
  },
  {
    iso: "2026-12-05",
    name: "UFC Fight Night : Adesanya vs. Kopylov",
    location: "ANB Arena, Riyad",
    results: [
      { fight: "Roman Kopylov def. Israel Adesanya", method: "Décision unanime", note: { fr: "Main event · 49-46, 48-47, 48-47", en: "Main event · 49-46, 48-47, 48-47", es: "Main event · 49-46, 48-47, 48-47" } },
      { fight: "Ian Machado Garry def. Yaroslav Amosov", method: "TKO", note: { fr: "Co-main event · R4, 3:48", en: "Co-main event · R4, 3:48", es: "Co-main event · R4, 3:48" } },
      { fight: "Luke Riley def. Gabriel Santos", method: "Décision unanime", note: "R3, 5:00" },
      { fight: "Levan Chokheli def. Islam Dulatov", method: "Décision partagée", note: "R3, 5:00" },
      { fight: "Mairon Santos def. Akbar Abdullaev", method: "KO", note: "R2, 0:44" },
      { fight: "Magomed Tuchalov def. Ion Cutelaba", method: "Décision partagée", note: "R3, 5:00" },
      { fight: "Pavel Andrusca def. Mahammadali Osmanli", method: "Décision partagée", note: "Prelims · R3, 5:00" },
      { fight: "Jafel Filho def. Bruno Silva", method: "Soumission", note: "Prelims · R1, 3:23" },
    ],
    note: {
      fr: "Remplaçant de Shara Magomedov trois jours avant le combat, Roman Kopylov bat Israel Adesanya aux points (5e défaite de suite pour l'ancien champion). Ian Machado Garry arrête Yaroslav Amosov au 4e round.",
      en: "Stepping in for Shara Magomedov on three days' notice, Roman Kopylov outpointed Israel Adesanya (the former champion's fifth straight loss). Ian Machado Garry stopped Yaroslav Amosov in round 4.",
      es: "Como reemplazo de Shara Magomedov con tres días de aviso, Roman Kopylov venció a los puntos a Israel Adesanya (quinta derrota seguida del excampeón). Ian Machado Garry detuvo a Yaroslav Amosov en el cuarto asalto.",
    },
  },
  {
    iso: "2026-11-21",
    name: "UFC Fight Night : Procházka vs. Stirling",
    location: "ABHA Arena, Doha",
    results: [
      { fight: "Navajo Stirling def. Jiří Procházka", method: "KO", note: { fr: "Main event · R2, 4:58", en: "Main event · R2, 4:58", es: "Main event · R2, 4:58" } },
      { fight: "Kevin Vallejos def. Aljamain Sterling", method: "Décision unanime", note: { fr: "Co-main event · 30-27, 30-27, 29-28", en: "Co-main event · 30-27, 30-27, 29-28", es: "Co-main event · 30-27, 30-27, 29-28" } },
      { fight: "Dan Hooker def. Brian Ortega", method: "Décision unanime", note: "30-27 x3" },
      { fight: "Kyoji Horiguchi def. Asu Almabayev", method: "Décision unanime", note: "30-27, 30-27, 29-28" },
      { fight: "Ikram Aliskerov def. Jared Cannonier", method: "Décision unanime", note: "30-27 x3" },
      { fight: "Santiago Luna def. Aleksandre Topuria", method: "Décision partagée", note: "30-27, 28-29, 29-28" },
      { fight: "Tallison Teixeira def. Shamil Gaziev", method: "Décision unanime", note: "30-27, 29-28, 29-28" },
      { fight: "Amir Albazi def. Alessandro Costa", method: "Soumission", note: { fr: "Étranglement arrière · R3, 4:34", en: "Rear-naked choke · R3, 4:34", es: "Mataleón · R3, 4:34" } },
    ],
    note: {
      fr: "Navajo Stirling reste invaincu (12-0) en mettant KO Jiří Procházka d'une droite à 2 secondes de la fin du 2e round. Kevin Vallejos bat Aljamain Sterling aux points. Brian Ortega annonce sa retraite après sa défaite contre Dan Hooker.",
      en: "Navajo Stirling stayed unbeaten (12-0), knocking out Jiří Procházka with a right hand two seconds before the end of round 2. Kevin Vallejos outpointed Aljamain Sterling. Brian Ortega announced his retirement after losing to Dan Hooker.",
      es: "Navajo Stirling sigue invicto (12-0) tras noquear a Jiří Procházka con una derecha a dos segundos del final del segundo asalto. Kevin Vallejos venció a los puntos a Aljamain Sterling. Brian Ortega anunció su retiro tras perder ante Dan Hooker.",
    },
  },
  {
    iso: "2026-11-14",
    name: "UFC 334",
    location: "Madison Square Garden, New York",
    results: [
      { fight: "Ciryl Gane def. Josh Hokit", method: "Décision unanime", note: { fr: "Titre des poids lourds · 48-47 x3", en: "Heavyweight title · 48-47 x3", es: "Título del peso pesado · 48-47 x3" } },
      { fight: "Kayla Harrison def. Amanda Nunes", method: "Soumission", note: { fr: "Titre des poids coq féminins · étranglement arrière, R4 1:29", en: "Women's bantamweight title · rear-naked choke, R4 1:29", es: "Título del peso gallo femenino · mataleón, R4 1:29" } },
      { fight: "Caio Borralho def. Yousri Belgaroui", method: "Décision unanime", note: "30-27 x3" },
      { fight: "Uroš Medić vs. Kevin Holland", method: "Match nul majoritaire", note: { fr: "29-27 Medić, 28-28, 28-28", en: "29-27 Medić, 28-28, 28-28", es: "29-27 Medić, 28-28, 28-28" } },
      { fight: "Luis Gurule def. Bilal Hasan", method: "Décision partagée", note: "29-28, 28-29, 29-28" },
    ],
    note: {
      fr: "Ciryl Gane conserve sa ceinture des lourds aux points (48-47 x3) : bousculé par Josh Hokit sur les premiers rounds, il remporte les deux derniers. Kayla Harrison soumet Amanda Nunes au 4e round et garde son titre. Le nul entre Medić et Holland fait polémique.",
      en: "Ciryl Gane kept his heavyweight belt on points (48-47 x3): pushed by Josh Hokit early, he took the last two rounds. Kayla Harrison submitted Amanda Nunes in round 4 to keep her title. The Medić–Holland draw was widely disputed.",
      es: "Ciryl Gane retuvo su cinturón del peso pesado a los puntos (48-47 x3): presionado por Josh Hokit al inicio, ganó los dos últimos asaltos. Kayla Harrison sometió a Amanda Nunes en el cuarto asalto y conservó su título. El empate entre Medić y Holland generó polémica.",
    },
  },
  {
    iso: "2026-11-07",
    name: "UFC Fight Night : Cortes-Acosta vs. Walker",
    location: "Meta Apex, Las Vegas",
    results: [
      { fight: "Johnny Walker def. Waldo Cortes-Acosta", method: "TKO", note: { fr: "Main event · R3, 2:27", en: "Main event · R3, 2:27", es: "Main event · R3, 2:27" } },
      { fight: "Tatiana Suarez def. Virna Jandiroba", method: "Décision unanime", note: { fr: "Co-main event · 30-27, 30-27, 29-28", en: "Co-main event · 30-27, 30-27, 29-28", es: "Co-main event · 30-27, 30-27, 29-28" } },
      { fight: "Elijah Smith def. Davey Grant", method: "KO", note: "R1, 1:00" },
      { fight: "Lucas Fernando def. Billy Elekana", method: "Décision unanime", note: "29-28 x3" },
      { fight: "Seokhyeon Ko def. Wellington Turman", method: "Décision unanime", note: "30-27 x3" },
      { fight: "Andre Petroski def. Mantas Kondratavičius", method: "TKO", note: "R2, 4:39" },
      { fight: "Mitch Raposo def. Marcos Degli", method: "Décision unanime", note: "29-28 x3" },
    ],
    note: {
      fr: "Envoyé au tapis au 1er round puis dominé au sol au 2e, Johnny Walker renverse tout au 3e round : coup de pied « point d'interrogation », revers puis droite pour arrêter Cortes-Acosta. Tatiana Suarez bat Virna Jandiroba aux points et réclame un combat pour le titre.",
      en: "Dropped in round 1 and controlled on the ground in round 2, Johnny Walker turned it around in round 3 with a question-mark kick, a backfist and a right hand to stop Cortes-Acosta. Tatiana Suarez outpointed Virna Jandiroba and called for a title shot.",
      es: "Derribado en el primer asalto y dominado en el suelo en el segundo, Johnny Walker le dio la vuelta en el tercero con una patada «signo de interrogación», un revés y una derecha para detener a Cortes-Acosta. Tatiana Suarez venció a los puntos a Virna Jandiroba y pidió una pelea por el título.",
    },
  },
  {
    iso: "2026-10-31",
    name: "UFC Fight Night : Moicano vs. Nolan",
    location: "Meta Apex, Las Vegas",
    results: [
      { fight: "Tom Nolan def. Renato Moicano", method: "TKO", note: { fr: "Main event · R3, 1:28", en: "Main event · R3, 1:28", es: "Main event · R3, 1:28" } },
      { fight: "Jacobe Smith def. Randy Brown", method: "Décision unanime", note: "Co-main event" },
      { fight: "Cody Durden def. Ode Osbourne", method: "Décision unanime", note: "29-28 x3" },
      { fight: "Luana Santos def. Yana Santos", method: "Décision unanime", note: "29-28 x3" },
      { fight: "Jean-Paul Lebosnoyani def. Farman Hasanov", method: "TKO", note: { fr: "Arrêt médical (coupure) · R3, 2:11", en: "Doctor stoppage (cut) · R3, 2:11", es: "Detención médica (corte) · R3, 2:11" } },
    ],
    note: {
      fr: "Dominé au sol pendant un round et demi, Nolan profite d'une remise debout contestée de l'arbitre pour finir Moicano aux coudes au 3e round. Jacobe Smith reste invaincu (14-0) et Julian Erosa signe un KO pour son dernier combat.",
      en: "Controlled on the ground for a round and a half, Nolan made the most of a disputed referee stand-up to finish Moicano with elbows in round 3. Jacobe Smith stays unbeaten (14-0) and Julian Erosa scored a knockout in his final fight.",
      es: "Dominado en el suelo durante asalto y medio, Nolan aprovechó una polémica orden del árbitro de levantarse para terminar a Moicano con codazos en el tercer asalto. Jacobe Smith sigue invicto (14-0) y Julian Erosa firmó un KO en su último combate.",
    },
  },
  {
    iso: "2026-10-24",
    name: "UFC 333 : Volkanovski vs. Evloev",
    location: "Etihad Arena, Abu Dhabi",
    results: [
      { fight: "Alexander Volkanovski def. Movsar Evloev", method: "TKO", note: { fr: "Main event · titre des poids plumes · R2, 4:54", en: "Main event · featherweight title · R2, 4:54", es: "Main event · título del peso pluma · R2, 4:54" } },
      { fight: "Petr Yan def. Merab Dvalishvili", method: "Décision unanime", note: { fr: "Co-main event · titre des poids coq (48-47 x3)", en: "Co-main event · bantamweight title (48-47 x3)", es: "Co-main event · título del peso gallo (48-47 x3)" } },
      { fight: "Lone'er Kavanagh def. Ramazan Temirov", method: "TKO", note: "R1, 4:28" },
      { fight: "Alexander Volkov def. Rizvan Kuniev", method: "Décision unanime", note: { fr: "Poids lourd", en: "Heavyweight", es: "Peso pesado" } },
    ],
    tweetUrl: "https://x.com/ufc/status/2114103145987195203",
    note: {
      fr: "Volkanovski inflige à Evloev (20-1) sa première défaite. Yan bat Dvalishvili pour la deuxième fois d'affilée et conserve sa ceinture.",
      en: "Volkanovski hands Evloev (20-1) his first loss. Yan beats Dvalishvili for the second time in a row and keeps his belt.",
      es: "Volkanovski le inflige a Evloev (20-1) su primera derrota. Yan vence a Dvalishvili por segunda vez consecutiva y conserva su cinturón.",
    },
  },
  {
    iso: "2026-10-17",
    name: "UFC Fight Night : Buckley vs. Malott",
    location: "Rogers Place, Edmonton, Canada",
    results: [
      { fight: "Mike Malott def. Joaquin Buckley", method: "KO", note: "Main event · R2, 2:32" },
      { fight: "Jasmine Jasudavicius def. Erin Blanchfield", method: "Décision unanime", note: "Co-main event" },
      { fight: "Marc-André Barriault def. Kyle Daukaus", method: "TKO", note: "R1, 4:28" },
    ],
    tweetUrl: "https://x.com/ufc/status/2111651746376548602",
  },
  {
    iso: "2026-10-10",
    name: "UFC Fight Night : Allen vs. Duncan",
    location: "Meta Apex, Las Vegas",
    results: [
      { fight: "Brendan Allen def. Christian Leroy Duncan", method: "Soumission", note: "Main event · R5, 2:46" },
      { fight: "Jai Herbert def. Matheus Camilo", method: "Décision unanime", note: "Co-main event" },
      { fight: "Andre Fili def. Kai Kamaka III", method: "KO", note: "R2, 0:22 — high kick" },
    ],
  },
  {
    iso: "2026-10-03",
    name: "UFC 332 : Silva vs. Wang",
    location: "Delta Center, Salt Lake City",
    results: [
      { fight: "Natália Silva def. Wang Cong", method: "Décision unanime", note: { fr: "Main event · titre vacant des poids mouches féminins (48-47, 48-47, 49-46)", en: "Main event · vacant women's flyweight title (48-47, 48-47, 49-46)", es: "Main event · título vacante del peso mosca femenino (48-47, 48-47, 49-46)" } },
      { fight: "Payton Talbott def. Deiveson Figueiredo", method: "TKO", note: "Co-main event · R1, 2:09" },
      { fight: "Esteban Ribovics def. King Green", method: "TKO", note: "R1, 4:08" },
      { fight: "Roman Kopylov def. Ateba Gautier", method: "TKO", note: "R1, 3:12" },
    ],
    note: {
      fr: "Natália Silva devient championne après le retrait sur blessure de Valentina Shevchenko. Soirée record : 11 KO/TKO sur la carte, du jamais vu à l'UFC.",
      en: "Natália Silva becomes champion after Valentina Shevchenko withdrew injured. A record night: 11 KO/TKOs on the card, a first in UFC history.",
      es: "Natália Silva se convierte en campeona tras la baja por lesión de Valentina Shevchenko. Noche récord: 11 KO/TKO en la cartelera, algo nunca visto en la UFC.",
    },
  },
  {
    iso: "2026-09-26",
    name: "UFC Fight Night : Rosas Jr. vs. Barcelos",
    location: "Meta Apex, Las Vegas",
    results: [
      { fight: "Raul Rosas Jr. def. Raoni Barcelos", method: "TKO", note: "Main event · R5, 1:38" },
      { fight: "Ailín Pérez def. Norma Dumont", method: "Décision unanime", note: "Co-main event" },
    ],
    note: {
      fr: "Barcelos s'est effondré pendant le combat et a été évacué sur civière ; l'UFC a indiqué qu'il était stable et conscient.",
      en: "Barcelos collapsed during the fight and was taken out on a stretcher; the UFC said he was stable and conscious.",
      es: "Barcelos se desplomó durante el combate y fue evacuado en camilla; la UFC indicó que estaba estable y consciente.",
    },
  },
  {
    iso: "2026-09-19",
    name: "UFC 331 : Van vs. Pantoja 2",
    location: "Crypto.com Arena, Los Angeles",
    results: [
      { fight: "Joshua Van def. Alexandre Pantoja", method: "Décision unanime", note: { fr: "Main event · titre des poids mouches (49-46, 48-47, 50-45)", en: "Main event · flyweight title (49-46, 48-47, 50-45)", es: "Main event · título del peso mosca (49-46, 48-47, 50-45)" } },
      { fight: "Arman Tsarukyan def. Mauricio Ruffy", method: "KO", note: { fr: "Co-main event · R1 — coude", en: "Co-main event · R1 — elbow", es: "Co-main event · R1 — codo" } },
      { fight: "Patricio Pitbull def. Dooho Choi", method: "TKO", note: "R1" },
      { fight: "Sean Sharaf def. Gable Steveson", method: "KO", note: "R1" },
    ],
  },
  {
    iso: "2026-09-12",
    name: "Noche UFC : Silva vs. Delgado",
    location: "Desert Diamond Arena, Glendale",
    results: [
      { fight: "Jean Silva def. José Delgado", method: "Soumission", note: "Main event · R3, 2:57" },
      { fight: "Brandon Moreno def. Joseph Morales", method: "Décision", note: "Co-main event" },
      { fight: "Alexa Grasso def. Manon Fiorot", method: "Décision unanime", note: { fr: "Poids mouche féminin", en: "Women's flyweight", es: "Peso mosca femenino" } },
      { fight: "Curtis Blaydes def. Waldo Cortes-Acosta", method: "Décision unanime", note: { fr: "Poids lourd", en: "Heavyweight", es: "Peso pesado" } },
    ],
    tweetUrl: "https://x.com/ufc/status/2098932901190754654",
  },
  {
    iso: "2026-09-05",
    name: "UFC Paris : Hooker vs. Parnasse",
    location: { fr: "Accor Arena, Paris", en: "Accor Arena, Paris", es: "Accor Arena, París" },
    results: [
      { fight: "Salahdine Parnasse def. Dan Hooker", method: "TKO", note: "Main event · R1, 2:25" },
      { fight: "Axel Sola def. Farès Ziam", method: "KO", note: "Co-main event · R1, 1:40" },
      { fight: "Michael \"Venom\" Page def. Nursulton Ruziboev", method: "Décision unanime", note: { fr: "Poids moyen", en: "Middleweight", es: "Peso medio" } },
    ],
    tweetUrl: "https://x.com/RMCSportCombat/status/2096975967541411870",
    note: {
      fr: "Débuts UFC réussis pour Salahdine Parnasse, vainqueur au premier round devant son public.",
      en: "A winning UFC debut for Salahdine Parnasse, who finished it in the first round in front of his home crowd.",
      es: "Debut exitoso en la UFC para Salahdine Parnasse, vencedor en el primer asalto ante su público.",
    },
  },
  {
    iso: "2026-08-29",
    name: "UFC Fight Night : Nurmagomedov vs. Song",
    location: { fr: "Oriental Sports Center, Shanghai, Chine", en: "Oriental Sports Center, Shanghai, China", es: "Oriental Sports Center, Shanghái, China" },
    results: [
      { fight: "Song Yadong def. Umar Nurmagomedov", method: "KO", note: "Main event · R2, 1:48" },
      { fight: "Denise Gomes def. Yan Xiaonan", method: "KO", note: "Co-main event · R1" },
      { fight: "Kai Asakura def. Aoriqileng", method: "TKO", note: "R2" },
    ],
    tweetUrl: "https://x.com/ufc/status/2093683061325996460",
  },
  {
    iso: "2026-08-22",
    name: "UFC Fight Night : Hernandez vs. Rodrigues",
    location: "Golden 1 Center, Sacramento",
    results: [
      { fight: "Gregory Rodrigues def. Anthony Hernandez", method: "Décision unanime", note: { fr: "Main event · 5 rounds", en: "Main event · 5 rounds", es: "Main event · 5 asaltos" } },
      { fight: "Vitor Petrino def. Serghei Spivac", method: "Décision unanime", note: "Co-main event" },
      { fight: "Reinier de Ridder def. Roman Dolidze", method: "TKO", note: "R1, 4:01" },
    ],
  },
  {
    iso: "2026-08-15",
    name: "UFC 330 : Makhachev vs. Machado Garry",
    location: { fr: "Xfinity Mobile Arena, Philadelphie", en: "Xfinity Mobile Arena, Philadelphia", es: "Xfinity Mobile Arena, Filadelfia" },
    results: [
      { fight: "Islam Makhachev def. Ian Machado Garry", method: "Décision unanime", note: { fr: "Main event · titre des poids welters (49-46, 49-46, 48-47)", en: "Main event · welterweight title (49-46, 49-46, 48-47)", es: "Main event · título del peso wélter (49-46, 49-46, 48-47)" } },
      { fight: "Mackenzie Dern def. Gillian Robertson", method: "Décision unanime", note: { fr: "Co-main event · titre des poids paille féminins", en: "Co-main event · women's strawweight title", es: "Co-main event · título del peso paja femenino" } },
      { fight: "Esteban Ribovics def. Edson Barboza", method: "TKO", note: { fr: "R2 — Barboza annonce sa retraite", en: "R2 — Barboza announces his retirement", es: "R2 — Barboza anuncia su retirada" } },
      { fight: "Dustin Stoltzfus def. Mansur Abdul-Malik", method: "Soumission", note: "R2" },
      { fight: "Jalin Turner def. Kauê Fernandes", method: "TKO", note: "R1" },
    ],
  },
  {
    iso: "2026-08-08",
    name: "UFC Fight Night : Gamrot vs. Salkilld",
    location: "Meta Apex, Las Vegas",
    results: [
      { fight: "Quillan Salkilld def. Mateusz Gamrot", method: "Soumission", note: "Main event · R1, 4:25" },
      { fight: "Diego Ferreira def. Billy Quarantillo", method: "Décision unanime", note: "Co-main event" },
      { fight: "Yadier del Valle def. Darren Elkins", method: "TKO", note: "R1, 0:35" },
    ],
    tweetUrl: "https://x.com/RMCSportCombat/status/2086280463971180691",
  },
  {
    iso: "2026-08-01",
    name: "UFC Fight Night : Medić vs. Rodriguez",
    location: { fr: "Belgrade Arena, Serbie", en: "Belgrade Arena, Serbia", es: "Belgrade Arena, Serbia" },
    results: [
      { fight: "Uroš Medić def. Daniel Rodriguez", method: "TKO", note: "Main event · R1, 0:30" },
      { fight: "Navajo Stirling def. Jan Błachowicz", method: "TKO", note: "Co-main event · R1, 2:56" },
      { fight: "Aleksandar Rakić def. Marcin Tybura", method: "Décision unanime", note: "30-27 x3" },
    ],
    tweetUrl: "https://x.com/ufc/status/2083636012039672042",
    note: {
      fr: "Premier événement UFC de l'histoire organisé en Serbie.",
      en: "The first UFC event ever held in Serbia.",
      es: "Primer evento de la UFC celebrado en Serbia.",
    },
  },
  {
    iso: "2026-07-25",
    name: "UFC Fight Night : Ankalaev vs. Guskov",
    location: "Etihad Arena, Abu Dhabi",
    results: [
      { fight: "Magomed Ankalaev def. Bogdan Guskov", method: "TKO", note: "Main event · R5, 2:41" },
      { fight: "Ramazan Temirov def. Steve Erceg", method: "KO", note: "Co-main event · R1, 4:21" },
      { fight: "Valter Walker def. Thomas Petersen", method: "Soumission", note: "R1, 1:32 — calf slicer" },
      { fight: "Muhammad Saidov def. Dustin Jacoby", method: "TKO", note: "R2, 4:49" },
    ],
    note: {
      fr: "Main event jugé très terne par la critique (4 rounds peu actifs avant la finition) — Ankalaev en a depuis rejeté la responsabilité sur le manque d'engagement de Guskov.",
      en: "Critics found the main event very dull (4 inactive rounds before the finish) — Ankalaev has since blamed Guskov's lack of engagement.",
      es: "La crítica consideró muy gris el main event (4 asaltos poco activos antes del final) — Ankalaev culpó después a la falta de iniciativa de Guskov.",
    },
    tweetUrl: "https://x.com/ufc/status/2081091312640766023",
  },
  {
    iso: "2026-07-18",
    name: "UFC Fight Night 281 : Du Plessis vs. Usman",
    location: "Paycom Center, Oklahoma City",
    results: [
      { fight: "Dricus Du Plessis def. Kamaru Usman", method: "Décision unanime", note: "Main event" },
      { fight: "Christian Leroy Duncan def. Jared Cannonier", method: "Décision unanime", note: "Co-main event" },
      { fight: "Chase Hooper def. Mitch Ramirez", method: "Soumission", note: "R1, 2:15" },
      { fight: "RJ Harris def. Alvin Hines", method: "TKO", note: "R1, 1:40" },
    ],
  },
];

export const REACTIONS = [
  {
    iso: "2026-07-19",
    author: "Kelvin Gastelum",
    handle: "@KelvinGastelum",
    text: "\"I got USMAN by tko in the 3rd rd.\"",
    context: {
      fr: "Pronostic lancé avant le combat principal — qui ne s'est pas réalisé.",
      en: "A prediction made before the main event — it didn't come true.",
      es: "Pronóstico lanzado antes del combate estelar — que no se cumplió.",
    },
  },
  {
    iso: "2026-07-19",
    author: { fr: "Communauté MMA", en: "MMA community", es: "Comunidad MMA" },
    handle: null,
    text: null,
    summary: {
      fr: "De nombreux fans et combattants ont salué la démonstration de Du Plessis, certains y voyant déjà un argument pour un troisième affrontement face au champion Sean Strickland, qu'il a déjà battu deux fois.",
      en: "Many fans and fighters praised Du Plessis's performance, some already seeing it as a case for a third fight with champion Sean Strickland, whom he has beaten twice.",
      es: "Muchos aficionados y luchadores elogiaron la actuación de Du Plessis; algunos ya la ven como un argumento para un tercer combate ante el campeón Sean Strickland, a quien ya ha vencido dos veces.",
    },
  },
  {
    iso: "2026-07-27",
    author: "Dan Hooker",
    handle: "@thehangmanmma",
    text: null,
    summary: {
      fr: "Hooker affirme avoir reçu une vague de menaces de mort de la part de fans de Parnasse depuis l'annonce du combat, qu'il juge disproportionnée par rapport à ce qu'il avait connu face à d'autres adversaires français. Il assume pleinement son rôle de trouble-fête pour cette affiche, expliquant vouloir gâcher les débuts UFC très attendus de Parnasse devant son public.",
      en: "Hooker says he has received a wave of death threats from Parnasse fans since the fight was announced, far more than he had seen against other French opponents. He fully embraces his role as the spoiler, saying he wants to ruin Parnasse's much-awaited UFC debut in front of his home crowd.",
      es: "Hooker afirma haber recibido una ola de amenazas de muerte de aficionados de Parnasse desde el anuncio del combate, desproporcionada respecto a lo que vivió ante otros rivales franceses. Asume plenamente su papel de aguafiestas y quiere arruinar el esperado debut de Parnasse en la UFC ante su público.",
    },
    context: {
      fr: "Interview accordée à Submission Radio, à l'approche de leur combat du 5 septembre à l'UFC Paris.",
      en: "Interview with Submission Radio ahead of their September 5 fight at UFC Paris.",
      es: "Entrevista concedida a Submission Radio antes de su combate del 5 de septiembre en UFC París.",
    },
  },
];

// Posts X intégrés tels quels (face-à-face, moments sympas), uniquement depuis les comptes suivis :
// @ufc, @UFCEurope, @RMCSportCombat, @LaSueur_off, @MMAOnLine_, @MMArena_, @acdmma_.
export const TWEETS = [
  {
    iso: "2026-10-16",
    author: "UFC",
    handle: "@ufc",
    context: {
      fr: "Dernier face-à-face entre Joaquin Buckley et Mike Malott, la veille du main event d'Edmonton.",
      en: "The final face-off between Joaquin Buckley and Mike Malott, the day before the Edmonton main event.",
      es: "Último cara a cara entre Joaquin Buckley y Mike Malott, la víspera del main event de Edmonton.",
    },
    url: "https://x.com/ufc/status/2111237953712541748",
  },
  {
    iso: "2026-09-27",
    author: "RMC Sport Combat",
    handle: "@RMCSportCombat",
    context: {
      fr: "La décision Ailín Pérez – Norma Dumont qui a laissé les consultants de RMC sans voix.",
      en: "The Ailín Pérez – Norma Dumont decision that left RMC's pundits speechless.",
      es: "La decisión Ailín Pérez – Norma Dumont que dejó sin palabras a los comentaristas de RMC.",
    },
    url: "https://x.com/RMCSportCombat/status/2104027684607254868",
  },
  {
    iso: "2026-09-01",
    author: "RMC Sport Combat",
    handle: "@RMCSportCombat",
    context: {
      fr: "Premier face-à-face entre Dan Hooker et Salahdine Parnasse avant l'UFC Paris.",
      en: "The first face-off between Dan Hooker and Salahdine Parnasse ahead of UFC Paris.",
      es: "Primer cara a cara entre Dan Hooker y Salahdine Parnasse antes de UFC París.",
    },
    url: "https://x.com/RMCSportCombat/status/2094773226719060141",
  },
];

// Non daté par nature (échanges repris sans date précise assignée) — toujours affiché en fin de fil.
export const TRASH_TALK = [
  {
    a: "Khamzat Chimaev",
    b: "Sean Strickland",
    date: { fr: "Avant UFC 312", en: "Before UFC 312", es: "Antes de UFC 312" },
    summary: {
      fr: "Chimaev a publiquement accusé Strickland d'\"avoir peur\" de lui, en réponse à des propos jugés méprisants de l'Américain à son sujet. Strickland avait qualifié la réaction d'un autre combattant de \"lâche\" sur le même sujet.",
      en: "Chimaev publicly accused Strickland of being \"scared\" of him, in response to remarks from the American he found disrespectful. Strickland had called another fighter's reaction on the same topic \"cowardly\".",
      es: "Chimaev acusó públicamente a Strickland de \"tenerle miedo\", en respuesta a comentarios despectivos del estadounidense sobre él. Strickland había calificado de \"cobarde\" la reacción de otro luchador sobre el mismo tema.",
    },
  },
  {
    a: "Islam Makhachev",
    b: "Justin Gaethje",
    date: { fr: "Sur X", en: "On X", es: "En X" },
    summary: {
      fr: "Gaethje avait publiquement défié Makhachev à coups de pied à la tête, comparant leurs styles. Le champion avait répondu avec calme qu'il savait faire \"bien plus que donner des coups de pied\", tout en conseillant à Gaethje de rester prudent.",
      en: "Gaethje had publicly challenged Makhachev with talk of head kicks, comparing their styles. The champion calmly replied that he could do \"much more than kick\", while advising Gaethje to be careful.",
      es: "Gaethje había desafiado públicamente a Makhachev hablando de patadas a la cabeza y comparando sus estilos. El campeón respondió con calma que sabía hacer \"mucho más que dar patadas\" y le aconsejó prudencia.",
    },
  },
];
