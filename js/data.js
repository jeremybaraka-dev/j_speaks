'use strict';
/* Everything the story knows: ranks, chiefs, gifts, family tree, sciences, names, recap, questions, credits. */

const RANKS=[
  ['Seraphim','The burning ones. Six wings: two to cover the face, two to cover the feet, two to fly. The same Hebrew word names the fiery serpents that bit Israel in the desert.','Isaiah 6:2. Numbers 21:6'],
  ['Cherubim','The guards. They stand at the gate of Eden with a sword of flame that turns every way. Ezekiel saw four, each with the face of a man, a lion, an ox and an eagle.','Genesis 3:24. Ezekiel 1:10'],
  ['Thrones','Wheels inside wheels, with eyes all the way around the rims. They carry the seat of judgement.','Ezekiel 1:16–18. Colossians 1:16'],
  ['Dominions','They tell the ranks below them what must be done. They are almost never seen.','Gregory the Great, Homily 34'],
  ['Virtues','Wonders pass through them, and they keep the sky turning.','Gregory the Great, Homily 34'],
  ['Powers','They hold the border against the dark.','Gregory the Great, Homily 34'],
  ['Principalities','Each is set over a nation or a great city. Daniel hears of one called the prince of Persia.','Daniel 10:13'],
  ['Archangels','They carry the heaviest messages. Four of them, Michael, Gabriel, Raphael and Uriel, will each be given an order before this story ends.','1 Enoch 9 and 10'],
  ['Angels','The lowest rank, and the nearest. When one of them speaks to a person, the first words are usually: fear not.','Luke 1:13 and 2:10']
];

/* the twenty chiefs, from the Aramaic scroll 4Q201 */
const CHIEFS=[
  ['Shemyaza','my name has seen','The leader. He taught spells and the cutting of roots.'],
  ['Arteqoph','the earth is power','Enoch also calls him Araqiel. He taught the signs of the earth.'],
  ['Remashel','evening of God','Third under Shemyaza.'],
  ['Kokabiel','star of God','He taught the constellations.'],
  ['Armumahel','meaning lost','The scroll is damaged here. Other copies have Tamiel, who taught the course of the stars.'],
  ['Ramiel','thunder of God','Sixth under Shemyaza.'],
  ['Daniel','God is my judge','He shares his name with the prophet, and nothing else.'],
  ['Ziqiel','shooting star of God','Later copies call him Ezeqeel, who taught how to read the clouds.'],
  ['Baraqiel','lightning of God','He taught astrology.'],
  ['Asael','God has made','Better known as Azazel. He taught metal, weapons and adornment.'],
  ['Hermoni','the one of Hermon','Later copies call him Armaros. He taught how spells are undone.'],
  ['Matariel','rain of God','Twelfth under Shemyaza.'],
  ['Ananiel','cloud of God','Thirteenth under Shemyaza.'],
  ['Satawel','winter of God','Fourteenth under Shemyaza.'],
  ['Shamshiel','sun of God','He taught the signs of the sun.'],
  ['Sahriel','moon of God','He taught the course of the moon. Wayne has the name as Asderiel.'],
  ['Tummiel','perfection of God','Seventeenth under Shemyaza.'],
  ['Turiel','mountain of God','Eighteenth under Shemyaza.'],
  ['Yomiel','day of God','Nineteenth under Shemyaza.'],
  ['Yehadiel','God will guide','The last to be counted.']
];

