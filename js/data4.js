'use strict';
/* Part four: everything the story knows. */

/* a day with the Essenes: hour on the sundial, heading, text, source */
const EDAY=[
  [5.5,'Before dawn','Nobody says one ordinary word until the sun is up. They face it, and say prayers so old that it sounds as if they were asking it to rise.','Josephus, The Jewish War 2.8.5'],
  [8,'Morning','Everyone goes to his own work, in the fields or at a craft. Whatever he earns goes into the one purse.','Josephus 2.8.3 and 5'],
  [11,'The fifth hour','They put on white linen and wash in cold water, every day, summer and winter. Then they go in to eat, as if into a temple.','Josephus 2.8.5'],
  [12.5,'The meal','Bread, and one plate of one kind of food. Nobody talks over anybody else. To people outside, the silence in that house seemed “like some tremendous mystery”.','Josephus 2.8.5'],
  [19,'Evening','They read. They collected old books, and “such roots and medicinal stones as may cure their distempers”. You have heard of a school like that. It was on Mount Hermon.','Josephus 2.8.6. 1 Enoch 8:3']
];

/* the copper scroll, in short: place, what is there */
const COPPER=[
  ['In the ruin in the valley of Achor, under the steps on the east side','A chest of silver. Seventeen talents.'],
  ['In the tomb, in the third row of stones','A hundred bars of gold.'],
  ['In the great cistern in the court with the pillars, behind the plug','Nine hundred talents.'],
  ['In the pool east of Kohlit, under the hole for the water','Seventy talents of silver.'],
  ['In the cave of the pillar with two doors, facing east','A jar. In it there is a scroll. Under it, forty-two talents.'],
  ['In the queen’s tomb, on the west side, twelve cubits down','Twenty-seven talents.'],
  ['Under the monument of Absalom, on the west, twelve steps down','Eighty talents.'],
  ['In the pit to the north, with its mouth to the north and graves beside it','A copy of this list, with the explanation.']
];

/* down through the Temple Mount: depth 0..1, heading, text, source */
const DIG=[
  [.06,'The stables','Under the palace was a hall of stone arches big enough for two thousand horses. They said they needed it for their animals. There were nine of them.','John of Würzburg, about 1170. Wayne, chapter 56'],
  [.32,'Straight down','Wayne says they cut through the floor and kept going. They were not guarding the road. They had a map, and it was made of copper.','Wayne, chapters 56 and 61'],
  [.58,'A tunnel','In 1867 a British officer called Charles Warren crawled in under the hill to make a survey. He found shafts and passages that nobody could explain. People said some of the things in them were Templar: a spur, and a piece of a lance.','Warren’s survey, 1867–70. The story is in Knight and Lomas'],
  [.8,'The vaults','An old Mason’s story says that Enoch dug nine vaults under this hill, one below another, before the water came. You have been down there.','Royal Arch legend. Part one, Nine Vaults'],
  [.95,'What they found','Some say gold. Some say the Ark, or the books the Essenes hid, or proof of a family. All they ever said themselves was that they had finished, and were going home.','Wayne, chapters 56 and 59']
];

const MAZE4=[
  ['Go in','You start by walking almost straight to the middle. You are there in a minute. It feels too easy.',''],
  ['Turned away','Then the path swings you out again, and you see that you are nowhere near it.',''],
  ['Nothing to decide','There are no wrong turnings. There is nothing to work out. You only have to go on.','Chartres, about 1205'],
  ['The outer edge','Just before the end you are as far away as you can be. Most people think they have made a mistake.',''],
  ['The middle','And then you are standing in it. Wayne says the builders knew a name for this road: out of the dark, and into the light.','Wayne, chapter 59']
];

