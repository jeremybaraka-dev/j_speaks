'use strict';
/* Part two: everything the story knows. */

/* the flood, told sixteen times. Name, story, source, picture, place on Kircher's map (x,y), where the picture sits (x,y,width).
   x runs past 1 because the journey goes all the way round the world. */
const SHORES=[
  ['Babylon','The god Ea could not warn a man to his face, so he talked to the wall of the man’s house. Build a ship, wall. It rained for six days and six nights. When the first meal was cooked on dry land, the hungry gods “gathered together like flies”.','Epic of Gilgamesh, tablet 11','tablet',.725,.325,.745,.475,.055],
  ['Persia','Ahura Mazda told Yima that a terrible winter was coming, and after it the water of the melting snow. This one is not a boat. Yima was to build a walled place, carry in the seeds of the best of everything, and shut the door. It had a window that shone by itself.','Vendidad, fargard 2','jamshid',.768,.318,.845,.2,.033],
  ['India','A tiny fish swam into Manu’s hands while he was washing. “Rear me, I will save thee.” He kept it in a jar, then in a pit, then let it go in the sea. When the water rose it came back, enormous, and towed his ship to a mountain in the north.','Satapatha Brahmana 1.8.1','matsya',.812,.415,.86,.56,.062],
  ['China','The water rose “threatening the heavens”. Gun fought it for nine years and lost. His son Yu took over and dug the rivers their beds. He was gone for eight years, and three times he walked past his own front door and did not go in.','Shujing, Canon of Yao. Mencius 3A.4','yu',.905,.3,.915,.18,.034],
  ['Australia','A giant frog drank all the water in the world. The other animals had to make it laugh to get it back, and what came out drowned nearly everyone. The pelican paddled round in a canoe picking up whoever was left.','Lake Tyers and Gippsland, written down 1878','frog',.925,.655,.93,.8,.042],
  ['Raiatea','A fisherman’s hook caught in the hair of Ruahatu, god of the sea, who was asleep on the bottom. The god came up and said he would drown the land. The man was so sorry that he was told to take his wife and child to one small reef, and wait.','Ellis, Polynesian Researches, 1829','fleet',1.165,.59,1.165,.71,.072],
  ['The Andes','Viracocha made giants first, to see if people ought to be that size. He made us smaller, and we broke our word to him. Some were turned to stone. Over the rest came <i>unu pachacuti</i>, the water that turns the world over.','Sarmiento de Gamboa, History of the Incas, 1572','tiwan',1.337,.6,1.3,.8,.066],
  ['The Maya','The first people were carved out of wood, and they forgot who had made them. A flood of resin fell on them. Their dogs bit them. Their cooking pots said: you burned us. “Now it is your turn.”','Popol Vuh','maya',1.268,.405,1.262,.545,.03],
  ['Mexico','There had been four suns before this one, the Aztecs said, and the last of them ended in water. Nata and Nena were told to hollow out a cypress and climb in, with one ear of maize each. The sky came down until it touched the sea.','Codex Chimalpopoca','sunstone',1.215,.385,1.15,.46,.05],
  ['The Plains','Nesaru’s first people were giants, and they displeased him, so he turned them into rock. “This is why we call stones our grandfathers.” The next people were small. When the water came, the animals hid them underground.','Arikara, told to G. A. Dorsey, 1903','castles',1.205,.255,1.225,.2,.064],
  ['Iceland','Odin and his brothers killed the giant Ymir, and the blood that ran out of him drowned every frost giant but one. Bergelmir got his wife into a boat. “From them are come new races of frost-giants.”','Prose Edda, Gylfaginning 7','ymir',1.517,.145,1.462,.15,.05],
  ['Ireland','There was no room on the ark for Noah’s granddaughter Cessair, so she sailed for Ireland with fifty women and three men. The water found them there too. One man, Fintan, turned into a salmon and swam through it. He lived for five and a half thousand years.','Lebor Gabála Érenn, 11th century','salmon',1.538,.205,1.478,.295,.068],
  ['Lithuania','God looked out of his window in heaven and could not bear what he saw. He sent two giants, Water and Wind, to clear it away. He happened to be eating nuts. A shell fell out of the window, and the last few people climbed into it.','Lithuanian tale, in Frazer','walnut',1.645,.185,1.652,.1,.036],
  ['Greece','Prometheus the Titan warned his son Deucalion, who built a chest and floated in it for nine days. Afterwards he and his wife walked along throwing stones over their shoulders. His turned into men. Hers turned into women.','Apollodorus, Library 1.7.2. Ovid, Metamorphoses 1','deuc',1.625,.29,1.57,.4,.062],
  ['The Maasai','God told Tumbainot to build an ark. When the rain stopped he let out a vulture with an arrow tied to its tail. It came home without the arrow, so it had found something to stand on. Outside there were four rainbows, one in each quarter of the sky.','Maasai, written down by Moritz Merker, 1904','vulture',1.672,.5,1.735,.64,.042],
  ['Ararat','And this is the one you know. Noah, the mountain, the dove with a leaf in its mouth. And Og, on the roof.','Genesis 8. Ginzberg, Legends of the Jews','arkrain',1.703,.265,1.745,.165,.062]
];

