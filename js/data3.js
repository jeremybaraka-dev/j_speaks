'use strict';
/* Part three: everything the story knows. */

/* the procession of the books: who, what, source, how many books, which figure */
const PROC=[
  ['The singer','She comes first, with her harp. She has two books by heart: the hymns to the gods, and the rules for how a king must live.','Clement, Stromata 6.4',2,'proc3'],
  ['The astrologer','He carries a clock and a branch of palm. His four books hold the fixed stars, the moon, and the hour when each light rises.','Clement 6.4',4,'proc5'],
  ['The scribe','Ten books. He knows the sacred writing, the map of the world, the course of the Nile, and what every temple owns.','Clement 6.4',10,'proc4'],
  ['The keeper of the robes','He has the cup, and the measure that justice is done with. Ten books of offerings, prayers, hymns and feast days.','Clement 6.4',10,'proc1'],
  ['The prophet','He runs the temple. He holds the water jar where everybody can see it, and says nothing. Ten books, about the laws and the gods.','Clement 6.4',10,'proc2'],
  ['The image-bearers','Last come the doctors, carrying a god. Six books: the body, its diseases, instruments, medicines, the eyes, and women.','Clement 6.4',6,'proc6']
];

/* the twelve: name, beast, dates, ruler, element, part of the body, what it means here, source */
const ZOD=[
  ['Aries','the Ram','21 March to 19 April','Mars','Fire','Head','First out of the gate. The year begins when the sun reaches it. Egypt gave it to Amun, and Abraham found one in a thicket.','Ptolemy, Tetrabiblos. Genesis 22:13'],
  ['Taurus','the Bull','20 April to 20 May','Venus','Earth','Neck','You have seen this one killed. Ten kings cut its throat in Atlantis, and Crete built a maze round it.','Critias 119e'],
  ['Gemini','the Twins','21 May to 20 June','Mercury','Air','Shoulders and arms','Two of everything. Wayne’s book runs on them: two brothers, two Enochs, two pillars.','Wayne, chapters 5 and 6'],
  ['Cancer','the Crab','21 June to 22 July','Moon','Water','Chest','The sun climbs to the top of the sky here and starts back down, sideways. Berossus said that when all seven wanderers meet in it, the world will burn.','Seneca, Natural Questions 3.29'],
  ['Leo','the Lion','23 July to 22 August','Sun','Fire','Heart','The Nile rose while the sun was in the Lion. It is why Egyptian fountains, and then everyone’s, have water coming out of a lion’s mouth.','Plutarch, Isis and Osiris 38'],
  ['Virgo','the Virgin','23 August to 22 September','Mercury','Earth','Belly','She is holding an ear of wheat. Egypt said she was Isis. Eleusis said she was Demeter.','Ptolemy. Eratosthenes, Catasterisms 9'],
  ['Libra','the Scales','23 September to 22 October','Venus','Air','Back and hips','Day and night weigh the same. It is the only one of the twelve that is not alive.','Manilius, Astronomica 4'],
  ['Scorpio','the Scorpion','23 October to 21 November','Mars','Water','Groin','Remember it. The sun was here on the day they nailed a king into a box.','Plutarch, Isis and Osiris 13'],
  ['Sagittarius','the Archer','22 November to 21 December','Jupiter','Fire','Thighs','Half man, half beast. Old maps show him aiming at the Scorpion’s heart.','Manilius, Astronomica 2'],
  ['Capricorn','the Goat','22 December to 19 January','Saturn','Earth','Knees','Its body ends in a fish. Wayne says this sign belongs to Azazel. Berossus said that when the seven meet in it, the world will drown.','Seneca 3.29. Wayne, chapter 98'],
  ['Aquarius','the Water-Bearer','20 January to 18 February','Saturn','Air','Shins','A man tips out a jar, and it does not run dry. He comes back at the end of this chapter.','Wayne, chapter 41'],
  ['Pisces','the Fishes','19 February to 20 March','Jupiter','Water','Feet','Two fish on one cord, swimming opposite ways. The last sign. After it the wheel starts again.','Ptolemy, Tetrabiblos']
];