/* x,y,w,h are fractions of the wall: desktop, then phone */
const GIFTS=[
  {k:'forge',who:'Azazel',what:'Metal',t:'He showed men the metals inside the earth and how to work them: swords, knives, shields and breastplates.',c:'1 Enoch 8:1',d:[.02,.03,.27,.44],m:[0,0,.5,.21]},
  {k:'mandrake',who:'Shemyaza',what:'Spells and roots',t:'Enchantments, and the cutting of roots. The old herbals warn that a mandrake screams when it is pulled, so tie a dog to it and walk away.',c:'1 Enoch 8:3',d:[.27,.0,.15,.5],m:[.5,0,.5,.21]},
  {k:'chart',who:'Kokabiel',what:'Constellations',t:'He taught the figures in the stars. Wayne’s list gives him the secrets of the zodiac.',c:'1 Enoch 8:3. Wayne, chapter 11',d:[.41,.02,.22,.45],m:[0,.2,.5,.21]},
  {k:'zodiac',who:'Baraqiel',what:'Astrology',t:'The sky is a message, he told them, and the message is about you. Part three opens his book in full.',c:'1 Enoch 8:3',d:[.62,.04,.19,.42],m:[.5,.2,.5,.21]},
  {k:'sun',who:'Shamshiel',what:'The signs of the sun',t:'What an eclipse was said to mean, or a halo, or a red dawn.',c:'1 Enoch 8:3',d:[.81,.02,.18,.42],m:[0,.4,.5,.21]},
  {k:'mirror',who:'Azazel',what:'Adornment',t:'Bracelets, dyes, precious stones, and antimony to darken the eyelids. Wayne calls it bait: this is how the Watchers were caught in the first place.',c:'1 Enoch 8:1. Wayne, chapter 13',d:[.01,.47,.17,.5],m:[.5,.4,.5,.21]},
  {k:'moon',who:'Sariel',what:'The course of the moon',t:'It sets the months and the feast days. Wayne’s list calls him Asderiel, and adds that he taught how to deceive.',c:'1 Enoch 8:3. Wayne, chapter 11',d:[.18,.5,.2,.47],m:[0,.6,.5,.21]},
  {k:'scribe',who:'Penemue',what:'Writing',t:'The bitter and the sweet, and how to write with ink and paper. “Thereby many sinned from eternity to eternity and until this day.” You are reading this because of him.',c:'1 Enoch 69:8–9',d:[.38,.48,.2,.5],m:[.5,.6,.5,.21]},
  {k:'arms',who:'Gadreel',what:'The blows of death',t:'The shield, the coat of mail, the sword for battle, and where to put it. Enoch says he is also the one who led Eve astray.',c:'1 Enoch 69:6',d:[.58,.47,.18,.5],m:[0,.79,.5,.21]},
  {k:'devils',who:'Kasdeja',what:'Spirits',t:'How spirits strike people, how demons do, and the bite of the serpent.',c:'1 Enoch 69:12',d:[.75,.48,.25,.48],m:[.5,.79,.5,.21]}
];

/* family tree: id, name, side (c Cain, s Seth, o origin), row, twin id, text */
const KIN=[
  ['adam','Adam','o',0,'','Made from clay, put out of Eden, dead at nine hundred and thirty. The lodges say he remembered seven sciences and taught them to both sons.'],
  ['cain','Cain','c',1,'kenan','The first born and the first to kill. Built a walled city. Josephus blames him for weights, measures and fences.'],
  ['cenoch','Enoch','c',2,'enosh','Cain’s son, and the name of the city. His name can mean the initiated one. Wayne calls him Enoch the Evil: the first to hide knowledge behind a ritual.'],
  ['irad','Irad','c',3,'jared','Genesis gives his name and nothing else.'],
  ['mehu','Mehujael','c',4,'maha','Genesis gives his name and nothing else.'],
  ['methu','Methushael','c',5,'methus','Genesis gives his name and nothing else.'],
  ['clam','Lamech','c',6,'slam','The first man with two wives, Adah and Zillah. He killed a man and sang about it: if Cain is avenged seven times, he will be avenged seventy-seven.'],
  ['four','Jabal, Jubal, Tubal-cain, Naamah','c',7,'','Herds and tents. Harp and pipe. Brass and iron. Weaving. Wayne says the fallen angels helped all four, and that these are the ones who raised the pillars.'],
  ['seth','Seth','s',1,'','Born in Adam’s own image. The legends call his people the sons of light. They lived in the hills and studied the stars to know the seasons.'],
  ['enosh','Enosh','s',2,'cenoch','In his days, Genesis says, people began to call on the name of the Lord.'],
  ['kenan','Kenan','s',3,'cain','Nine hundred and ten years. His name is nearly Cain’s.'],
  ['maha','Mahalalel','s',4,'mehu','Eight hundred and ninety-five years.'],
  ['jared','Jared','s',5,'irad','His name means descent. The Watchers came down in his lifetime.'],
  ['senoch','Enoch','s',6,'cenoch','The scribe of righteousness. He walked with God for three hundred years and was taken up alive.'],
  ['methus','Methuselah','s',7,'methu','Nine hundred and sixty-nine years, the longest life in the book. He died the year the rain came.'],
  ['slam','Lamech','s',8,'clam','Ran from his own newborn son, because the boy’s eyes lit the house.'],
  ['noah','Noah','s',9,'','Six hundred years old when the water came. Wayne says he was chosen because his blood had no Cain and no giant in it.']
];