/* into the ringed city, from the sea to the middle */
const RINGS=[
  ['The hill','To keep her safe he cut the land around her hill into rings, “two of land and three of water, which he turned as with a lathe”. Nobody had ships yet. Nobody could reach her.','Critias 113d–e'],
  ['The canal','Their children opened it to the sea: a channel a hundred metres wide, thirty deep and nine kilometres long, cut straight through to the outer ring.','Critias 115d'],
  ['The harbour','The first ring of water was full of ships from everywhere. Plato says you could hear the shouting day and night.','Critias 117e'],
  ['The wall of brass','They quarried white stone, black stone and red stone out of the island itself, and built with all three. Then they covered the outer wall in brass.','Critias 116a–b'],
  ['The wall of tin','The second wall was covered in tin. There was a racecourse on the ring between them, and barracks for the guards who could be trusted.','Critias 116b and 117c–d'],
  ['The wall of orichalcum','The third wall “flashed with the red light of orichalcum”. It was a metal, worth more than anything but gold. By Plato’s time nobody knew what it had been.','Critias 114e and 116b–c'],
  ['The temple','Silver outside, gold on the roof, ivory ceilings. Poseidon stood inside in a chariot with six winged horses, so tall that his head touched the roof.','Critias 116d–e']
];

/* the ten kings, in their five pairs of twins */
const TENKINGS=[['Atlas','Gadeirus'],['Ampheres','Evaemon'],['Mneseus','Autochthon'],['Elasippus','Mestor'],['Azaes','Diaprepes']];
const OATH2=[
  ['Every fifth or sixth year the ten kings met in the temple, alone. Bulls ran loose in it. They hunted one with sticks and ropes. No iron was allowed.','Critias 119d–e'],
  ['They cut its throat over the pillar where Poseidon’s laws were written, so that the blood ran down across the words.','Critias 119e'],
  ['They put a clot of the blood into a bowl of wine for each man there. They drank, and swore.','Critias 120a'],
  ['When it was dark they put out every fire, dressed in blue robes, and sat down on the ground by the embers. Then they judged each other.','Critias 120b–c'],
  ['Two hundred had sworn on a mountain. Ten swore over a bull. Keep count of the oaths in this story.','Wayne, chapter 17']
];

/* three lists of ten */
const TENS=[
  ['Alorus','Adam','Atlas'],['Alaparus','Seth','Gadeirus'],['Amelon','Enosh','Ampheres'],['Ammenon','Kenan','Evaemon'],['Megalarus','Mahalalel','Mneseus'],
  ['Daonus','Jared','Autochthon'],['Euedoreschus','Enoch','Elasippus'],['Amempsinus','Methuselah','Mestor'],['Otiartes','Lamech','Azaes'],['Xisuthrus','Noah','Diaprepes']
];

