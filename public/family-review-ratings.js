const source = (label, url) => ({label, url});
const theme = (name, type, score, portrayal, evidence, ...references) => ({
  name, type, score, portrayal, evidence, references
});

const lucaGuide = source('Plugged In', 'https://www.pluggedin.com/movie-reviews/luca-2021/');
const lucaInterview = source('Enrico Casarosa interview', 'https://www.slashfilm.com/581561/luca-director-interview/');
const redGuide = source('Plugged In', 'https://www.pluggedin.com/movie-reviews/turning-red-2022/');
const redInterview = source('Domee Shi interview', 'https://www.slantmagazine.com/film/domee-shi-lindsey-turning-red-interview/');
const lightyearGuide = source('Common Sense Media', 'https://www.commonsensemedia.org/movie-reviews/lightyear');
const onwardGuide = source('Common Sense Media', 'https://www.commonsensemedia.org/movie-reviews/onward');
const nimonaGuide = source('Common Sense Media', 'https://www.commonsensemedia.org/movie-reviews/nimona');
const forgeGuide = source('Plugged In', 'https://www.pluggedin.com/movie-reviews/forge-2024/');
const hoppersGuide = source('Common Sense Media', 'https://www.commonsensemedia.org/movie-reviews/hoppers');
const emojiGuide = source('Common Sense Media', 'https://www.commonsensemedia.org/movie-reviews/the-emoji-movie');
const emojiFamilyGuide = source('Plugged In', 'https://www.pluggedin.com/movie-reviews/emoji-movie-2017/');
const emojiInterview = source('Tony Leondis interview', 'https://www.animationscoop.com/interview-director-tony-leondis-on-the-emoji-movie/');
const emojiSynopsis = source('Sony Pictures', 'https://www.sonypictures.com/movies/theemojimovie');
const emojiPlot = source('IMDb plot summary', 'https://www.imdb.com/title/tt4877122/plotsummary/');

const recommendations = {
  'batch1-2021-luca': {
    verdict: 'neutral',
    verdictRationale: 'Hospitality and loyalty give this story real warmth. Luca’s parents are loving, and Massimo’s care for Alberto shows the value of a father figure. At the same time, running away opens the adventure, and Luca gains the freedom he sought as his parents reconsider their rules. That leaves the film’s lesson about obedience and trust mixed. The hidden-identity story also invites a discussion about acceptance, including the coming-out reading the director welcomed. Taken together, these are reasons to discuss the film as a family, and the balance is Neutral.',
    themes: {
      'Family and responsibility': theme('Family responsibility and father figures', 'positive', 3, 'affirmed',
        'Luca’s parents look for him together, and Giulia’s father Massimo offers care and stability to Alberto, who begins the story living alone.', lucaGuide),
      'Dishonesty and betrayal': theme('Parental authority, obedience and trust', 'harmful', 4, 'mixed',
        'Luca hides his trips to the surface and runs away when his parents plan to send him away. The story shows strain and danger, then gives Luca more freedom as his parents reconsider their rules.', lucaGuide),
      'Hidden identity and acceptance': theme('Hidden identity and acceptance', 'context', 5, 'descriptive',
        'Concealing and revealing the boys’ sea-monster identity drives the story. Casarosa welcomed a coming-out interpretation and described his own starting point as childhood friendship and feeling like an outsider.', lucaInterview)
    }
  },
  'batch1-2022-turning-red': {
    verdict: 'neutral',
    verdictRationale: 'Jin’s quiet care and the reconciliation between Mei and Ming model patience and love. Mei’s decision to hide her concert plans strains trust, while the ending affirms more independence for her. The positively portrayed ancestral ritual also warrants discussion from an Orthodox perspective. The frank treatment of puberty and crushes informs the suggested age. Those mixed lessons about family authority and spiritual practice support a Neutral verdict.',
    themes: {
      'Family and responsibility': theme('Family responsibility and father figures', 'positive', 4, 'affirmed',
        'Mei lives with both parents. Jin cooks for the family and offers counsel at a decisive moment when Mei feels ashamed of her panda side.', redInterview),
      'Dishonesty and betrayal': theme('Parental authority, obedience and trust', 'harmful', 4, 'mixed',
        'Mei proceeds with her concert plan in secret after Ming forbids it. The film shows damaged trust and eventually favors giving Mei more independence.', redGuide),
      'Sexual content and immodesty': theme('Puberty, crushes and romantic humor', 'context', 4, 'descriptive',
        'The panda transformation is a puberty metaphor. The film includes talk about periods, menstrual pads, crushes and suggestive drawings.', redGuide)
    }
  },
  'catalog-2022-lightyear': {
    verdict: 'neutral',
    verdictRationale: 'Buzz’s humility and willingness to trust his crew give the film constructive lessons. The life montage also warmly presents Alisha’s marriage to another woman, a portrayal families using a traditional Orthodox understanding of marriage may wish to discuss. The blend of personal growth, action and that portrayal supports a Neutral verdict.',
    themes: {
      'Same-sex marriage and affection': theme('Same-sex marriage and affection', 'context', 2, 'affirmed',
        'A short montage follows Alisha’s family life and includes a brief kiss with her wife. The marriage is portrayed affectionately within Buzz’s longer story about loss and time.', lightyearGuide)
    }
  },
  'catalog-2020-onward': {
    verdict: 'edifying',
    verdictRationale: 'Ian’s longing for his late father helps him recognize the love and guidance Barley has given him. Brotherly sacrifice and gratitude carry the story and support an Edifying verdict. A fantasy ritual to contact the dead merits discussion about Christian hope, and a brief same-sex relationship reference is part of the viewing guidance.',
    themes: {
      'Same-sex relationship reference': theme('Same-sex relationship reference', 'context', 1, 'descriptive',
        'A police officer mentions her girlfriend in passing.', onwardGuide)
    }
  },
  'catalog-2023-nimona': {
    verdict: 'neutral',
    verdictRationale: 'The film asks viewers to show mercy to an outsider and to question stories used to justify cruelty. These strengths sit alongside comic mayhem, serious emotional distress and an affectionate same-sex romance involving two major characters. The mixture calls for a family discussion and supports a Neutral verdict.',
    themes: {
      'Same-sex romance': theme('Same-sex romance', 'context', 3, 'affirmed',
        'Ballister and Ambrosius are central characters whose relationship includes a kiss and matters to how they respond to one another during the conflict.', nimonaGuide)
    }
  },
  'film-the-forge': {
    verdict: 'edifying',
    verdictRationale: 'The film openly advocates Christian discipleship and shows what it asks of Isaiah through prayer, repentance, mentorship and responsibility at home. Its sustained call to those virtues supports an Edifying verdict. Families may want to discuss differences in how Christian traditions present discipleship.',
    themes: {
      'Faith and trust in God': theme('Explicit advocacy for Christian discipleship', 'positive', 5, 'affirmed',
        'Isaiah’s mentor invites him to follow Christ. Prayer, repentance and the discipline of mentoring drive Isaiah’s transformation.', forgeGuide)
    }
  },
  'film-hoppers': {
    verdict: 'edifying',
    verdictRationale: 'The film actively makes a case for protecting vulnerable animal habitats. Read as stewardship and care for creation, that message carries the story and supports an Edifying verdict. Mabel’s impulsive choices also give families examples of how a good aim can be pursued unwisely.',
    themes: {
      'Compassion and service': theme('Explicit advocacy for habitat protection', 'positive', 5, 'affirmed',
        'Mabel organizes animals to oppose a development project that threatens their glade. Protecting the habitat is the central conflict.', hoppersGuide)
    }
  }
};