/* the seven wanderers, from the ground up: name, day, metal, text, source */
const WAND=[
  ['The Moon','Monday','Silver','Nearest to us and the quickest, once round in a month. She rules water, sleep and the mad.','Ptolemy, Tetrabiblos 1.4'],
  ['Mercury','Wednesday','Quicksilver','Never far from the sun. Thoth and Hermes are his other names. He rules thieves, traders, and anybody who writes.','Agrippa, Three Books of Occult Philosophy'],
  ['Venus','Friday','Copper','Evening star and morning star. People took her for two different lights until they noticed she was never out twice in one night. The Romans called the morning one Lucifer.','Pliny, Natural History 2.6'],
  ['The Sun','Sunday','Gold','The fourth, so he stands in the middle with three on each side. In the temples he is Osiris.','Wayne, chapter 70'],
  ['Mars','Tuesday','Iron','Red and impatient. He rules soldiers, smiths and fevers. Swords are his, and you remember who taught people to make those.','Agrippa. 1 Enoch 8:1'],
  ['Jupiter','Thursday','Tin','Twelve years to go round, so he spends one year with each sign. Good luck, judges and kings.','Ptolemy, Tetrabiblos 1.5'],
  ['Saturn','Saturday','Lead','The last and the slowest, twenty-nine years for one turn. Old age, cold and prisons. Beyond him there are only the fixed stars.','Ptolemy, Tetrabiblos 1.5']
];

/* the slipping wheel: which sign, heading, text, source */
const AGES=[
  [1.5,'One degree','The slip is one degree in seventy-two years. Nobody alive will ever see it. One whole sign takes 2,160 years, and the full turn takes almost twenty-six thousand.','Wayne, chapter 42'],
  [1.5,'The Bull','From about 4300 BC the spring sun came up in the Bull. Wayne puts Atlantis here. Everyone in those days was sacrificing a bull.','Wayne, chapter 17'],
  [.5,'The Ram','Then it slid into the Ram. Moses came down the mountain, found his people dancing round a golden calf, and broke the tablets. They were a whole sign behind.','Exodus 32:19'],
  [-.5,'The Fishes','About the time of Christ it slid again. His friends were fishermen, and the first Christians scratched a fish on the wall to say who they were.','Wayne, chapter 41'],
  [-1.5,'The Water-Bearer','Next is the man with the jar. The New Age books say he is pouring out knowledge. Wayne says look at what he is doing. He is pouring out water.','Wayne, chapters 41 and 42']
];

/* the box */
const FEAST=[
  ['There was a party. Set had the box carried in, all gold and paint, and everybody wanted it. He laughed. Whoever fits it can keep it.','Plutarch, Isis and Osiris 13'],
  ['The first man was too short.',''],
  ['The next was too long. They all had a turn, and they were all laughing.',''],
  ['Then Osiris lay down in it, to please his brother.',''],
  ['They ran to it, all seventy-two, and slammed the lid. They nailed it shut and poured melted lead into the cracks.','Plutarch 13']
];

/* along the Nile */
const NILE=[
  [0,'A boat of papyrus','She went looking again, through the reeds. People said for centuries that a crocodile will not touch you in a papyrus boat, in case you are Isis.','Plutarch 18'],
  [5,'Where she found each piece','She held a funeral on the spot and built a tomb. That is why so many towns in Egypt say they have the grave of Osiris. They are all telling the truth.','Plutarch 18'],
  [9,'Abydos','Here they said it was the head. The rich paid to be buried in the same sand.','Plutarch 20'],
  [13,'The last piece','She found thirteen. A fish had eaten the one that makes a man a father. So she made another, and it worked.','Plutarch 18']
];

