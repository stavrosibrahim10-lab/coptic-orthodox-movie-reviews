// Short excerpts are shared by theme. Existing editorial choices take priority.
const fathers = {
  mercy: {
    author:'St. John Chrysostom', work:'Homily 15 on Matthew', type:'verified_quote',
    text:'For the way of showing mercy is manifold, and this commandment is broad.',
    url:'https://catenabible.com/commentary/5595d929d1387a2e0f0d58b2840432c470c562f140a10126e3ad8c1b1c728a23/17?p=e7dd22fa3f5fda89ec334f6742b26ceef40b40e736b2af997d43695bcc130833'
  },
  grief: {
    author:'St. Jerome', work:'Letter 60 to Heliodorus §7', type:'verified_quote',
    text:'Still we cannot bear the feeling of his absence, and grieve, if not for him, for ourselves.',
    url:'https://catenabible.com/commentary/564849d91ab957b250d1ae3e726597d0627ea0e7ce4f7fe0ae13152e5240771f/60?p=308bf309c0ea62b345e4a6d76dada6becdbfc058a8b5b7981e4a7aaa37db0fe5'
  },
  peace: {
    author:'St. John Chrysostom', work:'Homily 20 on the Statues §18', type:'verified_quote',
    text:'Let us not merely applaud all this, but exemplify it too in our deeds',
    url:'https://catenabible.com/commentary/91c31288648e9fb57cf365c5156b908901c5f14d4bf4869610843f22540caf42/21?p=4407c41a578f7434be86acbc708153def99d534cb68d49ea6ca8a15a21d755d9'
  },
  courage: {
    author:'St. Cyril of Alexandria', work:'Commentary on John, Book XI', type:'verified_quote',
    text:'since He has conquered, He will also bestow the power to conquer upon such as attempt the struggle for His sake.',
    url:'https://catenabible.com/commentary/35fa2da4832fc1f6c97076340d99b80431e0b4cafb4197008d4bd1e46d9aff98/2?p=ab851dfa0d87ccebe8b3c9435bb765579212339a6677ce5ef3666a4c4da89e8a'
  },
  service: {
    author:'St. John Chrysostom', work:'Commentary on Galatians 5:13', type:'verified_quote',
    text:'He that loves his neighbor as he ought, declines not to be servant to him more humbly than any servant.',
    url:'https://catenabible.com/commentary/fe202b8d02edbbea710dc108d68911cd8a67eda3e391b50ebb774196c82c3a86/5?p=e1f4e3143484c1f78c89a12e64f1933316ad4d2ee3d023ced808e246ee239ec6'
  },
  unity: {
    author:'St. Augustine of Hippo', work:'Sermon on Matthew 20:30 §21', type:'verified_quote',
    text:'But whoso forsaketh unity, violateth charity',
    url:'https://catenabible.com/commentary/437f8424c27be1eb50bf4318e8b1391be4f74f9b5953d99b8954cb4f35ccd5b5/39?p=f0bc063617a1cc2776a3ad48990a518737ba51a15db826cb5decf34e1723891a'
  }
};