/* by lamplight at Rosslyn: spot (x,y), heading, text, source */
const SEEK=[
  [.335,.52,'The pillar','The master mason went to Rome to see how it was done. While he was away his apprentice dreamed it, and carved it. The master came back, saw that it was perfect, and killed the boy with a hammer.','Rosslyn tradition'],
  [.13,.17,'The boy’s face','High in a corner there is a carved head with a cut over one eye. Across the room is his master’s, made to look at what he did until the stone wears out.','Rosslyn tradition'],
  [.5,.15,'The green men','More than a hundred faces with leaves growing out of their mouths. Nobody in the Bible looks like that.','Wayne, chapter 98'],
  [.36,.8,'The dragons','Eight of them are curled round the foot of the pillar, chewing the roots. In the old Norse story that is what is wrong with the tree that holds up the world.','Prose Edda. Wayne, chapter 98'],
  [.7,.36,'The corn','Round one window there is something that looks very like American maize. It was carved before Columbus was born, or very nearly.','Wayne, chapter 58'],
  [.86,.2,'The Dance of Death','Sixteen people, from a king to a ploughboy, each with a skeleton taking him by the hand. Nobody is let off.','Rosslyn Chapel']
];
const HUNG=[['Head down','Wings, a beard, and a rope round his ankles. The guidebook calls him a fallen angel. Wayne calls him by his name. He says this is the one who brought the Flood on us, and that somebody carved him here with respect.','Wayne, chapter 98']];

/* what was the Grail? */
const GREAL=[
  ['A cup','Most people will tell you it was the cup from the Last Supper, and that Joseph of Arimathea caught Christ’s blood in it and took it to England.','Robert de Boron, about 1200'],
  ['A stone','The German who wrote it down best says nothing about a cup. He says it was a stone that kept you from dying, and that the knights who guarded it were called Templars.','Wolfram von Eschenbach, Parzival, about 1210'],
  ['Where it came from','He says it was left here by the angels who would not take sides when Lucifer fell. Later writers said it was the jewel out of his crown.','Parzival, book 9. Wayne, chapter 97'],
  ['Two words','In the old books it is written <i>san greal</i>, the holy grail. Move the gap along by one letter.',''],
  ['One family','<i>Sang real.</i> Royal blood. Read that way it is not something you drink from. It is someone’s great-grandmother. The claim is that Christ had children, that kings came from them, and that the story was a way of saying so.','Wayne, chapter 61']
];

const DRAC=[
  ['The Order of the Dragon','In 1408 King Sigismund of Hungary gathered twenty-one nobles and made them brothers. In public it was to fight the Turks. Wayne says it was a very old court, opening its doors again.','Wayne, chapter 80'],
  ['The badge','A dragon bent into a ring with its tail round its own neck, and a red cross along its back. Look at it without the cross. You know this animal.','The charter of 1408'],
  ['The son','One of the men who wore it went home to Wallachia, and his people called him Dracul, the Dragon. He had a boy. In their language, the son of the Dragon is <i>Dracula</i>.','Wayne, chapter 80']
];

/* six rules */
const SIX=['We will heal the sick, and never charge for it.','We will not wear a uniform. We will dress like the people around us.','Once a year we will meet at the house of the Holy Spirit, or write and say why not.','Each of us will look for one good person to take his place when he dies.','The letters R. C. will be our seal and our password.','Nobody will know about us for a hundred years.'];

const VAULT7=[
  ['The door','Across it, in large letters: <i>Post CXX annos patebo.</i> I shall open after 120 years. They counted, and it was exactly that.','Fama Fraternitatis, 1614'],
  ['Seven walls','A room with “seven sides and seven corners”, every side five feet across. There was no window, but it was “enlightened with another sun”, set in the middle of the ceiling.','Fama Fraternitatis'],
  ['What was on them','Behind each wall was a cupboard. They found all their own books, mirrors, bells, and lamps that were still burning.','Fama Fraternitatis'],
  ['The man','Under a brass plate in the floor he lay as if he had died that morning. In his hand was a small book written in gold. The whole room, it says on the plate, is the universe made small.','Fama Fraternitatis']
];

/* the first degree, from the inside: plate, how much you can see, heading, text, source */
const NIGHT=[
  ['lod1',.0,'You are got ready','Your left arm and left knee are bare, and you have one slipper on. You are “neither naked nor clothed, barefoot nor shod”. Somebody ties a cloth over your eyes, and puts a rope round your neck.','Duncan, first degree'],
  ['lod1',.0,'Three knocks','A voice behind the door asks who is there. Your friend answers for you. It is someone “who has long been in darkness, and now seeks to be brought to light”.','Duncan'],
  ['lod1',.1,'The point','You walk in. Something sharp touches the skin over your heart. You are told to remember it, if you ever think of telling anyone about this.','Duncan'],
  ['lod2',.12,'Round the room','You are led round in the dark, and stopped three times, and asked the same question. By now you have no idea where the door is.','Duncan'],
  ['lod2',.16,'The oath','You kneel and put your hands on a book. You swear never to tell, and you say what may be done to you if you do: your throat cut, and your body buried “in the rough sands of the sea, at low-water mark”.','Duncan'],
  ['lod2',.2,'The question','“What do you most desire?” You have been told the answer. It is one word. Light.','Duncan'],
  ['lod2',1,'Light','“And God said, Let there be light, and there was light.” They stamp once, all together, and pull off the cloth. You are in a bright room full of people you know. They are all smiling.','Duncan']
];