/* the seven, with what the old spell says of each */
const SAGES=[
  ['Uan','He finished the plans of heaven and earth. The Greeks wrote his name Oannes.'],
  ['Uanduga','He was given wide understanding.'],
  ['Enmeduga','A good fate was decreed for him.'],
  ['Enmegalama','He was born in a house.'],
  ['Enmebuluga','He grew up on pasture land.'],
  ['An-Enlilda','The conjurer of the city of Eridu.'],
  ['Utuabzu','He stood beside the seventh king, and he went up to heaven.']
];
const RISHIS=['Kratu','Pulaha','Pulastya','Atri','Angiras','Vasishtha','Marichi'];

/* who wore the coat */
const COAT=[['Adam','God made it for him at the gate.'],['Enoch','The good one, of Seth’s line.'],['Methuselah','The oldest man who ever lived.'],['Noah','He took it into the ark.'],['Ham','He stole it on the way out.'],['Cush','He hid it until his favourite son was grown.'],['Nimrod','He put it on.']];

/* up the tower: height in cubits, heading, text, source */
const CLIMB=[
  [0,'The ground','Six hundred thousand people started work.','Ginzberg, Legends of the Jews'],
  [120,'Brick','There is no stone on that plain. They had to bake the mountain before they could build it. “They had brick for stone, and slime had they for morter.”','Genesis 11:3'],
  [700,'Two ramps','You went up on the east side and came down on the west, so nobody had to stop for anyone.','Pirke de-Rabbi Eliezer 24'],
  [1700,'The brickmakers','A woman in labour was not allowed to leave her bricks. She had the child, tied it to her body in a sheet, and carried on.','Ginzberg, Legends of the Jews'],
  [3200,'A year’s climb','In the end it took a year to get a brick to the top. If a man fell, nobody looked. If a brick fell, they sat down and cried.','Pirke de-Rabbi Eliezer 24. Ginzberg'],
  [5433,'The top','After forty-three years it was 5,433 cubits and two palms high. That is about three of the tallest buildings on earth, one standing on another.','Jubilees 10:21'],
  [5433,'The archers','From up there they shot arrows into the sky.','Ginzberg, Legends of the Jews']
];

/* Genesis 11:1, over and over: text, font class, language, right to left */
const TONGUES=[
  ['וַיְהִי כָל־הָאָרֶץ שָׂפָה אֶחָת','he','he',1],['καὶ ἦν πᾶσα ἡ γῆ χεῖλος ἕν','el','grc'],['Erat autem terra labii unius','la','la'],['وكانت الأرض كلها لسانا واحدا','ar','ar',1],
  ['Nchi yote ilikuwa na lugha moja','la','sw'],['सारी पृथ्वी पर एक ही भाषा','hi','hi'],['那時，天下人的口音、言語都是一樣','zh','zh-Hant'],['ܘܗܘܬ ܟܠܗ ܐܪܥܐ ܠܫܢܐ ܚܕ','sy','syr',1],
  ['На всей земле был один язык','el','ru'],['Այն ժամանակ ողջ երկիրը մէկ լեզուով','hy','hy'],['பூமியெங்கும் ஒரே பாஷையும்','ta','ta'],['온 땅의 구음이 하나이요','ko','ko'],
  ['Ary ny tany rehetra dia iray fanononana','la','mg'],['และแผ่นดินโลกทั้งสิ้นมีภาษาเดียว','th','th'],['Es hatte aber alle Welt einerlei Zunge','la','de'],['Na kotahi tonu te reo o te whenua katoa','la','mi']
];