/* her way up the river, on Ortelius’s map */
const NPATH=[[.872,.665],[.83,.63],[.79,.6],[.762,.564],[.7,.555],[.65,.565],[.6,.556],[.53,.566],[.468,.552],[.445,.492],[.365,.538],[.3,.578],[.225,.552],[.1,.566]];

/* the mended eye: fraction, sense, text */
const EYE=[
  ['1/2','smell','The corner by the nose.'],['1/4','sight','The pupil.'],['1/8','thought','The eyebrow.'],['1/16','hearing','The corner by the ear.'],['1/32','taste','The long tail, curling like a sprout of wheat.'],['1/64','touch','The leg that stands on the ground.']
];

/* into the dark: plate, heading, text, source */
const DESC=[
  ['carc4','Ten days','No meat and no wine. You are washed until there is nothing of the street left on you. You wait until the goddess sends for you by name.','Apuleius 11'],
  ['carc6','Sunset','Everyone else is sent out of the building. They put a new linen robe on you, take you by the hand, and walk you to the innermost room.','Apuleius 11'],
  ['carc7','The door','“I approached neere unto Hell, even to the gates of Proserpina.”','Apuleius 11, Adlington’s English'],
  ['carc9','The elements','“I was ravished throughout all the Element.” He means earth, water, air and fire, one after another. He does not say what they did to him.','Apuleius 11'],
  ['sun','Midnight','“About midnight I saw the Sun shine.”','Apuleius 11'],
  ['isis','The gods','“I saw likewise the gods celestiall and gods infernall, before whom I presented my selfe, and worshipped them.” In the morning they stood him on a wooden stage in front of her, dressed as the sun.','Apuleius 11']
];

/* the seven grades of Mithras: name, planet, sign he made, text */
const MITH=[
  ['Raven','Mercury','You carry the cup and say nothing. You wear a bird’s head. Everybody starts here.'],
  ['Bridegroom','Venus','You wear a veil and hold a lamp. You are married to the god, and to no one else in the room.'],
  ['Soldier','Mars','They kneel you down, naked and blindfolded, with your hands tied. You are offered a crown on the point of a sword. You must push it away and say that Mithras is your crown.'],
  ['Lion','Jupiter','Your hands are washed in honey, because you belong to fire now and water would be an insult.'],
  ['Persian','The Moon','Honey again, but to keep you fresh, the way it keeps fruit. You are a guardian of the crop.'],
  ['Runner of the Sun','The Sun','You sit next to the Father at the meal. You have a torch, a whip, and a crown with rays.'],
  ['Father','Saturn','A red cap, a staff and a ring. You are the only man in the cave who does not have a secret kept from him.']
];
const MITHC=['Jerome, Letter 107','Jerome. Firmicus Maternus','Tertullian, On the Crown 15. The paintings at Capua','Porphyry, On the Cave of the Nymphs 15','Porphyry 16','The floor at Ostia','Jerome, Letter 107. Wayne, chapter 45'];

/* the string: ratio, name, text, source */
const MONO=[
  [1,'The whole string','Pluck it and you get a note. Any note. Call it one.','Iamblichus 26'],
  [1/2,'Half','Hold it in the middle. It is the same note again, higher. Men and women singing the same song are doing this. One to two: the octave.','Iamblichus 26'],
  [2/3,'Two thirds','This is the sweetest one after the octave, and every tune you know is built on it. Two to three: the fifth.','Iamblichus 26'],
  [3/4,'Three quarters','The fourth. Now look at what you have used. One, two, three and four, and nothing else. What sounds beautiful is simple arithmetic. Nobody had ever known that.','Iamblichus 26']
];

const TETRA=[
  ['One','A point. It has no size. They said it was God.',''],
  ['Two','Two points make a line. There is now a this and a that.',''],
  ['Three','Three make a surface. A beginning, a middle and an end.',''],
  ['Four','Four make a solid. Now there is a world, with room in it.',''],
  ['Ten','Count them. They called it the <i>tetractys</i>, and when one of them swore an oath, he swore by the man who had shown it to him. They would not say his name.','Iamblichus 28–29']
];