/* on the floor of the lodge: id, name, what they tell you */
const BOARD=[
  ['checker','The chequered floor','It is your life: a black square, then a white one. You are to walk on it and not fall over.'],
  ['rough','The rough stone','That is you, tonight.'],
  ['smooth','The smooth stone','That is you, if you let them work on you.'],
  ['gavel','The gavel','For knocking off the corners: your temper, your greed, your bad habits.'],
  ['rule','The ruler','Twenty-four inches for twenty-four hours. Eight to work, eight to help people, and eight to sleep.'],
  ['star5','The blazing star','They say it is Providence. Look it up in part three before you nod.'],
  ['two','The two pillars','Their names are Boaz and Jachin. Every candidate walks between them. Nobody tells him how old they are.'],
  ['ladder3','The ladder','It goes up through the clouds. The three main rungs are Faith, Hope and Charity.'],
  ['letterg','The letter G','It hangs over the Master’s chair. You are told it stands for Geometry, and for God.'],
  ['apron','The apron','White lambskin. It is the first thing they give you, and they will bury you in it.']
];

const HIRAM=[
  ['Noon','Solomon’s temple is almost finished. Every day at twelve, when the men stop to eat, Hiram goes in alone to pray. Fifteen workmen have agreed to make him tell them the word. Twelve lose their nerve.','Duncan, third degree'],
  ['The south gate','The first is waiting with a ruler. Tell me the word. Hiram says that this is not the time, or the place. The man hits him across the throat.','Duncan'],
  ['The west gate','He runs. The second has a square. Hiram gives him the same answer, and is hit over the heart.','Duncan'],
  ['The east gate','The third has a heavy hammer. The word, “or I will take your life in a moment”. Hiram says, “I will not.” He falls where he is standing. Somebody catches you, in the dark, in a blanket.','Duncan'],
  ['A branch of acacia','They carry him up a hill at midnight and bury him, and stick a green branch in the earth. Days later a tired man takes hold of it to pull himself up, and it comes away in his hand.','Duncan'],
  ['Raised','They cannot lift him. The skin slips. Then Solomon takes him by a grip called the lion’s paw and pulls him to his feet. That is you. They whisper a word in your ear, and then they tell you the truth. It is the wrong word. The real one died with him.','Duncan']
];

/* the thirty-three: name, note, source */
const S33=[
  ['Entered Apprentice','You have done this one.',''],['Fellow Craft','The winding stairs, and the seven sciences again.','Duncan'],['Master Mason','You have been Hiram.',''],
  ['Secret Master','You wear a key, and learn to keep your mouth shut. It is said to be the hardest thing here.','Pike 4'],['Perfect Master','Hiram’s funeral.',''],['Intimate Secretary','A man is caught listening at Solomon’s door.',''],['Provost and Judge','You learn to judge, and that you will be judged.',''],['Intendant of the Building','Somebody has to take over the work.',''],
  ['Elu of the Nine','Nine men are sent to find the murderers. One of them comes back with a head.',''],['Elu of the Fifteen','Fifteen men find the other two.',''],['Elu of the Twelve','Twelve of them are paid for it.',''],['Grand Master Architect','Numbers and instruments.',''],
  ['Royal Arch of Solomon','You are let down on a rope through nine vaults, and you find a golden triangle with a name on it. Enoch put it there. This is the pit from part one, and for one evening you are in it.','Pike 13. Part one, Nine Vaults'],['Perfect Elu','The end of the temple. They give you a ring.',''],
  ['Knight of the East','The Jews come home from Babylon with a trowel in one hand and a sword in the other.','Wayne, chapter 84'],['Prince of Jerusalem','Wayne says this is not a title. He says it is a surname.','Wayne, chapter 84'],['Knight of the East and West','Here are the Essenes, named out loud, in white.','Pike 17. Wayne, chapter 84'],
  ['Knight Rose Croix','The rose, the cross, and the pelican opening her own side. The lost word is found again.','Pike 18. Wayne, chapter 77'],['Grand Pontiff','A serpent with three heads, and a city coming down out of the sky.',''],['Master of the Symbolic Lodge','How to teach.',''],['Noachite','The man who built Babel is sorry. They meet by the light of a full moon.','Pike 21. Part two, Babel'],['Knight of the Royal Axe','Cutting cedars for the ark, the temple, and everything else.',''],
  ['Chief of the Tabernacle','The tent in the desert, and the first priests.',''],['Prince of the Tabernacle','The Mysteries of Egypt, taught as history.','Pike 24'],['Knight of the Brazen Serpent','Moses puts a serpent on a pole, and everyone who looks at it lives.','Numbers 21:9. Pike 25'],['Prince of Mercy','The same three steps, in every country there has been.','Pike 26'],['Commander of the Temple','The Templars, in armour.','Wayne, chapter 56'],
  ['Knight of the Sun','The sky wheel, the seven planets, the Emerald Tablet. All of part three in one degree.','Pike 28'],['Knight of Saint Andrew','Scotland, and who was sheltered there.','Wayne, chapter 58'],['Knight Kadosh','You climb a ladder of seven steps. In the old form there were two skulls, one in a king’s crown and one in a Pope’s, and you were given a dagger. This is for Jacques de Molay.','Pike 30. Wayne, chapter 59'],
  ['Inspector Inquisitor','You are judged by the dead.',''],['Master of the Royal Secret','You are told the secret is balance: light and dark, in equal weights. You are also told there is nothing above you.','Pike 32'],['Sovereign Grand Inspector General','There is something above you.','Wayne, chapter 71']
];

