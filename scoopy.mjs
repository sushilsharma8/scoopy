// Builds scoopy/ (an ice cream shop) from the untouched Jellico mirror in original/.
// Every swap must match exactly as often as stated, so a changed bundle fails loudly instead of half-patching.
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const OUT = "scoopy";
const JS = `${OUT}/assets/index-CwtLBr8Y.js`;
const HTML = `${OUT}/index.html`;

rmSync(OUT, { recursive: true, force: true });
cpSync("original", OUT, { recursive: true });

let js = readFileSync(JS, "utf8");
let html = readFileSync(HTML, "utf8");

function swap(text, from, to, times = 1) {
  const found = text.split(from).length - 1;
  if (found !== times) throw new Error(`expected ${times}× but found ${found}×: ${from.slice(0, 80)}`);
  return text.split(from).join(to);
}
const js_ = (from, to, times) => (js = swap(js, from, to, times));

// Shapes, from the same parts the job tools are made of. Each fits the ±1.3 box the baker samples.
const molds = `cone:{work:\`hop\`,face:[0,.5,.22],parts:[{t:\`ball\`,p:W(0,.46),r:.6},{t:\`rod\`,a:W(0,.12),b:W(0,-1.2),r:.5,r2:.05,k:.1},{t:\`ring\`,p:W(0,.08),r:.5,w:.09,rot:[90,0,0],k:.05}]},\
tub:{work:\`hop\`,face:[0,.46,.2],parts:[{t:\`rod\`,a:W(0,-.2),b:W(0,-.6),r:.66,r2:.52},{t:\`box\`,p:W(0,.62),s:[1,.5,1],e:.02,cut:!0,k:.04},{t:\`box\`,p:W(0,-1.58),s:[1,.5,1],e:.02,cut:!0,k:.06},{t:\`ball\`,p:W(0,.36),r:.6,k:.06},{t:\`rod\`,a:W(.3,.6),b:W(.62,1.02),r:.07,k:.03},{t:\`egg\`,p:W(.66,1.08),s:[.16,.1,.08],k:.02}]},\
gelato:{work:\`rock\`,face:[0,.3,.2],parts:[{t:\`rod\`,a:W(0,-.15),b:W(0,-.55),r:.7,r2:.42},{t:\`box\`,p:W(0,.55),s:[1,.5,1],e:.02,cut:!0,k:.04},{t:\`box\`,p:W(0,-1.2),s:[1,.5,1],e:.02,cut:!0,k:.06},{t:\`egg\`,p:W(0,.3),s:[.74,.5,.6],k:.06},{t:\`box\`,p:W(.52,.92),s:[.13,.26,.04],e:.04,rot:[0,0,-28],k:.03}]},\
sorbet:{work:\`rock\`,face:[0,.38,.2],parts:[{t:\`egg\`,p:W(0,-.18),s:[.86,.32,.62]},{t:\`box\`,p:W(0,.4),s:[1.2,.5,1],e:.02,cut:!0,k:.04},{t:\`ball\`,p:W(0,.36),r:.56,k:.06},{t:\`rod\`,a:W(0,-.4),b:W(0,-.95),r:.09,k:.06},{t:\`disc\`,p:W(0,-1),r:.46,h:.06,e:.05,rot:[90,0,0],k:.04},{t:\`egg\`,p:W(-.38,.86),s:[.2,.1,.08],rot:[0,0,30],k:.02}]},\
softserve:{work:\`rock\`,face:[0,.24,.17],parts:[{t:\`rod\`,a:W(0,-.05),b:W(0,-1.2),r:.42,r2:.05,k:.06},{t:\`egg\`,p:W(0,.18),s:[.62,.3,.62],k:.1},{t:\`egg\`,p:W(0,.52),s:[.46,.26,.46],k:.08},{t:\`egg\`,p:W(0,.8),s:[.3,.2,.3],k:.08},{t:\`rod\`,a:W(0,.9),b:W(.14,1.18),r:.13,r2:.03,k:.08}]},\
sundae:{work:\`hop\`,face:[0,.36,.17],parts:[{t:\`rod\`,a:W(0,-.05),b:W(0,-.62),r:.66,r2:.3},{t:\`box\`,p:W(0,.62),s:[1.2,.5,1],e:.02,cut:!0,k:.04},{t:\`ball\`,p:W(-.32,.3),r:.4,k:.06},{t:\`ball\`,p:W(.32,.3),r:.4,k:.06},{t:\`ball\`,p:W(0,.62),r:.4,k:.06},{t:\`ball\`,p:W(0,1.08),r:.16,k:.03},{t:\`rod\`,a:W(0,-.8),b:W(0,-1.05),r:.09,k:.05},{t:\`disc\`,p:W(0,-1.1),r:.48,h:.06,e:.05,rot:[90,0,0],k:.04}]},\
popsicle:{work:\`hop\`,face:[0,.42,.22],parts:[{t:\`box\`,p:W(0,.3),s:[.56,.86,.26],e:.22},{t:\`rod\`,a:W(0,-.5),b:W(0,-1.22),r:.1,k:.05},{t:\`ball\`,p:W(.58,1.08),r:.3,cut:!0,k:.06}]},\
milkshake:{work:\`pump\`,face:[0,-.1,.2],parts:[{t:\`rod\`,a:W(0,.5),b:W(0,-.95),r:.5,r2:.36},{t:\`box\`,p:W(0,1),s:[1,.5,1],e:.02,cut:!0,k:.04},{t:\`egg\`,p:W(0,.66),s:[.54,.26,.54],k:.06},{t:\`egg\`,p:W(0,.86),s:[.34,.18,.34],k:.06},{t:\`rod\`,a:W(.12,.6),b:W(.48,1.22),r:.07,k:.03}]},\
affogato:{work:\`rock\`,face:[0,.18,.18],parts:[{t:\`rod\`,a:W(0,-.2),b:W(0,-.62),r:.62,r2:.46},{t:\`box\`,p:W(0,.3),s:[1,.5,1],e:.02,cut:!0,k:.04},{t:\`box\`,p:W(0,-1.35),s:[1,.5,1],e:.02,cut:!0,k:.04},{t:\`disc\`,p:W(0,-.9),r:.98,h:.06,e:.05,rot:[90,0,0],k:.04},{t:\`ring\`,p:W(.66,-.5),r:.22,w:.08,k:.03},{t:\`ball\`,p:W(0,.12),r:.5,k:.1}]},\
kulfi:{work:\`rock\`,face:[0,.18,.2],parts:[{t:\`rod\`,a:W(0,-.38),b:W(0,.72),r:.48,r2:.24},{t:\`rod\`,a:W(0,-.4),b:W(0,-1.22),r:.09,k:.05}]},\
mochi:{work:\`pump\`,face:[0,0,.22],parts:[{t:\`egg\`,p:W(0,-.1),s:[.9,.64,.66]},{t:\`egg\`,p:W(.62,-.42,-.3),s:[.42,.32,.36],k:.04},{t:\`disc\`,p:W(0,-.82),r:1.1,h:.05,e:.04,rot:[90,0,0],k:.04}]},\
froyo:{work:\`rock\`,face:[0,-.6,.17],parts:[{t:\`rod\`,a:W(0,-.3),b:W(0,-.85),r:.6,r2:.46},{t:\`box\`,p:W(0,.22),s:[1,.5,1],e:.02,cut:!0,k:.04},{t:\`box\`,p:W(0,-1.6),s:[1,.5,1],e:.02,cut:!0,k:.04},{t:\`egg\`,p:W(0,-.12),s:[.6,.26,.58],k:.06},{t:\`egg\`,p:W(0,.2),s:[.46,.22,.46],k:.06},{t:\`egg\`,p:W(0,.46),s:[.3,.18,.3],k:.06},{t:\`rod\`,a:W(0,.56),b:W(.1,.84),r:.13,r2:.03,k:.06}]},\
sandwich:{work:\`hop\`,face:[0,0,.16],parts:[{t:\`box\`,p:W(0,.46),s:[.98,.17,.44],e:.14},{t:\`box\`,p:W(0,-.46),s:[.98,.17,.44],e:.14,k:.04},{t:\`box\`,p:W(0,0),s:[.9,.32,.4],e:.22,k:.04},...[-.5,0,.5].flatMap(e=>[.46,-.46].map(t=>({t:\`ball\`,p:W(e,t,.44),r:.07,cut:!0,k:.02})))]},\
split:{work:\`rock\`,face:[0,0,.15],parts:[{t:\`egg\`,p:W(0,-.5),s:[1.22,.3,.52]},{t:\`box\`,p:W(0,0),s:[1.4,.42,1],e:.02,cut:!0,k:.04},{t:\`ball\`,p:W(-.6,-.12),r:.36,k:.06},{t:\`ball\`,p:W(0,-.04),r:.42,k:.06},{t:\`ball\`,p:W(.6,-.12),r:.36,k:.06},{t:\`ball\`,p:W(0,.5),r:.14,k:.03}]},\
pint:{work:\`hop\`,face:[0,.12,.22],parts:[{t:\`rod\`,a:W(0,.55),b:W(0,-.85),r:.7,r2:.62},{t:\`box\`,p:W(0,1.15),s:[1,.5,1],e:.02,cut:!0,k:.03},{t:\`box\`,p:W(0,-1.45),s:[1,.5,1],e:.02,cut:!0,k:.03},{t:\`disc\`,p:W(0,.68),r:.78,h:.1,e:.06,rot:[90,0,0],k:.03},{t:\`ring\`,p:W(0,-.15),r:.68,w:.04,rot:[90,0,0],cut:!0,k:.03}]},\
float:{work:\`hop\`,face:[0,.56,.17],parts:[{t:\`box\`,p:W(0,-.38),s:[.56,.72,.5],e:.2},{t:\`ring\`,p:W(.62,-.36),r:.3,w:.1,k:.04},{t:\`ball\`,p:W(0,.5),r:.48,k:.08}]},`;
js_("Fi={ball:{},", `Fi={ball:{},${molds}`);