const VENUS=[
  ['Morning and evening','Venus goes round the sun a little faster than we do. Every 584 days she catches up with us and goes past.','Wayne, chapter 77'],
  ['Five times','Mark where it happens. The next time, it is in a different part of the sky. It takes eight years to come back to the first mark, and by then you have five.',''],
  ['Join them in order','There it is. A bright light in the dark before dawn, and its sign.',''],
  ['Son of the morning','The Roman name for that light was Lucifer. “How art thou fallen from heaven, O Lucifer, son of the morning!”','Isaiah 14:12. Wayne, chapters 47 and 77']
];

/* the library: id, name, words to find it by, what the public is told, what the initiate is told, source */
const SIGNS=[
  ['eye','The Eye','horus osiris watching providence dollar','God is watching over you.','It is the eye that was torn out and mended. For Pike the all-seeing eye stood for Osiris. Wayne says you should ask which god it belongs to.','Pike, chapter 1. Wayne, chapter 71'],
  ['pyramid','The Pyramid','triangle giza tomb dollar unfinished','A king’s tomb.','A mountain made by hand, like Babel and Hermon. The few are at the top, and everyone else is holding them up.','Wayne, chapters 69 and 97'],
  ['snake','The Serpent on the Staff','asclepius doctor medicine rod','It is the doctor’s badge.','It is the tree in the garden, with its teacher still in it. A serpent on a pole meant a god.','Wayne, chapter 76'],
  ['caduceus','The Caduceus','hermes mercury wings two snakes spine','The wand of the messenger of the gods.','Your own spine, with two currents climbing it through thirty-three bones. The wings at the top are your mind, waking up.','Wayne, chapter 76'],
  ['ouro','The Serpent Eating its Tail','ouroboros circle eternity cleopatra','For ever and ever.','Nothing is destroyed, so nothing is really new. What was before the Flood will be again.','Wayne, chapters 39 and 77'],
  ['star','The Five-Pointed Star','pentagram venus pythagoras','A good-luck star. It is on half the flags in the world.','Pythagoras’s password, and the path of Venus. With one point up it is a man. Turn it over and it is something else.','Wayne, chapters 77 and 98'],
  ['rose','The Rose Cross','rosicrucian templar red','A pretty cross with a flower on it.','The rose is what opens, and the cross is what it costs. Wayne traces it back to the mark of Cain.','Wayne, chapter 77'],
  ['pillars','The Two Pillars','jachin boaz temple lamech enoch','They stood at the front of Solomon’s temple.','They stood before that. One was brick and one was stone, and everything the Watchers taught was written on them.','Josephus, Antiquities 1.2.3. Wayne, chapters 9 and 97'],
  ['ankh','The Ankh','egypt life key cross','The Egyptian sign for life.','Life that does not stop. In every temple the gods are holding it up to a king’s nose, so that he can breathe it in and be one of them.','Temple carvings at Karnak, Luxor and Dendera'],
  ['sun','The Winged Sun','disc egypt horus ahura mazda','Egypt worshipped the sun.','It hangs over every door the initiates went through. Wayne says Nimrod’s family carried it down from Babylon.','Wayne, chapter 88'],
  ['phoenix','The Phoenix','bird fire eagle reborn','The bird that burns and comes back.','What burns is only the body. Pike ties it to Osiris, who dies and is never finished. The teaching goes into the fire and comes out under another name.','Pike, chapter 28'],
  ['pelican','The Pelican','blood chicks grail rose croix','She feeds her young with her own blood, like Christ.','It is worn in the degree of the Rose Cross. Wayne says it means what it shows. The secret is in the blood.','Pike, chapter 18. Wayne, chapter 77'],
  ['compass','The Square and Compasses','freemason mason builder g architect','Be honest. Keep your passions inside a circle.','The square draws the earth and the compasses draw heaven. Put one through the other and you are the one who joins them.','Pike, chapter 32'],
  ['sphinx','The Sphinx','lion egypt guard riddle','A famous old statue with no nose.','Man, lion, bull and eagle in one body: the four corners of the sky wheel. Wayne thinks what Hermes brought is under its feet.','Wayne, chapters 18 and 97']
];

