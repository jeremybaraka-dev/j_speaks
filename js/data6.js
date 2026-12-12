'use strict';
/* Part six: what is on the record. Nobody is named. */

/* did it happen? claim, true or not, what is known, source, short label */
const CLAIMS=[
  ['A government gave people drugs without telling them, to find out whether a mind could be controlled.',1,'It happened. There were 149 projects, at some 80 places. The man in charge had the files destroyed in 1973, but seven boxes had been put somewhere else.','US Senate hearing, 3 August 1977','Secret drugs'],
  ['Thirteen families meet in secret and decide who will be president.',0,'There is no document, no witness that anybody could check, and no court case. It may be a good story. It stays in the second pile.','No record','Thirteen families'],
  ['Generals drew up a plan to fake attacks on their own people, so that they could start a war.',1,'It happened, on paper. It is dated 13 March 1962. The plan was never used. It was kept secret until 1997.','Joint Chiefs of Staff memorandum, 1962','Fake attacks'],
  ['The minutes of a secret meeting to rule the world have been found and printed.',0,'They were printed, and they were a forgery. In 1921 a newspaper showed which book they had been copied from.','The Times, August 1921','The minutes'],
  ['A hidden lodge had the heads of a country’s secret services in it.',1,'It happened, in Italy. The police found the list of members in 1981, and the government fell.','Italian parliamentary commission, 1984','A hidden lodge'],
  ['The people at the top have the blood of giants in them.',0,'Blood can be read now, letter by letter. Nobody has ever brought any. It is a very old story, and you have just read it.','No record','Giant blood'],
  ['A country burned its own files so that nobody would know what it had done.',1,'It happened, all over the British Empire. The files that were left, 8,800 of them, were hidden until 2011.','UK government statement to Parliament, 2011','Burnt files']
];

/* how a want is made: plate, heading, text, source */
const STRINGS6=[
  ['smokef','Do not sell the thing','He never said that the cigarettes were good. He found out what the women were angry about, and sold them that.','Easter Sunday, 1929'],
  ['lawyers','Let someone else say it','To sell bacon, he asked doctors whether a big breakfast was better than a small one. Of course they said yes. Then he sent what they said to the newspapers, with a word about bacon and eggs.','A bacon company, 1920s'],
  ['pressr','Make it news','People walk past an advertisement. They believe what they read beside it. So he did not buy a page. He made something happen, and told the papers what time.','Propaganda, 1928'],
  ['marion','Let them think they thought of it','If you can see the strings, it has not worked. The best of it feels like making up your own mind.','Propaganda, 1928']
];

/* doubt: plate, heading, text, source */
const DOUBT6=[
  ['frankst','January 1954','Doctors had shown that cigarettes were killing people. So the companies got together and took a full page in more than four hundred newspapers. Nobody is sure, they said. We will look into it, for your sake.','A Frank Statement to Cigarette Smokers, 4 January 1954'],
  ['scribe','1969','Inside one of those companies somebody wrote down what they were really selling. “Doubt is our product.”','Company memo, 1969, later shown in court'],
  ['lawyers','August 2006','It took a judge to say it. She found that they had known, and had lied about it together for fifty years. She used the law that was made for gangsters.','United States District Court, 17 August 2006'],
  ['goya43','What it cost','Nobody had to prove that cigarettes were safe. They only had to keep people saying: well, they are not really sure, are they? Fifty years is a long time to not be sure.','']
];

/* the drawers: years, label, heading, text, source */
const DRAWERS=[
  ['1932–1972','The untreated','Six hundred Black men in Alabama were told that they were getting free care. Three hundred and ninety-nine of them had syphilis, and nobody told them. When there was a cure, nobody gave it to them. The doctors wanted to see what would happen. It went on for forty years, until a newspaper printed it.','US Public Health Service. CDC'],
  ['1953–1973','The mind','They tested drugs on prisoners, on patients, and on strangers in a bar. They wanted to know whether a person could be made to do as he was told. They never got it to work. Then they destroyed the files.','US Senate, 1977'],
  ['1956–1971','The letter','The police of a whole country ran a secret programme to break up groups it did not like. One of the things they did was to send an unsigned letter to a famous preacher, hinting that he should kill himself.','US Senate, 1976'],
  ['1962','The plan','Sink a boat. Set off bombs. Make it look as if an aeroplane full of students had been shot down. Then blame the neighbours, and invade. The generals signed it. The President did not.','Joint Chiefs of Staff, 13 March 1962'],
  ['1964','The second attack','Two ships said that they were being attacked at night, and three days later there was permission for a war. Years later the spy service’s own historian went through the messages. He said that there had been nothing there.','National Security Agency, released 2005'],
  ['1950s–1970s','The bonfires','When the British left a colony, they went through the filing cabinets first. What could embarrass them was burned, or put in weighted boxes and dropped in the sea. The rest was flown home and kept quiet. It came out because some old Kenyans took them to court.','Foreign Office, 2011. The “migrated archives”']
];