// Vanilla joins the palette. The other flavours already read as ice cream: cola is chocolate, grape is ube.
js_(",mint:{jelly:`#00b096`", ",vanilla:{jelly:`#e9b44c`,milk:`#ffe3a3`,ink:`#4d3108`,word:`#fffaf0`,clear:[.92,.7,.3],lit:[1,.78,.36]},mint:{jelly:`#00b096`");

const kinds = [
  ["Cone", "cone", "strawberry", "", "sits on a crunchy waffle cone, made for eating on a walk."],
  ["Cup", "tub", "vanilla", "", "comes in a cup with a little spoon, for when you want it tidy."],
  ["Gelato", "gelato", "lime", "", "gets churned slow and dense, the Italian way, and served with a paddle."],
  ["Sorbet", "sorbet", "lemon", "", "is all fruit and no milk, sharp, cold and dairy-free."],
  ["Soft Serve", "softserve", "vanilla", "soft serve", "swirls out of the machine taller than you thought he would."],
  ["Sundae", "sundae", "cola", "", "piles up in a tall glass with hot fudge and a cherry on top."],
  ["Popsicle", "popsicle", "orange", "", "freezes on a stick, ready for the hottest day of the year."],
  ["Milkshake", "milkshake", "strawberry", "", "gets blended so thick that the straw stands up on its own."],
  ["Affogato", "affogato", "cola", "", "drowns in a shot of hot espresso, and is better for it."],
  ["Kulfi", "kulfi", "lime", "", "sets slowly on a stick with cardamom and pistachio, and melts slower still."],
  ["Mochi", "mochi", "grape", "", "hides inside soft rice dough, one chewy bite at a time."],
  ["Froyo", "froyo", "blueberry", "frozen yogurt", "is a little tangy, and takes any topping you like."],
  ["Sandwich", "sandwich", "cola", "ice cream sandwich", "sits between two soft cookies, so you can eat him with your hands."],
  ["Split", "split", "lemon", "banana split", "lies in a long boat with a banana, three scoops and a cherry."],
  ["Pint", "pint", "mint", "", "fills a whole tub for the sofa, with two spoons and no judgement."],
  ["Float", "float", "blueberry", "", "bobs on top of a cold fizzy soda until it all turns creamy."],
];
const roles = kinds
  .map(([word, mold, flavour, say, does]) => `{word:\`${word}\`,mold:\`${mold}\`,flavour:\`${flavour}\`${say ? `,say:\`${say}\`` : ""},does:\`${does}\`}`)
  .join(",");