/* the back of the dollar: circle (x,y,r as parts of the seal), heading, text, source */
const SEAL=[
  [.5,.5,.5,'The back of the Great Seal','Congress approved it in 1782 and then never had it cut. Hardly anybody saw it until 1935, when Roosevelt, who was a Mason, had it printed on the one-dollar bill.','Wayne, chapter 69'],
  [.5,.62,.26,'Thirteen steps','For thirteen colonies. At the bottom, in Roman numbers, is 1776. The building is not finished.','Charles Thomson, 1782'],
  [.5,.27,.17,'The eye','It is above the pyramid, and it is not joined on. Somebody is missing from the top, or has not come down yet.','Wayne, chapter 69'],
  [.5,.14,.2,'Annuit coeptis','“He has favoured what we have begun.” It does not say who.','From Virgil, Aeneid 9.625'],
  [.5,.88,.24,'Novus ordo seclorum','“A new order of the ages.” You know what an age is now. You watched the wheel slip. Wayne says it was meant for the next one.','From Virgil, Eclogue 4. Wayne, chapter 69']
];

/* Lévi's goat: spot (x,y,r), heading, text */
const GOATS=[
  [.5,.5,.6,'The Sabbatic Goat','Goat’s head, human hands, a woman’s breasts, scales, wings. Lévi named it after an idol the Templars were accused of kissing. Baphomet.','Lévi, Rituel, 1856'],
  [.5,.297,.075,'The star on the forehead','One point up. Lévi said that made it a sign of light, and that only the other way up is it the sign of the goat.','Lévi'],
  [.5,.13,.1,'The torch between the horns','The light of knowledge, burning above matter. Wayne says you know who brought that, and what it cost.','Lévi. Wayne, chapter 98'],
  [.24,.31,.15,'Solve','Written on the arm that points up to a white moon. Take everything apart.','Lévi'],
  [.8,.68,.16,'Coagula','Written on the arm that points down to a black one. Put it together again. As above, so below.','Lévi. The Emerald Tablet'],
  [.5,.585,.11,'The two snakes','Hermes’s own staff, standing where the belly should be. Wayne finds the serpent in every one of these pictures, if you look long enough.','Wayne, chapters 76 and 98']
];

const TURN=[
  ['A man','One point up: a head, two hands and two feet. Agrippa drew him inside a circle, with a planet at each corner.','Agrippa, Three Books of Occult Philosophy 2.27'],
  ['Turn it over','Two horns, two ears and a beard. Masons, healers and kings had worn this star for two thousand years. Lévi was the first to say that turning it over made it evil.','Lévi. Wayne, chapter 77'],
  ['Head down','In part one the Watchers’ chief was hung upside down in Orion, between heaven and earth. Wayne says that is all this sign has ever been. It is a picture of where he is.','Wayne, chapter 98']
];

/* the furnace: plate, ink, paper, heading, text, source */
const WORK=[
  ['flask2','Seal it','Put everything in one glass and close the neck so that nothing can get out. This is called <i>hermetically</i> sealed. Now you know after whom.','Splendor Solis, 1582'],
  ['flask1','Black','For forty days it rots. It goes black and it stinks. They called this the raven’s head, and they were happy to see it. Nothing can be made again until it has died.','Splendor Solis'],
  ['flask3','The peacock’s tail','Then every colour there is comes up at once, and goes again. Most people think they have finished, and take it off the fire.','Splendor Solis'],
  ['flask4','White','It comes out clean. They called her the queen, and the moon. She can turn any metal into silver.','Splendor Solis'],
  ['flask5','Red','Give it the last heat and do not look away. White goes yellow and yellow goes red. The king stands up in the glass. It is the stone.','Splendor Solis']
];