/* Bulwer's hands: sheet, column, row, label on the plate, meaning */
const HANDS=[
  ['hands1',3,3,'Silentium postulo','I ask for silence.'],['hands1',0,4,'Juro','I swear.'],['hands2',1,4,'Data fide promitto','I give my word.'],['hands2',2,1,'Confido','I trust you.'],
  ['hands1',1,3,'Protego','I will protect you.'],['hands3',2,1,'Terrorem incutio','I am warning you.'],['hands2',2,4,'Reconcileo','We are at peace.'],['hands3',3,2,'Diffidentiam noto','I do not believe you.'],['hands1',0,5,'Invito','Come in.']
];

/* round the serpent: name, text, where it is told */
const SNAKE=[
  ['Babel','Where the two pillars were read again.','You are here'],
  ['Chaldea','The magi of Babylon kept the sky. They are the wise men other stories send for.','Wayne, chapter 30'],
  ['Egypt','The priests of Heliopolis kept the rites. Hermes took the teaching there himself.','Wayne, chapter 30. Part three'],
  ['The Essenes','They wore white, shared everything, and copied out the Book of Enoch by the Dead Sea.','Part four'],
  ['The Templars','Nine knights dug under Solomon’s temple for nine years. Nobody agrees on what they found.','Part four'],
  ['The Rosicrucians','In 1614 they announced that they existed, and that they could not be found.','Part four'],
  ['The Freemasons','They kept the pillars, the tower, the charge and the handshake.','Part four'],
  ['The Illuminati','Wayne says they still use the old name among themselves: the Great White Brotherhood.','Wayne, chapter 30. Part four'],
  ['Babylon','In the last book of the Bible it is standing again. The head finds the tail.','Revelation 17 and 18. Part five']
];

/* the war of the kings, stop by stop on Fuller's map. x,y on the plate; route: is it on the red road */
const TRIBES=[
  ['Four kings','They came down out of the east to punish five cities by the Dead Sea for not paying. They took the long way there, and almost everyone they fought on the road was a giant.','Genesis 14:1–7. Wayne, chapter 25',.755,.055,1,2.1],
  ['The Rephaim','At Ashteroth Karnaim. The oldest of them all, and their name also means the dead. Their last king is a man you have met on a roof.','Genesis 14:5. Deuteronomy 3:11–13',.585,.455,1,2.6],
  ['The Zamzummim','The Ammonites called them that for the noise they made, a kind of buzzing. “A people great, and many, and tall.”','Genesis 14:5. Deuteronomy 2:20–21',.72,.5,1,2.6],
  ['The Emim','At Shaveh Kiriathaim. The name means terrors. It was the Moabites, their neighbours, who gave it to them.','Genesis 14:5. Deuteronomy 2:10–11',.59,.64,1,2.6],
  ['The Horim','In the caves of Mount Seir, until Esau’s family moved in on them. Wayne counts them with the giants.','Genesis 14:6. Deuteronomy 2:12. Wayne, chapter 25',.655,.975,1,2.6],
  ['The Amalekites','At Kadesh. Genesis says Amalek was a grandson of Esau, but here they are long before Esau was born. Wayne thinks an older, taller people took his name.','Genesis 14:7 and 36:12. Wayne, chapter 25',.385,.965,1,2.6],
  ['The Amorites','At Hazezon-tamar, on the shore. “Whose height was like the height of the cedars, and he was strong as the oaks.”','Genesis 14:7. Amos 2:9',.462,.875,1,2.6],
  ['The vale of Siddim','It was full of tar pits. The five kings came out to fight, lost, and ran. The kings of Sodom and Gomorrah fell in.','Genesis 14:8–11',.505,.81,1,2.9],
  ['The Anakim','They did not go near Hebron. Arba had built it, and his son was Anak, and Anak had three sons of his own: Ahiman, Sheshai and Talmai.','Joshua 14:15 and 15:13–14',.372,.885,0,2.9],
  ['One that had escaped','The kings went home with everyone in Sodom, and with Abraham’s nephew Lot. “And there came one that had escaped, and told Abram.” Escaped from what, the rabbis asked. From the Flood, they said. It was Og.','Genesis 14:12–13. Talmud, Niddah 61a',.385,.915,0,2.6],
  ['The errand','Og hoped Abraham would go to war and be killed, because he wanted Sarah. Abraham chased the kings past Dan with three hundred and eighteen men, attacked at night, and won. God still paid Og for the errand: five hundred more years of life.','Genesis 14:14–16. Ginzberg, Legends of the Jews',.62,.1,2,2.2]
];