const rolesAt = js.indexOf("var q=[{word:`Writer`");
const rolesEnd = js.indexOf("}],so=`", rolesAt);
if (rolesAt < 0 || rolesEnd < 0) throw new Error("roles not found");
js = `${js.slice(0, rolesAt)}var q=[${roles}]${js.slice(rolesEnd + 2)}`;

// Everything else that names a job now names a kind of ice cream.
const renamed = {
  Writer: "Gelato", Designer: "Sundae", Researcher: "Sorbet", Coder: "Milkshake", Support: "Cone", Marketer: "Soft Serve",
  Analyst: "Cup", Lawyer: "Affogato", Teacher: "Pint", Sales: "Mochi", HR: "Sandwich", Accountant: "Popsicle",
  Founder: "Float", Painter: "Split", Assistant: "Kulfi", Coach: "Froyo",
};
const left = { Writer: 2, Designer: 2, Researcher: 1, Coder: 2, Support: 2, Marketer: 2, Analyst: 1, Lawyer: 2, Teacher: 2, HR: 1, Accountant: 2, Founder: 1 };
for (const [job, times] of Object.entries(left)) js_(`\`${job}\``, `\`${renamed[job]}\``, times);

// Typed words. These lines go first, and the first mould to claim a word keeps it.
const lexicon = `
cone: cone cones waffle icecream ice cream scoop scoops dessert desserts treat treats strawberry raspberry cherry vanilla chocolate choc cocoa caramel butterscotch coffee mocha brownie fudge peach apricot orange lemon lime honey coconut cheesecake pistachio matcha ube taro grape blueberry bubblegum lavender mango mint peppermint
tub: cup cups tub tubs bowl
gelato: gelato gelatos italian
sorbet: sorbet sorbets sherbet granita
softserve: softserve soft serve swirl whippy twist
sundae: sundae sundaes knickerbocker parfait
popsicle: popsicle popsicles lolly lollies icelolly ice-lolly pop pops stick paleta
milkshake: milkshake milkshakes shake shakes malt smoothie frappe
affogato: affogato espresso
kulfi: kulfi kulfis
mochi: mochi daifuku
froyo: froyo yogurt yoghurt frozen
sandwich: sandwich sandwiches cookie cookies wafer biscuit
split: split banana bananasplit boat
pint: pint pints carton quart
float: float floats soda rootbeer fizzy`;
js_("so=`\npencil:", `so=\`${lexicon}\npencil:`);

