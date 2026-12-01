// Scripture references use Catena's NKJV reader. No unlicensed verse text is bundled.
const books = {'Genesis':'gn','Exodus':'ex','Leviticus':'lv','Numbers':'nm','Deuteronomy':'dt','Joshua':'jos','Judges':'jdg','Ruth':'ru','1 Samuel':'1sm','2 Samuel':'2sm','1 Kings':'1kgs','2 Kings':'2kgs','1 Chronicles':'1chr','2 Chronicles':'2chr','Ezra':'ezr','Nehemiah':'neh','Esther':'est','Job':'job','Psalm':'ps','Psalms':'ps','Proverbs':'prv','Ecclesiastes':'eccl','Song of Solomon':'song','Isaiah':'isa','Jeremiah':'jer','Lamentations':'lam','Ezekiel':'ez','Daniel':'dan','Hosea':'hos','Joel':'jl','Amos':'am','Obadiah':'ob','Jonah':'jon','Micah':'mi','Nahum':'nah','Habakkuk':'hab','Zephaniah':'zep','Haggai':'hag','Zechariah':'zec','Malachi':'mal','Matthew':'mt','Mark':'mk','Luke':'lk','John':'jn','Acts':'acts','Romans':'rom','1 Corinthians':'1cor','2 Corinthians':'2cor','Galatians':'gal','Ephesians':'eph','Philippians':'phil','Colossians':'col','1 Thessalonians':'1thes','2 Thessalonians':'2thes','1 Timothy':'1tm','2 Timothy':'2tm','Titus':'tit','Philemon':'phlm','Hebrews':'heb','James':'jas','1 Peter':'1pt','2 Peter':'2pt','1 John':'1jn','2 John':'2jn','3 John':'3jn','Jude':'jude','Revelation':'rev'};
export function scriptureUrl(reference, commentary=false) {
  const match=String(reference||'').trim().match(/^(.+?)\s+(\d+)(?::(\d+))?(?:\s*[-–—].*)?$/);
  if(!match || !books[match[1]]) return 'https://catenabible.com/';
  const [,book,chapter,verse]=match;
  const base='https://catenabible.com/bible/nkjv/'+books[book]+'/'+chapter;
  return verse?base+'/'+verse+'/'+(commentary?'patristics':'related'):base;
}
export function isCatenaUrl(value) {
  return /^https:\/\/catenabible\.com\/(?:com\/|commentary\/|bible\/nkjv\/)/.test(String(value||''));
}