export function applyFamilyReviewRecommendation(review) {
  if (review.id === emojiMovieReview.id) {
    const revised = {...review, ...emojiMovieReview};
    return JSON.stringify(revised) === JSON.stringify(review) ? review : revised;
  }
  if (!Object.hasOwn(recommendations, review.id)) return review;
  const recommendation = recommendations[review.id];
  const updates = new Map();
  for (const [originalName, item] of Object.entries(recommendation.themes)) {
    updates.set(originalName, item);
    updates.set(item.name, item);
  }
  const remaining = new Set(updates.values());
  const themes = [];
  for (const item of review.themes || []) {
    const update = updates.get(item.name);
    if (!update) themes.push(item);
    else if (remaining.delete(update)) themes.push(update);
  }
  themes.push(...remaining);
  const next = {...review, verdict: recommendation.verdict, verdictRationale: recommendation.verdictRationale, themes};
  return JSON.stringify(next) === JSON.stringify(review) ? review : next;
}

const emojiMovieReview = {
  id: 'catalog-2017-the-emoji-movie',
  title: 'The Emoji Movie',
  year: 2017,
  genre: 'Animation · Family',
  runtime: '86 min',
  officialRating: 'PG',
  verdict: 'destructive',
  verdictRationale: 'Gene’s parents protect him, and the film rightly condemns Smiler’s cruelty. The decisive scene makes Gene a hero when his unusual range of expressions wins approval and saves Textopolis. From our Orthodox perspective, the concern is the larger lesson the ending can leave with children. Expressing yourself and being accepted settle the conflict, with little room to ask which impulses should be guided by truth, self-control, and responsibility to others. The director connected the allegory to his experience growing up gay and to the wider experience of exclusion. The film’s emphasis on self-expression as the answer to the conflict, reinforced by recurring crude humor and extensive app promotion, outweighs its positive examples of loyalty and care in our assessment.',
  age: '7+',
  ageRationale: 'For content maturity, seven and older is a starting point for a parent-led viewing decision. Laser chases and the threat of deletion can frighten younger children. The film includes recurring bathroom humor, interrupted profanity, mild innuendo, flirting, a kiss, and a brief bar setting. The spiritual verdict takes the film’s message into account.',
  synopsis: 'Each emoji in Textopolis is assigned a single expression, but Gene, a young Meh emoji, has many. When his first day on the job goes wrong and the city’s leader sends bots to delete him, Gene turns to Hi-5 and Jailbreak to find a way to rewrite his code. His parents set out to help him as the entire phone faces a reset.',
  reflection: 'Mel and Mary show how parents can stand beside a child who is ashamed or afraid. Their care gives families a place to start. From an Orthodox perspective, every person has dignity as an image-bearer of God, and Christian maturity involves bringing our emotions, choices, and desires to Christ. Ephesians 4 points toward truth spoken in love. Romans 12 invites us to renew our minds so we can discern what is good. Ask how Gene’s community could welcome him before he proves useful, and how a family can show love while helping someone examine a choice honestly.',
  scripture: ['Genesis 1:27', 'Ephesians 4:15–16', 'Romans 12:2'],
  themeScripture: {
    reference: 'Ephesians 4:15–16',
    url: 'https://www.biblegateway.com/passage/?search=Ephesians%204%3A15-16&version=KJV',
    connection: 'Paul links maturity to speaking truth in love and growing together into Christ.'
  },
  patristic: {
    author: 'St. John Chrysostom',
    work: 'Homily 11 on Ephesians',
    section: 'On Ephesians 4:15–16',
    url: 'https://catenabible.com/commentary/53c39f5abac5c52c79e0b07084c67fa50ed85be13c3814970449ee0f609da59a/455?p=57558dcd3c6effa740dddab3',
    text: 'Chrysostom explains that Christ nourishes each member according to its capacity so the whole body grows together in love. A person’s gifts find their purpose in serving and building up others.'
  },
  questions: [
    'Why does Smiler treat Gene’s many expressions as a threat? Which of her actions are cruel or unfair?',
    'How do Mel and Mary respond when Gene is in danger? What does Mel admit about himself?',
    'Would Gene deserve care if his expressions had never saved the city? Why?',
    'When is expressing a feeling honest and helpful? When might love call for patience or self-control?',
    'How would speaking the truth in love change the way both Gene and the people of Textopolis deal with their disagreement?'
  ],
  sources: [emojiSynopsis, emojiGuide, emojiFamilyGuide, emojiInterview, emojiPlot],
  sourceLinks: [emojiSynopsis, emojiGuide, emojiFamilyGuide, emojiInterview, emojiPlot],
  warnings: [
    {name: 'Mild innuendo and romance', severity: 'Mild', details: 'Flirting, a kiss, and brief suggestive jokes.'},
    {name: 'Crude humor and language', severity: 'Mild', details: 'Repeated bathroom jokes, insults, and cut-off profanity.'},
    {name: 'Animated peril', severity: 'Mild', details: 'Laser chases and a reset that threatens the characters with deletion.'},
    {name: 'Alcohol references', severity: 'Brief', details: 'A bar setting contains bottles and a parody liquor name.'},
    {name: 'Product placement', severity: 'Recurring', details: 'Real-world apps and games appear repeatedly as settings and plot devices.'}
  ],
  contentVerification: 'Six-category source-linked parent guide and director interview',
  theologicalApproval: 'pending',
  themes: [
    theme('Family responsibility and father figures', 'positive', 3, 'affirmed',
      'Gene’s parents look for him and try to protect him. His father Mel recognizes the same struggle in himself, and the parents reconcile after a disagreement.', emojiFamilyGuide),
    theme('Friendship over popularity', 'positive', 3, 'affirmed',
      'Hi-5 initially wants to regain fans and status. Helping Gene teaches him to value friends over popularity.', emojiFamilyGuide),
    theme('Self-expression and belonging', 'context', 5, 'affirmed',
      'Gene first seeks reprogramming. At the climax his multiple expressions help save Textopolis and the city embraces him. The director linked the allegory to growing up gay and to the broader experience of exclusion.', emojiSynopsis, emojiPlot, emojiInterview),
    theme('Scapegoating and coercion', 'harmful', 4, 'condemned',
      'Smiler treats a difference in how Gene expresses himself as a defect and sends bots to remove him. The story presents her response as unjust and dangerous.', emojiGuide, emojiFamilyGuide),
    theme('Commercial app promotion', 'harmful', 4, 'descriptive',
      'Recognizable services and games, including Candy Crush, Just Dance and Dropbox, appear as worlds the characters repeatedly use.', emojiGuide),
    theme('Peril and threats of deletion', 'harmful', 2, 'descriptive',
      'Bots pursue Gene and his friends, and the characters face the possible deletion of their world.', emojiGuide),
    theme('Crude humor and mild language', 'harmful', 2, 'descriptive',
      'The film includes bathroom humor, insults and cut-off profanity.', emojiGuide)
  ]
};