const NAMES3=[
  ['Ankh','Egypt’s sign for life that does not stop'],['Apuleius','Wrote The Golden Ass. The one man who came close to telling what happened in the Mysteries'],['Aquarius','The Water-Bearer. The age after this one'],['Baphomet','The idol the Templars were accused of keeping. Lévi drew it as a goat'],['Decans','Thirty-six small gods of the sky, one for every ten days'],['Dendera','Temple in Egypt with the sky carved on its ceiling'],['Eleusis','Town near Athens where the Greater Mysteries were held'],['Emerald Tablet','The green stone of Hermes. As above, so below'],['Hippasus','Told an outsider the secret of the twelve pentagons, and drowned'],['Horus','Son of Isis and Osiris. Lost an eye to Set'],['Isis','Wife of Osiris. Found his fourteen pieces'],['Kemet, or Khem','The black land. Egypt’s name for itself, and the root of the word alchemy'],['Khem of Mendes','Wayne’s name for Azazel as the goat of Egypt'],['Lévi, Éliphas','French magician who drew the goat in 1856'],['Lucifer','Light-bringer. The Roman name for Venus before dawn'],['Mendes','City in the Nile delta where goats were sacred'],['Mithras','God of the Roman soldiers’ caves, shown killing the bull. Seven grades'],['Nigredo','The black stage of the alchemists’ work'],['Osiris','First king of Egypt, killed by his brother. King of the dead'],['Ouroboros','The serpent eating its own tail. One is all'],['Philosopher’s stone','Turns lead to gold, and stops you dying'],['Pike, Albert','Head of Scottish Rite Masonry in the American South. Wrote Morals and Dogma, 1871'],['Pythagoras','Learned in Egypt for twenty-two years. Wayne says he found the second pillar'],['Set, or Typhon','Brother of Osiris. Made the box'],['Tetractys','Ten dots in four rows. The Pythagoreans’ oath'],['Thoth','Egypt’s Hermes. Ibis head, and a pen']
];

const RECAP3=[
  ['The Black Land','Hermes went to Egypt, which called itself Khem. Alchemy is named after it. Forty-two books, carried past in the street.'],
  ['The Sky Wheel','Twelve signs, seven wanderers, thirty-six decans. The wheel slips one sign every 2,160 years.'],
  ['Fourteen Pieces','Set boxes his brother. Isis finds the body, loses it, and finds it again in pieces. Horus gets his eye back.'],
  ['Behind the Veil','Washed, taught, shown. Lucius sees the sun at midnight. Mithras has seven grades and a bull.'],
  ['The Silence','Five years without speaking. Music is number, ten dots are the world, and Venus draws a star.'],
  ['The Signs','Every symbol has two meanings. The public gets the first one.'],
  ['The Goat','One goat for the LORD and one for Azazel. Mendes, Lévi, and a star turned upside down.'],
  ['The Great Work','Black, then every colour, then white, then red. Wayne says the lead is you.']
];

const QUIZ3=[
  ['Where does the word alchemy come from?',['A Greek word for gold','Khem, the black land','The name of a star'],1,'The Arabs put al in front of it.'],
  ['Which metal belongs to Saturn?',['Lead','Iron','Silver'],0,'The slowest light and the heaviest metal. It is where the Great Work starts.'],
  ['Why does the spring sunrise move through the signs?',['The sun is getting slower','The stars are falling','The whole wheel slips, one degree in seventy-two years'],2,'It takes 2,160 years to cross one sign.'],
  ['How did Set get Osiris into the box?',['By force','With a game','While he slept'],1,'Whoever fits it can keep it. He had measured his brother first.'],
  ['What did Lucius see at midnight?',['The sun','A bull','Nothing'],0,'It is the furthest he was allowed to go.'],
  ['How long did Pythagoras’s students stay silent?',['Forty days','Seven months','Five years'],2,'If they gave up, the school built them a tomb.'],
  ['Whose path draws a five-pointed star?',['Mars','Venus','The Moon'],1,'It takes her eight years. The Romans called her Lucifer before dawn.'],
  ['On the Day of Atonement, who was the second goat for?',['Azazel','Aaron','Osiris'],0,'English Bibles say scapegoat. The Hebrew gives his name.'],
  ['What is the right order of the Great Work?',['White, red, black','Red, black, white','Black, white, red'],2,'It has to die first. Wayne says so does the man.']
];