// A flavour word paints whatever kind it comes with: "chocolate sundae", "mango kulfi".
const flavourWords = {
  strawberry: "strawberry raspberry cherry rose",
  orange: "mango orange peach apricot passionfruit",
  lemon: "lemon banana honey butterscotch caramel",
  lime: "pistachio lime matcha kiwi",
  blueberry: "blueberry bubblegum",
  grape: "ube grape taro lavender blackcurrant",
  cola: "chocolate choc cocoa coffee mocha espresso fudge brownie cola rootbeer root",
  mint: "mint peppermint",
  vanilla: "vanilla cream coconut cheesecake",
};
const flavourMap = Object.entries(flavourWords).flatMap(([flavour, words]) => words.split(" ").map((w) => [w, flavour]));
js_("function bo(e,t){", `var Sc=new Map(${JSON.stringify(flavourMap)});function bo(e,t){`);
js_("return{word:h,mold:p,flavour:i(", "return{word:h,mold:p,flavour:o.map(e=>Sc.get(e.toLowerCase())).find(Boolean)??i(");

// One hot Saturday.
const day = [
  ["9 am", "Lawyer", "I need something to wake me up.", "He drops a scoop of vanilla into a shot of hot espresso. Sweet, bitter and cold all at once.", "a second wind without a second coffee."],
  ["1 pm", "Accountant", "It’s boiling and I’m still walking.", "He freezes ripe mango on a stick, cold enough to take the edge off the afternoon.", "a sticky chin and a cooler walk."],
  ["5 pm", "Support", "The kids are home and starving.", "He stacks strawberry on a crunchy waffle cone, small enough for small hands.", "quiet for exactly as long as the cone lasts."],
  ["9 pm", "Teacher", "Film night on the sofa.", "He turns into a whole tub of mint chip, with two spoons and no judgement.", "the best part of the film."],
];
const dayAt = js.indexOf("Eo=[{hour:`9 am`");
const dayEnd = js.indexOf("}].map((e,t)=>({...e,stop:`day-", dayAt);
if (dayAt < 0 || dayEnd < 0) throw new Error("day not found");
const beats = day.map(([hour, role, ask, does, gets]) => `{hour:\`${hour}\`,role:Co(\`${renamed[role]}\`),ask:\`${ask}\`,does:\`${does}\`,gets:\`${gets}\``).join("},");
js = `${js.slice(0, dayAt)}Eo=[${beats}${js.slice(dayEnd)}`;