/* a pomegranate near Hebron */
const RIND=[
  ['','Near Hebron they heard something coming, and all twelve of them ran into a cave.',''],
  ['','It was not a cave. Somebody had been eating a pomegranate, and this was the peel.',''],
  ['','She was one of Anak’s daughters. She remembered that her father could not stand a mess, so she picked the peel up, with twelve men in it, and threw it over the garden wall. She never noticed.','Ginzberg, Legends of the Jews']
];

/* Og in the mist */
const LEG=[
  ['','It was hardly light, and there was mist on the ground. Moses looked across at the city. “Behold, in the night they have built up a new wall.”',''],
  ['','It was a leg.',''],
  ['','Og was sitting on top of the real wall with his feet on the ground. He was more than five hundred years old by then.','Ginzberg, Legends of the Jews']
];

const DAYS=['The first day','The second day','The third day','The fourth day','The fifth day','The sixth day','The seventh day'];

const ARMOUR=[
  ['Goliath of Gath','Six cubits and a span. That is 2.97 metres without the helmet.'],
  ['His coat of mail','Five thousand shekels of brass. About fifty-seven kilos, which is a grown person.'],
  ['His spear','The shaft was like a weaver’s beam. The point alone was six hundred shekels of iron, about seven kilos.'],
  ['His voice','He came out every morning and every evening for forty days and asked for one man to fight. Nobody moved.']
];

const STONES=[
  ['Goliath','Gath’s champion. Killed by David in the valley of Elah.','1 Samuel 17:4 and 17:50'],
  ['Ishbi-benob','His spearhead weighed three hundred shekels, and he nearly had David with it. Killed by Abishai.','2 Samuel 21:16–17'],
  ['Saph','Also called Sippai. Killed at Gob by Sibbechai.','2 Samuel 21:18. 1 Chronicles 20:4'],
  ['Lahmi','Goliath’s brother, with the same spear like a weaver’s beam. Killed by Elhanan.','1 Chronicles 20:5'],
  ['The man with twenty-four','Six fingers on each hand and six toes on each foot. The book does not give his name. Killed in Gath by Jonathan, David’s nephew.','2 Samuel 21:20–21']
];

