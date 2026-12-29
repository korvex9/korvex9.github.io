// KORVEX-9: everything the page lists. Text pairs are [English, Lithuanian].
// The small setup file of the newest version: this address never changes, publish.py puts every new release behind it.
const DOWNLOAD_URL = "https://github.com/sassasas/korvex-9/releases/latest/download/KORVEX-9-Setup.exe";
const SETUP = { file: "KORVEX-9-Setup.exe", size: "2.5 MB", game: "3.3 GB", all: "https://github.com/sassasas/korvex-9/releases/latest" };

const OPS = [
  ["wraith", "Crimson Wraith", ["Shadow warrior", "Šešėlių karys"], ["A shadow warrior with a torn cloak and a huge sword on his back.", "Šešėlių karys su suplyšusiu apsiaustu ir milžinišku kardu ant nugaros."]],
  ["titan", "Titan Vanguard", ["Titan", "Titanas"], ["A massive armored titan with glowing parts between the plates.", "Didžiulis šarvuotas titanas, tarp kurio plokščių žėri mechanizmai."]],
  ["ronin", "Crimson Ronin", ["Samurai", "Samurajė"], ["A fast samurai with a katana on her back.", "Greita samurajė su katana ant nugaros."]],
  ["vanguard", "Crimson Vanguard", ["Assault", "Šturmas"], ["A red-and-black assault trooper in heavy tactical armor.", "Raudonai juodas šturmo karys sunkiais taktiniais šarvais."]],
  ["sentinel", "Crimson Sentinel", ["Armored fighter", "Šarvuotas kovotojas"], ["An armored fighter who holds the line for the Crimson crew.", "Šarvuotas kovotojas, laikantis Crimson būrio liniją."]],
  ["samurai", "Cyber Samurai", ["Street samurai", "Gatvės samurajus"], ["Jacket, mask, breathing hoses and two steel legs.", "Striukė, kaukė, kvėpavimo žarnos ir dvi plieninės kojos."]],
  ["valkyrie", "Iron Valkyrie", ["Heavy assault", "Sunkusis šturmas"], ["An elite pilot in white, blue and red power armor.", "Elitinė pilotė baltais, mėlynais ir raudonais galios šarvais."]],
  ["kael", "Kael", ["Operative", "Operatyvininkas"], ["A silver-haired operative. Ten outfits were cut for him.", "Sidabraplaukis operatyvininkas. Jam sukurta dešimt aprangų."], ["Dragon Tide"]],
  ["mara", "Mara Voss", ["Vanguard", "Avangardas"], ["A former breach leader who walks in first.", "Buvusi šturmo grupės vadė, kuri visada įeina pirma."], ["Crimson Dragoness"]],
  ["astrid", "Astrid Vale", ["Recon", "Žvalgė"], ["A calm northern scout with an eye for every angle.", "Rami šiaurės žvalgė, matanti kiekvieną kampą."], ["Crimson Revenant"]],
  ["nyx", "Nyx Corvin", ["Infiltrator", "Įsibrovėlė"], ["An inked night runner, quick and quiet.", "Tatuiruota nakties bėgikė – greita ir tyli."], ["Crimson Harness"]],
  ["shooter", "Shooter", ["Rifleman", "Šaulys"], ["The all-rounder with the full weapon and ability kit.", "Universalus kovotojas su visu ginklų ir gebėjimų rinkiniu."]],
  ["scout", "Scout", ["Scout", "Skautas"], ["Runs faster than the others and steers better in the air.", "Bėga greičiau už kitus ir geriau valdo skrydį ore."]],
  ["jumper", "Jumper", ["Jumper", "Šuolininkė"], ["Jumps higher and keeps control in the air.", "Šoka aukščiau ir neprarasdama kontrolės ore."]],
  ["explorer", "Explorer", ["Explorer", "Tyrėjas"], ["Carries an inventory and uses the items he finds.", "Turi inventorių ir naudoja rastus daiktus."]],
  ["arena", "Arena", ["Arena fighter", "Arenos kovotoja"], ["A fighter with her own set of arena abilities.", "Kovotoja su savo arenos gebėjimų rinkiniu."]],
  ["gasp", "GASP Mannequin", ["Motion matching", "Motion matching"], ["The test pilot of the new movement: it climbs, vaults and changes stance.", "Naujojo judėjimo bandytojas: laipioja, peršoka kliūtis ir keičia stovėseną."], ["Shadow Sentinel"]],
];

