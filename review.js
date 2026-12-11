const fs=require('fs');const X=require('./exact_data.js');
const tab=(h,l,on)=>`<a href="${h}" style="padding:6px 14px;border-radius:20px;text-decoration:none;background:${on?'#222':'#eee'};color:${on?'#fff':'#222'}">${l}</a>`;
const nav=`<nav style="position:sticky;top:0;z-index:9;background:#faf8f5;border-bottom:1px solid #ddd;padding:10px 0;margin:-18px 0 10px;display:flex;gap:8px;flex-wrap:wrap">${tab('index.html','Reel breakdowns')}${tab('plan.html','The 5×5 plan')}${tab('scripts.html','The 25 scripts')}${tab('dates.html','Date scripts: old vs new')}${tab('review.html','Review: what I’d change',1)}${tab('revised.html','The 5×5, revised')}${tab('idea1.html','Idea 1, ready to film')}${tab('ideas25.html','Ideas 2–5')}</nav>`;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const S=id=>X.S.find(s=>s.id==id);
// kind: fix = drifts from the reference, check = fact to confirm before filming, note = worth knowing
const K={fix:['Drifts from reference','#a33'],check:['Check before filming','#b7791f'],note:['Worth knowing','#555']};
// [scriptId, lineIndex or null, kind, note, suggestion]
const N={
'2A':[
[0,'fix','Ends “which can be applied to any date”, but lines 20–21 then say it “doesn’t just apply to dates, it applies to everything”. The reference says “anything you do” here, so the two lines agree.','…which can be applied to anything you do.'],
[1,'check','Catron’s essay came out in January 2015, and in it she says she tried the questions “last summer”, so the falling in love happened in 2014.','In 2014, a writer named Mandy Len Catron fell in love with a guy she barely knew.'],
[8,'fix','The reference gives the result, then the author’s own words for it (“astonishingly graceful”). Here the paper title is presented as if Aron named it because the talks got personal. The title is real, but that link is made up.','Use a result the paper or Catron actually reports. Your plan tab already notes the “two participants later married” story: if it checks out, that is the result this line wants.'],
[9,'fix','The reference is a question and its answer (“When he asked if…, she said…”). This line drops that frame for a description.','Only use a Q&A if a source has one. If not, keep it, but know this is the loosest line in 2A.'],
[10,'note','“They were just focusing on answering the next question” is a guess at what the strangers were thinking. Aron’s paper doesn’t report it.',''],
[29,'fix','“Aron’s strangers”: Aron is never named earlier in the script (line 3 says “a psychologist”). The reference points back at the person from the story (“the tennis player”).','The same way the strangers in the study went a little deeper every round is the same mechanism we’re using.'],
[33,'fix','Parker’s audio cuts off at “If you like practical tips like these,”. The word “follow” isn’t in the reference, so this ending isn’t proven. Same in every Format A script.','End where the reference ends: “If you like practical tips like these,” and let it loop.']],
'2B':[
[0,'fix','The reference hook is a paradox: he lost all his discipline, then sets up his life “so I don’t need any”. “Had to plan the perfect date… so I don’t need to overthink it” loses that twist.','If I woke up tomorrow and lost all my confidence on dates. / This would be the exact system I would follow to set up the night so I don’t need any.'],
[4,'check','Nolan’s series is real (his caption says “part 4 of my series”). 2B–5B say “part 1–4 of my series about how to live well in your 20s”, but 1B says “episode 5 of The Human Algorithm”. Two different series names across the 25.','Pick the series you’ll actually run and number them in the order you post.'],
[5,'check','[how long] is still a bracket. Nolan says a real number (5 years).','Fill in the true number.'],
[9,'check','Nolan names a real term on screen (“environment design”, with a highlighted book card). “Shared novelty” isn’t the term in Aron et al. (2000). Their title calls it “novel and arousing activities”, and Aron’s theory is called self-expansion.','…using what psychologists call self-expansion. (Or quote the paper’s own words.)'],
[11,'check','The Distillery’s market was renamed the Distillery Winter Village in 2021.','…why don’t we go to the Distillery Winter Village so we have something to look at before we even talk.'],
[20,'fix','Step 4 (plan the ending) and the final step (choose where the night ends) are the same idea. Nolan’s six steps are six different moves.','Keep one ending step. The other slot needs a different move.'],
[29,'check','Skating at Nathan Phillips Square is free public skating as far as I can find, so there’s nothing to book. Nolan’s close is a small thing you can do right now (“go move something in your room today”).','Go pick your spot today and follow for part 2.'],
[null,'note','Visuals: Nolan puts each step on screen as a title card (“Step 1) FIND THE FRICTION”), shows a book card on step 2 and ends with a recap card listing all six steps. Use the same three for 2B.','']],
'2C':[
[4,'note','Katya doesn’t name where the idea comes from (“The original idea is that these places naturally bring people together”). Naming Kahneman adds a beat she doesn’t have. Small, but it changes the rhythm.',''],
[6,'fix','“one of the best things you can know for your dates” reads oddly. The reference says “do”.','…one of the best things you can do for your dates.'],
[7,'fix','“Our brains don’t remember experiences out of nowhere” doesn’t make sense. Remembering never comes out of nowhere. The reference line works because ideas do seem to.','A line that says the brain doesn’t keep the whole night, in your words.'],
[8,'fix','Katya has no study anywhere. This line adds one, and it’s about workouts, not dates. Same thing happens in 1C (2011 study), 3C (2017 study) and 4C (countersignaling).','They keep the best moment and the ending, and a date is full of these small endings.']],
'2D':[
[2,'note','The extra scarf is also step 5 of 2B, and “minus ten” is also in 2B. Posted close together, they’ll feel like the same video.',''],
[7,'fix','Aash’s last item is a “more X than Y” line (“more stories than photos”), and it’s the one on screen as the closer. “One small plan for after, just in case it’s going well” loses that shape.','Make the last item a “more ___ than ___” line.']],
'2E':[
[4,'check','Aron et al. (2000) compared “exciting” activities with “pleasant” ones and measured relationship quality. “Something new… felt closer… nice but familiar” is close but not their words.','In fact, a study found couples who did exciting things together felt better about their relationship than couples who did pleasant ones.'],
[6,'fix','“Your brain remembers new things, not nice things” isn’t in the study. Jun Yuh’s “why” line comes straight from his example (Nolan protects his time).','Use what the study found, not a new claim.'],
[11,'fix','The paradox is about money (“the less you spend, the more she remembers”), and so is the hook (line 0). The study never looked at cost. Jun Yuh’s paradox comes directly from his evidence. Here it doesn’t.','Either find a source that tested cost, or build the paradox on what the study tested: new vs familiar.'],
[14,'fix','Lines 14–16 are still brackets. Jun Yuh’s close works because it sells something real with a real number (his caption: comment “IDEAS” to join over 14,000 people on the waitlist, and the comments are full of “IDEAS”). Same in all five E scripts.','Don’t film the E scripts until you have a real offer and a real number to put here.']],
'1A':[
[4,'check','Beilock, Carr, MacMahon & Starkes (2002) didn’t put golfers under pressure. They compared saying “tone” with focusing on the stroke. Pressure is a different paper (Beilock & Carr, 2001).','She took experienced golfers and got them putting better without giving them a single tip.'],
[33,'fix','Same ending issue as 2A: “follow” isn’t in the reference.','']],
'1B':[
[4,'check','“Episode 5 of The Human Algorithm”, while 2B–5B say “part 1–4 of my series about how to live well in your 20s”.','Pick one series name.']],
'1C':[
[8,'fix','Adds a 2011 study. Katya’s reel has none.','Cut the study and keep the line’s shape.']],
'3A':[
[2,'fix','“The ones we actually asked for” is written as something the newlyweds said. Gino & Flynn (2011) report results, not that quote.','Only use words the paper actually reports.'],
[11,'fix','Lines 10–12 (“brain too busy with a job… too simple to screw up”) only work when the second story is a simple task that keeps the brain busy, like “bounce, hit” or saying “tone”. Here it’s a wrong guess about price, so the line doesn’t fit. Same problem in 4A and 5A.','Use this format only for ideas where the story has that kind of task.'],
[14,'fix','Lines 14–17 (the registry backstory) aren’t in either source.','']],
'3C':[
[8,'fix','Adds a 2017 study. Katya’s reel has none.','']],
'4A':[
[3,'fix','“Figured out the other half of this” breaks the reference beat (“figured out the same thing”).',''],
[11,'fix','Same as 3A: the halo effect isn’t a “too busy with a job” story.',''],
[13,'fix','The reference says “that’s what [person quoted in line 2] meant”. “That’s what Gilovich found too” changes it, and Gilovich isn’t the one quoted in line 2.','']],
'4C':[
[8,'fix','Adds a term (countersignaling) in the slot where Katya has none.','']],
'4E':[
[6,'fix','“In winter you’re judged on your choices, not your body” isn’t in the halo-effect papers.',''],
[11,'fix','“The more you cover up, the better you look” isn’t something the sources found.','']],
'5A':[
[1,'check','The 2003 paper is Van Boven & Gilovich. The line credits Gilovich alone.','In 2003, two Cornell psychologists asked people…'],
[11,'fix','Same as 3A: looking forward to a trip isn’t a “too busy with a job” story, and line 12 (“too simple to screw up, looking forward to it”) doesn’t read clearly.',''],
[13,'fix','“That’s what Gilovich meant”: in line 2 it’s the people in the study who answer, not Gilovich.','And that’s what they meant.']]
};
const ref=(id,i)=>{const s=S(id);return i==null?'':X.T[s.fmt].lines[i]};
let h=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Review: what I’d change</title><style>body{font-family:-apple-system,BlinkMacSystemFont,Inter,Helvetica,Arial,sans-serif;max-width:900px;margin:0 auto;padding:18px;line-height:1.55;color:#1d1d1f;background:#faf8f5}h1,h2,h3{font-family:Georgia,serif}h2{border-top:2px solid #222;padding-top:18px;margin-top:40px}.card{background:#fff;border:1px solid #e5e0d8;border-radius:14px;padding:14px 16px;margin:12px 0}.meta{color:#666;font-size:.92em}.k{display:inline-block;font-size:.75em;font-weight:600;padding:2px 8px;border-radius:10px;color:#fff;margin-right:6px}.line{font-weight:600}.ref{display:block;color:#999;font-size:.85em;font-style:italic;margin-top:2px}.sug{display:block;margin-top:6px;padding:6px 10px;background:#f1f7f2;border-left:3px solid #1a6b3a;border-radius:6px}table{border-collapse:collapse;width:100%;background:#fff;font-size:.92em}td,th{border:1px solid #e5e0d8;padding:6px 8px;text-align:left;vertical-align:top}ul li{margin:6px 0}.jump a{margin-right:10px}</style></head><body>${nav}<h1>Review: what I’d change</h1>
<p class="meta">Every note on this page points at the reference line it moves away from, or at a fact to confirm before you film. Nothing here is a new idea. Each fix either goes back to what the reference reel does, or uses the source’s own words.</p>
<h2>The short version</h2><ul>
<li><b>The new scripts are a big step up.</b> The old date scripts were 12, 12, 11, 8 and 9 lines and only loosely followed the references. The new ones match each reference line for line (34, 32, 12, 9, 17).</li>
<li><b>The risk now is in the extra lines.</b> A few lines put something in that the reference doesn’t have and no source supports: a made-up quote, an added study, a paradox the study never tested, an ending word Parker never says.</li>
<li><b>Format A’s middle only fits some ideas.</b> Lines 10–12 (“brain too busy with a job… too simple to screw up”) work when the second story is a simple task that keeps the brain busy, like “bounce, hit”. That’s true for 1A and mostly 2A. It isn’t for 3A, 4A or 5A.</li>
<li><b>All five Format E scripts can’t be filmed yet.</b> Lines 14–16 are still brackets. Jun Yuh’s close works because the offer and the number are real.</li>
<li><b>The series line needs one name.</b> 1B says “The Human Algorithm”. 2B–5B say “my series about how to live well in your 20s”.</li>
<li><b>Some ideas repeat.</b> The peak-end rule is in 2B, 2C and 5B. The extra scarf and “minus ten” are in both 2B and 2D.</li>
</ul>
<h2>How I reviewed it</h2>
<p>The reels won’t play in my browser: each one loads and stays on its first frame, so I couldn’t watch or listen to them. In their place I used the transcripts on the Reel breakdowns tab, the frame grabs saved with this site, and each reference reel’s own Instagram page, checked on Dec 11, 2026.</p>
<table><tr><th>Format</th><th>Reference</th><th>Likes · comments</th><th>What the post itself shows</th></tr>
<tr><td>A</td><td>Parker Dixon #14</td><td>69.1K · 148 (posted Oct 31)</td><td>On-screen header over the hook. The audio ends mid-sentence: “If you like practical tips like these,”.</td></tr>
<tr><td>B</td><td>Nolan Killeen #27</td><td>99.1K · 407 (Nov 20)</td><td>Caption confirms it’s part 4 of a real series. Each step is a title card, step 2 has a book card, and it ends on a recap card of all six steps.</td></tr>
<tr><td>C</td><td>Katya #29</td><td>49.1K · 143 (Aug 5)</td><td>No study and no named source anywhere in the reel.</td></tr>
<tr><td>D</td><td>Aash Patel #16</td><td>16.1K · 152 (Nov 17)</td><td>Eight items, then “iconic”. The last item is the “more stories than photos” line.</td></tr>
<tr><td>E</td><td>Jun Yuh #15</td><td>25K · 264 (Nov 8)</td><td>Caption: comment “IDEAS” to join over 14,000 people on the waitlist. The comments are mostly “IDEAS”.</td></tr></table>
<p class="jump"><b>Jump to:</b> ${Object.keys(N).map(id=>`<a href="#r${id}">${id}</a>`).join('')}<a href="#plan">Plan tab</a></p>`;
const block=id=>{const s=S(id);let o=`<h3 id="r${id}">${id} · ${esc(s.title)} <span class="meta">(Format ${s.fmt})</span></h3>`;
for(const [i,k,note,sug] of N[id]){o+=`<div class="card"><span class="k" style="background:${K[k][1]}">${K[k][0]}</span>${i==null?'<span class="line">Whole script</span>':`<span class="line">Line ${i}: ${esc(s.lines[i])}</span><span class="ref">ref: ${esc(ref(id,i))}</span>`}<p style="margin:8px 0 0">${esc(note)}</p>${sug?`<span class="sug"><b>Suggested:</b> ${esc(sug)}</span>`:''}</div>`}return o};
h+=`<h2>Date scripts (idea 2)</h2><p class="meta">Line numbers start at 0, the same as the data. The grey line is the reference line it copies.</p>`;
for(const id of ['2A','2B','2C','2D','2E'])h+=block(id);
h+=`<h2>The other four ideas</h2><p class="meta">The same problems show up here. I’ve listed each one once.</p>`;
for(const id of ['1A','1B','1C','3A','3C','4A','4C','4E','5A'])h+=block(id);
h+=`<h3>Lines that check out</h3><ul>
<li>1A: Feynman’s “piddling around with the wobbling plate” quote, and the Nobel at 47.</li>
<li>2A: Aron’s 1997 paper title, “The experimental generation of interpersonal closeness”.</li>
<li>3A: Flynn & Adams (2009), “Money can’t buy love”, which used engagement rings.</li>
<li>4A: under a quarter of the room noticed the Barry Manilow t-shirt (Gilovich et al., 2000).</li>
<li>5A: Nawijn et al. (2010), “Vacationers happier, but most not happier after a holiday”, with about 1,500 people.</li></ul>
<h2 id="plan">The 5×5 plan tab</h2><p>A few parts of the plan tab describe the older scripts and now contradict the new ones:</p><ul>
<li>The “Then:” line under each format describes the old approach (Format A: “one named study → one thing to do → a two-sided ending”, Format C: “2 lived examples → one study → a quotable ending”, Format D: “5–6 items, best one last… what would you add?”). The new scripts copy the references, which do something different.</li>
<li>Format A’s “Proven by” lists “Jun Yuh’s Nolan reel (25k, #15)”. #15 is Jun Yuh’s visibility reel, the Format E reference.</li>
<li>It says “the 31 reels”. The Reel breakdowns tab has 33.</li>
<li>4A’s “Check” is about trench-coat origins, but 4A is now the Barry Manilow t-shirt story.</li>
<li>Like counts are older (Parker 68.8k is now 69.1K, Nolan 95.4k is now 99.1K).</li></ul>
<p class="meta">Made by Ponder for Parth · Dec 2026</p></body></html>`;
fs.writeFileSync('review.html',h);console.log(h.length);