const copy = [
  // the party
  ["Get my bakery online by Friday.", "Ice cream for twelve kids on Saturday."],
  ["Done! Your bakery is open online.", "Done! Twelve happy kids, no melted shoes."],
  ["draws the pages", "piles on the toppings"],
  ["writes the menu", "scoops the gelato"],
  ["builds the site", "shakes the drinks"],
  ["tells the town", "swirls the cones"],
  ["Give him the whole job.", "Tell him about the party."],
  ["Say it in one line, the way you would to a friend.", "Say how many and when, the way you would tell a friend."],
  ["He splits into a team.", "He splits into a sundae bar."],
  ["A designer, a writer, a coder and a marketer come off him, and all work at the same time.", "A sundae, a gelato, a milkshake and a soft serve come off him, so every kid gets a favourite."],
  ["They melt back into one.", "They melt back into one scoop."],
  ["You get one finished job from one agent. There is nobody to chase.", "Every bowl is scraped clean, and there is nothing left to put away."],
  // the toppings
  ["Anything that sends, spends or deletes waits for your yes. Try it with him.", "Nothing goes on your scoop until you say yes. Try it with him."],
  ["He shows his work.", "Real ingredients."],
  ["Every answer says where it came from, so you can check it.", "Fresh milk, ripe fruit and real vanilla, and the label says which."],
  ["He owns up.", "Something for everyone."],
  ["When he isn’t sure, he says so instead of guessing.", "Every day there are dairy-free sorbets and at least one vegan scoop."],
  ["He forgets when you ask.", "Made this morning."],
  ["Tell him to drop something, and it’s gone.", "Whatever is left at closing goes home with the staff, not back in the freezer."],
  ["The newsletter is ready for 214 people. Shall I send it?", "Hot fudge on your sundae?"],
  ["`Yes, send it`,`Sent. I’ll tell you when people write back.`", "`Yes, fudge it`,`Fudged. Grab a spoon, it’s still warm.`"],
  ["`Not yet`,`Okay. It stays here until you say so.`", "`No thanks`,`Okay. Just the scoop, nice and plain.`"],
  ["The flour bill is due on Friday. Shall I pay it?", "Want it in a waffle cone?"],
  ["`Yes, pay it`,`Paid. The receipt is with the others.`", "`Yes, waffle it`,`Done. Still warm from the iron.`"],
  ["`Not yet`,`Okay. I’ll ask you again on Thursday.`", "`Cup is fine`,`Okay. A cup, with a spoon.`"],
  ["I found 1,200 blurry photos. Shall I delete them?", "Rainbow sprinkles on top?"],
  ["`Yes, delete`,`Gone. You can have them back for 30 days.`", "`Yes, sprinkle`,`Sprinkled. Every colour there is.`"],
  ["`Keep them`,`Kept. Every last blurry one.`", "`Keep it plain`,`Plain it is. Nothing on top.`"],
  // questions
  ["Can I use him today?", "Is Scoopy a real shop?"],
  ["No. Jellico is a concept design by ${wo}. There is no app behind this page yet. If you want one, press Get Jellico and say what for.", "Not yet. Scoopy is built on Jellico, a concept design by ${wo}. If you want a scoop anyway, press Order and say what you crave."],
  ["Why is he made of jelly?", "Why does he wobble?"],
  ["Jelly can take any shape and still be the same jelly. You get to know one character, and he changes to suit the work.", "He is soft enough to take any shape and still be the same scoop. You get to know one character, and he changes into whatever you crave."],
  ["Why one agent instead of sixteen?", "Why one scoop instead of sixteen?"],
  ["Sixteen agents are sixteen things to set up, and you have to know which one to ask. With one, you just say what you need.", "Sixteen tubs are sixteen things to choose between. With one scoop, you just say what you crave."],
  ["As many as the job has parts.", "As many as the party has guests."],
  ["Swipe through everybody he can be, or type any job at the top of the page and he turns into it.", "Swipe through every kind he can be, or type any ice cream at the top of the page and he turns into it."],
  // page
  ["`Who he can be`", "`Every kind`", 2],
  ["`What he does`", "`Through the day`", 2],
  ["`How he splits`", "`Parties`", 2],
  ["`Who is the boss`", "`Toppings`"],
  ["Jellico is a concept design, not a real product. The bakery and its numbers are made up.", "Scoopy is a concept design, not a real shop. The flavours and prices are made up."],
  ["Take him home.", "Come get a scoop."],
  ["He’s a concept design for now. Say who you would want him to be, and it goes to the person who made him.", "Tell us what you are craving and it will be ready when you get here."],
  ["`Mine should be `", "`I’d like `"],
  ["Hi! I saw Jellico and I want one.", "Hi! I’d like to order an ice cream."],
  ["\\r\nMine should be ", "\\r\nI’d like "],
  ["`aryanrana762@gmail.com`", "`hello@scoopy.example`"],
  ["`Get Jellico`", "`Order`", 2],
  ["`Jellico`", "`Scoopy`", 4],
  ["Uo={word:`Scoopy`,mold:`ball`", "Uo={word:`Scoopy`,mold:`cone`"],
  ["Pull hard and a piece comes off.", "Pull hard and a scoop comes off."],
  ["What do you want your agent to be?", "What ice cream do you want today?"],
  ["Jellico is one AI agent that turns into whoever you need. For a big job, he splits into a whole team.", "Scoopy is one scoop that turns into whatever you crave. For a party, he splits into a whole sundae bar."],
  ["He changes with your day.", "A different scoop for every hour."],
  ["Say you run a small bakery. This is how one Tuesday with him could go.", "Here is how one hot Saturday with him could go."],
  ["Too big for one?", "Can’t pick one?"],
  ["One agent instead of sixteen.", "One scoop, sixteen ways."],
  ["Everybody he can be", "Every kind he can be"],
  ["Pick somebody", "Pick a kind"],
  ["You stay the boss.", "You pick the toppings."],
];
for (const [from, to, times] of copy) js_(from, to, times);

html = swap(html, "Jellico: one AI agent that turns into whoever you need", "Scoopy: one scoop that turns into whatever you crave");
html = html.replace(/(<meta (?:name|property)="(?:og:)?description" content=")[^"]*"/g, '$1Scoopy is one scoop of ice cream that turns into whatever you crave: a cone, a sundae, a popsicle, a float. For a party, he splits into a whole sundae bar."');

writeFileSync(JS, js);
writeFileSync(HTML, html);
console.log(`built ${OUT}/`);
