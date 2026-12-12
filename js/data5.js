'use strict';
/* Part five: everything the story knows. */

/* then and now: then, now, source */
const PAIRS=[
  ['They were shown the metal inside the hills, and how to make a sword of it.','We found out what was inside the metal, and made a bomb of it.','1 Enoch 8:1. Wayne, chapter 40'],
  ['The gifts came all at once, faster than anyone could ask what they were for.','So do ours.','1 Enoch 7 to 9. Wayne, chapter 40'],
  ['Two kinds that were never meant to be mixed had children.','We can read the letters a body is written in, and we have started to change them.','Genesis 6:2–4. Wayne, chapter 40'],
  ['Visitors came down from the sky.','People see lights, and are not sure what to call them.','1 Enoch 6. Wayne, chapter 40'],
  ['One man said what was coming. They laughed at him for a hundred and twenty years.','You have laughed at one of these people too.','2 Peter 3:3–6. Wayne, chapter 42'],
  ['It was a fine day.','It is a fine day.','Luke 17:27–30']
];

/* the statue: top and bottom of each band, heading, text, source */
const METALS=[
  [0,.17,'The head of gold','That is you, Daniel told him. It is Babylon. It was the finest, and it was the first to go.','Daniel 2:38'],
  [.17,.40,'Arms of silver','After you comes another kingdom, and it will not be as good. That was Persia. They walked in one night while everyone was at a party.','Daniel 2:39 and chapter 5'],
  [.40,.60,'A belly of bronze','Then comes a third. Alexander came out of Greece, and he had nearly all of it by the time he was thirty.','Daniel 2:39 and 8:21'],
  [.60,.88,'Legs of iron','Iron breaks everything. Rome lasted so long that people stopped believing it could end.','Daniel 2:40. Wayne, chapter 51'],
  [.88,1,'Feet of clay','Iron and clay, stirred together. They never join. Partly strong, Daniel says, and partly broken. Wayne counts the toes, and says this is where we are standing.','Daniel 2:41–43. Wayne, chapters 41 and 51'],
  [0,1,'A stone','Then a stone came loose from a mountain, and no hand had cut it. It hit the statue on the feet. The whole thing went at once, like dust off a threshing floor, and the wind took it.','Daniel 2:34–35']
];

/* those who sat in the chair: plate, heading, text, source */
const HEIRS=[
  ['nimrod','Nimrod','He put on a coat that was not his, and everything lay down in front of him. He ruled the whole world, and he wanted the sky as well.','Part two, Nimrod and Babel'],
  ['nebuch','Nebuchadnezzar','He had a gold statue made and told everybody to bow to it. Then for seven years he lived like an ox, and ate grass. When he looked up again, he was a nicer man.','Daniel 3 and 4'],
  ['alexan','Alexander','His mother was said to have slept beside a serpent. A priest in the desert called him son of the god, and on the coins he has a ram’s horns. He died at thirty-two, in Babylon.','Plutarch, Life of Alexander. Wayne, chapter 50'],
  ['caesar','Caesar','They voted him a temple and a priest while he was still alive. Soon after that he was dead on the floor of a meeting, with twenty-three wounds.','Suetonius, The Deified Julius 76–82'],
  ['napol','Napoleon','The Pope had come to Paris to crown him. He picked up the crown and did it himself. He got as far as Moscow.','The coronation, 2 December 1804. Wayne, chapter 50'],
  [null,'Nobody','Wayne says something is holding the door shut. Paul says so too, and does not say what it is. <i>Ye know</i>, he writes to his friends. Nobody else does.','2 Thessalonians 2:5–7. Wayne, chapter 50']
];

/* the cargo of Babylon, in the order John gives it: Revelation 18:12–13 */
const GOODS='gold|silver|precious stones|pearls|fine linen|purple|silk|scarlet|scented wood|ivory|precious wood|brass|iron|marble|cinnamon|spices|ointments|frankincense|wine|oil|fine flour|wheat|cattle|sheep|horses|chariots|slaves|and souls of men'.split('|');