const NAMES2=[
  ['Abraham','Argued with Nimrod, walked out of his furnace, and chased four kings past Dan'],['Ahiman, Sheshai and Talmai','The three sons of Anak, giants of Hebron'],['Amalekites','Raiders of the Negev. Wayne thinks they were an old giant people who took the name of Esau’s grandson'],['Amorites','Tall as cedars, says Amos. Sihon and Og were their kings'],['Anak','Son of Arba. Father of the giants of Hebron'],['Arba','Built Hebron. The greatest man among the Anakim'],['Atlas','First king of Atlantis. The ocean is named after him'],['Avvim','Giants of the villages round Gaza, mostly wiped out by people from Crete'],['Bab-ili','Gate of the gods. The Babylonian name for Babel'],['Belus','In one old fragment, the giant who escaped and built the tower at Babylon'],['Bergelmir','The frost giant who got away in a boat'],['Berossus','Priest of Babylon who wrote down the ten kings and the fish-man'],['Caleb','One of the twelve spies. Took Hebron from the giants at eighty-five'],['Cessair','Noah’s granddaughter, who sailed for Ireland'],['Cleito','The girl Poseidon stayed for'],['Deucalion','Son of a Titan. The Noah of Greece'],['Emim','Terrors. The giants of Moab'],['Esau','Killed Nimrod for the coat, then sold his birthright for soup'],['Enmeduranki','Seventh king of Babylon’s list. The gods taught him their secrets'],['Falsehood and Misfortune','Two stowaways on the ark'],['Goliath','Champion of Gath. Son of Orpah'],['Great White Brotherhood','Wayne’s name for the first secret society, begun at Babel'],['Harut and Marut','Two angels of Babylon who taught magic. They hang by their feet in a well'],['Hebron','Once called Kiriath-arba. City of the Anakim, and David’s first capital'],['Hermes Trismegistus','Found the pillar and taught what was on it. Egypt’s Thoth'],['Kainam','Noah’s great-grandson, who copied the Watchers’ writing off a rock'],['Lahmi','Brother of Goliath'],['Manu','India’s Noah. A fish towed his ship'],['Mastema','Chief of the spirits. Asked to keep a tenth of them'],['Nimrod','The mighty hunter. First king after the Flood'],['Ninurta','Hunter god of Babylon, called the Arrow'],['Og','King of Bashan. Rode out the Flood on the roof of the ark'],['Orpah','Turned back on the road from Moab. Mother of Goliath'],['Saptarishi','The seven sages of India, now the seven stars of the Great Bear'],['Sihon','King of Heshbon. Og’s brother'],['Surid','King of Egypt who dreamed the Flood and built the pyramids'],['Tumbainot','The Noah of the Maasai'],['Uan, or Oannes','The first of the seven sages. A man in a fish’s skin'],['Utnapishtim','The Noah of Babylon. He was made into a god'],['Yu','Drained the flood in China'],['Zamzummim','The buzzing ones. Giants of Ammon'],['Zep Tepi','The First Time. Egypt’s name for the age when gods were kings']
];

const RECAP2=[
  ['After That','Og sat out the Flood on the roof of the ark. One spirit in ten was left loose. Wayne weighs four ways the giants came back.'],
  ['The Same Water','Sixteen peoples, one flood. Often the one who is warned is a giant’s son, or a giant.'],
  ['Atlantis','Poseidon and Cleito, ten kings, three walls, one oath over a bull. Gone in a day and a night.'],
  ['Seven Sages','Ten kings before the water, and seven teachers beside them. In both lists the seventh is taken up and the tenth builds a boat.'],
  ['Nimrod','Adam’s coat made him king. Hermes found the pillar and gave him the plans.'],
  ['Babel','The gate of the gods. Forty-three years up, one night down. Seventy languages.'],
  ['The Brotherhood','The masons lost their words and kept their signs. The teaching went on to Egypt.'],
  ['Giant Nations','Rephaim, Zamzummim, Emim, Anakim. None of them is on Noah’s family tree.'],
  ['The Long War','Og falls to an axe, Jericho to a shout, Hebron to an old man, Goliath to one stone out of five.']
];

const QUIZ2=[
  ['Who rode out the Flood on the roof of the ark?',['Og','Nimrod','Goliath'],0,'Noah fed him through a hole, and Og promised to be his slave.'],
  ['How many of the giants’ spirits were left loose?',['All of them','One in ten','None'],1,'Their chief, Mastema, asked to keep a few for testing people.'],
  ['What did the wall of orichalcum do?',['Rang like a bell','Flashed red','Turned to sand'],1,'It was the third wall, the one nearest the temple.'],
  ['What do the seventh king and the seventh father have in common?',['Both built a boat','Both were giants','Both were let in on heaven’s secrets'],2,'Enmeduranki was taught by the gods. Enoch was taken up by God.'],
  ['What made the animals lie down for Nimrod?',['His voice','Adam’s coat','His bow'],1,'God had made it at the gate of Eden. Ham stole it from the ark.'],
  ['What does Bab-ili mean?',['Gate of the gods','City of brick','One language'],0,'Wayne thinks they were building another Hermon.'],
  ['Why do Masons use signs, according to their own history?',['To greet kings','Because they swore silence','Because Babel took their words'],2,'Anderson wrote it in the New Book of Constitutions in 1738.'],
  ['Who asked for the mountain where the giants lived?',['Joshua','Caleb','Moses'],1,'He was eighty-five. He had first seen it at forty, from inside a pomegranate.'],
  ['Why does Wayne say David picked up five stones?',['In case he missed','One for each finger','There were five giants'],2,'Goliath, and four more from Gath.']
];

