// Each source documents the film scene. The reflection is editorial commentary.
const entries = [
  ['film-the-man-with-the-bag-2026','man-with-the-bag-2026','The gift that cannot be wrapped','Luke 12:15',
    'Vance tries to reconnect with Emma and supports her love of performing.',
    'Christ warns that possessions cannot measure a life. Vance’s relationship with Emma is a reminder that attention, honesty and time are gifts money cannot replace. What can we offer a family member this Christmas?'],
  ['film-david-2025','david-2025','The boy still in the fields','1 Samuel 16:7',
    'Samuel comes to Jesse’s home to anoint Israel’s next king. The boy God has chosen spends his days tending sheep.',
    'Read on to verse 13. How many sons has Samuel seen when he asks Jesse if anyone is missing? It takes humility for the prophet to let God correct his first impression. At the Nativity we hear Bethlehem called the city of David. Who might we overlook in our own parish, and what could we learn by spending time with them?',
    {author:'St. Gregory the Theologian',work:'Commentary on 1 Samuel 16:7',type:'verified_quote',
      text:'For humans look on the outward appearance, but the Lord looks on the heart.',
      url:'https://catenabible.com/commentary/032cd2e3ffe2ea1ed0938730598f50e2d47a4865e9bd8a612f4c57996f57cda1/22?p=53d7c3ec9f2bc66cb848989626def119899861642737c79b32ac47cfbbaf1b94'}],
  ['film-king-of-kings','king-of-kings-2025','A door opens','Luke 2:7',
    'Charles Dickens tells Walter about Mary and Joseph looking for lodging in Bethlehem. By the end of the film, Charles takes the “Do Not Disturb” sign off his study door.',
    'St. Luke tells us where the Mother of God laid her Son when there was no room for them. The film gives the father telling that story a small decision of his own. What changes for Walter when the sign comes down? When someone at home needs our attention, what could we put aside for ten minutes?',
    {author:'St. Athanasius of Alexandria',work:'On the Incarnation',section:'18.1',type:'verified_quote',
      text:'the actual body which ate, was born, and suffered, belonged to none other but to the Lord',
      url:'https://catenabible.com/commentary/f5adf3bae2e389d608ac097936aef1a7888b22d88ea6f8812a93f2e142c0817a/19'}],
  ['batch1-2017-the-star','the-star-2017','An unlikely witness','Luke 2:1–20',
    'Bo and his animal friends try to protect Mary on the road to Bethlehem.',
    'Luke gives the shepherds a task that children can share. They hear the news, go to the manger and tell others what they have seen. Read the passage aloud and let a child tell it again from a shepherd’s point of view. Which details belong to Luke, and which did the filmmakers imagine?'],
  ['catalog-2023-thejourneytobethlehem','journey-to-bethlehem-2023','Joseph’s quiet obedience','Matthew 1:18–25',
    'The musical imagines Joseph as an aspiring inventor whose plans change when he learns that Mary is expecting a child.',
    'Matthew records no speech from Joseph here. We learn what he believes by watching what he does when he wakes up. He takes Mary into his home and gives the Child the name Jesus. What could someone learn about our faith by watching how we care for the people in our home?'],
  ['review-thebestchristmaspageantever-2024','best-christmas-pageant-ever-2024','Who gets to play Mary?','James 2:1–4',
    'Imogene Herdman takes the role of Mary, a part the other children have come to expect Alice to play.',
    'St. James asks us to notice where we seat a stranger. A parish can do something similar when the same children always get the parts and newcomers have to watch. Who might want to help with the Nativity celebration this year? Think of a way to invite them that gives them a real choice.',
    'Homily 79 on Matthew'],
  ['batch1-2019-klaus','klaus-2019','A gift no one sees','Matthew 6:3–4',
    'Jesper needs children to send letters to meet his quota. As he delivers toys with Klaus, he starts to care about the children receiving them.',
    'Jesper could count every letter. He could never count what a gift meant to a child. Christ asks us to give in secret, where only our Father sees the whole story. Choose one kindness your family can do quietly this week. Can you leave the thank-you out of the plan?',
    'Homily 49 on Matthew'],
  ['catalog-2018-thegrinch','dr-seuss-the-grinch-2018','What remains when the gifts are gone?','Luke 12:15',
    'The Grinch takes the presents and decorations, yet the Whos still gather to sing on Christmas morning.',
    'Christ warns that possessions cannot measure a life. The voices the Grinch hears give him a chance to discover what his neighbors treasure. If our presents disappeared tonight, what would we still come together to celebrate at the Nativity Liturgy?',
    'Homily 49 on Matthew'],
  ['review-thepolarexpress-2004','polarexpress','What the shepherds heard','Luke 2:11',
    'A boy boards a train for the North Pole with a question about whether Santa is real.',
    'The boy wants to know whether a story he has heard is true. In Bethlehem the angel gives the shepherds a particular piece of news and a place to look. Read the next verse together. Why might the Lord of all choose a feeding trough as the sign by which people would recognize Him?'],
  ['catalog-1990-homealone','home-alone-1990','Listening past a rumor','John 7:24',
    'Kevin has heard frightening stories about his neighbor Marley. In church he finally sits beside him and listens to him.',
    'Kevin has been looking at Marley through someone else’s story. In the quiet of the church, the man can speak for himself. Christ calls us to judge rightly. When a classmate repeats an unkind story, what could we say that would give the person being discussed a fair hearing?',
    'Homily 79 on Matthew'],
  ['catalog-1992-homealone2lostinnewyork','home-alone-2-lost-in-new-york-1992','Who helped whom?','Luke 10:33–37',
    'The woman Kevin fears in Central Park frees his trapped foot. Later, Kevin listens as she tells him how hard it has become to trust anyone.',
    'At the end of the parable, Jesus asks which traveler became a neighbor. Look at who stops first in the park. The woman gives Kevin help when he needs it, and he offers her his attention. When we bring a gift to someone at Christmas, how can we make time to receive what they have to give?',
    'Homily 79 on Matthew']
];
const collection=new Map(entries.map(([id,slug,title,scriptureReference,scene,reflection,work])=>[
  id,{work,parallel:{title,filmMoment:scene,scriptureReference,reflection,sourceUrl:'https://www.pluggedin.com/movie-reviews/'+slug+'/'}}
]));
const entryFor = movie=>collection.get(movie.contentEvidenceId)||collection.get(movie.id);
export const isChristmasMovie=movie=>!!entryFor(movie);
export function withChristmasReading(movie,library){
  const entry=entryFor(movie);
  if(!entry)return movie;
  const next={...movie};
  // An empty array is an explicit editorial choice to remove the suggested reading.
  if(movie.biblicalParallels===undefined)next.biblicalParallels=[{...entry.parallel}];
  if(entry.work && movie.patristic===undefined){
    const reading=typeof entry.work==='string'
      ? library.find(r=>r.patristic?.work===entry.work)?.patristic
      : entry.work;
    if(reading)next.patristic={...reading};
  }
  return next;
}