/* seven years: months in, heading, text, source */
const WEEK5=[
  [1,'The signature','It begins with a treaty. Wayne says it will be the kind of thing where people remember afterwards exactly where they were when they heard.','Daniel 9:27. Wayne, chapter 52'],
  [20,'The good years','It works. The shops are full. In Jerusalem there is a temple again, after two thousand years.','Wayne, chapters 51 and 52'],
  [34,'Two old men','Two men in sackcloth stand in the street and say that something is wrong. Nobody can make them stop. Some say that they are Elijah and Enoch, because those two never died.','Revelation 11:3–6. Tertullian, On the Soul 50'],
  [42,'He sits down','Half-way through, he walks into the temple, and sits down in it, and tells everybody that he is God.','2 Thessalonians 2:4. Daniel 9:27'],
  [62,'The bad years','The book counts this half in three ways, so that nobody can get it wrong. Forty-two months. One thousand two hundred and sixty days. A time, and times, and half a time.','Revelation 11:2–3, 12:14 and 13:5'],
  [84,'And then it stops','Everyone who swore one of the oaths in this story thought it would last for ever. This one lasts for three and a half years.','Wayne, chapter 51']
];

/* the number: letter, sound, value */
const NERO=[['נ','N',50],['ר','R',200],['ו','O',6],['ן','N',50],['ק','K',100],['ס','S',60],['ר','R',200]];
const COUNT5=[
  ['A name','Write <i>Neron Kaisar</i> in Hebrew letters and add it up. He was the emperor who had Christians torn apart by dogs, and John was not going to put that in the post.','Tacitus, Annals 15.44'],
  ['One letter less','In Latin he is only <i>Nero</i>. Take the last letter off the first word and you lose fifty. One of the oldest copies of this page that has ever been found says 616.','Papyrus Oxyrhynchus 4499'],
  ['He was already dead','Nero killed himself in the year 68. A lot of people did not believe it, and said he would be back. John writes of a wound that killed, and was healed.','Suetonius, Nero 57. Revelation 13:3'],
  ['Somebody else now','So perhaps it has been solved. It makes no difference to Wayne. He says the chair was there before Nero sat in it.','Wayne, chapter 50']
];

/* seven seals: heading, text, source */
const SEALS5=[
  ['A white horse','The rider has a bow and a crown, and he goes out to win. He looks like the good one. Many people think that is what he is for.','Revelation 6:2'],
  ['A red horse','He has a great sword, and the one thing he is allowed to do is take away peace. People manage the rest by themselves.','Revelation 6:4'],
  ['A black horse','He is holding a pair of scales. A day’s pay for a day’s bread. But do not touch the oil and the wine, says a voice. The rich are still having dinner.','Revelation 6:5–6'],
  ['A pale horse','In Greek it is green, like something that has been in water. He is the only one of the four with a name. It is Death.','Revelation 6:8'],
  ['The ones underneath','Under the altar are the people who were killed for telling the truth. They only have one question. How long? They are each given something white to wear, and told to wait.','Revelation 6:9–11'],
  ['The sky','The stars come down like figs off a tree in the wind. The sky is rolled up like a scroll. Kings and slaves run to the same caves.','Revelation 6:12–16'],
  ['The last one','The seventh seal breaks, and nothing happens. “There was silence in heaven about the space of half an hour.”','Revelation 8:1']
];

/* people who were sure: year, plate, heading, text, source */
const DATES5=[
  [1260,'drybon','1260','An abbot called Joachim had worked out that a new age was coming. When the year came, thousands of people walked from town to town in Italy, whipping themselves, so as to be ready.','Followers of Joachim of Fiore'],
  [1524,'bigflood','February 1524','All the planets were going to meet in the Fishes. Over a hundred pamphlets said it meant a second Flood. They say a man in Toulouse built himself an ark.','Johannes Stöffler’s almanac, 1499'],
  [1666,'sabbz','1666','It had the number in it. A great many Jews believed that a man from Smyrna, Sabbatai Zevi, was the Messiah. The Sultan had him arrested and gave him a choice. He came out wearing a turban.','Sabbatai Zevi, 1626–1676'],
  [1844,'miller','22 October 1844','A New York farmer called William Miller had got it out of Daniel. Thousands sat up for it. Some had left their crops in the ground. In the morning the sun rose, and they went home.','The Great Disappointment'],
  [1910,'sabbsky','May 1910','The earth was going to pass through the tail of a comet. People bought pills against it, and stopped up their keyholes.','Halley’s Comet'],
  [2012,'sunstone','21 December 2012','It was the last day of a Maya calendar. When a calendar ran out, what the Maya did was begin the next one.','The Long Count']
];