/* code names of the Illuminati: alias, real name, who */
const ALIAS=[
  ['Spartacus','Adam Weishaupt','The professor. He named himself after a slave who frightened Rome for three years.'],['Cato','Xavier von Zwack','A lawyer. The police found the letters in his house.'],['Philo','Adolph von Knigge','A baron. He wrote the higher degrees, then argued with Spartacus and left.'],['Hannibal','Baron von Bassus','He had the castle where the second box of papers was found.'],
  ['Marius','Jakob Hertel','A priest. He kept the money.'],['Diomedes','The Marquis of Constanza','He carried the messages.'],['Amelius','Johann Bode','He took over when Spartacus ran.'],['Athens','Munich','Towns had them too. Athens was where it was run from.']
];

const CELLS=[
  ['One man','“We must form men,” he wrote, and “each class must be the school of trial for the next.” He begins with two.','Spartacus to Cato, 1778'],
  ['Two know him','Those two find two each. They never tell anyone who is above them, because they have been told it is a secret worth having.','Wayne, chapter 74'],
  ['Nobody can see it','Everyone knows the man above him and the two below. If one is caught, he can give up three names.',''],
  ['Ten steps down','One, two, four, eight. Ten steps down there are more than a thousand people, and they have all been told to be good, work hard and report on each other.','Robison, 1798'],
  ['Under another name','“The great strength of our Order lies in its concealment; let it never appear in any place in its own name.” He said the best hiding place was the first three degrees of the Masons. “The public is accustomed to it; expects little from it, and therefore takes little notice of it.”','Spartacus to Cato, in Robison']
];

const KNOTS=[
  ['First degree','A blindfold, cords, and the point of a blade against your chest. “I have two perfect words,” you are taught to say. “Perfect love, and perfect trust.” They measure you with a red thread, and they keep the thread.','Gardner’s book of rituals'],
  ['Second degree','A story about a goddess who goes down to the country of the dead, and takes off something at every gate. You have been told this one in Egypt, and in Babylon, and at Eleusis.','Gardner, Witchcraft Today'],
  ['Third degree','The god and the goddess are made one. It is called the Great Rite. After that you may leave and start a circle of your own.','Gardner’s book of rituals'],
  ['The same stairs','Washed, taught, shown. Blindfold, oath, light. Gardner had been a Mason, a Rosicrucian, and a friend of Aleister Crowley’s. People who like witches say he borrowed it. Wayne says it was always one thing.','Wayne, chapters 70 and 78']
];

