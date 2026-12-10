const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const nodes = new Map();
const node = () => ({
 focus(){this.focused=true}, children:[], dataset:{}, style:{}, attributes:{}, value:'', classList:{toggle(){}},
 showModal(){this.open=true},
 close(){this.open=false; this.onclose?.()},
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
const dashboardScript = fs.readFileSync(require('node:path').join(__dirname, 'doctor-dashboard.js'), 'utf8');
const prescriptionScript = fs.readFileSync(require('node:path').join(__dirname, 'prescription-scanner.js'), 'utf8');
const medicationScript = fs.readFileSync(require('node:path').join(__dirname, 'medication-reminders.js'), 'utf8');
const phrasebookScript = fs.readFileSync(require('node:path').join(__dirname, 'emergency-phrasebook.js'), 'utf8');
const html = fs.readFileSync(require('node:path').join(__dirname, 'index.html'), 'utf8');
for (const [, key] of medicationScript.matchAll(/ui\('([^']+)'\)/g)){
 assert.ok(html.includes('id="medication-' + key + '"'), 'Missing medication control: ' + key);
}
for (const [, key] of phrasebookScript.matchAll(/ui\('([^']+)'\)/g)){
 assert.ok(html.includes('id="phrasebook-' + key + '"'), 'Missing phrasebook control: ' + key);
}
vm.runInNewContext(reportScript, context);
vm.runInNewContext(consultationScript, context);
vm.runInNewContext(summaryScript, context);
vm.runInNewContext(dashboardScript, context);
vm.runInNewContext(prescriptionScript, context);
vm.runInNewContext(medicationScript, context);
vm.runInNewContext(phrasebookScript, context);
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
assert.match(get('result').innerHTML, /dial 112 directly from your phone in India/);
assert.match(get('result').innerHTML, /href="#emergency"/);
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

const dash = key => get('dashboard-' + key);
const navigate = hash => {
 context.location.hash = '#' + hash;
 vm.runInNewContext('showPage()', context);
};
context.document.querySelector = selector => {
 const name = selector.match(/\[data-page\]\[id="([a-z]+)"\]/)?.[1];
 return name ? {id:name} : null;
};
navigate('hospital');
assert.equal(dash('total').textContent, '2');
assert.equal(dash('ended').textContent, String(activeConsultations().filter(record => record.status === 'ended').length));
assert.equal(dash('doses').textContent, '1');
assert.match(dash('adherence').textContent, /0%.*1 missed/);
assert.match(get('alert').textContent, /dose was marked missed/);
vm.runInNewContext("log.push({status:'Taken',time:1234}); dashboard.refresh()", context);
assert.equal(dash('legacy').hidden, false);
assert.equal(dash('doses').textContent, '1');
assert.match(visibleText(dash('legacy-list')), /Taken/);
dash('seed').onclick();
dash('seed').onclick();
assert.equal(dash('total').textContent, '5');
dash('search').value = 'asha';
dash('search').oninput();
assert.equal(dash('patient-count').textContent, '1 matching patient');
dash('language').value = 'ta-IN';
dash('language').onchange();
assert.match(visibleText(dash('patient-list')), /No patients match/);
dash('language').value = 'hi-IN';
dash('language').onchange();
dash('patient-list').children[0].children[0].onclick();
assert.match(dash('patient-heading').textContent, /Asha/);
assert.match(dash('patient-meta').textContent, /Hindi/);
assert.match(visibleText(dash('symptom-list')), /Stomach pain/);
assert.match(visibleText(dash('body-regions')), /Abdomen/);
assert.equal(dash('body-maps').children.length, 1);
assert.equal(dash('adherence').textContent, 'No medication activity recorded');
assert.equal(get('alert').textContent, 'No active alerts');
dash('queue').onclick();
assert.equal(dash('pending').textContent, '1');
dash('status-filter').value = 'active';
dash('status-filter').onchange();
assert.match(visibleText(dash('patient-list')), /No patients match/);
dash('status-filter').value = 'pending';
dash('status-filter').onchange();
assert.equal(dash('patient-count').textContent, '1 matching patient');
dash('start').onclick();
navigate('consultation');
assert.equal(consult('patient-name').textContent, 'Asha (fictional)');
assert.equal(latestSession().status, 'active');
assert.equal(activeConsultations().length, 1);
send('patient', 'मेरे पेट में दर्द है।');
navigate('hospital');
assert.equal(dash('active').textContent, '1');
assert.equal(dash('pending').textContent, '0');
assert.equal(dash('start').textContent, 'Resume consultation');
dash('start').onclick();
navigate('consultation');
assert.equal(latestSession().messages.length, 1);
consult('entry-followUp').value = 'Fictional follow-up discussion';
consult('entry-followUp').oninput();
consult('end').onclick();
navigate('hospital');
assert.match(visibleText(dash('messages')), /I have stomach pain/);
assert.match(dash('record-instructions').textContent, /Fictional follow-up discussion/);
dash('summary').onclick();
navigate('consultation');
assert.equal(summary('panel').hidden, false);
assert.ok(latestSession().summaryGeneratedAt);
navigate('hospital');
dash('review').onclick();
assert.match(dash('review-status').textContent, /Reviewed/);
dash('follow-date').value = '2099-03-04';
dash('follow-note').value = 'Fictional scheduling note';
dash('follow-form').onsubmit({preventDefault(){}});
assert.equal(dash('upcoming').textContent, '1');
assert.match(visibleText(dash('upcoming-list')), /Asha/);
assert.equal(latestSession().followUp.note, 'Fictional scheduling note');
dash('follow-complete').onclick();
assert.equal(dash('upcoming').textContent, '0');
assert.match(dash('follow-state').textContent, /Completed/);
dose.onclick();
dose.dataset.dose = 'Taken';
dose.onclick();
dose.dataset.dose = 'Missed';
assert.match(dash('adherence').textContent, /50%.*1 missed/);
const timeline = visibleText(dash('activity'));
assert.match(timeline, /Consultation summary reviewed/);
assert.match(timeline, /Medication dose taken/);
assert.match(timeline, /Follow-up completed/);
navigate('hospital');
assert.equal(visibleText(dash('activity')), timeline);
dash('search').value = 'patient-1';
dash('language').value = '';
dash('status-filter').value = '';
dash('search').oninput();
dash('patient-list').children[0].children[0].onclick();
assert.equal(dash('patient-heading').textContent, 'Patient 1');
assert.match(dash('adherence').textContent, /0%.*1 missed/);
assert.doesNotMatch(visibleText(dash('activity')), /Follow-up completed/);
console.log('Passed dashboard overview, search, filters, patient selection, medication isolation, follow-up, timeline, summary and consultation routing checks.');

const rx = key => get('prescription-' + key);
const upload = (type, name, size) => {
 get('rx').files = [{type,name,size}];
 get('rx').onchange();
};
const activePrescription = () => vm.runInNewContext('profiles[activeProfile].prescriptions.find(item => item.id === profiles[activeProfile].activePrescriptionId)', context);
const editMedication = (index, field, value) => {
 const input = rx('medications').children[index].children[2].children[field].lastElementChild;
 input.value = value;
 input.oninput();
};
navigate('upload');
upload('image/jpeg', 'demo.jpg', 2048);
assert.match(get('file-status').textContent, /demo\.jpg · 2\.0 KB/);
assert.equal(get('preview').children[0].alt, 'Uploaded prescription');
rx('zoom-in').onclick();
assert.equal(get('preview').children[0].style.width, '125%');
assert.equal(rx('scan').disabled, true);
assert.match(rx('scan-status').textContent, /PDF text extraction.*unavailable/);
const firstUpload = activePrescription();
upload('application/x-msdownload', 'wrong.exe', 42);
assert.match(get('file-status').textContent, /Unsupported file/);
assert.equal(activePrescription().id, firstUpload.id);
upload('image/png', 'empty.png', 0);
assert.match(get('file-status').textContent, /empty/);
get('preview').children[0].onerror();
assert.match(get('file-status').textContent, /could not be previewed/);
rx('drop').ondrop({preventDefault(){}, dataTransfer:{files:[{type:'application/pdf',name:'example.pdf',size:555}]}});
assert.equal(get('preview').children[0].title, 'Prescription preview');
assert.equal(rx('pdf-tools').hidden, false);
assert.equal(rx('zoom').hidden, true);
assert.equal(rx('raw').hidden, true);
upload('image/webp','demo.webp',128);
assert.equal(rx('pdf-tools').hidden, true);
get('clear-file').onclick();
assert.equal(get('preview').children.length, 0);
assert.match(get('file-status').textContent, /record is retained/);

rx('manual').onclick();
rx('source-text').value = 'Example source text [unreadable]';
rx('source-text').oninput();
rx('add').onclick();
editMedication(0, 0, 'Placeholder medicine');
editMedication(0, 7, 'Untranslated demo wording');
const uncertain = rx('medications').children[0].children[3].children[0];
uncertain.checked = true;
uncertain.onchange();
assert.equal(rx('review-check').disabled, true);
uncertain.checked = false;
uncertain.onchange();
assert.equal(rx('confirm').disabled, true);
rx('review-check').checked = true;
rx('review-check').onchange();
rx('confirm').onclick();
assert.match(rx('record-status').textContent, /Confirmed in demo/);
assert.equal(activePrescription().medications[0].fields.dosage, '');
assert.equal(rx('listen').disabled, true);
rx('target-language').value = 'ta-IN';
rx('target-language').onchange();
assert.equal(get('language').value, 'ta-IN');
assert.match(visibleText(rx('translated')), /Untranslated demo wording/);
assert.match(visibleText(rx('translated')), /மொழிபெயர்ப்பு கிடைக்கவில்லை/);
const manualId = activePrescription().id;
rx('add').onclick();
assert.equal(activePrescription().reviewedAt, null);
assert.equal(rx('explanation').hidden, true);
rx('medications').children[1].children.at(-1).onclick();
assert.equal(activePrescription().medications.length, 1);

rx('sample').onclick();
assert.equal(get('preview').children[0].src, '/sample-prescription.png');
rx('scan').onclick();
assert.match(rx('scan-status').textContent, /Simulation complete/);
assert.match(rx('raw-text').textContent, /FICTIONAL/);
assert.equal(activePrescription().medications[0].provenance, 'simulated');
assert.equal(activePrescription().medications[0].fields.frequency, '');
assert.equal(rx('listen').disabled, true);
assert.equal(rx('to-reminder').disabled, true);
editMedication(0, 7, 'Call the sample clinic on day 4');
assert.equal(activePrescription().medications[0].provenance, 'corrected');
rx('consultation').value = latestSession().id;
rx('consultation').onchange();
assert.equal(activePrescription().consultationId, latestSession().id);
rx('review-check').checked = true;
rx('review-check').onchange();
rx('confirm').onclick();
assert.equal(activePrescription().medications[0].reviewStatus, 'reviewed');
assert.match(visibleText(rx('translated')), /8:00 AM/);
assert.match(visibleText(rx('translated')), /காலை உணவுக்குப் பிறகு/);
assert.match(visibleText(rx('translated')), /பதிவு செய்யப்படவில்லை/);
rx('listen').onclick();
assert.match(rx('audio-status').textContent, /குரல் கிடைக்கவில்லை/);
context.window.speechSynthesis.getVoices = () => [{lang:'ta-IN', localService:true}];
rx('listen').onclick();
assert.equal(spoken.lang, 'ta-IN');
assert.match(spoken.text, /1 மாத்திரை/);
rx('stop').onclick();
assert.match(rx('audio-status').textContent, /நிறுத்தப்பட்டது/);
for (const [lang, word] of [['hi-IN','गोली'], ['kn-IN','ಮಾತ್ರೆ'], ['en-IN','tablet']]){
 rx('target-language').value = lang;
 rx('target-language').onchange();
 assert.match(visibleText(rx('translated')), new RegExp(word));
}
const samplePrescription = activePrescription();
assert.equal(samplePrescription.medications[0].prescriptionId, samplePrescription.id);
assert.equal(samplePrescription.medications[0].patientId, samplePrescription.patientId);
const oldTime = get('dose-time').value;
rx('to-reminder').onclick();
assert.equal(rx('handoff').hidden, false);
assert.match(rx('handoff-status').textContent, /enter any missing details manually/);
assert.equal(get('dose-time').value, oldTime);
assert.equal(vm.runInNewContext('profiles[activeProfile].reminderState.plans.length', context), 0);
navigate('hospital');
assert.match(visibleText(dash('prescriptions')), /Fictional sample prescription.*Confirmed in demo/);
dash('prescriptions').children[0].children.at(-1).onclick();
assert.equal(activePrescription().id, samplePrescription.id);
get('profile-select').value = '1';
get('profile-select').onchange();
navigate('hospital');
assert.match(visibleText(dash('prescriptions')), /No prescription records/);
assert.equal(rx('handoff').hidden, true);
assert.equal(get('preview').children.length, 0);
get('profile-select').value = '0';
get('profile-select').onchange();
assert.equal(activePrescription().id, samplePrescription.id);
rx('records').value = manualId;
rx('records').onchange();
assert.equal(activePrescription().sourceText, 'Example source text [unreadable]');
console.log('Passed prescription formats, validation, preview, simulated extraction, manual review, language, audio, profile isolation, dashboard and reminder handoff checks.');

const med = key => get('medication-' + key);
const medicationState = () => vm.runInNewContext('profiles[activeProfile].reminderState', context);
const medicationSubmit = () => med('form').onsubmit({preventDefault(){}});
const planAction = (index, action) => med('plans').children[index].children[2].children[action].onclick();
const setSchedule = (name, dose, date, clock, frequency, end = '') => {
 med('name').value = name;
 med('dosage').value = dose;
 med('date').value = date;
 get('dose-time').value = clock;
 med('frequency').value = frequency;
 med('end').value = end;
};
const dateIn = days => {
 const day = new Date();
 day.setDate(day.getDate() + days);
 return [day.getFullYear(), day.getMonth() + 1, day.getDate()].map(n => String(n).padStart(2,'0')).join('-');
};
navigate('plan');
assert.ok(med('source').children.some(option => option.value === samplePrescription.medications[0].id));
med('source').value = samplePrescription.medications[0].id;
med('source').onchange();
assert.equal(med('name').value, 'Example Tablet (placeholder)');
assert.equal(med('dosage').value, 'One tablet');
assert.equal(get('dose-time').value, '');
assert.equal(med('frequency').value, '');
assert.match(med('source-reference').textContent, /frequency: Not recorded/);
med('date').value = dateIn(1);
get('dose-time').value = '08:00';
med('frequency').value = 'once';
medicationSubmit();
assert.equal(medicationState().plans.length, 0);
med('confirm').checked = true;
medicationSubmit();
const linkedPlan = medicationState().plans[0];
assert.equal(linkedPlan.prescriptionId, samplePrescription.id);
assert.equal(linkedPlan.medicationId, samplePrescription.medications[0].id);
assert.equal(linkedPlan.frequency, 'once');
assert.match(visibleText(med('upcoming')), /Example Tablet/);

setSchedule('Fictional second reminder','Recorded demo dose',dateIn(1),'09:00','daily');
med('confirm').checked = true;
medicationSubmit();
assert.equal(medicationState().plans.length, 1);
med('end').value = dateIn(3);
medicationSubmit();
assert.equal(medicationState().plans.length, 2);
assert.equal(medicationState().plans[1].frequency, 'daily');
planAction(1, 1);
assert.equal(medicationState().plans[1].paused, true);
assert.doesNotMatch(visibleText(med('upcoming')), /second reminder/);
planAction(1, 1);
assert.equal(medicationState().plans[1].paused, false);
planAction(1, 0);
get('dose-time').value = '10:00';
get('dose-time').oninput();
assert.equal(med('confirm').checked, false);
med('confirm').checked = true;
medicationSubmit();
assert.equal(medicationState().plans[1].time, '10:00');
assert.equal(medicationState().plans.length, 2);
assert.equal(medicationState().doses.filter(dose => dose.planId === medicationState().plans[1].id).length, 1);

planAction(0, 2);
planAction(0, 2);
assert.equal(medicationState().doses.filter(dose => dose.demonstration).length, 1);
assert.match(med('notice').textContent, /Demo notification/);
assert.equal(med('banner').hidden, false);
const actualDemoRow = () => med('history').children.find(row => visibleText(row).includes('Demo dose'));
const setDemoStatus = status => {
 const picker = actualDemoRow().children[1];
 picker.value = status;
 picker.onchange();
};
setDemoStatus('Missed');
navigate('hospital');
assert.match(visibleText(dash('missed-patients')), /Patient 1.*2 recorded missed doses/);
assert.match(get('alert').textContent, /marked missed/);
setDemoStatus('Taken');
assert.match(dash('adherence').textContent, /50%/);
setDemoStatus('Skipped');
assert.match(dash('adherence').textContent, /1 skipped/);
setDemoStatus('Taken');
assert.equal(medicationState().doses.filter(dose => dose.demonstration)[0].status, 'Taken');
assert.match(visibleText(dash('scheduled')), /Example Tablet/);
assert.match(visibleText(get('history')), /Taken.*Example Tablet.*Demo dose/);
planAction(0, 3);
med('cancel-delete').onclick();
assert.equal(medicationState().plans.length, 2);
planAction(0, 3);
med('confirm-delete').onclick();
assert.equal(medicationState().plans.length, 1);
assert.ok(medicationState().doses.some(dose => dose.planId === linkedPlan.id && dose.status === 'Taken'));

get('profile-select').value = '1';
get('profile-select').onchange();
assert.equal(medicationState().plans.length, 0);
assert.equal(med('banner').hidden, true);
assert.doesNotMatch(visibleText(med('plans')), /second reminder/);
get('profile-select').value = '0';
get('profile-select').onchange();
assert.equal(medicationState().plans.length, 1);
planAction(0, 2);
for (const [locale, expected] of [['hi-IN','डेमो सूचना'], ['ta-IN','மாதிரி அறிவிப்பு'], ['kn-IN','ಮಾದರಿ ಸೂಚನೆ'], ['en-IN','Demo notification']]){
 get('language').value = locale;
 get('language').onchange();
 assert.match(med('notice').textContent, new RegExp(expected));
}
context.window.speechSynthesis.getVoices = () => [];
med('listen').onclick();
assert.match(med('audio-status').textContent, /voice is unavailable/);
context.window.speechSynthesis.getVoices = () => [{lang:'en-IN',localService:true}];
med('listen').onclick();
assert.match(spoken.text, /Fictional second reminder/);
med('dismiss-banner').onclick();
navigate('plan');
assert.equal(med('banner').hidden, true);

const currentClock = new Date();
const localMinute = [currentClock.getHours(), currentClock.getMinutes()].map(n => String(n).padStart(2, '0')).join(':');
setSchedule('Due now fixture', 'Recorded demo dose', dateIn(0), localMinute, 'once');
med('confirm').checked = true;
medicationSubmit();
assert.match(med('notice').textContent, /Medication reminder.*Due now fixture/);
assert.match(visibleText(med('overdue')), /Due now fixture/);
assert.equal(medicationState().doses.filter(dose => dose.name === 'Due now fixture')[0].status, 'Pending');

vm.runInNewContext(`(() => {
 for (const [frequency,endDate,count] of [['daily','2027-01-03',3],['weekly','2027-01-15',3]]){
   const plan = {id:'recurrence-test', name:'Fictional', dosage:'Mock', nextDate:'2027-01-01',
     frequency, endDate, time:'08:15', effectiveAt:0};
   const state = {doses:[]};
   const testTime = new Date('2027-01-15T09:00').getTime();
   reconcileReminderPlan(state,plan,testTime);
   reconcileReminderPlan(state,plan,testTime);
   if (state.doses.length !== count || state.doses.some(dose => new Date(dose.dueAt).getHours() !== 8)){
     throw new Error('Unexpected local recurrence for ' + frequency);
   }
 }
})()`, context);
console.log('Passed reminder scheduling, prescription confirmation, local recurrence, status correction, multilingual audio, profile isolation and dashboard checks.');

const phrase = key => get('phrasebook-' + key);
assert.doesNotMatch(html, /tel:/);
assert.match(html, /data-go="emergency" aria-label="Emergency information">Emergency · 112/);
assert.match(html, /disabled>Emergency Calling — Currently Unavailable/);
assert.match(phrase('emergency-message').textContent, /Emergency calling is currently unavailable through MediVaani\. In case of a medical emergency, please dial 112 directly from your phone in India\./);
assert.equal(consult('emergency-message').textContent, phrase('emergency-message').textContent);
assert.match(html, /data-phrasebook-context="consultation"/);
assert.match(html, /data-phrasebook-context="patient"/);
navigate('emergency');
assert.equal(phrase('title').focused, true);
assert.equal(phrase('list').children.length, 22);
assert.equal(phrase('quick-actions').children.length, 5);
phrase('demo').onclick();
assert.equal(phrase('dialog').open, true);
assert.equal(phrase('show-original').lang, 'ta-IN');
assert.equal(phrase('show-translation').lang, 'hi-IN');
assert.match(phrase('show-original').textContent, /மூச்சு/);
assert.match(phrase('show-translation').textContent, /साँस/);
phrase('close').onclick();
assert.equal(phrase('demo').focused, true);
phrase('swap').onclick();
assert.equal(phrase('source').value, 'hi-IN');
assert.equal(phrase('target').value, 'ta-IN');
phrase('target').value = 'kn-IN';
phrase('target').onchange();
phrase('search').value = 'ಉಸಿರಾಡಲು';
phrase('search').oninput();
assert.equal(phrase('list').children.length, 1);
assert.match(visibleText(phrase('list')), /ಉಸಿರಾಡಲು/);
phrase('category').value = 'injury';
phrase('category').onchange();
assert.match(phrase('count').textContent, /No matching phrases/);
phrase('search').value = '';
phrase('search').oninput();
assert.equal(phrase('list').children.length, 2);
let savedSettings;
context.localStorage.setItem = (key, value) => {savedSettings = [key, value];};
phrase('list').children[0].children[3].children[2].onclick();
assert.deepEqual(savedSettings, ['medivaani-emergency-phrase-ids', '["bleeding"]']);
phrase('category').value = '';
phrase('saved-only').checked = true;
phrase('saved-only').onchange();
assert.equal(phrase('list').children.length, 1);
phrase('list').children[0].children[3].children[0].onclick();
assert.equal(phrase('show-translation').lang, 'kn-IN');
context.window.speechSynthesis.getVoices = () => [];
phrase('show-listen').onclick();
assert.match(phrase('show-audio').textContent, /No matching/);
context.window.speechSynthesis.getVoices = () => [{lang:'kn-IN',localService:true}];
phrase('show-listen').onclick();
assert.equal(spoken.lang, 'kn-IN');
phrase('close').onclick();
context.localStorage.setItem = () => {};
console.log('Passed phrasebook language pair, search, category, favorites, enlarged view, focus and speech fallback checks.');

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

 let requested = 0;
 const notifications = [];
 context.window.Notification = class {
   static permission = 'default';
   static async requestPermission(){ requested++; this.permission = 'granted'; return 'granted'; }
   constructor(title, options){notifications.push({title,options});}
 };
 assert.equal(requested, 0);
 med('allow-notifications').checked = true;
 await med('allow-notifications').onchange();
 assert.equal(requested, 1);
 planAction(0, 2);
 assert.equal(notifications.length, 1);
 assert.doesNotMatch(notifications[0].options.body, /Fictional second reminder/);
 med('allow-notifications').checked = false;
 await med('allow-notifications').onchange();
 planAction(0, 2);
 assert.equal(notifications.length, 1);
 console.log('Passed opt-in browser notification and non-identifying notification content checks.');

 context.clearTimeout = () => {};
 navigate('hospital');
 dash('reset').onclick();
 dash('keep-data').onclick();
 assert.equal(dash('total').textContent, '5');
 dash('reset').onclick();
 dash('clear-data').onclick();
 assert.equal(dash('total').textContent, '1');
 assert.equal(dash('doses').textContent, '0');
 assert.equal(dash('legacy').hidden, true);
 assert.equal(dash('adherence').textContent, 'No medication activity recorded');
 assert.equal(activeConsultations().length, 0);
 assert.equal(medicationState().plans.length, 0);
 assert.equal(summary('panel').hidden, true);
 console.log('Passed confirmed demo reset and empty-state checks.');
}
async function checkPhrasebookWorker(){
 const events = {};
 const cached = new Map();
 const deleted = [];
 const origin = 'http://127.0.0.1:4173';
 let claimed = false;
 const workerContext = {
   URL, Request,
   self:{location:{origin}, clients:{async claim(){claimed = true;}}, addEventListener:(type, handler) => {events[type] = handler;}},
   caches:{
     async open(){return {async addAll(requests){requests.forEach(request => cached.set(request.url, 'asset:' + request.url));}};},
     async keys(){return ['other-app','medivaani-public-shell-v1','medivaani-public-shell-v2'];},
     async delete(key){deleted.push(key);},
     async match(url){return cached.get(url);}
   },
   fetch:async () => {throw new Error('Network disabled');}
 };
 const workerSource = fs.readFileSync(require('node:path').join(__dirname, 'service-worker.js'), 'utf8');
 vm.runInNewContext(workerSource, workerContext);
 const lifecycle = (type, extras) => {
   let promise;
   events[type]({waitUntil:value => {promise = value;}, ...extras});
   return promise;
 };
 await lifecycle('install');
 assert.equal(cached.size, 8);
 assert.notEqual(cached.get(origin + '/emergency-phrasebook.js'), undefined);
 assert.equal(cached.has(origin + '/sample-prescription.png'), false);
 await lifecycle('activate');
 assert.equal(claimed, true);
 assert.deepEqual(deleted, ['medivaani-public-shell-v1']);
 const request = (url, method = 'GET', mode = 'same-origin') => {
   let response;
   events.fetch({request:{url,method,mode}, respondWith:value => {response = value;}});
   return response;
 };
 assert.equal(await request(origin + '/index.html', 'GET', 'navigate'), 'asset:' + origin + '/');
 assert.equal(await request(origin + '/emergency-phrasebook.js'), 'asset:' + origin + '/emergency-phrasebook.js');
 assert.equal(request(origin + '/?profile=demo'), undefined);
 assert.equal(request(origin + '/patient'), undefined);
 assert.equal(request('blob:' + origin + '/prescription'), undefined);
 assert.equal(request('https://example.com/emergency-phrasebook.js'), undefined);
 assert.equal(request(origin + '/', 'POST'), undefined);
 let ready;
 const probe = () => lifecycle('message', {data:'medivaani-offline-ready',ports:[{postMessage:value => {ready = value;}}]});
 await probe();
 assert.equal(ready, true);
 cached.delete(origin + '/emergency-phrasebook.js');
 await probe();
 assert.equal(ready, false);
 console.log('Passed service worker install, offline cache replay, asset allowlist, activation and readiness checks.');
}
checkLocalMicrophone().then(checkPhrasebookWorker).catch(error => {console.error(error); process.exitCode=1;});
