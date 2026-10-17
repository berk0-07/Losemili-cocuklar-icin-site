(function(g){
/* filtre */
function col(w){return w.replace(/(.)\1+/gu,'$1')}
function nm(s){var L={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s','!':'i','|':'i','€':'e'};
  return String(s).replace(/İ/g,'i').replace(/I/g,'i').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/ß/g,'ss').replace(/[01345 7@$!|€]/g,function(m){return L[m]||m})}
function words(s){return nm(s).split(/[^\p{L}]+/u).filter(Boolean).map(col)}
function comp(s){return col(words(s).join(''))}
var SUB=('siktir sikeyim sikerim sikis sikik orospu orospo orosbu orspu pezevenk yavsak kahpe kahbe kaltak fahise gavat dalyarak dangalak amcik amcuk aminakoy aminakod aminoglu gotveren gotlek '+
 'fuck motherfuck shit bullshit bitch cunt asshole arsehole bastard dickhead whore slut nigger nigga faggot pussy wanker retard hitler blowjob '+
 'jebem jebo jebi jebote jebiga jebac pojebi zajebi kurac kurva kurvo kurcina pickica picku pizda pizdu govno govnar sranje seronja drolja drkadzija majkuti '+
 'јебем јебо јеби јебига курац курва курво курцина пичку пизда пизду говно срање сранје серуња дроља '+
 'блядь бляд блять пидор пидар пидр пидорас ебать заебал заеб уебок уебан ебанат ебанутый ебло долбоеб долбаеб мудак мудила мудень гондон гандон шлюха шалава залупа пиздец пиздабол нахуй нахуи похуй похуи дерьмо говнюк выеб '+
 'blyat blyad pidor pidar pidoras ebanat zaebal zaebis nahuy nahui pizdec pizdabol mudak mudila gandon gondon dolboeb dolbaeb shlyuha shalava suchka '+
 'scheisse arschloch fotze hurensohn wichser schlampe putain connard connasse salope encule cazzo puttana stronzo vaffanculo minchia pendejo cabron '+
 'شرموطة منيوك قحبة ابنالكلب').split(' ').map(comp);
var TOK=('amk aq amq amg mk oc sg sktr siktr skm skrm sk sik sikim pic pust yarak yrrk got ibne pezo gavad '+
 'ass dick cock cum sex porn fk fck fuk fuq fuc wtf stfu gtfo kys mf mofo btch biatch cnt dck azz hoe fag rape nazi twat prick tits '+
 'jebe picka peder '+
 'хуй хуя хуе хуи хер ебу ебись еб ебал ебан сука суки сучка срать жопа бля пох нах '+
 'huy hui xuy xui xyu suka cyka blya ebat ebal eban ebu zhopa '+
 'merde nique puta joder mierda merda troia كس').split(' ').map(comp);
function bad(v){var w=words(v),c=comp(v);return TOK.some(function(t){return w.indexOf(t)>-1||c===t})||SUB.some(function(s){return s&&c.indexOf(s)>-1})}
function plain(s){return String(s).replace(/İ/g,'i').replace(/I/g,'i').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').split(/[^\p{L}]+/u).filter(Boolean)}
var KB='asd sdf dfg fgh ghj hjk jkl qwe zxc xcv cvb vbn bnm qaz wsx edc rfv tgb yhn ujm'.split(' ');
function gib(v){
  var letters=(v.match(/\p{L}/gu)||[]).length,digits=(v.match(/\d/g)||[]).length;
  if(letters<2||digits>letters)return true;
  return plain(v).some(function(w){
    var lat=/^[a-z]+$/.test(w),cyr=/^[\u0400-\u04ff]+$/.test(w);
    if(!lat&&!cyr)return false;
    if(/(.)\1{3,}/u.test(w))return true;
    if(w.length>=6&&new Set(w.split('')).size<=2)return true;
    var V=lat?'aeiou':'аеиоуыэюя',vow=0,run=0,mx=0;
    for(var i=0;i<w.length;i++){if(V.indexOf(w[i])>-1){vow++;run=0}else{run++;if(run>mx)mx=run}}
    if(w.length>=3&&vow===0)return true;
    if(mx>=5)return true;
    if(w.length>=5&&vow/w.length<.2)return true;
    var n=0;KB.forEach(function(k){if(w.indexOf(k)>-1)n++});
    return n>0&&(w.length<=6||n>1);
  });
}
g.NameFilter={bad:bad,gib:gib};
})(typeof window!=='undefined'?window:globalThis);