/* the whole ladder, from the ground up */
const LADDER=[
  ['Everybody','You pay for it. You are told that it is a club for old men, and that people who say anything else are mad.','Wayne, chapter 70'],
  ['The three degrees','Masons, in their millions. They do good, and they have been told a story about a builder. Pike says they are meant to think they understand it.','Pike, chapter 30. Wayne, chapter 70'],
  ['The high degrees','Four to thirty-two. The symbols begin to point the same way. Nobody says so.','Wayne, chapter 71'],
  ['The thirty-third','By invitation. Wayne says it is here that you are told the Architect’s name.','Wayne, chapter 71'],
  ['The Rose Cross','The quietest of them all. They pick a few Masons who like books, and the rest never hear about it.','Wayne, chapter 77'],
  ['The Adepts','The Illuminated. They belong to everything below them, and their job is to make sure that it all pulls together.','Wayne, chapter 74'],
  ['The Committee','Three hundred people, in Wayne’s count. They do not meet in lodges. They meet in boardrooms.','Wayne, chapter 74'],
  ['The Council','Thirty-three again. It is also called the Great Druid Council. It is where the circle and the lodge come together.','Wayne, chapter 74'],
  ['The Families','Thirteen houses, joined by marriage for a very long time. Everyone below was chosen. They were born.','Wayne, chapter 74'],
  ['The Dragon Court','The ones who say they can trace it all the way: to David, to Egypt, to Nimrod, and through the water.','Wayne, chapters 80 and 88'],
  ['The teachers','Wayne says the court does not believe it is alone in the room. It has always been in touch with those who taught it.','Wayne, chapters 77 and 97'],
  ['The chair','Nobody is in it.','Wayne, chapter 68']
];

const NAMES4=[
  ['Adept','Wayne’s word for those who have been told everything'],['Ashmole, Elias','One of the first men recorded joining an English lodge, in 1646. Founder member of the Royal Society'],['Bernard of Clairvaux','Wrote the rule of the Templars. Wayne says his monks translated what they found'],['Chartres','Cathedral with a labyrinth in its floor and Pythagoras over its door'],['Copper Scroll','A list of buried treasure found near the Dead Sea'],['Dracula','Son of the Dragon. A real prince, whose father joined the Order in 1431'],['Essenes','People in white by the Dead Sea who swore to keep the names of the angels secret'],['Gardner, Gerald','Brought modern witchcraft into the open in the 1950s'],['Hiram Abiff','The builder who was killed for the Master’s word'],['Illuminati','Founded on 1 May 1776 in Bavaria by Adam Weishaupt. Banned in 1785'],['Invisible College','Friends who met in London in the 1640s. Became the Royal Society'],['Molay, Jacques de','Last Grand Master of the Templars, burned in 1314'],['Pigpen','The Masons’ cipher, made out of two grids and two crosses'],['Rex Deus','Wayne’s name for the families who say they come from David'],['Rosenkreuz, Christian','C. R. C. Founder of the Rose Cross. His tomb had seven sides'],['Rosslyn','Chapel in Scotland with an angel hanging upside down'],['Sang real','Royal blood. Another way of reading san greal'],['Sinclair','The family who built Rosslyn'],['Templars','Nine knights who dug under Solomon’s temple. Arrested on 13 October 1307'],['Todd, John','Preacher of the 1970s who said he had been born into the covens'],['Warren, Charles','British officer who mapped the tunnels under the Temple Mount in 1867'],['Weishaupt, Adam','Spartacus. Founder of the Illuminati']
];

const RECAP4=[
  ['The White Robes','Three years outside the door, then an oath to keep the angels’ names. A list of treasure, cut in copper.'],
  ['The Poor Knights','Nine men, nine years, one hole. The first bank. Arrested on a Friday, forgiven on a lost sheet of paper.'],
  ['Books of Stone','The masons put what they knew into the cathedrals. Pythagoras is over the door, and the road is in the floor.'],
  ['The Chapel','Rosslyn: a murdered apprentice, dragons at the root, and an angel hung by his feet.'],
  ['The Grail','A cup, a stone, or a bloodline. The Order of the Dragon, and the Dragon’s son.'],
  ['The Rose Cross','Eight brothers, six rules, a room with seven walls. Science came out of one of its doors.'],
  ['The Lodge','Blindfold, oath, light. Then you are Hiram, and the word they give you is the wrong one.'],
  ['Thirty-Three','The whole of this story again, one evening at a time.'],
  ['The Illuminated','Spartacus and his two. Hide inside something that nobody looks at.'],
  ['The Circle','Three degrees again, with no building.'],
  ['The Whole Ladder','Twelve rungs, and an empty chair.']
];