/* other endings: plate, heading, text, source */
const OTHERS=[
  ['ragna','Iceland','Three winters come with no summer between them. The wolf gets loose and swallows the sun. A ship sails that is built out of dead men’s fingernails, so please cut yours.','Prose Edda, Gylfaginning 51'],
  ['wrath','Persia','The metal in the mountains melts and runs over the earth like a river, and everybody has to walk through it. To the wicked it is melted metal. To the good it feels like warm milk.','Bundahishn 30'],
  ['kalki','India','When the age has gone as bad as it can, Vishnu comes one more time. His name is Kalki. He is on a white horse, and he is holding a sword.','Vishnu Purana 4.24'],
  ['jerus','Islam','A false messiah comes first, and he is blind in one eye. Then Jesus, the son of Mary, comes down at a white minaret in Damascus, and goes to find him.','Sahih Muslim, the book of tribulations'],
  ['sunstone','Mexico','There were four suns before this one. They were ended by jaguars, by wind, by fire and by water. Ours is the fifth. It will end by shaking.','The Aztec Sunstone'],
  ['zodiac','Babylon','Berossus had it from the temple. When all the wanderers meet in the Goat, the world drowns. When they meet in the Crab, it burns.','Berossus, in Seneca. Part three, The Sky Wheel']
];

/* the dragon with many names */
const CHAINS=[
  ['That old serpent','An angel comes down with a key and a chain, and John gives us all the names at once. “The dragon, that old serpent, which is the Devil, and Satan.” It was always only one animal.','Revelation 20:1–2'],
  ['Everywhere you looked','It was in the garden. It was under the sea. It climbed the staff, and the pole, and the goat. It was bent into a ring on the badge of an order, with its tail round its own neck.','Parts one, three and four'],
  ['The chain','He does not kill it. He ties it up, as they did with Azazel, and shuts the door, and puts a seal on the door.','Revelation 20:2–3'],
  ['A thousand years','Nobody is lied to for a thousand years. Try to think what that would be like.','Revelation 20:3']
];

/* the whole story, part by part */
const ALL5=[
  ['The Fall','Two hundred of them swore on a mountain. They came down, they gave us what they knew, and the water came.'],
  ['The Survival','It got through twice, in stone and in seven men’s heads. A man in a stolen coat built it a tower.'],
  ['The Knowledge','It became a wheel, a murder, a veil, a number and a fire. They drew it where everybody could see.'],
  ['The Orders','Somebody always looked after it. They swore one at a time, in the dark, and passed it up a ladder.'],
  ['The End','There is a chair at the top with nobody in it. There is a gate at the end with nobody guarding it.'],
  ['All of it','Every mark on the ring is a chapter. Touch one to go back to it.']
];

const NAMES5=[
  ['Abaddon','The destroyer. King of what comes out of the pit. Wayne says he is Azazel'],['Antichrist','The one the chair is kept for. The word is only in the letters of John'],['Armageddon','The hill of Megiddo, in the north of Israel'],['Daniel','Read the king’s dream of the statue, and was told to seal the book'],['Four Horsemen','They ride out when the first four seals are broken. Only Death has a name'],['Joachim of Fiore','Abbot whose followers expected a new age in 1260'],['John of Patmos','Prisoner on a Greek island who wrote Revelation'],['Kalki','The last coming of Vishnu, on a white horse'],['Leviathan','Monster of the sea. Served for supper at the end'],['Miller, William','Farmer who expected the end in 1844'],['Nebuchadnezzar','King of Babylon who dreamed of a statue and ate grass for seven years'],['Nero','Emperor whose name adds up to 666, or to 616'],['Ragnarok','The end in Iceland. The wolf eats the sun, and then the grass grows back'],['Sabbatai Zevi','Believed to be the Messiah in 1666'],['Two witnesses','Two men who say something is wrong. Some say they are Elijah and Enoch']
];

const RECAP5=[
  ['As in the Days','The sign of Noah is an ordinary day. The Watchers were tied up for seventy generations.'],
  ['The Statue','Gold, silver, bronze, iron, and feet of clay. Then a stone that nobody cut.'],
  ['The Heir','Nimrod, Nebuchadnezzar, Alexander, Caesar and Napoleon have all tried the chair.'],
  ['The Great City','Babel again, on seven hills. It takes one hour, and the last thing on the list is souls.'],
  ['Seven Years','A treaty, a seat in the temple, and a mark. 666 is a sum, and it spells Nero.'],
  ['The Scroll','Four horses, a question, a falling sky, and half an hour of silence. Then Azazel is let out.'],
  ['Every Time','1260, 1524, 1666, 1844, 1910, 2012. Nobody knows the day. The word is watch.'],
  ['The Same Fire','Everyone tells this one too, and the grass grows back.'],
  ['The Last Battle','Two verses. The dragon is chained, the Watchers are judged, and the sword is put away.'],
  ['The Open Gate','No sea, no temple, no guard. The eyes of them all were opened, and they saw the good.'],
  ['The Whole Story','Five parts on one ring.']
];