const CREDITS2=`
<h3>Books</h3>
<p>Gary Wayne, <i>The Genesis 6 Conspiracy</i> (2014), chapters 14 to 38, retold in new words. The King James Bible. Plato, <i>Timaeus</i> and <i>Critias</i>, translated by Benjamin Jowett. <i>The Book of Jubilees</i>, translated by R. H. Charles (1902). Louis Ginzberg, <i>The Legends of the Jews</i> (1909–1913). Josephus, translated by William Whiston. Berossus, in I. P. Cory, <i>Ancient Fragments</i> (1832). Eupolemus, in Eusebius, translated by E. H. Gifford (1903). Sir James Frazer, <i>Folk-Lore in the Old Testament</i> (1918). E. A. Wallis Budge, <i>The Babylonian Story of the Deluge</i> (1920). George Smith, <i>The Chaldean Account of Genesis</i> (1876). A. H. Layard, <i>Nineveh and Its Remains</i> (1849). W. J. Hughan, <i>The Old Charges of British Freemasons</i> (1872). James Anderson, <i>The New Book of Constitutions</i> (1738). John Bulwer, <i>Chirologia</i> (1644). Sarmiento de Gamboa, translated by Clements Markham (1907). Lewis Spence, <i>The Popol Vuh</i> (1908). G. A. Dorsey, <i>Traditions of the Arikara</i> (1904). <i>The Younger Edda</i>, translated by R. B. Anderson (1880).</p>
<h3>Pictures</h3>
<p>Athanasius Kircher: <i>Turris Babel</i>, <i>Mundus Subterraneus</i> and <i>Arca Noë</i>. Francisco Goya, <i>Seated Giant</i> and <i>Los Caprichos</i>. John Martin, <i>The Deluge</i>. Gustave Doré, <i>The Holy Bible</i> and <i>The Divine Comedy</i>. Thomas Fuller, <i>A Pisgah-Sight of Palestine</i> (1650). Hendrick Goltzius, the Farnese Hercules, and his workshop’s Deucalion. Cornelis Anthonisz and Philips Galle, the fall of Babel. Andrea Mantegna, <i>Battle of the Sea Gods</i>. Heinrich Khunrath, the Emerald Tablet. Michael Maier, <i>Atalanta Fugiens</i>. Paulus Potter, bull. Jan Saenredam, Adam naming the animals. Antonio Tempesta, the battles of the Old Testament. Layard and Botta, the sculptures of Nimrud and Khorsabad. <i>Description de l’Égypte</i>. Johann Bayer, <i>Uranometria</i>. Crispijn de Passe, pomegranate and walnut. Karl Bodmer, the White Castles of the Missouri. Antonio de León y Gama, the Sun Stone. Lorenz Frølich, Ymir. Persian miniatures of Harut and Marut and of Abraham in the fire. From the Rijksmuseum, the Metropolitan Museum, the New York Public Library, the National Library of Israel, the Internet Archive and Wikimedia Commons. All are in the public domain, except Goliath and the ark in the rain (Wellcome Collection, CC BY 4.0) and Kircher’s Atlantis (CC BY 2.0).</p>
<h3>Music</h3>
<p>Real players, not software. Kevin MacLeod (incompetech.com), <i>Dreamer</i>, <i>Clean Soul</i>, <i>Meditation Impromptu 02</i> and <i>Lightless Dawn</i>, licensed under Creative Commons: By Attribution 4.0.</p>`;