const SCIENCES=[
  ['Grammar','to speak and write truly'],
  ['Rhetoric','to speak fair, in subtle terms'],
  ['Logic','to tell truth from falsehood'],
  ['Arithmetic','to count all manner of numbers'],
  ['Geometry','to measure the earth and everything on it. This one is Masonry'],
  ['Music','song, and the tongues of instruments'],
  ['Astronomy','the course of the sun, the moon and the stars']
];

const NAMES=[
  ['Abyss','The prison of the angels who took wives. 2 Peter 2:4, Jude 6'],['Anakim','Giants with long necks. One of the seven names'],['Anunnaki','Sumer’s name for the beings who brought kingship down. Wayne reads them as giants'],['Armaros','Watcher. Taught the undoing of spells'],['Asmodeus','A demon. Legend makes Naamah his mother'],['Azazel','Chief Watcher. Taught metal, weapons and adornment. Bound under rocks in Dudael'],['Baraqiel','Watcher. Taught astrology. Lightning of God'],['Cain','First son of Adam, first murderer, builder of the first city'],['Cherubim','Second rank of heaven. Guards of Eden'],['Day six, people of','Wayne’s term for humans made before Adam. He thinks Cain married into them'],['Dudael','The desert hole where Azazel lies'],['Emim','Giants. The name means terrors'],['Enoch, son of Cain','Wayne’s Enoch the Evil. Father of secret worship'],['Enoch, son of Jared','The scribe of righteousness. Taken up at 365'],['Gadreel','Taught every weapon of death. Led Eve astray'],['Gibborim','The mighty ones. Hebrew for the men of renown'],['Gilgamesh','King of Uruk, two thirds god'],['Grigori','Greek and Slavonic name for the Watchers'],['Hermon','The mountain of the oath'],['Hiwwa and Hiyya','Sons of Shemyaza. They dreamed of the Flood'],['Istehar','The girl who learned the Name and became a star'],['Jared','Sixth from Adam. The Watchers came down in his days'],['Kasdeja','Taught how spirits strike'],['Kokabiel','Watcher. Taught the constellations. Star of God'],['Lamech, son of Methuselah','Father of Noah'],['Lamech, son of Methushael','Cain’s line. Two wives, four famous children'],['Lucifer','Latin for the shining one of Isaiah 14'],['Methuselah','Son of Enoch. His death started the seven days'],['Michael','Archangel. Ordered to bind Shemyaza'],['Naamah','Sister of Tubal-cain. The face the Watchers saw'],['Nephilim','The fallen ones. Children of Watchers and women'],['Noah','Tenth from Adam. Saved with seven others'],['Orion','Where Wayne says Shemyaza hangs'],['Penemue','Taught writing with ink and paper'],['Raphael','Archangel. Ordered to bind Azazel'],['Rephaim','Giants. One look made the heart go weak'],['Sariel','Watcher. Taught the course of the moon'],['Seraphim','First rank of heaven. The burning ones'],['Seth','Third son of Adam. Father of the pure line'],['Seven Sacred Sciences','Grammar, rhetoric, logic, arithmetic, geometry, music, astronomy'],['Shamshiel','Watcher. Taught the signs of the sun'],['Shemyaza','Leader of the two hundred. Hangs between heaven and earth'],['Tubal-cain','First smith. Made brass and iron tools, then weapons'],['Uriel','Archangel. Sent to warn Noah'],['Watchers','The ones who are awake. Angels set over the nations'],['Zamzummim','Giants. Masters of war']
];