const CREDITS3=`
<h3>Books</h3>
<p>Gary Wayne, <i>The Genesis 6 Conspiracy</i> (2014), chiefly chapters 6, 41, 42, 45, 47, 69 to 71, 76, 77, 81, 88, 97 and 98, retold in new words. The King James Bible. <i>The Book of Enoch</i>, translated by R. H. Charles. Plutarch, <i>Isis and Osiris</i>, translated by F. C. Babbitt. Clement of Alexandria, <i>Stromata</i>. Origen, <i>Against Celsus</i>. Herodotus, translated by G. C. Macaulay (1890). The <i>Homeric Hymn to Demeter</i>, translated by H. G. Evelyn-White (1914). Apuleius, <i>The Golden Ass</i>, translated by William Adlington (1566). Iamblichus, <i>Life of Pythagoras</i>, translated by Thomas Taylor (1818). Ptolemy, <i>Tetrabiblos</i>, translated by J. M. Ashmand (1822). Albert Pike, <i>Morals and Dogma</i> (1871). Éliphas Lévi, <i>Dogme et rituel de la haute magie</i> (1856). The Emerald Tablet, translated by Isaac Newton. The grades of Mithras come from Jerome, Porphyry, Tertullian and the mosaic at Ostia.</p>
<h3>Pictures</h3>
<p><i>Description de l’Égypte</i> (1809–1828). Athanasius Kircher, <i>Oedipus Aegyptiacus</i> (1652–1654). Albrecht Dürer, the northern sky (1515). Gregor Reisch, <i>Margarita Philosophica</i> (1503). Andreas Cellarius, <i>Harmonia Macrocosmica</i> (1660). The papyrus of Hunefer. Abraham Ortelius, <i>Aegyptus Antiqua</i>. Giovanni Battista Piranesi, <i>Carceri d’invenzione</i>. Salvator Rosa, <i>Pythagoras Emerging from the Underworld</i>. Robert Fludd, <i>Utriusque Cosmi Historia</i> (1617). Francisco Goya, <i>Witches’ Sabbath</i>. William Holman Hunt, <i>The Scapegoat</i>. Éliphas Lévi, the Sabbatic Goat. Pieter Bruegel the Elder, <i>The Alchemist</i>. Heinrich Khunrath, <i>Amphitheatrum</i>. Michael Maier, <i>Atalanta Fugiens</i>. <i>Splendor Solis</i>, in copies at the Wellcome Collection. <i>Mutus Liber</i>. The Gold-Making of Cleopatra. Theophilus Schweighardt, the College of the Fraternity (1618). From the New York Public Library, the British Museum, the Rijksmuseum, the Metropolitan Museum, the Library of Congress, the Wellcome Collection and Wikimedia Commons. All are in the public domain, except those from the Wellcome Collection (CC BY 4.0) and the Fludd frontispiece (CC BY-SA 4.0). The small signs, the eye, the dots and the stars are drawn for this page.</p>
<h3>Music</h3>
<p>Real players, not software. Kevin MacLeod (incompetech.com), <i>Dreamer</i>, <i>Clean Soul</i>, <i>Meditation Impromptu 02</i> and <i>Lightless Dawn</i>, licensed under Creative Commons: By Attribution 4.0. The notes of Pythagoras’s string are made by the page itself, so that the lengths are exact.</p>`;