const hamiltonDisney = source('Disney Movies', 'https://movies.disney.com/hamilton');
const hamiltonGuide = source('Common Sense Media', 'https://www.commonsensemedia.org/movie-reviews/hamilton');
const hamiltonFamilyGuide = source('Plugged In', 'https://www.pluggedin.com/movie-reviews/hamilton-2020/');

const hamiltonReview = {
  id: 'catalog-2020-hamilton',
  title: 'Hamilton',
  year: 2020,
  genre: 'Musical · Historical biography',
  runtime: '2h 41min',
  officialRating: 'PG-13',
  verdict: 'neutral',
  verdictRationale: 'The musical admires Hamilton’s perseverance and public service while showing how pride, infidelity, and the defense of reputation damage his family and end in tragedy. Eliza’s response gives families room to discuss mercy and reconciliation. Recurring profanity, sexual innuendo, and fatal duels make this a mixed choice for family viewing.',
  age: '13+',
  ageRationale: 'Suggested for teens with parental discretion. The film includes strong language, a sexually suggestive musical number depicting an affair, fatal staged pistol duels, and an allusion to suicide.',
  synopsis: 'This filmed performance of the original Broadway production follows Alexander Hamilton from his arrival in New York through the American Revolution and the founding of the United States. His rivalry with Aaron Burr and choices about work, family, and reputation drive the story.',
  reflection: 'Hamilton’s determination serves others when it is directed toward public duty. It becomes destructive when preserving his reputation takes priority over the people closest to him. Families can discuss how Eliza’s willingness to reconcile makes space for mercy while the story still shows the lasting consequences of betrayal.',
  scripture: ['Mark 8:36', 'Ephesians 4:31–32'],
  themeScripture: {
    reference: 'Ephesians 4:31–32',
    url: 'https://www.biblegateway.com/passage/?search=Ephesians%204%3A31-32&version=KJV',
    connection: 'Paul calls Christians to put away bitterness and forgive one another. Eliza’s response opens a conversation about what forgiveness can ask of us after a real injury.'
  },
  questions: [
    'When does Hamilton’s drive help other people, and when does it harm his family?',
    'What does Hamilton try to protect by making his affair public? Who bears the consequences?',
    'How does Eliza’s response after Philip’s death change her relationship with Alexander?',
    'What might Hamilton and Burr each have done differently before the final duel?',
    'Which parts of the musical would you want to check against a historical source?'
  ],
  sources: [hamiltonDisney, hamiltonGuide, hamiltonFamilyGuide],
  sourceLinks: [hamiltonDisney, hamiltonGuide, hamiltonFamilyGuide],
  warnings: [
    {name: 'Language', severity: 'Recurring', details: 'Strong language and crude insults recur in songs and dialogue.'},
    {name: 'Adultery and innuendo', severity: 'Moderate', details: 'An extramarital affair is dramatized in a sexually suggestive musical number.'},
    {name: 'Violence and death', severity: 'Moderate', details: 'Staged pistol duels cause fatal injuries, and the story alludes to suicide.'},
    {name: 'Alcohol', severity: 'Brief', details: 'Characters drink socially.'}
  ],
  contentVerification: 'Source-linked parent guides',
  theologicalApproval: 'pending',
  themes: [
    theme('Perseverance and public service', 'positive', 4, 'affirmed',
      'Hamilton persists through hardship and puts his writing and leadership to work for the emerging nation.', hamiltonDisney, hamiltonGuide),
    theme('Mercy and reconciliation', 'positive', 3, 'affirmed',
      'After Philip’s death, Eliza and Alexander begin to reconcile in their grief.', hamiltonFamilyGuide),
    theme('Ambition and reputation', 'context', 5, 'mixed',
      'Ambition contributes to Hamilton’s public achievements, but his pursuit of status and defense of his reputation damage his family.', hamiltonGuide, hamiltonFamilyGuide),
    theme('Infidelity and sexual innuendo', 'harmful', 3, 'mixed',
      'A suggestive number depicts an affair that leads to blackmail and damages Hamilton’s marriage.', hamiltonGuide, hamiltonFamilyGuide),
    theme('Dueling and retaliation', 'harmful', 3, 'criticized',
      'Fatal duels show the cost of defending honor through retaliation.', hamiltonGuide, hamiltonFamilyGuide),
    theme('Strong language', 'harmful', 4, 'descriptive',
      'Profanity, insults, and crude expressions recur throughout the filmed performance.', hamiltonGuide, hamiltonFamilyGuide)
  ]
};

export const supplementalReviews = [emojiMovieReview, hamiltonReview];

function checkedFindings(findings, ...guides) {
  return findingsCheckedOn(findings, '2026-11-20', ...guides);
}

function findingsCheckedOn(findings, date, ...guides) {
  return {
    status: 'specific_findings_verified',
    findings,
    evidence: guides.map(guide => ({
      provider: guide.label,
      url: guide.url,
      checked_at: date,
      scope: 'film_specific_content_guide'
    })),
    absence_verified: false
  };
}

const hamiltonFindings = findings =>
  findingsCheckedOn(findings, '2026-11-25', hamiltonGuide, hamiltonFamilyGuide);