const ARENAS = [
  ["Bladefall", ["A sword fell from the sky into a mountain shrine at dusk. Fight through torii gates, a night market and a koi garden, and hold the pagoda, the crater and the tea house.", "Į kalnų šventyklą sutemose iš dangaus nukrito kardas. Kaukis tarp torii vartų, naktinio turgaus ir karpių sodo, laikyk pagodą, kraterį ir arbatos namelį."], ["bladefall-1", "bladefall-2", "bladefall-3", "bladefall-4", "bladefall-5"]],
  ["Moon Star", ["A living biodome above the Moon: gardens, waterfalls, sky bridges and the Star Core in the middle, all under one sheet of glass.", "Gyvas biokupolas Mėnulyje: sodai, kriokliai, padangių tiltai ir Žvaigždės branduolys viduryje – viskas po vienu stiklu."], ["moonstar-1", "moonstar-2", "moonstar-3"]],
  ["Firing Range", ["A rain-soaked military compound under the mountains. Bridges and rooftops lead to one thing everyone wants: the control tower.", "Lietaus permerkta karinė bazė kalnų papėdėje. Tiltai ir stogai veda ten, kur nori visi – į valdymo bokštą."], ["range-1", "range-2", "range-3"]],
  ["Foundry", ["Close quarters on three levels, with catwalks above and glowing iron below.", "Artima kova trijuose lygiuose: viršuje tilteliai, apačioje – įkaitusi geležis."], ["foundry-1", "foundry-2", "foundry-3"]],
  ["Cargo Arena", ["A container yard at night. Hold the central stack and watch both flanks.", "Konteinerių aikštelė naktį. Laikyk centrinę krūvą ir stebėk abu sparnus."], ["cargo-1", "cargo-2", "cargo-3"]],
  ["Expanse", ["Bright halls, wide stairs and long lines of sight around three points.", "Šviesios salės, platūs laiptai ir ilgos matymo linijos aplink tris taškus."], ["expanse-1", "expanse-2"]],
  ["Convolution", ["One round tower, three wings and water in between.", "Vienas apvalus bokštas, trys sparnai ir vanduo tarp jų."], ["convolution-1", "convolution-2"]],
];

const MODES = [
  ["Elimination", ["2 teams", "2 komandos"], ["The team with the most eliminations wins.", "Laimi komanda, surinkusi daugiausia nukovimų."]],
  ["Control Points", ["3 points", "3 taškai"], ["Capture points A, B and C and keep them.", "Užimk taškus A, B ir C ir juos išlaikyk."]],
  ["Gun Race", ["20 weapons", "20 ginklų"], ["Everyone for themselves. Each elimination hands you the next weapon; the first through all of them wins.", "Kiekvienas už save. Kiekvienas nukovimas duoda kitą ginklą; laimi pirmas, perėjęs visus."]],
  ["King of the Hill", ["200 points", "200 taškų"], ["One zone that moves every minute. Hold it alone to score.", "Viena zona, kuri kas minutę persikelia. Taškus renka tas, kas joje vienas."]],
  ["Capture the Flag", ["2 flags", "2 vėliavos"], ["Bring the enemy flag home while your own is still there.", "Parnešk priešo vėliavą, kol tavoji dar namuose."]],
  ["Survival", ["10 waves", "10 bangų"], ["You and two teammates against enemies that get tougher every wave.", "Tu ir du komandos draugai prieš priešus, kurie su kiekviena banga stiprėja."]],
  ["Crown", ["1 crown", "1 karūna"], ["Only the wearer scores, and everybody sees where the crown is.", "Taškus renka tik karūnos savininkas, o kur ji – mato visi."]],
  ["Bank Heist", ["2 banks", "2 bankai"], ["Pick up the gold of the fallen and carry it to your bank, or rob theirs.", "Rink kritusiųjų auksą ir nešk į savo banką arba apiplėšk priešų."]],
];