/* the list: how many dots, heading, text, source */
const LIST962=[
  [962,'962 names','They read down it, and then they read down it again, and then somebody made a telephone call.','17 March 1981'],
  [3,'The secret services','There were three of them in the country. The heads of all three were on the list.','Italian parliamentary commission, 1984'],
  [44,'Parliament','More than forty members of parliament were on it, and some of them were ministers. There were generals, admirals, judges and bankers.','Italian parliamentary commission, 1984'],
  [962,'The plan','The plan turned up a year later, in a suitcase at an airport. There was nothing in it about tanks. It said: buy into the newspapers, get hold of the television, split the unions, and change the rules for judges.','The “Plan for Democratic Rebirth”'],
  [0,'Two months later','The government fell. The next year there was a law against it, and the lodge was closed.','Law no. 17, 25 January 1982']
];

/* who owns whom: companies shown, heading, text, source */
const NET6=[
  [43060,'43,060 companies','Some researchers in Switzerland took every big company that works in more than one country, and drew a line from each one to whoever owned a piece of it. They wanted to see what it looked like.','PLoS ONE, October 2011'],
  [737,'737','Nearly everything ran back to a few. Seven hundred and thirty-seven owners could control eighty per cent of it.','PLoS ONE, 2011'],
  [147,'147','And in the middle was a knot. A hundred and forty-seven companies owned most of each other, and controlled about forty per cent of the whole. Most of them were banks.','PLoS ONE, 2011'],
  [148,'No meeting','It made the news as proof of a plot. The people who drew the map said it was not. Big things buy big things, and this is the shape you get. But if nobody planned it, then nobody can be voted out of it either.','PLoS ONE, 2011. Other scholars dispute how much control this gives']
];

/* six tricks */
const TRICKS6=[
  ['Choose what people look at.','Then you do not have to tell them what to think.'],['Pay the expert.','And do not mention it.'],['Keep it in doubt.','Nobody acts on a maybe.'],
  ['Make it boring.','Put the truth on page four hundred.'],['Keep people tired, and owing.','They will not have time to read page four hundred.'],['Give them someone to blame.','It must never be you.']
];

/* four questions: how near the eye, heading, text */
const FOUR6=[
  [.62,'Who paid for this?','Not who wrote it. Who paid. If it does not say, that is an answer too.',''],
  [.42,'Who wins if I am frightened?','Fear is the cheapest thing there is to make, and it sells everything else.',''],
  [.24,'Is there a paper?','A document, a court, a confession. If there is only a voice, it goes in the second pile. You can always move it later.',''],
  [0,'What would change my mind?','Ask yourself this one last. If the answer is nothing, then somebody already has you.',''],
  [-1,'You know what to do','You have had somebody watching you since the first page. The word was never only for them. Watch back.','Mark 13:37']
];

const NAMES6=[['Forgery, the','A booklet from about 1903, copied from a French satire and used to blame Jewish people for everything. Proved false in 1921'],['Hidden lodge, the','962 members in Italy, found in 1981 and banned in 1982']];

const RECAP6=[
  ['Two Piles','A document, a court, or a confession. Everything else can wait in the second pile.'],
  ['What You Want','Do not sell the thing. Let someone else say it. Make it news. Let them think they thought of it.'],
  ['Paid For','“Doubt is our product.” You do not have to win the argument. You only have to keep it going.'],
  ['The Wrong Drawer','Forty years of untreated men, 149 experiments, a faked attack on paper, and bonfires.'],
  ['The Real Lodge','962 names, three spy chiefs and a plan. Somebody found the list.'],
  ['The Money','Most money is made when a bank lends. The map of who owns whom has a knot in the middle.'],
  ['How It Is Done','Six tricks, many hands, and nobody driving.'],
  ['The Wrong People','If it is all the fault of one people, somebody is using the story.'],
  ['Your Turn','Who paid? Who wins if I am frightened? Is there a paper? What would change my mind?']
];