export const supplementalContentEvidenceById = {
  [hamiltonReview.id]: {
    content_categories: {
      sexual_content: hamiltonFindings(['An extramarital affair is depicted through a sexually suggestive musical number.']),
      language: hamiltonFindings(['Profanity and vulgar insults recur in the filmed performance.']),
      violence: hamiltonFindings(['Pistol duels result in fatal injuries. The dialogue also alludes to suicide.']),
      substance_use: hamiltonFindings(['Characters drink alcohol socially.']),
      moral_themes: hamiltonFindings(['Hamilton perseveres through hardship, but ambition, infidelity, and rivalry take a toll on his family.'])
    }
  },
  [emojiMovieReview.id]: {
    content_categories: {
      sexual_content: checkedFindings([
        'There is brief flirting and a kiss. Gags include pepperoni placed on Gene’s chest and a suggestive lyric.'
      ], emojiGuide, emojiFamilyGuide),
      language: checkedFindings([
        'There are insults, cut-off profanity, and recurring bathroom jokes.'
      ], emojiGuide, emojiFamilyGuide),
      violence: checkedFindings([
        'Bots pursue the characters with lasers. Digital characters can disappear when hit, and a phone reset threatens all of Textopolis.'
      ], emojiGuide, emojiFamilyGuide),
      spiritual_material: checkedFindings([
        'A devil emoji is used in a short gag. Hi-5 jokes about angels and a digital afterlife when his friends find him in the trash bin.'
      ], emojiFamilyGuide),
      substance_use: checkedFindings([
        'One app is depicted as a bar with bottles and a parody liquor reference. Plugged In reports no characters drinking.'
      ], emojiGuide, emojiFamilyGuide),
      moral_themes: checkedFindings([
        'Smiler treats Gene as a malfunction and tries to remove him. The story celebrates Gene’s ability to express more than one emotion.',
        'Gene’s parents try to protect him, and they apologize to one another after an argument.',
        'Several real apps and games are prominently featured throughout the adventure.'
      ], emojiGuide, emojiFamilyGuide)
    }
  }
};


const cat2003BBFC = source('BBFC', 'https://www.bbfc.co.uk/release/the-cat-in-the-hat-q29sbgvjdglvbjpwwc0znje4ody');
const cat2003CSM = source('Common Sense Media', 'https://www.commonsensemedia.org/movie-reviews/dr-seuss-the-cat-in-the-hat');
const cat2003PI = source('Plugged In', 'https://www.pluggedin.com/movie-reviews/drseussthecatinthehat/');
const cat2003Studio = source('Universal Pictures', 'https://www.universalpicturesathome.com/movies/dr-seuss-the-cat-in-the-hat');
const cat2003Review = {
  id: 'film-the-cat-in-the-hat-2003',
  title: 'The Cat in the Hat',
  year: 2003,
  genre: 'Live action · Family · Fantasy comedy',
  runtime: '82 min',
  officialRating: 'PG',
  synopsis: 'On a rainy afternoon, siblings Conrad and Sally receive an unexpected visitor while their mother is at work. The Cat and his two helpers turn their house upside down, leaving the children to face the consequences before their mother returns.',
  verdict: 'destructive',
  verdictRationale: 'The children eventually accept responsibility together, and their mother shows genuine care. Yet the film repeatedly invites laughter at sexually suggestive jokes, crude speech and reckless behavior. Its strongest entertainment device is the Cat’s disregard for limits. Although the ending restores order and acknowledges mistakes, the repeated use of degrading humor in a film marketed to families outweighs those constructive moments in this provisional Orthodox assessment.',
  age: 'Not Recommended',
  ageRationale: 'Not recommended for ordinary family movie nights, despite its PG classification. For parents assessing content maturity separately, older children or teens may better recognize the double meanings, but the sexual jokes, partial comic nudity, implied profanity and physical gags still call for discretion.',
  themes: [
    theme('Accountability and sibling solidarity', 'positive', 3, 'affirmed', 'Near the end the siblings offer to share responsibility for the damage rather than blaming each other.', cat2003PI),
    theme('Parental love and trust', 'positive', 3, 'affirmed', 'Joan cares about her children and expresses renewed confidence in Conrad.', cat2003CSM, cat2003PI),
    theme('Obedience and self-control', 'context', 4, 'mixed', 'Conrad disobeys and later recognizes his behavior as a problem; the Cat’s disregard for limits nevertheless drives much of the comedy.', cat2003PI, cat2003CSM),
    theme('Sexual innuendo and immodest humor', 'harmful', 4, 'descriptive', 'The Cat makes several suggestive jokes, reacts lustfully to a photograph, and appears in a comic scene with partial rear nudity.', cat2003BBFC, cat2003PI, cat2003CSM),
    theme('Crude speech and bathroom humor', 'harmful', 4, 'descriptive', 'Interrupted swearing, a vulgar vehicle acronym and bodily-function jokes recur.', cat2003PI, cat2003CSM),
    theme('Violence and cruelty', 'harmful', 3, 'descriptive', 'Slapstick includes rough treatment of the babysitter and the Cat being hit with bats; the film uses physical harm for comedy.', cat2003PI, cat2003CSM),
    theme('Fantasy and spiritual references', 'context', 1, 'descriptive', 'A brief comic pose includes an Om chant; the magical Cat and his helpers belong to the fantasy premise rather than religious instruction.', cat2003PI),
    theme('Alcohol and tobacco references', 'context', 1, 'descriptive', 'There is a beer reference and brief jokes about drinking and smoking.', cat2003PI, cat2003CSM),
    {name:'LGBTQ Themes & Messaging',type:'context',score:null,portrayal:'unverified',evidence:'Common Sense Media describes a drag costume gag. This alone does not establish a character’s orientation, gender identity, relationship or advocacy; the reviewed guides do not establish an explicit finding and a comprehensive scene audit is still pending.',references:[cat2003CSM]}
  ],
  warnings: [
    {name:'Sexual innuendo and partial nudity', severity:'Moderate', details:'Repeated double meanings, a suggestive reaction to a photograph and brief comic exposure of part of the buttocks.'},
    {name:'Crude language and bathroom humor', severity:'Recurring', details:'Implied or interrupted profanity and repeated bodily-function jokes.'},
    {name:'Slapstick violence and peril', severity:'Moderate', details:'Characters are struck or roughly handled; frightening moments may unsettle young viewers.'},
    {name:'Disobedience and dishonesty', severity:'Recurring', details:'Rules are broken and a child lies before later acknowledging fault.'},
    {name:'Spiritual reference', severity:'Brief', details:'A comic yoga-like pose includes an Om chant.'},
    {name:'Alcohol and tobacco references', severity:'Brief', details:'Beer and jokes about smoking or drinking.'}
  ],
  reflection: 'Christian joy does not require a humorless home. It does require that freedom and play respect other people, our responsibilities and the dignity of our bodies. The siblings’ willingness to share responsibility gives a useful opening for discussing repentance. The film also invites parents to ask whether laughter is forming habits of kindness and self-control or making disrespect and vulgarity seem harmless.',
  scripture: ['Ephesians 5:4','Ephesians 6:1–3','Galatians 5:22–23'],
  themeScripture: {reference:'Ephesians 5:4',url:'https://www.biblegateway.com/passage/?search=Ephesians%205%3A4&version=KJV',connection:'Paul contrasts degrading speech and foolish joking with thanksgiving. This provides a Christian standard for judging humor, without rejecting wholesome laughter.'},
  patristic: {author:'St. John Chrysostom',work:'Homily 17 on Ephesians',section:'On Ephesians 5:4',url:'https://catenabible.com/com/5843434325973d7a18c669d4',text:'In his commentary on Ephesians 5:4, Chrysostom warns against cultivating a habit of inappropriate joking and empty speech. His teaching invites Christians to examine what their words encourage in themselves and their neighbors.'},
  questions: [
    'How does Conrad change when he chooses to admit his mistakes?',
    'What does the goldfish understand about responsibility that the Cat ignores?',
    'How can Sally enjoy play without needing to control every situation?',
    'Can a joke be funny yet still be inappropriate? How can we tell?',
    'What would repentance and restoring trust look like if we damaged something at home?'
  ],
  sources:[cat2003Studio,cat2003BBFC,cat2003CSM,cat2003PI],
  sourceLinks:[cat2003Studio,cat2003BBFC,cat2003CSM,cat2003PI],
  isSeed:true,isDemo:false,status:'provisional',featured:false,
  posterClass:'p2',
  contentVerification:'partial_external_guidance',
  theologicalApproval:'pending',
  checkedAt:'2026-11-30',
  editorNote:'Film-specific parental guidance reviewed; direct scene-by-scene screening and independent theological approval remain pending. No absence certification.',
  scoringNote:'Theme scores are provisional judgments of prominence, not official classifications. Unverified categories are not scored zero.'
};
supplementalReviews.push(cat2003Review);
const cat2003Findings = (findings, ...guides) => findingsCheckedOn(findings, '2026-11-30', ...guides);
supplementalContentEvidenceById[cat2003Review.id] = {content_categories:{
  sexual_content:cat2003Findings(['Suggestive wordplay, an objectifying photo gag and brief comic rear nudity.'],cat2003BBFC,cat2003CSM,cat2003PI),
  language:cat2003Findings(['Interrupted profanity, vulgar wordplay and bodily-function humor.'],cat2003CSM,cat2003PI),
  violence:cat2003Findings(['Slapstick blows, rough handling of a babysitter and comic peril.'],cat2003CSM,cat2003PI),
  spiritual_material:cat2003Findings(['A brief Om chant accompanies a comic meditation pose.'],cat2003PI),
  substance_use:cat2003Findings(['Beer and joking references to drinking and smoking.'],cat2003CSM,cat2003PI),
  moral_themes:cat2003Findings(['The children break rules, then share responsibility; their mother expresses trust in Conrad.'],cat2003PI,cat2003CSM)
}};