// id, name, class, type, description, damage, bullets, seconds between shots, magazine, reload seconds
const GUNS = [
  ["Rifle","Auto Rifle","r",["Assault rifle","Automatinis šautuvas"],["Reliable full-auto rifle for mid-range fights.","Patikimas automatas vidutinio nuotolio kovai."],12,1,.12,30,2.2],
  ["Eclipse","Eclipse","r",["Assault rifle","Automatinis šautuvas"],["Black and gold, with a red dot sight and a skeleton stock.","Juodas su auksu, raudono taško taikiklis ir karkasinė buožė."],14,1,.14,30,2.3],
  ["GhostAR","Ghost AR","r",["Battle rifle","Kovinis šautuvas"],["Long and suppressed, built for quiet, steady fights.","Ilgas, su duslintuvu – tyliai ir ramiai kovai."],18,1,.18,25,2.2],
  ["Nightjar","Nightjar","r",["Bullpup rifle","Bullpup šautuvas"],["Blacked out, with a cyan round counter in the magazine.","Visiškai juodas, su žydru šovinių skaitikliu dėtuvėje."],14,1,.13,35,2.5],
  ["RelicGauge","Relic Gauge","r",["Vintage rifle","Senovinis šautuvas"],["Hand-built, with a pressure gauge, a carry handle and a true scope.","Rankų darbo, su manometru, nešimo rankena ir tikru optiniu taikikliu."],20,1,.19,25,2.4],
  ["AurumLance","Aurum Lance","r",["Marksman rifle","Taiklusis šautuvas"],["White and bronze precision, running on golden cells.","Baltas ir bronzinis tikslumas, maitinamas auksiniais elementais."],17,1,.155,30,2.2],
  ["NovaVanguard","Nova Vanguard","r",["Marksman rifle","Taiklusis šautuvas"],["A long barrel around a glowing energy core.","Ilgas vamzdis aplink žėrintį energijos branduolį."],26,1,.28,20,2.4],
  ["Bulwark","Bulwark","r",["Heavy bullpup","Sunkusis bullpup"],["Hydraulic recoil pistons. Slow to carry, hard to stop.","Hidrauliniai atatrankos stūmokliai. Sunku nešti, sunku sustabdyti."],22,1,.20,30,2.7],
  ["RailLancer","Rail Lancer","r",["Heavy rifle","Sunkusis šautuvas"],["Twin rails and one shot that settles arguments.","Du bėgiai ir vienas šūvis, kuris užbaigia ginčą."],75,1,.90,12,2.8],
  ["Carbine","Carbine","s",["Light SMG","Lengvas SMG"],["Light, quick to handle, fast to fire.","Lengvas, vikrus ir greitai šaudantis."],13,1,.12,24,1.8],
  ["SpecterM4","Specter M4","s",["Suppressed SMG","SMG su duslintuvu"],["Suppressed, with a holographic sight and a laser module.","Su duslintuvu, holografiniu taikikliu ir lazerio moduliu."],11,1,.10,30,2.0],
  ["BreacherAR","Breacher AR","s",["Compact SMG","Kompaktiškas SMG"],["Short barrel, quick to swing in tight corners.","Trumpas vamzdis, lengva apsisukti ankštuose kampuose."],16,1,.16,30,2.5],
  ["VerdantCoil","Verdant Coil","s",["Twin-rail SMG","Dviejų bėgių SMG"],["Two magnetic rails fed by a glowing drum of fifty.","Du magnetiniai bėgiai ir žėrintis penkiasdešimties šovinių būgnas."],10,1,.085,50,3.0],
  ["AzureStream","Azure Stream","s",["Bullpup SMG","Bullpup SMG"],["Top-loaded, and the fastest trigger in the game.","Užtaisomas iš viršaus, greičiausiai šaudantis žaidime."],8.5,1,.07,50,2.6],
  ["EmberHush","Ember Hush","s",["Suppressed SMG","SMG su duslintuvu"],["Quick and quiet, with a suppressor that glows from the heat.","Greitas ir tylus, su nuo karščio žėrinčiu duslintuvu."],11.5,1,.10,33,1.9],
  ["Solaris","Solaris","s",["Plasma SMG","Plazminis SMG"],["One plasma chamber, two magazines at once.","Viena plazmos kamera, dvi dėtuvės vienu metu."],15,1,.125,36,2.6],
  ["Shotgun","Shotgun","g",["Shotgun","Šratinis"],["The pump action that wins close quarters.","Pompinis šratinis, laimintis artimą kovą."],12,9,.60,8,2.8],
  ["HeavyShotgun","Heavy Shotgun","g",["Heavy shotgun","Sunkusis šratinis"],["Hits hard with a wide, punishing spread.","Smarkiai smogia plačia sklaida."],12,12,.95,6,3.2],
  ["VioletTriad","Violet Triad","g",["Triple shotgun","Trivamzdis šratinis"],["Three barrels fired as one, charged by a violet coil.","Trys vamzdžiai šauna kaip vienas, įkrauti violetinės ritės."],10,15,.85,9,3.0],
  ["Pistol","Pistol","p",["Sidearm","Pistoletas"],["The quick backup that never runs dry.","Greitas atsarginis ginklas, kuriam nesibaigia šoviniai."],18,1,.20,12,1.0],
  ["ViperX","Viper X","p",["Sidearm","Pistoletas"],["Compact, with glowing power cells.","Kompaktiškas, su žėrinčiais energijos elementais."],14,1,.14,15,1.0],
  ["LongPistol","Long Pistol","p",["Marksman pistol","Taiklusis pistoletas"],["A longer barrel for more range and stopping power.","Ilgesnis vamzdis – didesnis nuotolis ir jėga."],26,1,.30,12,1.2],
  ["PlasmaP07","Plasma P-07","p",["Plasma pistol","Plazminis pistoletas"],["Oversized, with a charged energy core.","Didelis, su įkrautu energijos branduoliu."],32,1,.36,10,1.3],
  ["IR50Magnum","IR50 Magnum","p",["Revolver","Revolveris"],["Six heavy .50 rounds and no mercy.","Šeši sunkūs .50 šoviniai be jokio gailesčio."],55,1,.60,6,1.6],
];