const QUIZ5=[
  ['What does Jesus say the last days will look like?',['Darkness and earthquakes','An ordinary week, with weddings','An empty world'],1,'As in the days of Noah. They did eat, they drank, they married wives.'],
  ['How long were the Watchers to be tied up?',['A thousand years','Seven years','Seventy generations'],2,'In the old copies of Luke, Jesus is the seventieth name after Enoch.'],
  ['What were the statue’s feet made of?',['Iron and clay','Gold','Stone'],0,'They never join. Wayne says that is where we are standing.'],
  ['Why did John write “Babylon” when he meant another city?',['He had never heard of Rome','His letters might be opened','It was a mistake in the copying'],1,'He said seven hills, and left it at that.'],
  ['What is the last thing on Babylon’s shopping list?',['Souls of men','Frankincense','Chariots'],0,'There are twenty-eight things on it, and that is the twenty-eighth.'],
  ['Why do some old copies say 616 and not 666?',['The scribe could not count','It is Nero’s name with one letter fewer','It is a date'],1,'Neron loses a letter in Latin, and the letter was worth fifty.'],
  ['What happens when the seventh seal is broken?',['The stars fall','Nothing, for half an hour','The dragon is chained'],1,'Silence in heaven, about the space of half an hour.'],
  ['What did a farmer called Miller expect in 1844?',['A comet','The end','A second Flood'],1,'Thousands sat up for it. In the morning the sun rose.'],
  ['How does Enoch’s dream finish?',['With a sword','With a fire','With everyone’s eyes open'],2,'“And the eyes of them all were opened, and they saw the good.”']
];

const CREDITS5=`
<h3>Books</h3>
<p>Gary Wayne, <i>The Genesis 6 Conspiracy</i> (2014), chiefly chapters 39 to 44, 46, 50 to 52 and 78, retold in new words. The Bible, King James Version: Daniel, the Gospels, the letters of Paul and John, and Revelation. <i>The Book of Enoch</i>, translated by R. H. Charles (1917). Louis Ginzberg, <i>Legends of the Jews</i>. The <i>Prose Edda</i>, translated by Rasmus Anderson. The <i>Bundahishn</i> and the <i>Vishnu Purana</i>. Suetonius, Tacitus and Plutarch.</p>
<p>Wayne’s pages on modern politics, on named people and families, and on other people’s religions and private lives are left out. So is everything that rests on the <i>Protocols</i>, which are a forgery.</p>
<h3>Pictures</h3>
<p>Albrecht Dürer, <i>The Apocalypse</i> (1498), from the National Gallery of Art and the Metropolitan Museum. John Martin, <i>Belshazzar’s Feast</i>, <i>The Fall of Babylon</i>, <i>The Great Day of His Wrath</i>, <i>The Last Judgement</i> and <i>The Plains of Heaven</i>, the last engraved by Charles Mottram. Gustave Doré, the Bible and <i>Paradiso</i>. William Blake, <i>Behemoth and Leviathan</i> and <i>Nebuchadnezzar</i>. Giovanni Battista Piranesi, <i>Views of Rome</i>. Nebuchadnezzar’s dream, and the portraits of Alexander, Caesar and Napoleon, from the Rijksmuseum. Sabbatai Zevi, from Thomas Coenen (1669). The Millerite chart (1843). Johannes Gehrts and Emil Doepler, <i>Ragnarök</i>. Raja Ravi Varma, <i>Kalki</i>. All are in the public domain or CC0, except one from the Wellcome Collection (CC BY 4.0). The statue, the dial, the seals, the timeline, the chained dragon and the ring are drawn for this page.</p>
<h3>Music</h3>
<p>Real players, not software. Kevin MacLeod (incompetech.com), <i>Dreamer</i>, <i>Clean Soul</i>, <i>Meditation Impromptu 02</i> and <i>Lightless Dawn</i>, licensed under Creative Commons: By Attribution 4.0.</p>`;