/* Zero A.D. (2026): release-day source-informed draft; not a direct screening. */
const zeroAdStudio = source('Angel Studios — official rating and release', 'https://support.angel.com/hc/en-us/articles/44609429754647-Zero-A-D-The-Birth-of-Christ-FAQ');
const zeroAdPI = source('Plugged In — detailed parent guide', 'https://www.pluggedin.com/movie-reviews/zero-ad-the-birth-of-christ-2026/');
const zeroAdMG = source('Movieguide — Christian review', 'https://www.movieguide.org/reviews/zero-a-d-the-birth-of-christ.html');
const zeroAdAB = source('Alberta film classification', 'https://www.alberta.ca/search-movie-ratings.aspx?fid=33931');
const zeroAdNCR = source('National Catholic Register — Nativity review', 'https://www.ncregister.com/features/zero-a-d-film-review');
const zeroAdCT = source('Christianity Today — independent review', 'https://www.christianitytoday.com/2026/12/review-zero-a-d/');
const zeroAdRT = source('Rotten Tomatoes — film metadata', 'https://www.rottentomatoes.com/m/zero_ad_the_birth_of_christ');
const zeroAdIMDB = source('IMDb — parental guide', 'https://www.imdb.com/title/tt34491649/parentalguide/');
const zeroAdReview = {
  id:'film-zero-ad-the-birth-of-christ-2026',
  title:'Zero A.D.: The Birth of Christ',year:2026,genre:'Biblical drama · Historical thriller',
  runtime:'1h 55m',officialRating:'PG-13',
  synopsis:'The birth of Jesus threatens Herod’s grip on power. Mary and Joseph face persecution as they seek to protect the Child, while the ruler’s fear brings tragedy to Bethlehem. This dramatic interpretation of the Nativity places the Holy Family’s faith and the suffering of the innocent at the center of a conflict between earthly power and divine hope.',
  verdict:'edifying',
  verdictRationale:'The central Christian message is that God enters a wounded world in humility, and that tyranny cannot defeat His saving purpose. Mary’s trust, Joseph’s protection of his family and the courage of those who resist injustice are worth contemplating. The film condemns cruelty rather than celebrating it. Nevertheless, intense violence surrounding the Holy Innocents and invented supernatural encounters require mature discernment. Its creative additions must never be mistaken for Scripture or received Orthodox Tradition. Edifying describes the dominant spiritual direction, not unrestricted family suitability.',
  age:'16+',
  ageRationale:'Although the official PG-13 classification and distributor guidance allow younger teens, this site recommends mature viewers aged 16 and older, with parental discretion. Extended child endangerment, bereavement, bloody aftermath, executions and ominous demonic imagery may be particularly distressing for children and sensitive viewers. A gentler Nativity film is preferable for younger family members.',
  themes:[
    theme('Faith and obedience to God','positive',5,'affirmed','Mary accepts her calling and Joseph responds to divine guidance despite danger and uncertainty.',zeroAdPI,zeroAdNCR),
    theme('Incarnation and hope','positive',5,'affirmed','The birth of Christ is presented as hope that earthly tyranny cannot extinguish.',zeroAdNCR,zeroAdCT),
    theme('Family and responsibility','positive',5,'affirmed','Joseph acts to safeguard Mary and Jesus; the family seeks refuge from persecution.',zeroAdAB,zeroAdNCR),
    theme('Courage and self-sacrifice','positive',4,'affirmed','Several characters accept personal risk rather than abandon their convictions.',zeroAdPI),
    theme('Compassion for the suffering','positive',4,'affirmed','The grief of bereaved families is treated seriously, and Mary offers comfort.',zeroAdPI,zeroAdAB),
    theme('Violence and cruelty','harmful',5,'condemned','The massacre, assaults and bloody consequences of Herod’s persecution dominate the later narrative; the cruelty is portrayed as evil.',zeroAdStudio,zeroAdAB,zeroAdPI),
    theme('Pride and abuse of power','harmful',5,'condemned','Herod places the preservation of his authority above innocent life.',zeroAdAB,zeroAdCT),
    theme('Spiritual warfare and disturbing imagery','context',4,'mixed','The film dramatizes spiritual conflict through invented threatening visions and a dark ritual associated with Herod; it presents evil as hostile to God.',zeroAdPI,zeroAdMG),
    theme('Betrayal and fear','harmful',3,'condemned','A character betrays the Holy Family in an attempt to protect his own child, illustrating the pressure of tyranny.',zeroAdPI,zeroAdAB),
    theme('Accusation of infidelity','context',1,'descriptive','Joseph initially misunderstands Mary’s pregnancy; the story concerns her innocence, not a depiction of sexual activity.',zeroAdPI),
    theme('Alcohol in historical context','context',1,'descriptive','Wine is consumed in the historical setting.',zeroAdPI),
    {name:'LGBTQ Themes & Messaging',type:'context',score:null,portrayal:'unverified',evidence:'The consulted guides do not identify a specific on-screen finding; comprehensive screening is pending. No verified absence claim or numerical score is made.',references:[zeroAdPI,zeroAdMG]}
  ],
  warnings:[
    {name:'Violence and child peril',severity:'Strong',details:'The persecution of Bethlehem’s children, bereaved families and bloody aftermath are sustained and upsetting. Adult violence and animal sacrifice also occur.'},
    {name:'Spiritual imagery',severity:'Strong',details:'Threatening supernatural visions and invented demonic encounters can be frightening; distinguish cinematic imagery from biblical teaching.'},
    {name:'Biblical dramatization',severity:'Significant',details:'Invented characters, dialogue and supernatural episodes go beyond Matthew and Luke. Read the Gospel accounts alongside the film.'},
    {name:'Sexual content',severity:'Brief reference',details:'An accusation of infidelity arises from Joseph’s initial misunderstanding; the consulted guides report no sexual acts or nudity.'},
    {name:'Alcohol',severity:'Brief',details:'Wine consumption is reported.'}
  ],
  reflection:'The Nativity is not simply a sentimental holiday scene. In the Orthodox Church it is the mystery of the eternal Word truly becoming human for our salvation, without ceasing to be God. The Theotokos freely receives God’s call, while Joseph models protective love rather than domination. The suffering of the Holy Innocents reminds us that the world into which Christ comes is wounded by sin. The flight into Egypt also invites Coptic families to remember the Holy Family’s refuge and the duty to welcome those who flee violence. The Gospel is not a guarantee of earthly safety: its hope is Christ’s victory over death. The film’s invented conversations with Satan and imagined visions should be evaluated as artistic choices, not as accounts of the Theotokos handed down by the Church. Read Matthew 1–2 and Luke 1–2, and seek the guidance of your father of confession or parish priest when needed.',
  scripture:['Luke 1:38','Matthew 1:19–24','Matthew 2:13–18','John 1:14','Hebrews 2:14–15'],
  themeScripture:{reference:'John 1:14',url:'https://catenabible.com/jn/1/14',connection:'The eternal Word becomes flesh and dwells among us. The central question is not whether Herod can preserve his throne, but how the humility of the Incarnation reveals God’s saving love.'},
  patristic:{author:'St. Athanasius of Alexandria',work:'On the Incarnation of the Word',section:'8.3',url:'https://www.newadvent.org/fathers/2802.htm',quote:'He takes unto Himself a body, and that of no different sort from ours.',text:'He takes unto Himself a body, and that of no different sort from ours.'},
  biblicalParallels:[
    {title:'The free assent of the Theotokos',filmMoment:'Mary accepts her extraordinary vocation amid fear and opposition.',scriptureReference:'Luke 1:38',reflection:'Mary’s willing response to divine grace is a model of faithful cooperation, not passive fatalism. Her imagined experiences in the film should be distinguished from the Annunciation recorded by Luke.',sourceUrl:zeroAdPI.url},
    {title:'Joseph’s righteousness and care',filmMoment:'Joseph chooses to protect Mary and later follows divine guidance.',scriptureReference:'Matthew 1:19–24',reflection:'Joseph’s righteousness is expressed through mercy and obedience. Family responsibility involves protecting others even when doing so is personally costly.',sourceUrl:zeroAdPI.url},
    {title:'The Holy Family in Egypt',filmMoment:'Mary, Joseph and Jesus seek refuge in Egypt after Herod’s persecution.',scriptureReference:'Matthew 2:13–15',reflection:'The flight invites Coptic Christians to recall the Holy Family’s refuge and to practice hospitality toward families displaced by danger.',sourceUrl:zeroAdNCR.url},
    {title:'The Holy Innocents',filmMoment:'Bethlehem’s families suffer under Herod’s decree and mourn their children.',scriptureReference:'Matthew 2:16–18',reflection:'The Church remembers the Holy Innocents, and the Gospel refuses to disguise grief. Christians can lament injustice without surrendering hope in the resurrection.',sourceUrl:zeroAdAB.url}
  ],
  questions:[
    'What does Mary’s response to God teach us about freedom, trust and obedience?',
    'How does Joseph’s treatment of Mary demonstrate mercy and responsibility?',
    'What does Herod’s fear of losing power reveal about pride and the abuse of authority?',
    'How can Christians respond to suffering without pretending that grief is easy?',
    'Which scenes are actually recorded in Matthew or Luke, and which are cinematic inventions?',
    'What does the Holy Family’s flight into Egypt mean to Coptic Christians, and how can we welcome displaced families today?',
    'How does the birth of Christ point toward His death and Resurrection?'
  ],
  sources:[zeroAdStudio,zeroAdPI,zeroAdMG,zeroAdAB,zeroAdNCR,zeroAdCT,zeroAdRT,zeroAdIMDB],
  sourceLinks:[zeroAdStudio,zeroAdPI,zeroAdMG,zeroAdAB,zeroAdNCR,zeroAdCT,zeroAdRT,zeroAdIMDB],
  isSeed:true,isDemo:false,status:'provisional',featured:true,posterClass:'p3',
  contentVerification:'partial_external_guidance',theologicalApproval:'pending',checkedAt:'2026-12-11',
  editorNote:'Release-day review based on published source guidance, not direct viewing. No scene-by-scene verification, comprehensive absence claim or theological approval. Age recommendation uses the site’s established 16+ band.',
  scoringNote:'Theme scores describe prominence, not moral endorsement; unverified categories remain unscored.'
};
supplementalReviews.push(zeroAdReview);
const zeroAdFindings = (findings,...guides) => findingsCheckedOn(findings,'2026-12-11',...guides);
supplementalContentEvidenceById[zeroAdReview.id] = {content_categories:{
  sexual_content:zeroAdFindings(['Joseph initially suspects infidelity because of Mary’s pregnancy. Movieguide reports no sex or nudity.'],zeroAdPI,zeroAdMG),
  language:{status:'source_reports_not_present',findings:['Plugged In and Movieguide report no profanity; this is not independent absence certification.'],evidence:[zeroAdPI,zeroAdMG].map(g=>({provider:g.label,url:g.url,checked_at:'2026-12-11',scope:'provider_reports_not_present'})),absence_verified:false},
  violence:zeroAdFindings(['Sustained persecution of children and grieving families, bloody injuries and animal sacrifices.'],zeroAdStudio,zeroAdAB,zeroAdPI),
  spiritual_material:zeroAdFindings(['The Nativity, divine guidance and spiritual conflict are central; some demonic visions and ritual imagery are fictional elaborations.'],zeroAdPI,zeroAdMG),
  substance_use:zeroAdFindings(['Characters consume wine.'],zeroAdPI),
  moral_themes:zeroAdFindings(['Faith, family protection, loyalty, betrayal, grief and abuse of power drive the story.'],zeroAdAB,zeroAdNCR,zeroAdCT)
},special_advisories:[]};