const FITS = [
  ["CrimsonShogun","Crimson Shogun",["White haori with a red sun, layered armor and three katanas","Baltas haori su raudona saule, šarvai ir trys katanos"]],
  ["DragonTide","Dragon Tide",["White long coat with a navy dragon and golden trim","Baltas ilgas paltas su tamsiai mėlynu drakonu ir auksu"]],
  ["CrimsonRevenant","Crimson Revenant",["Spiked shoulders, black leather and a torn sash","Dygliuoti antpečiai, juoda oda ir suplyšusi juosta"]],
  ["MidnightSakura","Midnight Sakura",["Black kimono embroidered with cherry blossom","Juodas kimono su siuvinėtais vyšnių žiedais"]],
  ["OniShade","Oni Shade",["Torn black coat with an oni mask on the back","Suplyšęs juodas paltas su oni kauke ant nugaros"]],
  ["CrimsonNocturne","Crimson Nocturne",["Gothic coat, corset and layered skirts","Gotikinis paltas, korsetas ir sluoksniuoti sijonai"]],
  ["AshReaper","Ash Reaper",["Ash-white coat, hazard stripes and a winged skull","Pelenų baltumo paltas, įspėjamosios juostos ir sparnuota kaukolė"]],
  ["GuildMaster","Guild Master",["Crimson cape, corset and gilded armor","Tamsiai raudonas apsiaustas, korsetas ir auksuoti šarvai"]],
  ["CrimsonDragoness","Crimson Dragoness",["Gold dragon crest and a red banner at the hip","Auksinis drakono herbas ir raudona vėliava prie klubo"]],
  ["SkullRaider","Skull Raider",["Ragged half cape with a red skull","Apdriskęs pusinis apsiaustas su raudona kaukole"]],
  ["ShadowSentinel","Shadow Sentinel",["Tech suit under a long hooded coat","Techninis kostiumas po ilgu paltu su gobtuvu"]],
  ["CrimsonHarness","Crimson Harness",["Buckled harness, blade pauldrons, silver chains","Diržai, ašmenų antpečiai ir sidabrinės grandinės"]],
  ["AmberVector","Amber Vector",["White and orange jacket with arm guards","Baltai oranžinė striukė su rankų apsaugomis"]],
  ["NeonBlade","Neon Blade",["One neon pink sleeve over a pleated armor skirt","Viena neoninė rožinė rankovė ir klostuotas šarvų sijonas"]],
  ["CrimsonOperative","Crimson Operative",["Cropped combat jacket with steel shoulders","Trumpa kovinė striukė su plieniniais antpečiais"]],
  ["CrimsonWing","Crimson Wing",["Black jacket with a crimson wing crest","Juoda striukė su raudono sparno herbu"]],
  ["ArcticTechwear","Arctic Techwear",["Puffy white and blue jacket, high-top sneakers","Pūsta baltai mėlyna striukė ir aukšti sportbačiai"]],
  ["TriadOps","Triad Ops",["Hooded vest, armored gloves, triangle crest","Liemenė su gobtuvu, šarvuotos pirštinės, trikampio herbas"]],
  ["RedTriad","Red Triad",["Short jacket, crossed straps, red crest","Trumpa striukė, sukryžiuoti diržai, raudonas herbas"]],
  ["RedLine","Red Line",["Field jacket cut by a crimson X","Lauko striukė, perkirsta raudono X"]],
  ["CherryUtility","Cherry Utility",["White utility suit with cherry-pink straps","Baltas darbinis kostiumas su vyšniniais diržais"]],
  ["NeonSentinel","Neon Sentinel Dress",["Armored dress with glowing seams","Šarvuota suknelė su žėrinčiomis siūlėmis"]],
  ["TacticalOutfit","Tactical Ghost",["Field jacket over a white hoodie, loaded pack","Lauko striukė ant balto džemperio, pilna kuprinė"]],
  ["MidnightOps","Midnight Ops",["Oversized hoodie, harness and knee wraps","Didelis džemperis, diržai ir kelių raiščiai"]],
  ["ScarletRacer","Scarlet Racer",["Cropped racing jacket and loose cargo trousers","Trumpa lenktynių striukė ir laisvos kelnės"]],
  ["VioletVanguard","Violet Vanguard",["Slim hooded suit with violet piping","Aptemptas kostiumas su violetiniais apvadais"]],
  ["FieldUniform","Field Uniform",["Camouflage jacket, trousers and combat boots","Kamufliažinė striukė, kelnės ir kariniai batai"]],
  ["OliveUniform","Olive Field Uniform",["Fitted camouflage jumpsuit with a belt","Priglundantis kamufliažinis kombinezonas su diržu"]],
];