const QUIZ6=[
  ['What puts something in the first pile?',['A lot of people believe it','A document, a court, or a confession','It explains everything'],1,'However good the rest sounds, it waits in the second pile.'],
  ['What were “torches of freedom”?',['Cigarettes','Newspapers','Street lamps'],0,'It looked like a rebellion, and a cigarette company had paid for it.'],
  ['What did one tobacco company say it was selling?',['Pleasure','Health','Doubt'],2,'“Doubt is our product.” It was written down in 1969, and it came out in court.'],
  ['What did the sugar business pay scientists to blame?',['Salt','Fat','Coffee'],1,'It cost 6,500 dollars, and nobody noticed for nearly fifty years.'],
  ['How did most of the government secrets come out?',['The people who did it owned up','Somebody else found the paper','They never came out'],1,'Burglars, a box in the wrong room, and some old men in court.'],
  ['What did the Italian police find in 1981?',['A bomb','A list of members','A bloodline'],1,'962 names, and the heads of all three secret services were on it.'],
  ['Where does most new money come from?',['Gold mines','The government’s printing press','Banks making loans'],2,'The Bank of England said so itself, in 2014.'],
  ['The booklet about a Jewish plan to rule the world was …',['True','A forgery','Never found'],1,'It was copied from a French satire. The Times proved it in 1921.'],
  ['Who is driving?',['One family','One lodge','Too many people are grabbing at the wheel'],2,'They lie to each other as much as they lie to you.']
];

const CREDITS6=`
<p class="lg">Brought to you by Jeremy Baraka.</p>
<h3>Where it comes from</h3>
<p>Everything in this part is on the public record. <a href="https://www.intelligence.senate.gov/sites/default/files/hearings/95mkultra.pdf">US Senate hearing on secret drug experiments, 1977</a>. <a href="https://nsarchive2.gwu.edu/news/20010430">The 1962 generals’ memorandum, National Security Archive</a>. <a href="https://nsarchive2.gwu.edu/NSAEBB/NSAEBB132/press20051201.htm">The 1964 attack, documents released in 2005</a>. <a href="https://www.cdc.gov/tuskegee/about/timeline.html">The untreated syphilis study, CDC timeline</a>. <a href="https://www.britannica.com/topic/Counterintelligence-Program">The FBI programme of 1956 to 1971, Britannica</a>. <a href="https://en.wikipedia.org/wiki/Migrated_archives">The migrated archives</a>. <a href="https://www.parlamento.it/service/PDF/PDFServer/BGT/909679.pdf">The Italian parliamentary commission on the hidden lodge (in Italian)</a>.</p>
<p><a href="https://www.justice.gov/civil/cases/tobacco2/appendix.pdf">The tobacco case, US Department of Justice</a>. <a href="https://www.ucsf.edu/news/2016/09/404081/sugar-papers-reveal-industry-role-shifting-national-heart-disease-focus">The sugar papers, University of California, 2016</a>. <a href="https://www.gutenberg.org/ebooks/78634">Propaganda, 1928</a>. <a href="https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy">Money creation in the modern economy, Bank of England, 2014</a>. <a href="https://doi.org/10.1371/journal.pone.0025995">The network of global corporate control, PLoS ONE, 2011</a>. <a href="https://www.icij.org/investigations/panama-papers/">The Panama Papers, ICIJ</a>. <a href="https://encyclopedia.ushmm.org/content/en/article/protocols-of-the-elders-of-zion">The forged minutes, US Holocaust Memorial Museum</a>. <a href="https://www.ojp.gov/ncjrs/virtual-library/abstracts/investigators-guide-allegations-ritual-child-abuse">The FBI’s guide of 1992</a>.</p>
<p>Some details are still argued about. Sources differ on how many members of parliament were on the Italian list. Some writers think that the 1964 attack did happen. Some economists think that the map of companies shows less control than it seems to.</p>
<h3>Pictures</h3>
<p>Joseph Keppler, <i>The Bosses of the Senate</i> (1889). Thomas Nast, <i>The Brains</i> (1871). Pieter Bruegel the Elder, <i>Big Fish Eat Little Fish</i> (1557). Balthasar van den Bos after Hieronymus Bosch, <i>The Conjurer</i>. William Hogarth, <i>The South Sea Scheme</i> (1721). Francisco Goya, <i>The Sleep of Reason Produces Monsters</i> (1799). Honoré Daumier, <i>A Meeting of Lawyers</i> and <i>Subscribers Receiving Their Newspaper</i>. Russell Patterson, <i>Where There’s Smoke There’s Fire</i>. <i>The Illustrated London News</i> (1852). <i>A Frank Statement</i> (1954). The memorandum of 13 March 1962. Photographs from the Library of Congress and the US Navy. From Wikimedia Commons, the Metropolitan Museum, the National Gallery of Art and the Rijksmuseum. All are in the public domain or CC0. The face in the clouds was supplied by Jeremy Baraka.</p>
<h3>Music</h3>
<p>Real players, not software. Kevin MacLeod (incompetech.com), <i>Dreamer</i>, <i>Clean Soul</i>, <i>Meditation Impromptu 02</i> and <i>Lightless Dawn</i>, licensed under Creative Commons: By Attribution 4.0. The narrator is a computer voice, Kokoro.</p>`;