/* The Man with the Bag (2026): film-specific, source-informed provisional review. */
const bagPrime = source('Prime Video — official film listing','https://www.primevideo.com/detail/0KNW7EGFPTSTAD0R3T05LT9JVU?tr=us');
const bagAmazon = source('Amazon — official release and synopsis','https://www.aboutamazon.com/news/entertainment/the-man-with-the-bag-arnold-schwarzenegger-christmas-movie-prime-video');
const bagMPA = source('MPA — official PG classification','https://www.filmratings.com/search-results/?search=Man+With+The+Bag');
const bagPI = source('Plugged In — detailed parent guide','https://www.pluggedin.com/movie-reviews/man-with-the-bag-2026/');
const bagCSM = source('Common Sense Media — parent guide','https://www.commonsensemedia.org/movie-reviews/the-man-with-the-bag');
const bagPP = source('Parent Previews — content guide','https://parentpreviews.com/movie-reviews/the-man-with-the-bag/');
const bagBBFC = source('BBFC — streaming edition classification','https://www.bbfc.co.uk/release/the-man-with-the-bag-q29sbgvjdglvbjpwwc0xmtizmdg2');
const bagReview = {
  id:'film-the-man-with-the-bag-2026',
  title:'The Man with the Bag',year:2026,genre:'Christmas · Action · Adventure · Comedy',
  runtime:'1h 53m',officialRating:'PG',
  synopsis:'After a disgruntled elf steals Santa’s magical sack, he enlists Vance, a jewel thief recently released from prison, to recover it. Vance brings together his old associates while trying to reconnect with his young daughter Emma. Their unlikely Christmas mission challenges Santa’s assumptions about good and bad children and forces Vance to reconsider what his daughter really needs from him.',
  verdict:'neutral',
  verdictRationale:'The film has an encouraging thread of compassion, second chances and a father learning to put his child before possessions. Its challenge to judging people solely by their past offers an opening for Christian discussion of repentance. The moral picture is nevertheless mixed: a criminal adventure supplies much of the humor, a child is involved in dangerous wrongdoing, and the fantasy includes frightening witchcraft and possession. Although the witch is an antagonist rather than a moral example, the film treats supernatural power as an entertaining device. Suggestive humor and irreverent language also warrant discernment. Christmas is principally framed around Santa, gifts and family reconciliation, not the Incarnation. The useful lessons can be discussed, but the film is not a spiritual guide or an especially suitable Nativity celebration for young children.',
  age:'10+',
  ageRationale:'Suggested for children ten and older with an adult, not an automatic recommendation for every child. The US PG rating is for action and suggestive references. Supernatural possession, threatening imagery involving souls, fighting, crude jokes and suggestive dialogue may disturb younger or sensitive children. Families that avoid witchcraft-themed entertainment should choose another film regardless of age.',
  themes:[
    theme('Second chances and repentance','positive',5,'affirmed','Vance is given an opportunity to act differently from his past and Santa reconsiders his treatment of people he has judged.',bagAmazon,bagPI,bagCSM),
    theme('Fatherhood and family reconciliation','positive',5,'affirmed','Vance struggles to rebuild his relationship with Emma, ultimately recognizing the importance of being present for her.',bagPI,bagCSM),
    theme('Compassion and righteous judgment','positive',4,'affirmed','Santa learns to consider the circumstances behind a child’s actions rather than relying solely on a label.',bagCSM,bagPI),
    theme('Teamwork and friendship','positive',4,'affirmed','The unlikely group pools its abilities to recover the bag; Emma contributes ideas.',bagAmazon,bagCSM),
    theme('Theft, deception and questionable means','context',4,'mixed','A professional thief and his associates are recruited for a heist, and the story uses deception and a child’s participation in the adventure for comedy. The aim is restorative, but the means deserve scrutiny.',bagPI,bagPP),
    theme('Witchcraft, possession and fantasy magic','harmful',4,'mixed','Santa’s invented supernatural abilities form the premise. A folkloric witch possesses an elf, threatens souls and is opposed by the heroes; magical devices help contain her.',bagPI,bagCSM),
    theme('Greed and materialism','context',4,'mixed','Swizzle’s pursuit of possessions fuels her conflict; Vance learns that family presence matters more than presents, yet the restoration of Christmas is closely tied to distributing gifts.',bagPI,bagCSM),
    theme('Action violence and frightening peril','harmful',3,'descriptive','Fights and exaggerated physical attacks include characters tossed around and frightening supernatural threats; many impacts are played for laughs.',bagBBFC,bagPI,bagCSM),
    theme('Suggestive humor and immodesty','harmful',2,'descriptive','Flirtation, sexual double meanings and a stage performance with revealing costumes are reported.',bagMPA,bagPI,bagCSM),
    theme('Profanity and irreverent language','harmful',2,'descriptive','The guides report mild profanity, insults and casual use of God’s name.',bagPI,bagCSM,bagPP),
    theme('Alcohol in social settings','context',2,'descriptive','Adults drink in a bar and at a social function; a holiday drinking outing becomes part of the comedy.',bagPI,bagCSM,bagPP),
    {name:'LGBTQ Themes & Messaging',type:'context',score:null,portrayal:'unverified',evidence:'The reviewed guides do not establish a specific on-screen relationship, identity statement or advocacy relevant to this category. An actor’s identity is not evidence about a character. Full-film screening is pending; no absence claim is made.',references:[bagPI,bagCSM,bagPP]}
  ],
  warnings:[
    {name:'Witchcraft and frightening supernatural imagery',severity:'Strong',details:'An antagonistic witch possesses a character, changes her appearance, and attempts to capture souls. The story uses magical objects and a fictional supernatural confrontation.'},
    {name:'Violence and peril',severity:'Moderate',details:'Comic fights, forceful impacts, and potentially frightening threats. A child participates in dangerous events.'},
    {name:'Theft and deception',severity:'Recurring',details:'Breaking laws and deceiving others are central to the heist premise; discuss whether a good aim justifies dishonest methods.'},
    {name:'Suggestive references and costumes',severity:'Brief',details:'Flirtation, innuendo and a musical performance featuring revealing outfits.'},
    {name:'Language and irreverence',severity:'Brief',details:'Mild profanity, insults, casual misuse of God’s name and crude bodily-function humor.'},
    {name:'Alcohol',severity:'Moderate',details:'Bar and social drinking scenes, including a holiday bar crawl.'},
    {name:'Secular Christmas',severity:'Context',details:'Christmas is chiefly depicted through Santa, presents and family; a few seasonal songs allude to Christ’s birth without making it the focus.'}
  ],
  reflection:'A person is more than the worst thing he has done. Vance’s desire to reconnect with Emma can lead families to consider the difference between a sentimental second chance and genuine repentance (metanoia), a change of heart expressed through changed conduct and repairing harm. Mercy is not the denial of sin or the abandonment of healthy boundaries; Christian parents can correct a child without reducing that child to a label. The heist raises a different question: even a worthy goal does not license dishonest means. The film’s invented magic should be distinguished from the Church’s rejection of occult practices and from the real gift of God’s grace. At the Nativity, we celebrate the eternal Son of God becoming man for our salvation, not the preservation of a gift-delivery system. Saint Nicholas of Myra is honored for Christian charity and fidelity to Christ, not as the magical figure of modern holiday folklore. A family can direct its desire to give toward almsgiving, attention to neglected neighbors, prayer, and the Nativity Liturgy.',
  scripture:['Ephesians 4:28','John 7:24','Luke 12:15','Deuteronomy 18:10–12','Luke 2:11'],
  themeScripture:{reference:'Ephesians 4:28',url:'https://www.biblegateway.com/passage/?search=Ephesians%204%3A28&version=KJV',connection:'St. Paul calls the person who once stole not merely to stop stealing but to work honestly so that he can share with those in need. Vance’s second chance invites a conversation about how a changed life benefits others, rather than simply using old habits for a more sympathetic cause.'},
  patristic:{author:'St. John Chrysostom',work:'Homily 14 on Ephesians',section:'Ephesians 4:28',type:'verified_quote',text:'it is possible, very possible, to put off the reproach, not only by ceasing from the sin, but by working some good thing also.',url:'https://catenabible.com/com/57558dcd3c6effa740dddac2'},
  biblicalParallels:[
    {title:'From taking to giving',filmMoment:'Santa enlists Vance, a former prisoner still involved in theft, to recover the stolen sack.',scriptureReference:'Ephesians 4:28',reflection:'St. Paul describes repentance as active transformation: the person who took from others can become someone who supports them through honest work. What would Vance need to do beyond completing this mission to make a lasting change?',sourceUrl:bagPI.url},
    {title:'Seeing the person behind the label',filmMoment:'Santa begins to recognize that some children he categorized as naughty were responding to difficult circumstances.',scriptureReference:'John 7:24',reflection:'Christ commands righteous judgment rather than judgment based on appearances. Compassion takes context seriously without declaring all actions innocent. How can we correct a wrong while honoring the person’s dignity?',sourceUrl:bagCSM.url},
    {title:'The gift that cannot be wrapped',filmMoment:'Vance wants to mend his bond with Emma and makes an effort to support her interest in performing.',scriptureReference:'Luke 12:15',reflection:'Christ warns against measuring life by possessions. Emma needs a trustworthy, loving father more than a perfect gift. What time or attention can we offer a family member this Christmas?',sourceUrl:bagPI.url},
    {title:'Discernment about magic',filmMoment:'The elf Swizzle becomes possessed by a folkloric witch, who is resisted by the other characters.',scriptureReference:'Deuteronomy 18:10–12',reflection:'Biblical faith forbids practicing occult arts. A fantasy villain is not the same as an invitation to practice witchcraft, but frightening imagery and its appeal deserve careful attention, especially with children. Which stories help us seek God rather than imagined supernatural power?',sourceUrl:bagPI.url},
    {title:'What Christmas really celebrates',filmMoment:'The characters work together so Santa can resume giving presents to children at Christmas.',scriptureReference:'Luke 2:11',reflection:'In the Gospel, the angel announces the birth of the Savior. Generosity can be a response to that joy, but it cannot replace Christ Himself. How might we celebrate by giving quietly to someone who has little?',sourceUrl:bagAmazon.url}
  ],
  questions:[
    'What is the difference between giving Vance another chance and pretending his previous choices did not matter?',
    'What does Emma need from her father that cannot be bought or wrapped?',
    'When does Santa judge unfairly, and how can we correct our judgments while still recognizing wrongdoing?',
    'Is a good objective enough to justify lying, stealing or putting a child in danger? What other choices could the characters make?',
    'Why is the witch’s magic different from prayer and trust in God? How should Christians approach frightening fantasy?',
    'How does the film define Christmas? What is missing when we compare it with the Gospel account of the Nativity?',
    'What act of honest work, reconciliation or secret charity can our family undertake this week?'
  ],
  familyAdvisories:{
    parentalAuthority:{details:'Vance lets Emma participate in a dangerous undertaking. The story values her ingenuity, but adults remain responsible for protecting children rather than recruiting them into risky or dishonest activities.',url:bagPI.url},
    familyPortrayal:{details:'A father who has been separated from his daughter works to rebuild trust and take an active interest in her life. Discuss how consistent responsible presence matters more than expensive gifts.',url:bagCSM.url}
  },
  sources:[bagPrime,bagAmazon,bagMPA,bagBBFC,bagPI,bagCSM,bagPP],
  sourceLinks:[bagPrime,bagAmazon,bagMPA,bagBBFC,bagPI,bagCSM,bagPP],
  isSeed:true,isDemo:false,status:'provisional',featured:false,posterClass:'p3',
  contentVerification:'partial_external_guidance',theologicalApproval:'pending',checkedAt:'2026-12-20',
  editorNote:'The December 2, 2026 Prime Video release was identified through Amazon and the official US rating. Detailed external guides were compared on December 20; this is not a personal viewing, exhaustive scene audit, independent editorial clearance or theological approval.',
  scoringNote:'Scores describe the prominence of specific material or themes, not moral endorsement. Unverified categories remain unscored.'
};
supplementalReviews.push(bagReview);
const bagFindings = (findings,...guides) => findingsCheckedOn(findings,'2026-12-20',...guides);
supplementalContentEvidenceById[bagReview.id] = {content_categories:{
  sexual_content:bagFindings(['Suggestive dialogue and flirting; revealing costumes in a stage performance are reported.'],bagMPA,bagPI,bagCSM,bagPP),
  language:bagFindings(['Mild profanity, casual misuse of God’s name and insults.'],bagPI,bagCSM,bagPP),
  violence:bagFindings(['Exaggerated fights, physical impacts and supernatural threats; child peril is part of the adventure.'],bagBBFC,bagPI,bagCSM,bagPP),
  spiritual_material:bagFindings(['Santa and elves have invented magical abilities. A folkloric witch possesses an elf and threatens souls; the witch is an antagonist.'],bagPI,bagCSM),
  substance_use:bagFindings(['Adults drink alcohol in a bar and social settings.'],bagPI,bagCSM,bagPP),
  moral_themes:bagFindings(['A father tries to rebuild his relationship with his daughter. The plot favors second chances and compassion, while its central recovery mission uses heist and deception conventions. Material greed is a source of conflict.'],bagAmazon,bagPI,bagCSM,bagPP)
},special_advisories:[]};
