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
  ['catalog-1996-thehunchbackofnotredame', {
    father: fathers.mercy,
    parallel: {
      title: 'A view from the tower', scriptureReference: 'Luke 18:9–14',
      filmMoment: 'Quasimodo ventures down from the cathedral tower into Paris despite Frollo’s orders.',
      reflection: 'In Christ’s parable, two men enter the temple. Only one sees his need for mercy. When we catch ourselves judging someone by appearance, how could the tax collector’s prayer change our next words?',
      sourceUrl: 'https://d23.com/a-to-z/hunchback-of-notre-dame-the-film/'
    }
  }],
  ['catalog-2008-bolt', {
    father: fathers.peace,
    parallel: {
      title: 'When the cameras stop', scriptureReference: 'Proverbs 27:6',
      filmMoment: 'Bolt sets out from New York to find Penny, still convinced that his television powers are real.',
      reflection: 'A friend who tells Bolt the truth risks disappointing him. Proverbs calls a faithful friend’s wounds trustworthy. How could you correct a friend privately and then stay to help?',
      sourceUrl: 'https://d23.com/a-to-z/bolt-film/'
    }
  }],
  ['catalog-2023-wish', {
    father: fathers.service,
    parallel: {
      title: 'Who holds the wishes?', scriptureReference: 'Micah 6:8',
      filmMoment: 'Asha sets out to give the people of Rosas their wishes back.',
      reflection: 'Micah joins justice to mercy and humility. Sometimes we take over because we think we know what someone needs. Whose opinion could we ask before planning our next act of service?',
      sourceUrl: 'https://d23.com/5-things-to-know-about-disney-animations-wish/'
    }
  }],
  ['catalog-2022-lightyear', {
    father: fathers.unity,
    parallel: {
      title: 'Stranded together', scriptureReference: 'Ecclesiastes 4:9–10',
      filmMoment: 'Buzz and his commander Alisha are stranded with their crew on a hostile planet.',
      reflection: 'Ecclesiastes asks who will help a person who falls alone. Imagine being in charge of the stranded crew. Which task would you find hardest to entrust to someone else, and why?',
      sourceUrl: 'https://d23.com/a-to-z/lightyear-film/'
    }
  }],
  ['catalog-2022-strangeworld', {
    father: fathers.peace,
    parallel: {
      title: 'Room for a younger voice', scriptureReference: 'Ephesians 6:4',
      filmMoment: 'Three generations of the Clade family face the dangers of an unfamiliar world together.',
      reflection: 'St. Paul warns fathers against provoking their children. What would it sound like for a parent to take a child’s fear seriously while still asking the family to do something difficult?',
      sourceUrl: 'https://d23.com/a-to-z/strange-world-film/'
    }
  }],
  ['catalog-1995-pocahontas', {
    father: fathers.mercy,
    parallel: {
      title: 'Asking for a life', scriptureReference: 'Micah 6:8',
      filmMoment: 'In Disney’s telling, Pocahontas begs her father to spare John Smith’s life.',
      reflection: 'Micah places mercy alongside justice. How could someone speak up for a classmate who did wrong while still caring for the person who was hurt?',
      sourceUrl: 'https://d23.com/a-to-z/pocahontas-film/'
    }
  }],
  ['catalog-1989-thelittlemermaid', {
    father: fathers.courage,
    parallel: {
      title: 'The longing beyond the waves', scriptureReference: 'Proverbs 4:23',
      filmMoment: 'Ariel is drawn to the human world and falls in love with Eric despite Triton’s fears.',
      reflection: 'Proverbs asks us to guard the heart. When you want something so much that every warning sounds unfair, who could help you pray and give the decision another day?',
      sourceUrl: 'https://d23.com/a-to-z/little-mermaid-the-film/'
    }
  }],
  ['catalog-2002-treasureplanet', {
    father: fathers.service,
    parallel: {
      title: 'A cabin boy’s teachers', scriptureReference: 'Proverbs 13:20',
      filmMoment: 'Jim Hawkins boards the solar ship Legacy as a young cabin boy on a treasure hunt.',
      reflection: 'Proverbs says that we grow wise by walking with wise people. If Jim watched the crew for one day, how could he tell whom to imitate? What do younger children learn by watching us?',
      sourceUrl: 'https://d23.com/a-to-z/treasure-planet-film/'
    }
  }],
  ['catalog-1967-thejunglebook', {
    father: fathers.mercy,
    parallel: {
      title: 'A place in the pack', scriptureReference: 'James 2:1',
      filmMoment: 'Wolves raise Mowgli as their own, but Shere Khan’s threat makes the jungle unsafe for him.',
      reflection: 'St. James asks how we welcome people who look different. Imagine a new student sitting alone at lunch. What invitation could you offer that would still be there tomorrow?',
      sourceUrl: 'https://d23.com/a-to-z/jungle-book-the-film/'
    }
  }],
  ['catalog-1950-cinderella', {
    father: fathers.service,
    parallel: {
      title: 'The work no one notices', scriptureReference: 'Romans 12:21',
      filmMoment: 'Cinderella’s stepmother and stepsisters make her serve them in her own home.',
      reflection: 'St. Paul asks us to overcome evil with good. Cinderella deserves protection from cruelty. If you saw one sibling getting all the chores, how could you help and ask an adult to make things fair?',
      sourceUrl: 'https://d23.com/a-to-z/cinderella-film/'
    }
  }],
  ['catalog-1937-snowwhiteandthesevendwarfs', {
    father: fathers.mercy,
    parallel: {
      title: 'A refuge in the forest', scriptureReference: '1 Samuel 16:7',
      filmMoment: 'Snow White flees the Queen and takes shelter in the home of the seven dwarfs.',
      reflection: 'God tells Samuel that He sees the heart. What would you learn about the people in this story if you described only how they treat a frightened visitor and left out every detail of appearance?',
      sourceUrl: 'https://d23.com/a-to-z/snow-white-and-the-seven-dwarfs-film/'
    }
  }],
  ['catalog-1959-sleepingbeauty', {
    father: fathers.service,
    parallel: {
      title: 'Love through the waiting', scriptureReference: '1 Corinthians 13:4–7',
      filmMoment: 'Maleficent places Aurora under a curse that threatens her before her sixteenth birthday.',
      reflection: 'St. Paul begins his portrait of love with patience and kindness. Think of a family waiting for difficult news. What small kindness could we repeat each week while they wait?',
      sourceUrl: 'https://d23.com/a-to-z/sleeping-beauty-film/'
    }
  }],
  ['catalog-1951-aliceinwonderland', {
    father: fathers.peace,
    parallel: {
      title: 'Following the rabbit', scriptureReference: 'Proverbs 18:13',
      filmMoment: 'Alice follows the White Rabbit down a hole into a world she struggles to understand.',
      reflection: 'Proverbs warns against answering before hearing. When a story sounds as strange as Alice’s, what question could you ask before deciding that the speaker must be wrong?',
      sourceUrl: 'https://d23.com/a-to-z/alice-in-wonderland-film/'
    }
  }],
  ['catalog-2001-atlantisthelostempire', {
    father: fathers.service,
    parallel: {
      title: 'Who gets to draw the map?', scriptureReference: 'Philippians 2:3–4',
      filmMoment: 'Milo joins a well-funded expedition to locate Atlantis using his skills with maps and languages.',
      reflection: 'St. Paul asks us to attend to the interests of others. Whose interests could disappear from an explorer’s map? What should Milo ask the people who live there before sharing what he finds?',
      sourceUrl: 'https://d23.com/a-to-z/atlantis-the-lost-empire-film/'
    }
  }],
  ['catalog-2007-meettherobinsons', {
    father: fathers.unity,
    parallel: {
      title: 'More than an inventor', scriptureReference: 'Psalm 68:5–6',
      filmMoment: 'Twelve-year-old Lewis has already made a remarkable collection of inventions as he searches for a family.',
      reflection: 'The psalm describes God giving the lonely a home. Imagine that none of Lewis’s inventions worked. How could a family show him that his place at the table was already his?',
      sourceUrl: 'https://d23.com/a-to-z/meet-the-robinsons-film/'
    }
  }],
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
  // Stage 5, Batch 6
  ["catalog-2017-cars3", {
    father: fathers.service,
    parallel: {
      "title": "A turn behind the wheel",
      "scriptureReference": "Philippians 2:3–4",
      "filmMoment": "Lightning remembers that Cruz wanted to race and asks his crew to prepare her to take his place.",
      "reflection": "St. Paul asks us to look after the interests of others. Cruz had been helping Lightning train. When did he start to see her own hopes? Who has helped you prepare for something, and how could you give that person a turn?",
      "sourceUrl": "https://en.wikipedia.org/wiki/Cars_3"
    }
  }],
  ["catalog-2019-toystory4", {
    father: fathers.mercy,
    parallel: {
      "title": "Why Bonnie keeps Forky",
      "scriptureReference": "1 Corinthians 13:4–5",
      "filmMoment": "Bonnie treasures the toy she made, but Forky keeps trying to throw himself away. Woody keeps bringing him back.",
      "reflection": "St. Paul describes the patience of love. Woody gets a lot of practice because the same problem keeps coming back. How does knowing what Forky means to Bonnie change the way Woody responds? What recurring request at home tries our patience?",
      "sourceUrl": "https://en.wikipedia.org/wiki/Toy_Story_4"
    }
  }],
  ["catalog-1998-mulan", {
    father: fathers.courage,
    parallel: {
      "title": "A daughter takes her father’s place",
      "scriptureReference": "John 15:13",
      "filmMoment": "When her father is called to serve in the army, Mulan takes his place at great personal risk.",
      "reflection": "Christ speaks of giving His life for His friends. Mulan sees what the summons could cost her father. Which burdens do the adults in our family usually carry quietly? Name one we could safely share with them today.",
      "sourceUrl": "https://en.wikipedia.org/wiki/Mulan_%281998_film%29"
    }
  }],
  ["catalog-2001-monstersinc", {
    father: fathers.mercy,
    parallel: {
      "title": "A child on the wrong side of the door",
      "scriptureReference": "Matthew 18:5",
      "filmMoment": "Sulley and Mike try to get Boo home safely in a city where monsters are taught to fear human children.",
      "reflection": "Jesus tells His disciples that welcoming a child in His name means welcoming Him. How does the situation change when the monsters ask what frightens Boo? What might a child visiting our church for the first time need from us?",
      "sourceUrl": "https://www.imdb.com/title/tt0198781/plotsummary/"
    }
  }],
  ["catalog-2000-theemperorsnewgroove", {
    father: fathers.service,
    parallel: {
      "title": "The emperor needs a guide",
      "scriptureReference": "Philippians 2:3–4",
      "filmMoment": "Stranded in the jungle as a llama, Kuzco depends on Pacha to find his way home.",
      "reflection": "St. Paul asks us to practice humility. Imagine telling this part of the story from Pacha’s side. What does the journey cost him? When have we assumed that someone else could drop everything to help us, and how could we ask more thoughtfully?",
      "sourceUrl": "https://d23.com/a-to-z/emperors-new-groove-the-film/"
    }
  }],
  ["catalog-1940-pinocchio", {
    father: fathers.courage,
    parallel: {
      "title": "A detour on the way to school",
      "scriptureReference": "Proverbs 1:10",
      "filmMoment": "On his way to school, Pinocchio meets Honest John, who tempts him with the prospect of becoming a performer.",
      "reflection": "Proverbs prepares a young listener to refuse an enticing invitation. What makes the offer sound so good to Pinocchio? Practice a short answer you could give if a persuasive friend urged you to break a promise.",
      "sourceUrl": "https://catalog.afi.com/Film/5131-PINOCCHIO?cxt=ymal"
    }
  }],
  ["catalog-2014-bighero6", {
    father: fathers.peace,
    parallel: {
      "title": "A friend intervenes",
      "scriptureReference": "Romans 12:19–21",
      "filmMoment": "Hiro orders Baymax to kill Callaghan. Honey Lemon puts the healthcare chip back and stops the attack.",
      "reflection": "St. Paul warns against taking revenge. Honey Lemon cares enough about Hiro to oppose him while he is grieving. What could a friend say that takes our pain seriously while helping us step back from a choice that would hurt someone?",
      "sourceUrl": "https://en.wikipedia.org/wiki/Big_Hero_6_%28film%29"
    }
  }],
  ["catalog-2020-onward", {
    father: fathers.grief,
    parallel: {
      "title": "Two brothers missing their father",
      "scriptureReference": "Philippians 2:4",
      "filmMoment": "Ian and Barley discover that their late father left them a magical way to spend a single day with him.",
      "reflection": "The brothers share a loss, yet each has his own hopes for the day. St. Paul asks us to take an interest in what matters to others. In our family, how might we remember someone in prayer and make room for a relative who grieves differently?",
      "sourceUrl": "https://www.pixar.com/onward"
    }
  }],
  ["catalog-2018-ralphbreakstheinternet", {
    father: fathers.unity,
    parallel: {
      "title": "Can a friendship change?",
      "scriptureReference": "1 Corinthians 13:5",
      "filmMoment": "Ralph overhears Vanellope telling Shank that she would like to stay in Slaughter Race.",
      "reflection": "St. Paul says love does not seek its own advantage. What might Ralph fear losing if Vanellope stays? Imagine a friend moving to another school. How could you tell them you will miss them while sharing their excitement?",
      "sourceUrl": "https://en.wikipedia.org/wiki/Ralph_Breaks_the_Internet"
    }
  }],
  ["catalog-2015-thegooddinosaur", {
    father: fathers.courage,
    parallel: {
      "title": "A companion for Arlo",
      "scriptureReference": "Joshua 1:9",
      "filmMoment": "Arlo, who struggles with fear even on the family farm, finds an unexpected friend in a human boy called Spot.",
      "reflection": "God gives Joshua a daunting responsibility and promises His presence. Think about a time you were still scared even with a friend beside you. What did that friend make possible? Whom could you accompany through a difficult first step?",
      "sourceUrl": "https://www.pixar.com/the-good-dinosaur"
    }
  }],
  ["catalog-2003-brotherbear", {
    father: fathers.peace,
    parallel: {
      "title": "Hearing Koda’s side",
      "scriptureReference": "Ephesians 4:31–32",
      "filmMoment": "Listening to Koda describe his mother protecting him from hunters, Kenai realizes that he killed her.",
      "reflection": "St. Paul calls us to put away bitterness and become tenderhearted. What can Kenai finally understand when he hears Koda tell the story? How can we acknowledge the harm we caused without asking the person we hurt to comfort us?",
      "sourceUrl": "https://www.imdb.com/title/tt0328880/plotsummary/"
    }
  }],
  ["catalog-1977-therescuers", {
    father: fathers.service,
    parallel: {
      "title": "A letter from Penny",
      "scriptureReference": "Proverbs 31:8–9",
      "filmMoment": "Penny sends a plea for help in a bottle. The mice who find it bring her message to the Rescue Aid Society.",
      "reflection": "Proverbs calls us to speak up for people who cannot defend themselves. Penny has already found a way to speak. Who will make sure someone listens? If a child told us they felt unsafe, which trusted adult could we reach together?",
      "sourceUrl": "https://catalog.afi.com/Film/55897-THE-RESCUERS?cxt=filmography"
    }
  }],
  ["catalog-1990-therescuersdownunder", {
    father: fathers.mercy,
    parallel: {
      "title": "Cody guards a nest",
      "scriptureReference": "Proverbs 12:10",
      "filmMoment": "Cody tries to protect a rare golden eagle and her eggs from a poacher in the Australian outback.",
      "reflection": "Proverbs connects righteousness with the way a person cares for an animal. What does Cody notice that the poacher ignores? Think of an animal that depends on people near our home. What care does it need every day?",
      "sourceUrl": "https://www.imdb.com/title/tt0100477/plotsummary/"
    }
  }],
  ["catalog-1997-hercules", {
    father: fathers.service,
    parallel: {
      "title": "What Hercules risks for Meg",
      "scriptureReference": "John 15:13",
      "filmMoment": "Hercules enters the underworld and risks his life in the River Styx to rescue Meg.",
      "reflection": "The film draws on Greek mythology. In John’s Gospel, Christ speaks to His friends about the love He will show on the Cross. What does Hercules stand to lose for Meg? What might love cost us on an ordinary day when a friend needs our time?",
      "sourceUrl": "https://en.wikipedia.org/wiki/Hercules_%281997_film%29"
    }
  }],
  ["catalog-1999-tarzan", {
    father: fathers.mercy,
    parallel: {
      "title": "A place in Kala’s family",
      "scriptureReference": "Romans 12:10",
      "filmMoment": "After Tarzan loses his parents, Kala takes the human infant into her gorilla family and raises him.",
      "reflection": "St. Paul asks Christians to show one another the affection of family. A baby needs care long after the first welcome. When someone joins our parish, what could we do on their second or third Sunday to help them feel remembered?",
      "sourceUrl": "https://d23.com/a-to-z/tarzan-film/"
    }
  }],
  // Batch 3 continued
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
  }],
  // Stage 5, Batch 4 — additionally sourced family readings.
  ["film-wild-robot", {
    father: fathers.service,
    parallel: {
      title: "Teaching Brightbill to fly", scriptureReference: "John 15:13",
      filmMoment: "Roz seeks help from other animals to teach her adopted gosling the skills he needs to survive migration.",
      reflection: "Christ calls us to a love that gives itself for others. Roz must devote time, energy and patience to a creature whose needs differ from her own. Who has helped us learn a difficult skill, and whom can we patiently teach this week?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/wild-robot-2024/"
    }
  }],
  ["film-inside-out-2", {
    father: fathers.grief,
    parallel: {
      title: "When Riley cannot calm herself", scriptureReference: "Psalm 42:5",
      filmMoment: "During a hockey game, Riley experiences overwhelming anxiety as the emotion struggles to control her thoughts.",
      reflection: "Psalm 42 gives words to a troubled soul without treating its distress as shameful. Prayer and patient companionship can coexist with seeking appropriate help. What words could we offer someone who feels pressured to prove their worth?",
      sourceUrl: "https://www.cambridge.org/core/journals/the-british-journal-of-psychiatry/article/inside-out-2-the-adolescent-mind-and-the-role-of-anxiety-psychiatry-in-movies/C86942BABBF1D03201F4B3D008EF1DB3"
    }
  }],
  ["film-paddington-peru", {
    father: fathers.service,
    parallel: {
      title: "Making another person's search our own", scriptureReference: "Romans 12:10",
      filmMoment: "When Paddington goes to Peru to find Aunt Lucy, the Brown family accompanies him rather than leaving him to undertake the search alone.",
      reflection: "St. Paul asks Christians to honor one another with familial affection. The Browns make Paddington’s concern their own, even though their journey is inconvenient. Is there a relative we can support with more than a reassuring message?",
      sourceUrl: "https://www.rogerebert.com/reviews/paddington-3-in-peru-film-review-2025"
    }
  }],
  ["film-flow", {
    father: fathers.mercy,
    parallel: {
      title: "Rescue when the boat tips", scriptureReference: "Luke 10:33–37",
      filmMoment: "When a capybara is trapped in a precariously balanced boat, the other animals work together to save it, and the capybara in turn saves the cat.",
      reflection: "The Samaritan refuses to leave a wounded stranger unaided. The animals gradually stop treating survival as their own private concern. Who might we overlook because they are unfamiliar, difficult or different, and what practical help could we offer them?",
      sourceUrl: "https://raisingchildren.net.au/guides/movie-reviews/flow"
    }
  }],
  ["film-the-forge", {
    father: fathers.peace,
    parallel: {
      title: "Turning mentorship into action", scriptureReference: "James 2:17",
      filmMoment: "Joshua offers Isaiah both a job and mentorship, which later develops into shared Bible study, prayer and Christian discipleship.",
      reflection: "James teaches that genuine faith is active, not merely verbal. Isaiah’s developing responsibility offers a conversation about living faith through repentance, service and prayer. In our Orthodox life, how can a spiritual mentor help us translate what we learn into concrete acts of love?",
      sourceUrl: "https://www.commonsensemedia.org/movie-reviews/the-forge"
    }
  }],
  ["batch1-2005-the-chronicles-of-narnia-the-lion-the-witch-and-the-wardrobe", {
    father: fathers.service,
    parallel: {
      title: "Aslan at the Stone Table", scriptureReference: "John 15:13",
      filmMoment: "Aslan accepts humiliation and death at the Stone Table in place of Edmund, whose betrayal has left him in danger.",
      reflection: "The scene deliberately evokes sacrificial love, but Aslan is a fictional image rather than Christ Himself. Read John 15 in the light of the actual Cross and Resurrection. What does the Lord's voluntary self-offering teach us about forgiving someone who has wronged us?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/chroniclesofnarniathelionthewitchandthewardrobe/"
    }
  }],
  ["batch1-2001-the-lord-of-the-rings-the-fellowship-of-the-ring", {
    father: fathers.courage,
    parallel: {
      title: "Galadriel refuses the Ring", scriptureReference: "Mark 8:36",
      filmMoment: "Frodo offers Galadriel the Ring, and she faces the temptation of extraordinary power before refusing to take it.",
      reflection: "Christ asks what profit it is to possess the whole world at the cost of one's soul. Galadriel's refusal illustrates the danger of mastering others for supposedly good ends. What opportunity might we need to refuse because accepting it would compromise our integrity?",
      sourceUrl: "https://tolkiengateway.net/wiki/The_Mirror_of_Galadriel_(scene)"
    }
  }],
  ["batch1-2001-harry-potter-and-the-sorcerer-s-stone", {
    father: fathers.courage,
    parallel: {
      title: "The mirror and the heart", scriptureReference: "Proverbs 3:5–6",
      filmMoment: "Harry returns to a magical mirror that shows him his parents, and Dumbledore warns him against losing himself in what he longs to see.",
      reflection: "Proverbs calls us to trust God rather than our own understanding. Grief deserves tenderness, but even strong desires do not reveal truth. Without endorsing the film's magic as spiritual practice, how might prayer, remembrance and trusted counsel help someone face a longing they cannot fulfill?",
      sourceUrl: "https://www.youtube.com/watch?v=rae6JjpSuLs"
    }
  }],
  ["batch1-2022-puss-in-boots-the-last-wish", {
    father: fathers.courage,
    parallel: {
      title: "Choosing the life already given", scriptureReference: "Psalm 90:12",
      filmMoment: "After discovering he has only one life left, Puss pursues a magical wish but eventually learns to value his relationships and the life he already has.",
      reflection: "Psalm 90 asks God to teach us to number our days wisely. The Christian response to mortality rests in Christ, not a magical escape or fear alone. What can we do today to show gratitude for the time and people entrusted to us?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/puss-in-boots-the-last-wish-2022/"
    }
  }],
  ["batch1-2022-turning-red", {
    father: fathers.peace,
    parallel: {
      title: "The hidden concert plan", scriptureReference: "Ephesians 4:25",
      filmMoment: "After her mother forbids a concert outing, Mei makes plans to attend without her permission and hides parts of her life from her parents.",
      reflection: "St. Paul calls members of Christ's body to speak truthfully to one another. The desire for independence does not excuse deception, and parents also need to listen with patience. How could Mei express a disagreement honestly instead of keeping a secret?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/turning-red-2022/"
    }
  }],
  ["batch1-2021-luca", {
    father: fathers.mercy,
    parallel: {
      title: "Going back for Giulia", scriptureReference: "Luke 10:33–37",
      filmMoment: "During the race, Luca and Alberto turn back to help Giulia after she falls trying to protect them.",
      reflection: "In the Good Samaritan, the neighbor is the one who stops to show mercy. Luca and Alberto must choose between pursuing their own goal and responding to a friend's distress. When have we been tempted to hurry past someone because helping would interrupt our plans?",
      sourceUrl: "https://en.wikipedia.org/wiki/Luca_(2021_film)"
    }
  }],
  ["batch1-2020-soul", {
    father: fathers.service,
    parallel: {
      title: "The value of an ordinary teacher", scriptureReference: "Psalm 139:13–16",
      filmMoment: "Joe learns from a former student, Curly, that his teaching made a lasting difference to the student's decision to pursue music.",
      reflection: "Psalm 139 speaks of God's personal knowledge of each human life, whose worth does not depend on fame or achievement. The film's imagined pre-existence of souls is not Orthodox teaching. What ordinary work or quiet act of kindness might have a significance we cannot yet see?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/soul-2020/"
    }
  }],
  ["batch1-2008-kung-fu-panda", {
    father: fathers.courage,
    parallel: {
      title: "Training the unlikely student", scriptureReference: "1 Timothy 4:8",
      filmMoment: "Shifu finally begins training Po, whose enthusiasm initially far exceeds his skill and physical discipline.",
      reflection: "St. Paul distinguishes bodily exercise from the deeper value of godliness. Po's perseverance can be a starting point for discussing practice, not an endorsement of the story's religious mythology. What small habit of prayer, humility or service could we practice consistently even when progress feels slow?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/kungfupanda/"
    }
  }],
  ["film-ratatouille-2007", {
    father: fathers.peace,
    parallel: {
      title: "Giving the true cook credit", scriptureReference: "Proverbs 12:22",
      filmMoment: "With the restaurant under pressure, Linguini admits to the kitchen staff that Remy is the actual chef, risking their confidence in him.",
      reflection: "Proverbs contrasts truthful conduct with deceit. Linguini's confession costs him the reputation he gained under false pretenses. What does giving honest credit look like in school, at work or at home, especially when we would rather keep the praise?",
      sourceUrl: "https://catalog.afi.com/Catalog/moviedetails/55185"
    }
  }],
  ["film-despicable-me-2010", {
    father: fathers.service,
    parallel: {
      title: "Learning to be a father", scriptureReference: "Philippians 2:4",
      filmMoment: "Gru sends the girls back to the orphanage and later recognizes his mistake, choosing to rescue and care for them rather than use them for his ambitions.",
      reflection: "Philippians calls us to attend to the interests of others. Gru begins to see the girls as persons to love rather than tools for a plan. Where might we be treating someone's needs as an inconvenience, and what would a sincere change of priorities look like?",
      sourceUrl: "https://www.pluggedin.com/movie-reviews/despicableme/"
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