const QUIZ4=[
  ['What did the Essenes swear to keep secret?',['Where the gold was','The names of the angels','The date of the Flood'],1,'Josephus says so. Wayne thinks it is the most important line in the oath.'],
  ['What were the Templars doing for their first nine years, according to Wayne?',['Digging','Guarding the road','Building ships'],0,'They had rooms on top of Solomon’s temple, and they took in no new members.'],
  ['Why is Friday the thirteenth unlucky?',['The Last Supper','A Roman law','The Templars were arrested on one'],2,'On 13 October 1307. It is one of the stories people tell about the day, and the best one.'],
  ['What is wrong with the labyrinth at Chartres?',['Nothing. There is only one path','It has no middle','It was built backwards'],0,'You cannot get lost in it. You only have to go on.'],
  ['Move one letter’s space in san greal. What do you get?',['Holy stone','Royal blood','Lost king'],1,'Sang real. Wayne says some families believe it. He does not.'],
  ['How many sides had the tomb of Christian Rosenkreuz?',['Three','Seven','Twelve'],1,'Seven sides and seven corners, with a sun of its own in the ceiling.'],
  ['What do they whisper to a new Master Mason?',['The name of God','His new name','The wrong word'],2,'The real one was lost when Hiram was killed. Finding it is what the other thirty degrees are for.'],
  ['Where did Weishaupt say his order should hide?',['In the army','In the first three degrees of the Masons','In the Church'],1,'“The public is accustomed to it; expects little from it, and therefore takes little notice of it.”'],
  ['Who is in the top chair?',['The thirty-third degree','The Dragon Court','Nobody yet'],2,'Wayne says they are keeping it for someone. That is part five.']
];

const CREDITS4=`
<h3>Books</h3>
<p>Gary Wayne, <i>The Genesis 6 Conspiracy</i> (2014), chiefly chapters 56 to 61, 69 to 71, 74, 77, 80, 84, 97 and 98, retold in new words. Josephus, <i>The Jewish War</i>, translated by William Whiston. The Copper Scroll, 3Q15, in short. Robert de Boron and Wolfram von Eschenbach, <i>Parzival</i>. <i>Fama Fraternitatis</i> (1614), in the English of Thomas Vaughan (1652), from A. E. Waite. Malcolm Duncan, <i>Duncan’s Ritual of Freemasonry</i> (1866). Albert Pike, <i>Morals and Dogma</i> (1871). John Robison, <i>Proofs of a Conspiracy</i> (1798), which prints the letters seized in Bavaria. Augustin Barruel, <i>Memoirs</i> (1797). Gerald Gardner, <i>Witchcraft Today</i> (1954).</p>
<p>The lodge is shown as Duncan printed it in America in 1866. Lodges differ, and many have dropped the old penalties.</p>
<h3>Pictures</h3>
<p>David Roberts, <i>The Holy Land</i> and <i>The Siege and Destruction of Jerusalem</i>. Romeyn de Hooghe, the Temple. Gustave Doré, the <i>History of the Crusades</i> and the <i>Idylls of the King</i>. Jean-Baptiste Lassus, <i>Monographie de la cathédrale de Chartres</i>. Rosslyn Chapel about 1850, and early photographs from the Rijksmuseum. <i>Dracole Waida</i>, about 1500. <i>Geheime Figuren der Rosenkreuzer</i> (1785). Wenceslaus Hollar, frontispiece to Sprat’s <i>History of the Royal Society</i> (1667). The assemblies of Freemasons, after Gabanon (1745), from the Bibliothèque nationale de France. Adam Weishaupt, from the Rijksmuseum. Albrecht Dürer, <i>Witch Riding on a Goat</i>. Jacques Aliamet after David Teniers, <i>The Departure for the Sabbath</i>. William Hogarth, <i>Night</i>. From the Cleveland Museum of Art, the Library of Congress, the National Gallery of Art, the Wellcome Collection and Wikimedia Commons. All are in the public domain or CC0, except the three from the Wellcome Collection (CC BY 4.0). The sundial, the shaft, the labyrinth, the angel, the dragon, the vault, the temple plan and the ladder are drawn for this page.</p>
<h3>Music</h3>
<p>Real players, not software. Kevin MacLeod (incompetech.com), <i>Dreamer</i>, <i>Clean Soul</i>, <i>Meditation Impromptu 02</i> and <i>Lightless Dawn</i>, licensed under Creative Commons: By Attribution 4.0.</p>`;
