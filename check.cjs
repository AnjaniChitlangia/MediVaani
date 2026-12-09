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
const context = {document:{getElementById:get,createElement:node,createElementNS:node,querySelector:()=>null,querySelectorAll:query=>query==='[data-dose]'?[dose]:[]}, location:{hash:''}, window:{scrollTo(){}}, addEventListener(){},localStorage:{getItem:()=>null,setItem(){}}, URL:{createObjectURL:()=> 'blob:preview',revokeObjectURL(){}}, structuredClone};
get('language').value='en-IN';
const script = fs.readFileSync(require('node:path').join(__dirname, 'index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const reportScript = fs.readFileSync(require('node:path').join(__dirname, 'symptom-report.js'), 'utf8');
const consultationScript = fs.readFileSync(require('node:path').join(__dirname, 'consultation.js'), 'utf8');
const summaryScript = fs.readFileSync(require('node:path').join(__dirname, 'consultation-summary.js'), 'utf8');
vm.runInNewContext(reportScript, context);
vm.runInNewContext(consultationScript, context);
vm.runInNewContext(summaryScript, context);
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

const consult = name => get('consult-' + name);
const activeConsultations = () => vm.runInNewContext('profiles[activeProfile].consultation.sessions', context);
const latestSession = () => activeConsultations().at(-1);
const send = (role, text) => {
 get('consult-' + role + '-text').value = text;
 get('consult-' + role + '-form').onsubmit({preventDefault(){}});
};

get('visual-clear').onclick();
regions.children[3].onclick();
cards[6].onclick();
const stomachLink = get('visual-selected').children[0].children[0];
stomachLink.value = 'Abdomen';
stomachLink.onchange();
get('visual-save').onclick();
get('patient-intensity').value = '6';
get('patient-duration').value = 'Two days';
get('patient-discomfort').value = 'Pain';
vm.runInNewContext('consultation.refresh()', context);
assert.deepEqual(consult('report').children.slice(3, 8).map(item => item.children[1].textContent),
 ['Abdomen', '6 / 10', 'Two days', 'Pain', 'Stomach pain (Abdomen)']);
assert.equal(consult('patient-mic').disabled, true);
assert.match(consult('mic-help').textContent, /unavailable/);
consult('patient-language').value = 'hi-IN';
consult('patient-language').onchange();
assert.equal(consult('doctor-language').value, 'en-IN');
consult('doctor-language').value = 'ta-IN';
consult('doctor-language').onchange();
assert.equal(consult('patient-language').value, 'hi-IN');
consult('swap').onclick();
assert.equal(consult('patient-language').value, 'ta-IN');
assert.equal(consult('doctor-language').value, 'hi-IN');
consult('doctor-language').value = 'kn-IN';
consult('doctor-language').onchange();
consult('start').onclick();
assert.equal(latestSession().status, 'active');
assert.equal(latestSession().patientId, 'patient-1');
assert.equal(latestSession().patientReport.symptoms[0].bodyArea, 'Abdomen');
assert.equal(consult('patient-text').focused, true);
consult('patient-phrase').value = 'stomach';
consult('patient-phrase').onchange();
send('patient', consult('patient-text').value);
assert.equal(latestSession().messages[0].original, 'எனக்கு வயிற்று வலி உள்ளது.');
assert.equal(latestSession().messages[0].translation, 'ನನಗೆ ಹೊಟ್ಟೆ ನೋವು ಇದೆ.');
assert.match(latestSession().messages[0].at, /^\d{4}-/);
send('doctor', '<img src=example> Unlisted phrase');
assert.equal(latestSession().messages[1].translationStatus, 'unavailable');
assert.equal(latestSession().messages[1].translation, null);
assert.match(consult('patient-received').children[0].children[1].textContent, /unavailable/);
consult('doctor-listen').onclick();
assert.match(consult('audio-status').textContent, /No suitable local voice/);
context.window.speechSynthesis.getVoices = () => [{lang:'kn-IN', localService:true}];
consult('doctor-listen').onclick();
assert.equal(spoken.lang, 'kn-IN');
assert.equal(spoken.text, 'ನನಗೆ ಹೊಟ್ಟೆ ನೋವು ಇದೆ.');
consult('swap').onclick();
assert.equal(latestSession().messages[0].sourceLanguage, 'ta-IN');
assert.equal(latestSession().messages[0].targetLanguage, 'kn-IN');
consult('clear').onclick();
assert.equal(consult('clear-confirmation').hidden, false);
consult('cancel-clear').onclick();
assert.equal(latestSession().messages.length, 2);
consult('end').onclick();
assert.equal(latestSession().status, 'ended');
assert.ok(latestSession().endedAt);
assert.equal(consult('doctor-send').disabled, true);

consult('sample').onclick();
assert.equal(consult('patient-language').value, 'hi-IN');
assert.equal(consult('doctor-language').value, 'en-IN');
consult('next').onclick();
assert.equal(consult('doctor-received').children[0].children[1].textContent, 'I have stomach pain.');
consult('next').onclick();
assert.equal(consult('patient-received').children[0].children[1].textContent, 'आपको यह दर्द कब से हो रहा है?');
for (let i = 2; i < 10; i++) consult('next').onclick();
assert.equal(consult('session-state').textContent, 'Consultation ended');
assert.equal(consult('timeline').children.length, 10);
consult('exit-sample').onclick();
assert.equal(consult('timeline').children.length, 2);
get('profile-select').value = '1';
get('profile-select').onchange();
assert.equal(activeConsultations().length, 0);
assert.equal(consult('timeline').children.length, 0);
get('profile-select').value = '0';
get('profile-select').onchange();
assert.equal(consult('timeline').children.length, 2);
assert.equal(get('patient-duration').value, 'Two days');
consult('clear').onclick();
consult('confirm-clear').onclick();
assert.equal(latestSession().messages.length, 0);
assert.equal(latestSession().patientReport.painIntensity, '6');
assert.equal(get('visual-saved-areas').textContent, 'Abdomen');
console.log('Passed consultation intake, language, translation, speech, profile isolation, sample, lifecycle and clear checks.');

const summary = name => get('summary-' + name);
const visibleText = element => [
 element?.textContent || '',
 ...(element?.children || []).map(child => typeof child === 'string' ? child : visibleText(child))
].join(' ');
get('visual-clear').onclick();
regions.children[3].onclick();
regions.children[2].onclick();
const rating = get('body-intensity').children[0].children[1];
rating.value = '0';
rating.oninput();
cards[6].onclick();
get('symptom-2').checked = true;
get('assessment').oninput({target:{id:'symptom-2'}});
get('patient-duration').value = 'Three hours';
get('patient-additional').value = 'Fictional patient note';
consult('patient-language').value = 'hi-IN';
consult('patient-language').onchange();
consult('doctor-language').value = 'en-IN';
consult('doctor-language').onchange();
consult('start').onclick();
assert.equal(summary('generate').textContent, 'Preview draft summary');
summary('generate').onclick();
assert.equal(summary('panel').hidden, false);
assert.equal(summary('panel').lang, 'hi-IN');
summary('doctor-view').onclick();
assert.equal(summary('panel').lang, 'en-IN');
const summaryText = () => visibleText(summary('content'));
assert.match(summaryText(), /Draft/);
assert.match(summaryText(), /Abdomen\s+0 \/ 10/);
assert.match(summaryText(), /Chest\s+Not recorded/);
assert.match(summaryText(), /Sneezing/);
assert.match(summaryText(), /Three hours/);
assert.match(summaryText(), /Fictional patient note/);
assert.equal(summary('content').children[2].children[2].children[0].children[0].children[0].attributes.href, '#body-silhouette');
consult('entry-instructions').value = 'Fictional doctor instruction';
consult('entry-instructions').oninput();
consult('entry-followUp').value = 'Fictional follow-up note';
consult('entry-followUp').oninput();
send('patient', 'मेरे पेट में दर्द है।');
send('doctor', 'Unlisted fictional text');
assert.match(summaryText(), /Fictional doctor instruction/);
assert.match(summaryText(), /Fictional follow-up note/);
assert.match(summaryText(), /I have stomach pain/);
summary('language').value = 'ta-IN';
summary('language').onchange();
assert.equal(summary('title').textContent, 'ஆலோசனைச் சுருக்கம்');
assert.match(summaryText(), /எனக்கு வயிற்று வலி உள்ளது/);
assert.match(summaryText(), /Unlisted fictional text/);
assert.match(summaryText(), /மொழிபெயர்ப்பு இல்லை/);
summary('language').value = 'kn-IN';
summary('language').onchange();
assert.equal(summary('title').textContent, 'ಸಮಾಲೋಚನೆಯ ಸಾರಾಂಶ');
summary('doctor-view').onclick();
consult('end').onclick();
assert.equal(summary('generate').textContent, 'Generate Consultation Summary');
assert.match(summaryText(), /Completed/);
const firstSummaryId = latestSession().id;
assert.equal(latestSession().completedSummary.patientReport.regionIntensity.Abdomen, 0);
rating.value = '8';
rating.oninput();
get('patient-duration').value = 'Changed duration';
assert.match(summaryText(), /Three hours/);
assert.doesNotMatch(summaryText(), /Changed duration/);
consult('start').onclick();
summary('generate').onclick();
assert.equal(summary('history-field').hidden, false);
summary('history').value = firstSummaryId;
summary('history').onchange();
summary('doctor-view').onclick();
assert.match(summaryText(), /Three hours/);
assert.match(summaryText(), /Abdomen\s+0 \/ 10/);
get('profile-select').value = '1';
get('profile-select').onchange();
assert.equal(summary('panel').hidden, true);
assert.equal(summary('content').children.length, 0);
assert.equal(summary('generate').disabled, true);
get('profile-select').value = '0';
get('profile-select').onchange();
consult('end').onclick();
console.log('Passed summary draft, structured intake, regional ratings, notes, four languages, snapshots, record history and profile isolation checks.');

async function checkLocalMicrophone(){
 let speechInput;
 let clipboardText;
 class LocalRecognition {
   static async available(options){
     assert.equal(options.processLocally, true);
     assert.equal(options.langs[0], 'en-IN');
     return 'available';
   }
   get processLocally(){return this.local}
   set processLocally(value){this.local = value}
   start(){speechInput = this; this.onstart()}
   stop(){this.onend()}
   abort(){this.onend()}
 }
 context.window.SpeechRecognition = LocalRecognition;
 context.navigator = {clipboard:{async writeText(value){clipboardText = value}}};
 vm.runInNewContext(`initConsultation({
   get:$, patient:() => profiles[activeProfile], defaultLanguage:() => 'en-IN',
   readReport:() => profiles[activeProfile].consultation.sessions[0].patientReport, speak
 })`, context);
 consult('patient-language').value = 'en-IN';
 consult('patient-language').onchange();
 consult('start').onclick();
 await consult('patient-mic').onclick();
 assert.equal(speechInput.processLocally, true);
 assert.equal(consult('patient-mic').attributes['aria-pressed'], 'true');
 assert.match(consult('mic-status').textContent, /Microphone active/);
 speechInput.onresult({resultIndex:0, results:[[{transcript:'draft'}]]});
 assert.equal(consult('patient-text').value, 'draft');
 assert.equal(latestSession().messages.length, 0);
 send('patient', 'still recording');
 assert.equal(latestSession().messages.length, 0);
 await consult('patient-mic').onclick();
 assert.match(consult('mic-status').textContent, /Review or correct/);
 send('patient', 'Corrected fictional message');
 assert.equal(latestSession().messages[0].original, 'Corrected fictional message');
 await consult('timeline').children[0].children.at(-1).children.at(-1).onclick();
 assert.equal(clipboardText, 'Corrected fictional message');
 await consult('patient-mic').onclick();
 speechInput.onerror({error:'not-allowed'});
 speechInput.onend();
 assert.match(consult('mic-status').textContent, /permission denied/);
 console.log('Passed mocked on-device microphone, draft correction, permission denial and copy checks.');
}
checkLocalMicrophone().catch(error => {console.error(error); process.exitCode=1;});