const readings = new Map([
  // Stage 5, Batch 5 — additional sourced family readings.
  ["bbfc-2006-cars", {
    father: fathers.service,
    parallel: {
      title: "Choosing another driver's finish", scriptureReference: "Philippians 2:3-4",
      filmMoment: "Lightning McQueen gives up a possible victory to help the injured King cross the finish line.",
      reflection: "St. Paul asks believers to regard the needs of others rather than seek their own glory. Lightning sacrifices the prize he has been chasing because another driver needs help. Would we be willing to lose a competition if that were the right way to care for someone?",
      sourceUrl: "https://www.youtube.com/watch?v=DCLylv_HyXo"
    }
  }],
  ["bbfc-2001-shrek", {
    father: fathers.mercy,
    parallel: {
      title: "Looking beyond an ogre's appearance", scriptureReference: "1 Samuel 16:7",
      filmMoment: "Fiona worries that her ogre appearance makes her unlovable, while Shrek's affection challenges the tale's conventional beauty expectations.",
      reflection: "In choosing David, God looks at the heart rather than outward appearance. Our dignity does not come from meeting others' physical ideals. What qualities could we learn to notice in a person before judging their appearance, popularity or social standing?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/shrek/"
    }
  }],
  ["bbfc-2009-up", {
    father: fathers.grief,
    parallel: {
      title: "A badge for Russell", scriptureReference: "Romans 12:15",
      filmMoment: "At Russell's ceremony, Carl presents him with a keepsake from Ellie alongside the recognition Russell has earned.",
      reflection: "St. Paul invites us to rejoice and weep with others. Carl's sorrow for Ellie can coexist with his joy in being present for Russell. Is there someone whose achievement we could celebrate, especially if they might otherwise have no one there to cheer them on?",
      sourceUrl: "https://en.wikipedia.org/wiki/Up_(2009_film)"
    }
  }],
  ["bbfc-2012-brave", {
    father: fathers.peace,
    parallel: {
      title: "Repairing more than a tapestry", scriptureReference: "Ephesians 6:1-3",
      filmMoment: "Merida repairs the torn tapestry and tearfully apologizes to her mother for the harm she caused.",
      reflection: "Ephesians calls children to honor their parents. Honoring a parent does not mean never having a disagreement, and genuine reconciliation takes humility and listening. The film's spell is fictional, not a model for Christian spiritual life. What might a sincere apology sound like after an argument at home?",
      sourceUrl: "https://en.wikipedia.org/wiki/Brave_(2012_film)"
    }
  }],
  ["bbfc-2014-the-lego-movie", {
    father: fathers.unity,
    parallel: {
      title: "The builders work together", scriptureReference: "1 Corinthians 12:12",
      filmMoment: "Emmet encourages the individual Master Builders to combine their different abilities to confront their common problem.",
      reflection: "St. Paul describes the Church as one body with many members, each needed and valued. Cooperation is more than everybody following one personality. Which different gifts in our family or parish could work together to accomplish a task that none of us could do alone?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/lego-movie/"
    }
  }],
  ["bbfc-2013-monsters-university", {
    father: fathers.peace,
    parallel: {
      title: "The prize that was not earned", scriptureReference: "Romans 12:10",
      filmMoment: "Sulley secretly rigs a contest in Mike's favor, undermining his friend's genuine effort and the team's achievement.",
      reflection: "Romans calls us to honor one another sincerely. Cheating to protect a friend can actually deny that friend's dignity and damage trust. How could Sulley have supported Mike honestly, even if they lost, and how might he begin to repair the damage afterward?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/monsters-university/"
    }
  }],
  ["bbfc-2016-finding-dory", {
    father: fathers.courage,
    parallel: {
      title: "Shells marking the way home", scriptureReference: "Romans 12:12",
      filmMoment: "Dory follows a trail of shells laid by her parents and is finally reunited with them.",
      reflection: "St. Paul joins hope, patience in hardship and steadfast prayer. The shell trail illustrates sustained practical love through a long period of uncertainty. Whom can we continue supporting even if we cannot see immediate results, and what reminder of our care would help them?",
      sourceUrl: "https://www.youtube.com/watch?v=bU2ygNtaNug"
    }
  }],
  ["bbfc-2018-incredibles-2", {
    father: fathers.service,
    parallel: {
      title: "Homework instead of heroics", scriptureReference: "Mark 10:43",
      filmMoment: "While Helen is away on missions, Bob stays home and works through Dash's unfamiliar math homework while caring for the other children.",
      reflection: "Christ teaches His disciples that greatness is found in service. Bob faces an ordinary responsibility that demands effort without public applause. What overlooked household task could each of us take on this week, not because someone will praise us but because it is useful to others?",
      sourceUrl: "https://www.commonsensemedia.org/movie-reviews/incredibles-2"
    }
  }],
  ["review-theirongiant-1999", {
    father: fathers.service,
    parallel: {
      title: "The Giant's choice", scriptureReference: "John 15:13",
      filmMoment: "The Iron Giant chooses to put himself in danger to save the town and its inhabitants.",
      reflection: "John 15 connects love with laying down one's life for friends. The Giant's fictional act can prompt reflection on Christ's self-giving, without equating the two. We need not seek danger to love others: what comfort, time or convenience can we freely give up for someone's good?",
      sourceUrl: "https://www.youtube.com/watch?v=Md_RQzfixSE"
    }
  }],
  ["review-howtotrainyourdragon-2010", {
    father: fathers.mercy,
    parallel: {
      title: "Freeing Toothless", scriptureReference: "Romans 12:18",
      filmMoment: "Hiccup discovers a trapped dragon and decides to release it rather than kill it to prove himself to his village.",
      reflection: "St. Paul calls us to live peaceably with others as far as it depends on us. Hiccup recognizes vulnerability in a creature he has been taught to fear. Where can we choose a peaceful response without abandoning necessary boundaries or ignoring actual danger?",
      sourceUrl: "https://www.youtube.com/watch?v=SemTGQ9TOr4"
    }
  }],
  ["review-rayaandthelastdragon-2021", {
    father: fathers.peace,
    parallel: {
      title: "Inviting rivals to the same table", scriptureReference: "Colossians 3:13",
      filmMoment: "Raya's father prepares a shared meal for competing groups, hoping to replace distrust with reconciliation.",
      reflection: "Colossians calls Christians to forgive as the Lord forgives. A meal can make a place for listening rather than assuming someone is an enemy. The film's magical solution is not a Christian sacrament, and forgiveness need not mean ignoring harm. What first step toward a safe reconciliation could we take?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/raya-and-the-last-dragon-2021/"
    }
  }],
  ["catalog-2017-wonder", {
    father: fathers.mercy,
    parallel: {
      title: "An invitation to sit together", scriptureReference: "1 Samuel 16:7",
      filmMoment: "Summer befriends Auggie at school, choosing to include him rather than following the social attitudes surrounding his facial differences.",
      reflection: "God looks at the heart rather than physical appearance. Summer makes room for a classmate who is often excluded, seeing a person rather than a difference. At school, church or a gathering, who might appreciate an invitation to sit with us?",
      sourceUrl: "https://www.youtube.com/watch?v=Ch1bTXipncA"
    }
  }],
  ["catalog-2006-akeelah-and-the-bee", {
    father: fathers.service,
    parallel: {
      title: "A neighborhood helps a student learn", scriptureReference: "1 Peter 4:10",
      filmMoment: "Akeelah develops her spelling talent with guidance from Dr. Larabee and support from members of her community.",
      reflection: "St. Peter teaches that each person should use their gifts to serve others as a steward of God's grace. Akeelah's success becomes a shared endeavor rather than a solitary achievement. What skill have we received from someone else, and how can we freely pass it on?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/akeelahandthebee/"
    }
  }],
  ["catalog-2016-hiddenfigures", {
    father: fathers.peace,
    parallel: {
      title: "A needless barrier to belonging", scriptureReference: "James 2:1–9",
      filmMoment: "The film depicts Katherine Johnson repeatedly having to travel far from her office because of segregated restroom facilities.",
      reflection: "James condemns favoritism and reminds Christians that status does not determine human worth. This dramatized scene illustrates the injustice of segregation; it should not be mistaken for a precise historical account of Johnson's experience. What unfair practice could we notice and help change instead of tolerating it?",
      sourceUrl: "https://www.rogerebert.com/reviews/hidden-figures-2016"
    }
  }],
  ["review-theprincessbride-1987", {
    father: fathers.mercy,
    parallel: {
      title: "When revenge becomes a life's purpose", scriptureReference: "Romans 12:19",
      filmMoment: "Inigo pursues the nobleman responsible for his father's death, having built much of his life around avenging the loss.",
      reflection: "Romans warns believers against taking vengeance into their own hands. The film presents Inigo's revenge sympathetically, but that does not make it the Christian ideal. How can we seek justice, protect the vulnerable and acknowledge grief without letting hatred become the purpose of our lives?",
      sourceUrl: "https://www.latimes.com/archives/la-xpm-1993-01-07-ol-1122-story.html"
    }
  }],
  // Earlier family readings.
  ['batch1-1998-the-prince-of-egypt', {
    father: fathers.service,
    parallel: {
      title: 'A prayer from the worksite', scriptureReference: 'Exodus 3:7–12',
      filmMoment: 'The enslaved Hebrews sing a plea for deliverance as they labor. Later, Moses encounters God at the burning bush.',
      reflection: 'Listen for the verbs in Exodus. God has seen, heard and known the suffering of His people. Then He sends Moses. Whose need have we been praying about lately? What part of the answer could we offer with our own hands?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/princeofegypt/'
    }
  }],
  ['batch1-1994-the-lion-king', {
    father: fathers.mercy,
    parallel: {
      title: 'After the danger passes', scriptureReference: 'Luke 15:17–24',
      filmMoment: 'After the encounter with the hyenas, Mufasa explains to Simba why seeking danger does not prove courage.',
      reflection: 'The father in Luke runs to meet the son who comes home. Mufasa also wants his son close enough to speak honestly about a dangerous choice. What could a parent say first to help a frightened child tell the whole truth?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/lionking/'
    }
  }],
  ['batch1-2003-finding-nemo', {
    father: fathers.courage,
    parallel: {
      title: 'Into open water', scriptureReference: '1 Corinthians 13:4–7',
      filmMoment: 'When a diver takes Nemo, Marlin swims after his son despite his fear of the open ocean.',
      reflection: 'St. Paul says that love endures. Marlin still fears the ocean as he swims. Think of a time someone stayed beside you through something that scared them too. How could you thank that person today?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/findingnemo/'
    }
  }],
  ['batch1-1995-toy-story', {
    father: fathers.service,
    parallel: {
      title: 'An unlikely rescue team', scriptureReference: 'James 3:16',
      filmMoment: 'Woody enlists the battered toys in Sid’s room to rescue Buzz, his rival for Andy’s affection.',
      reflection: 'St. James warns that envy brings disorder. Woody begins to undo the harm when he uses his ingenuity for the very toy he envies. If someone won a part or a place we wanted, what might we do to help them succeed?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/toy-story-1995/'
    }
  }],
  ['batch1-2010-toy-story-3', {
    father: fathers.unity,
    parallel: {
      title: 'A hand in the dark', scriptureReference: 'John 15:13',
      filmMoment: 'Facing the fire at the dump, the toys reach for one another’s hands.',
      reflection: 'Christ speaks of laying down His life for His friends. The toys have little left to offer beyond their presence. Think of a friend facing something we cannot fix. What would it mean to stay with them this week?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/toystory3/'
    }
  }],
  ['batch1-2019-frozen-ii', {
    father: fathers.grief,
    parallel: {
      title: 'One step in grief', scriptureReference: 'James 1:12',
      filmMoment: 'Grieving and afraid of what it may cost, Anna takes the next step to help Arendelle.',
      reflection: 'St. James speaks of enduring a trial. Anna can make one decision even while the rest of the way is hidden. When someone is grieving, what small task could we quietly take on so they have one less thing to carry?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/frozen-ii-2019/'
    }
  }],
  ['batch1-2021-encanto', {
    father: fathers.service,
    parallel: {
      title: 'The person Antonio chooses', scriptureReference: '1 Corinthians 12:22–26',
      filmMoment: 'Antonio asks Mirabel to walk him to his door. She takes his hand along the path where her own ceremony ended in disappointment.',
      reflection: 'St. Paul calls the members who seem weaker indispensable. Watch whom Antonio wants beside him when he is afraid. What can Mirabel give him that no spectacular gift could replace? Who gives our family that kind of steadiness?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/encanto-2021/'
    }
  }],
  ['batch1-2017-coco', {
    father: fathers.grief,
    parallel: {
      title: 'A song at home', scriptureReference: 'John 11:25–26',
      filmMoment: 'Miguel sits with Mamá Coco and sings “Remember Me” to her.',
      reflection: 'A familiar song can bring a loved one’s memory close. In Bethany, Christ offers Martha a promise that reaches beyond what any family can remember. What does He say about Himself? Whose name could we bring to the Liturgy this week?',
      sourceUrl: 'https://video.disney.com/watch/miguel-sings-remember-me-to-coco-off-the-page-by-disney-pixar-5798cae5a10b43200019f55e'
    }
  }],
  ['batch1-2015-inside-out', {
    father: fathers.grief,
    parallel: {
      title: 'The first blue memory', scriptureReference: 'Psalm 42:11',
      filmMoment: 'On Riley’s first day at her new school, Sadness takes the controls and a blue memory rolls toward the core memories.',
      reflection: 'The psalmist speaks honestly to his downcast soul and still hopes in God. Both can fit in the same prayer. If Riley came home to our kitchen, what could we ask her that would make it safe to say she misses her old home?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/inside-out/'
    }
  }],
  ['batch1-2016-zootopia', {
    father: fathers.peace,
    parallel: {
      title: 'The apology Judy owes', scriptureReference: 'James 2:1–4',
      filmMoment: 'Judy recognizes her own prejudice against predators and apologizes to Nick.',
      reflection: 'St. James asks where we would seat two strangers dressed very differently. Judy has to ask herself a similar question about the trust she gives her friend. What would Nick need to see in Judy’s next decision for her apology to ring true?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/zootopia/'
    }
  }],
  ['batch1-2016-moana', {
    father: fathers.courage,
    parallel: {
      title: 'When the catch disappears', scriptureReference: 'Joshua 1:9',
      filmMoment: 'Fish disappear and coconuts rot on the island. Moana sets out to find Maui with little sailing experience.',
      reflection: 'God gives Joshua a particular task and promises to be with him. Moana’s voyage invites us to ask what gives us courage when others depend on us. Before taking on an unfamiliar responsibility, whose advice and prayers could we seek?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/moana-2016/'
    }
  }],
  ['batch1-2004-the-incredibles', {
    father: fathers.peace,
    parallel: {
      title: 'After a frightening mistake', scriptureReference: '1 Corinthians 12:25–26',
      filmMoment: 'Helen apologizes to Violet for expecting her to master her powers under pressure.',
      reflection: 'St. Paul says that when one member suffers, the whole body suffers with it. Helen can share the weight of a frightening moment by owning what she asked of her daughter. When have we expected someone to do something we never helped them practice?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/incredibles/'
    }
  }],
  ['batch1-2010-tangled', {
    father: fathers.mercy,
    parallel: {
      title: 'Room in the embrace', scriptureReference: '1 Corinthians 13:4–6',
      filmMoment: 'When Rapunzel is reunited with her parents, they welcome Eugene into the family embrace.',
      reflection: 'St. Paul describes a love that does not insist on its own way. The reunion might have been a private moment for three people. What does the invitation tell Eugene? Who might be standing just outside our circle at the next family gathering?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/tangled/'
    }
  }],
  ['batch1-2008-wall-e', {
    father: fathers.service,
    parallel: {
      title: 'A captain learns to garden', scriptureReference: 'Genesis 2:15',
      filmMoment: 'EVE returns with a living plant, and the captain of the Axiom becomes fascinated by farming.',
      reflection: 'Genesis gives the human being a garden to tend and keep. A single green plant needs attention long after the excitement of finding it fades. What small patch of creation could our family care for, and who will remember it next Tuesday?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/walle/'
    }
  }],
  ['batch1-1991-beauty-and-the-beast', {
    father: fathers.mercy,
    parallel: {
      title: 'The freedom to leave', scriptureReference: '1 Corinthians 13:4–7',
      filmMoment: 'The Beast lets Belle go even though he may lose his chance to break the curse.',
      reflection: 'St. Paul gives us a way to recognize love in a difficult moment. Can the other person say no freely? Belle owes the Beast nothing for letting her go. How could we respond kindly when a friend chooses something different from what we hoped?',
      sourceUrl: 'https://www.pluggedin.com/movie-reviews/beautyandthebeast/'
    }
  }]
]);

const entryFor = movie => readings.get(movie.contentEvidenceId) || readings.get(movie.id);
export const hasFamilyReading = movie => !!entryFor(movie);

export function withFamilyReading(movie) {
  const entry = entryFor(movie);
  if (!entry) return movie;
  const result = {...movie};
  if (movie.biblicalParallels === undefined) result.biblicalParallels = [{...entry.parallel}];
  if (movie.patristic === undefined) result.patristic = {...entry.father};
  return result;
}
