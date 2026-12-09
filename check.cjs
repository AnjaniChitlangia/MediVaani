const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const nodes = new Map();
const node = () => ({
 focus(){this.focused=true}, children:[], dataset:{}, style:{}, attributes:{}, value:'', classList:{toggle(){}},
 get lastElementChild(){return this.children.at(-1)},
 setAttribute(name, value){this.attributes[name]=value},
 toggleAttribute(name, enabled){
   if (enabled) this.attributes[name]='';
   else delete this.attributes[name];
 },
 append(...items){this.children.push(...items)},
 replaceChildren(...items){this.children=items}
});
const get = key => {
 if (!nodes.has(key)) nodes.set(key,node());
 return nodes.get(key);
};
const dose = node();
dose.dataset.dose='Missed';
const context = {document:{getElementById:get,createElement:node,querySelector:()=>null,querySelectorAll:query=>query==='[data-dose]'?[dose]:[]}, location:{hash:''}, window:{scrollTo(){}}, addEventListener(){},localStorage:{getItem:()=>null,setItem(){}}, URL:{createObjectURL:()=> 'blob:preview',revokeObjectURL(){}}};
get('language').value='en-IN';
const script = fs.readFileSync(require('node:path').join(__dirname, 'index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const reportScript = fs.readFileSync(require('node:path').join(__dirname, 'symptom-report.js'), 'utf8');
vm.runInNewContext(reportScript, context);
vm.runInNewContext(script,context);
get('recent');
get('rx').files=[{type:'image/png',name:'sample.png'}];
get('rx').onchange();
assert.equal(get('preview').children[0].src,'blob:preview');
get('clear-file').onclick();
assert.equal(get('preview').children.length,0);
get('language').value='ta-IN';
get('language').onchange();
assert.equal(get('plan-text').lang,'ta-IN');
dose.onclick();
assert.match(get('alert').textContent,/dose was marked missed/);
get('train').onclick();
assert.match(get('train-status').textContent,/14 fictional cases/);
get('symptom-1').checked=true;
get('symptom-2').checked=true;
get('assessment').onsubmit({preventDefault(){}});
assert.match(get('result').textContent,/Enter age/);
get('patient-age').valueAsNumber=35;
get('patient-sex').value='Prefer not to say';
get('assessment').onsubmit({preventDefault(){}});
assert.match(get('result').children.at(-1).textContent,/Cold-like/);
assert.match(get('result').innerHTML,/Monitor symptoms/);
get('bp').checked=true;
get('assessment').onsubmit({preventDefault(){}});
assert.match(get('result').innerHTML,/before starting any cold or flu medicine/);
get('diabetes').checked=true;
get('assessment').onsubmit({preventDefault(){}});
assert.match(get('result').innerHTML,/Contact a clinician promptly/);
get('diabetes').checked=false;
get('patient-age').valueAsNumber=70;
get('assessment').onsubmit({preventDefault(){}});
assert.match(get('result').innerHTML,/Contact a clinician promptly/);
get('patient-sex').value='';
get('red').checked=true;
get('assessment').onsubmit({preventDefault(){}});
assert.match(get('result').innerHTML,/emergency medical help now/);
console.log('Passed upload, language, dashboard, training and emergency-path checks.');


get('patient-age').value='70';
get('patient-sex').value='Prefer not to say';
get('bp').checked=true;
get('profile-name').value='Family member';
get('profile-add').onclick();
assert.equal(get('profile-select').value,'1');
assert.equal(get('patient-age').value,'');
assert.equal(get('bp').checked,false);
assert.equal(get('red').checked,false);
assert.equal(get('result').hidden,true);
get('patient-age').value='21';
get('patient-sex').value='Female';
get('diabetes').checked=true;
get('profile-select').value='0';
get('profile-select').onchange();
assert.equal(get('patient-age').value,'70');
assert.equal(get('patient-sex').value,'Prefer not to say');
assert.equal(get('bp').checked,true);
assert.equal(get('diabetes').checked,false);
get('profile-select').value='1';
get('profile-select').onchange();
assert.equal(get('patient-age').value,'21');
assert.equal(get('diabetes').checked,true);
console.log('Passed multiple-profile checks.');

const markers = get('body-markers');
const regions = get('body-regions');
const selectedAreas = get('body-selection');
assert.equal(markers.children.length, 6);
assert.equal(regions.children.length, 6);
markers.children[0].onclick();
assert.equal(regions.children[0].attributes['aria-pressed'], 'true');
regions.children[2].onclick();
assert.equal(markers.children[2].attributes['aria-pressed'], 'true');
assert.match(selectedAreas.textContent, /Head, Chest/);
get('body-back').onclick();
assert.equal(get('body-back').attributes['aria-pressed'], 'true');
assert.equal(markers.children[2].attributes['aria-label'], 'Upper back');
markers.children[2].onclick();
assert.match(selectedAreas.textContent, /Head, Chest, Upper back/);
get('body-front').onclick();
assert.equal(markers.children[0].attributes['aria-pressed'], 'true');
regions.children[0].onclick();
assert.equal(markers.children[0].attributes['aria-pressed'], 'false');
get('body-clear').onclick();
assert.equal(selectedAreas.textContent, 'No areas selected.');
assert.equal(get('body-clear').disabled, true);
get('body-back').onclick();
regions.children[2].onclick();
get('profile-select').value='0';
get('profile-select').onchange();
assert.equal(selectedAreas.textContent, 'No areas selected.');
assert.equal(get('body-front').attributes['aria-pressed'], 'true');
console.log('Passed body map selection, view switching, clear and profile reset checks.');

const cards = get('visual-cards').children;
const count = get('visual-count');
get('visual-clear').onclick();
get('language').value = 'en-IN';
get('language').onchange();
assert.equal(cards.length, 16);
assert.ok(cards.every(card => card.type === 'button' && card.lastElementChild.textContent));
cards[6].onclick(); // Stomach pain is report-only.
cards[2].onclick(); // Cough shares the current questionnaire checkbox.
assert.equal(count.textContent, '2');
assert.equal(get('symptom-0').checked, true);
assert.equal(get('symptom-1').checked, false);
assert.equal(cards[6].attributes['aria-pressed'], 'true');
get('symptom-3').checked = true;
get('assessment').oninput({target:{id:'symptom-3'}});
assert.equal(cards[0].attributes['aria-pressed'], 'true');
cards[0].onclick();
assert.equal(get('symptom-3').checked, false);
assert.equal(count.textContent, '2');

get('visual-search').value = 'stomach';
get('visual-search').oninput();
assert.deepEqual(cards.filter(card => !card.hidden).map(card => card.lastElementChild.textContent), ['Stomach pain']);
get('visual-search').value = 'no matching symptom';
get('visual-search').oninput();
assert.equal(get('visual-empty').hidden, false);
assert.equal(count.textContent, '2');
get('visual-search').value = '';
get('visual-search').oninput();

regions.children[3].onclick();
assert.equal(get('visual-areas').textContent, 'Abdomen');
const link = get('visual-selected').children[1].children[0];
link.value = 'Abdomen';
link.onchange();
get('visual-save').onclick();
assert.equal(get('visual-saved').hidden, false);
assert.equal(get('visual-saved-list').children[1].textContent, 'Stomach pain — Abdomen');
regions.children[3].onclick();
assert.equal(get('visual-areas').textContent, 'None selected');
assert.equal(get('visual-saved-areas').textContent, 'Abdomen');

get('visual-language').value = 'hi-IN';
get('visual-language').onchange();
assert.equal(get('language').value, 'hi-IN');
assert.equal(get('plan-text').lang, 'hi-IN');
assert.equal(cards[6].lastElementChild.textContent, 'पेट दर्द');
get('visual-search').value = 'पेट';
get('visual-search').oninput();
assert.equal(cards.filter(card => !card.hidden).length, 1);
get('visual-audio').onclick();
assert.match(get('visual-audio-status').textContent, /ऑडियो उपलब्ध नहीं है/);
let spoken;
context.SpeechSynthesisUtterance = function (text){this.text = text;};
context.window.speechSynthesis = {
 getVoices:() => [{lang:'hi-IN'}],
 cancel(){},
 speak(utterance){spoken = utterance; utterance.onstart();}
};
get('visual-audio').onclick();
assert.equal(spoken.lang, 'hi-IN');
assert.equal(spoken.text, 'खाँसी, पेट दर्द');
spoken.onend();
assert.equal(get('visual-audio-status').textContent, 'ऑडियो समाप्त।');
for (const [language, fever] of [['ta-IN','காய்ச்சல்'], ['kn-IN','ಜ್ವರ'], ['en-IN','Fever']]){
 get('language').value = language;
 get('language').onchange();
 assert.equal(get('visual-language').value, language);
 assert.equal(cards[0].lastElementChild.textContent, fever);
}

get('profile-select').value = '1';
get('profile-select').onchange();
assert.equal(count.textContent, '0');
assert.equal(get('symptom-0').checked, false);
assert.equal(get('visual-saved').hidden, true);
get('profile-select').value = '0';
get('profile-select').onchange();
assert.equal(count.textContent, '2');
assert.equal(get('visual-saved-list').children[1].textContent, 'Stomach pain — Abdomen');
assert.equal(get('visual-areas').textContent, 'None selected');
get('symptom-2').checked = true;
get('visual-clear').onclick();
assert.equal(count.textContent, '0');
assert.equal(get('symptom-0').checked, false);
assert.equal(get('symptom-2').checked, true);
assert.equal(get('visual-saved').hidden, true);
assert.equal(get('visual-search').focused, true);

cards[10].onclick(); // Breathing difficulty is reported without changing emergency inputs.
assert.equal(get('red').checked, false);
get('red').checked = true;
get('assessment').onsubmit({preventDefault(){}});
assert.match(get('result').innerHTML, /tel:112/);
console.log('Passed visual symptom selection, filtering, language, audio, body links, profile, save, reset and emergency checks.');
