// words.js — the dictionary Word Avalanche plays with.
//
// A hand-picked list of common English words, 3 to 8 letters long, written
// for this game. The game only ever accepts words from this list, so every
// guess has a clear yes/no answer. Keep the list alphabetical; isWord does a
// binary search over it.
export const WORDS = (
  'able about above act add ago air also amid ancient and angle angry animal answer any ape apple ' +
  'arc area arm art ash ask ate atom aunt autumn avalanche average avoid awake award aware awful axe ' +
  'baby back bad bag bake ball band bank bar bare bark barn base bash bath battle bay beach beam ' +
  'bean bear beard beast beat beauty bed bee beef beer before begin behind believe bell below belt ' +
  'bench bend best bet better beyond big bill bird birth bit bite black blade blame blank blast ' +
  'blend bless blind block blood blow blue board boat body boil bold bolt bomb bond bone book ' +
  'boost boot born boss both bottle bottom bound bowl box boy brain branch brave bread break ' +
  'breath breeze brick bridge bright bring broad broken brook brother brown brush bubble bucket ' +
  'build bulk bullet bunch burden burn burst bury bus bush busy butter button buy buyer buzz ' +
  'cabin cable cage cake call calm came camp can canal candle cap cape car card care carry cart ' +
  'case cash cast cat catch cattle cause cave cease cell cent center chain chair chalk chance ' +
  'change chaos chap charge charm chart chase cheap check cheek cheer cheese chef chest chicken ' +
  'chief child chill chip choice choose chop church circle citizen city civil claim class clean ' +
  'clear clerk clever click cliff climb clock close cloth cloud club clue coach coast coat code ' +
  'coffee coin cold collect college colony color comb come comfort comic common company compare ' +
  'compass complete cook cool cope copy core corn corner correct cost cotton couch cough could ' +
  'count county couple course court cousin cover crack craft crash crazy cream create credit ' +
  'crew cricket crime crisis crisp crop cross crowd crown cruel crush cry crystal cup cure ' +
  'curious current curtain curve custom cut cute cycle ' +
  'dad daily dairy damage dance danger dare dark data date dawn day dead deal dear death debate ' +
  'debt decade decide deck deep deer defeat defend degree delay deliver demand demo dense dent ' +
  'deny depart depend deposit depth deputy derive desert design desk despite detail detect ' +
  'develop device devote diagram dial diamond diary dice did die diet differ difficult dig ' +
  'digital dinner direct dirt dirty disagree discover discuss disease dish dismiss display ' +
  'distance distant distinct dive divide dizzy do doctor dog doll domain door dose dot double ' +
  'doubt down dozen drag drain drama draw dream dress drift drink drive drop drum dry duck due ' +
  'dull dump dust duty ' +
  'each eager eagle ear early earn earth ease east easy eat echo edge edit effect effort egg ' +
  'eight either elbow elder elect elegant element elephant else email embark emerge emotion ' +
  'empire employ empty enable end enemy energy engage engine enjoy enough enter entire entry ' +
  'equal error escape essay essential estate estimate even evening event every evidence evil ' +
  'exact exam example exceed except exchange excite excuse exercise exist exit expand expect ' +
  'expense expert explain explode export expose express extend extra eye ' +
  'face fact fade fail fair faith fall false fame family famous fan fancy far farm fashion fast ' +
  'fat fate father fault favor fear feast feather feature feed feel fellow fence fever few field ' +
  'fierce fifteen fifth fifty fight figure file fill film final finance find fine finger finish ' +
  'fire firm first fish fit fitness fix flag flame flash flat flavor flee fleet flesh flight ' +
  'float flood floor flour flow flower fluent fluid fly focus fog fold folk follow food fool ' +
  'foot for force forest forget fork form fortune forty forward found four fox frame free freeze ' +
  'fresh friend frog from front frost fruit fuel full fun fund funny fur future ' +
  'gain galaxy gallery game gap garden gas gate gather gave gaze gear gem gender general gentle ' +
  'genuine gesture get ghost giant gift girl give glad glass glide global glory glove glow glue ' +
  'go goal goat god gold golf good goose got govern grab grace grade grain grand grant grape ' +
  'graph grasp grass grateful grave gray great green greet grey grid grief grin grip grocery ' +
  'ground group grow growth guard guess guest guide guilt guitar gun guy ' +
  'habit hair half hall hand handle hang happen happy hard harm harvest hat hate have hawk head ' +
  'heal health hear heart heat heavy hedge heel height hello help hen her here hero hidden high ' +
  'hill hint hire his history hit hobby hold hole holiday hollow holy home honest honor hope ' +
  'horizon horn horse hospital host hotel hour house how huge human humor hundred hunt hurry ' +
  'hurt husband ' +
  'ice idea ideal identify idle ignore ill image imagine impact imply import improve inch income ' +
  'indeed index indoor infant info injury inner input insect inside insist inspire install ' +
  'instead instrument interest into invent invest invite iron island issue it item ' +
  'jacket jail jam jar jaw jazz jeans jet jewel job join joint joke journal journey joy judge ' +
  'juice jump jungle junior just ' +
  'keen keep key kick kid kind king kiss kitchen knee knew knife knock know known ' +
  'lab label labor lack ladder lady lake lamp land lane language lap large last late laugh law ' +
  'lawn layer lazy lead leaf league lean learn least leather leave lecture left leg legal lemon ' +
  'lend length lens less lesson let letter level liar liberty library license lid lie life lift ' +
  'light like likely limb limit line link lion lip liquid list listen little live load loan ' +
  'local lock log lone long look loose lord lose loss lost lot loud love low luck lump lunch ' +
  'lung ' +
  'machine mad made magic mail main major make male mall man manage manner many map march ' +
  'margin mark market marry mask mass master match mate math matter may mayor meal mean meat ' +
  'media medical meet melon melt member memory mental mention menu mercy mere mess metal meter ' +
  'method middle might mild mile milk mill mind mine minor mint minute mirror miss mistake mix ' +
  'mode model modern modest mom moment money monkey month mood moon moral more morning most ' +
  'mother motion motor mount mouse mouth move movie much mud muscle museum music must mutual ' +
  'my myth ' +
  'nail name narrow nation native nature near neat neck need needle neighbor neither nerve nest ' +
  'net never new news next nice night nine no noble nod noise none noon nor north nose note ' +
  'nothing notice notion novel now number nurse nut ' +
  'oak object ocean odd off offer office often oil old olympic on once one onion only open ' +
  'opera opinion oppose option orange orbit order organ origin other ought our out outer oven ' +
  'over owe own owner ' +
  'pace pack page pain paint pair palace pale palm pan panel panic paper parade parent park part ' +
  'party pass past path patient pattern pause pay peace peach peak peanut pen pencil people ' +
  'pepper per perfect perform perhaps period permanent permit person pet phase phone photo ' +
  'phrase piano pick picture piece pig pile pilot pin pink pipe pitch pity place plain plan ' +
  'plane planet plant plastic plate play plaza please plenty plot plus pocket poem poet point ' +
  'pole police policy polish polite pool poor pop popular port pose position posses post pot ' +
  'potato pound pour powder power praise pray precise predict prefer prepare present press ' +
  'pressure pretty prevent price pride priest prime prince print prior prison private prize ' +
  'probably problem process produce profile profit program project promise prompt proof proper ' +
  'protect proud prove provide public pull pulse pump punch pupil purchase pure purple purpose ' +
  'push put ' +
  'quality queen question quick quiet quit quite ' +
  'race radio rail rain raise rally ram random range rank rapid rare rate rather raw reach react ' +
  'read ready real reason rebel recall receive recent recipe record red reduce refer reflect ' +
  'reform refuse regard region regret regular relate relax release relief rely remain remember ' +
  'remind remote remove rent repair repeat replace reply report represent request rescue ' +
  'research reserve resident resist resolve resort resource respect respond rest result retain ' +
  'retire return reveal review reward rice rich ride right ring rise risk river road roar ' +
  'rock rocket role roll roof room root rope rose rough round route royal rub rude rug rule run ' +
  'rural rush rust ' +
  'sad safe sail salad sale salt same sand sat save say scale scan scare scene scheme school ' +
  'science score scout scrap screen screw sea seal search season seat second secret section ' +
  'secure see seed seek seem select sell send senior sense sent sentence separate series ' +
  'serious serve session set settle seven several shade shadow shake shall shame shape share ' +
  'sharp she sheep sheet shelf shell shield shift shine ship shirt shock shoe shoot shop shore ' +
  'short shot should shout show shower shut shy sick side sigh sight sign signal silent silk ' +
  'silly silver similar simple since sing single sink sir sister sit site six size skill skin ' +
  'skirt sky sleep slice slide slight slim slip slope slow small smart smell smile smoke smooth ' +
  'snack snake snap snow so soap soccer social sock soda soft soil solar soldier solid solve ' +
  'some son song soon sorry sort soul sound soup source south space spare speak special speed ' +
  'spell spend sphere spill spin spirit split spoke sport spot spray spread spring square ' +
  'stable staff stage stair stand star start state station stay steady steak steal steam steel ' +
  'steep stem step stick still sting stir stock stomach stone stood stop store storm story ' +
  'stove straight strange strap straw stream street stress stretch strict strike string strip ' +
  'stroke strong struggle student studio study stuff stupid style subject submit success such ' +
  'sudden suffer sugar suggest suit summer sun super supply support suppose sure surface ' +
  'surprise surround survey survive suspect swallow swan swap swear sweat sweet swim swing ' +
  'switch symbol system ' +
  'table tack tail take tale talk tall tank tape target task taste tax tea teach team tear ' +
  'technical tell tend tennis tent term test text than thank that the their them then theory ' +
  'there these they thick thin thing think third this those though thought thousand threat ' +
  'three throat through throw thumb thunder thus ticket tide tie tiger tight tile till time tin ' +
  'tiny tip tire title to toast today toe together toilet token told tomato tomorrow ton tone ' +
  'tongue tonight too tool tooth top topic total touch tough tour toward towel tower town toy ' +
  'trace track trade trail train trait travel treat tree trend trial tribe trick trip troop ' +
  'trouble truck true trust truth try tube tune turn twice twin two type ' +
  'ugly ultimate unable uncle under unfair uniform union unique unit united universe unknown ' +
  'unless until up upon upper upset urban urge us use used useful usual ' +
  'vacation vague valid valley value van various vast vegetable vehicle vendor venture verb ' +
  'very vessel veteran via victim victory view village vine violent virtual virus visible ' +
  'vision visit visual vital voice volume vote ' +
  'wage wait wake walk wall want war warm warn wash waste watch water wave way weak wealth ' +
  'weapon wear weather web week weigh weight welcome well west wet what wheel when where which ' +
  'while whisper white who whole whose why wide wife wild will win wind window wine wing ' +
  'winner winter wipe wire wisdom wise wish with within without witness wolf woman wonder wood ' +
  'wool word work world worry worth would wound wrap write wrong ' +
  'yard year yell yellow yes yet yield you young your youth ' +
  'zero zone zoo'
).split(' ');

/** True when `word` (any case) is a playable word in the dictionary. */
export function isWord(word) {
  const w = word.toLowerCase();
  if (w.length < 3 || w.length > 8) return false;
  let lo = 0;
  let hi = WORDS.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (WORDS[mid] === w) return true;
    if (WORDS[mid] < w) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}

/** A random letter, weighted toward the letters common words actually use. */
export function randomLetter(rand) {
  const bag = 'ETAOINSHRDLUETAOINSHRDLUCMFWYPVBGKQJXZ';
  return bag[Math.floor(rand() * bag.length)];
}