const RECAP=[
  ['Heaven','Nine ranks, seraphim to angels. The Watchers were set over the nations.'],
  ['Rebellion','Lucifer fell through pride, over Adam. A third of heaven fell with him. The Watchers did not, yet.'],
  ['The Oath','Two hundred Watchers under Shemyaza swore on Mount Hermon, in the days of Jared.'],
  ['The Gifts','Azazel taught metal. Baraqiel taught astrology. Penemue taught writing.'],
  ['Giants','Seven names. Enoch says three thousand ells. They ruled, then they ate.'],
  ['Two Bloods','Cain and Seth. Two lines with nearly the same names, and two Enochs.'],
  ['Nine Vaults','Seven sciences, two pillars, nine vaults, and a triangle of gold.'],
  ['The Flood','Azazel bound in Dudael. The giants’ bodies drowned. Their spirits did not.']
];

const QUIZ=[
  ['Who led the two hundred?',['Shemyaza','Lucifer','Gabriel'],0,'Azazel was one of his chiefs. Wayne thinks the two names belong to one angel.'],
  ['Where did they swear the oath?',['Mount Sinai','Mount Hermon','Mount Ararat'],1,'Its name grows from herem, a thing put under a curse.'],
  ['Who taught writing with ink and paper?',['Baraqiel','Gadreel','Penemue'],2,'Enoch says many have sinned through it until this day.'],
  ['What does the word Nephilim point to?',['Giants','The fallen ones','The sons of light'],1,'It comes from the Hebrew for fall.'],
  ['What was the one tree left in the dream?',['Noah, with three branches for his sons','The tree of knowledge','The staff of Azazel'],0,'Everyone else was cut down.'],
  ['Which Enoch was taken up alive?',['The son of Cain','The son of Jared','Both of them'],1,'The other one gave his name to a city.'],
  ['Why two pillars?',['One for each son of Adam','One for fire, one for water','One for the sun, one for the moon'],1,'Marble does not burn. Brick does not drown.'],
  ['What happened to the spirits of the giants?',['They were bound with Azazel','They went up to heaven','They stayed on the earth'],2,'In this tradition, that is where demons come from.']
];

const CREDITS=`
<h3>Books</h3>
<p>Gary Wayne, <i>The Genesis 6 Conspiracy</i> (2014), retold in new words. <i>The Book of Enoch</i>, translated by R. H. Charles (1917). The King James Bible. Josephus, <i>Antiquities of the Jews</i>, translated by William Whiston. Louis Ginzberg, <i>The Legends of the Jews</i> (1909).</p>
<h3>Pictures</h3>
<p>Gustave Doré: <i>Paradise Lost</i>, <i>The Divine Comedy</i>, <i>The Holy Bible</i> and <i>The Rime of the Ancient Mariner</i>. Athanasius Kircher, <i>Mundus Subterraneus</i>. Giovanni Battista Piranesi, <i>Imaginary Prisons</i>. Johann Sadeler after Maarten de Vos, the families of Cain and Seth. Enoch taken up, from the 1728 <i>Figures de la Bible</i>. Louis Le Breton, <i>Azazel</i>. Flammarion’s traveller at the edge of the sky. Salvator Rosa, <i>The Fall of the Giants</i>. Albrecht Dürer, <i>Saint Jerome in His Study</i>. Johann Bayer, <i>Uranometria</i>. Johannes Hevelius, <i>Selenographia</i>. Mount Hermon from <i>Picturesque Palestine</i>. From the Rijksmuseum, the Metropolitan Museum, the New York Public Library, the Internet Archive and Wikimedia Commons. All are in the public domain, except the mandrakes (Wellcome Collection, CC BY 4.0) and the scan of Kircher’s sun (CC BY 2.0).</p>
<h3>Music</h3>
<p>Real players, not software. Kevin MacLeod (incompetech.com), <i>Dreamer</i>, <i>Clean Soul</i>, <i>Meditation Impromptu 02</i> and <i>Lightless Dawn</i>, licensed under Creative Commons: By Attribution 4.0.</p>`;
