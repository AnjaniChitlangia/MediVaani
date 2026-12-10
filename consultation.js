const consultationLanguages = {
 'en-IN':'English', 'hi-IN':'Hindi', 'ta-IN':'Tamil', 'kn-IN':'Kannada'
};
const demoDoctor = {id:'demo-doctor', name:'Dr. Mira Rao', specialty:'General medicine'};

// Prewritten demo phrases. A qualified bilingual reviewer must verify medical wording before clinical use.
const consultationPhrases = {
 greeting:['Hello. How can I help you today?','नमस्ते। आज मैं आपकी क्या मदद कर सकती हूँ?','வணக்கம். இன்று உங்களுக்கு எப்படி உதவலாம்?','ನಮಸ್ಕಾರ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?'],
 symptoms:['What symptoms are you experiencing?','आपको क्या लक्षण महसूस हो रहे हैं?','உங்களுக்கு என்ன அறிகுறிகள் உள்ளன?','ನಿಮಗೆ ಯಾವ ಲಕ್ಷಣಗಳಿವೆ?'],
 stomach:['I have stomach pain.','मेरे पेट में दर्द है।','எனக்கு வயிற்று வலி உள்ளது.','ನನಗೆ ಹೊಟ್ಟೆ ನೋವು ಇದೆ.'],
 duration:['How long have you been experiencing the pain?','आपको यह दर्द कब से हो रहा है?','எவ்வளவு காலமாக வலி இருக்கிறது?','ನಿಮಗೆ ಎಷ್ಟು ಸಮಯದಿಂದ ನೋವಿದೆ?'],
 'two-days':['For two days.','दो दिनों से।','இரண்டு நாட்களாக.','ಎರಡು ದಿನಗಳಿಂದ.'],
 location:['Where exactly does it hurt?','ठीक कहाँ दर्द हो रहा है?','சரியாக எங்கே வலிக்கிறது?','ನಿಖರವಾಗಿ ಎಲ್ಲಿ ನೋವಾಗುತ್ತಿದೆ?'],
 abdomen:['In my abdomen.','मेरे पेट में।','என் வயிற்றில்.','ನನ್ನ ಹೊಟ್ಟೆಯಲ್ಲಿ.'],
 intensity:['How severe is the pain?','दर्द कितना तेज़ है?','வலி எவ்வளவு கடுமையாக உள்ளது?','ನೋವು ಎಷ್ಟು ತೀವ್ರವಾಗಿದೆ?'],
 six:['Six out of ten.','दस में से छह।','பத்தில் ஆறு.','ಹತ್ತರಲ್ಲಿ ಆರು.'],
 allergies:['Do you have any known allergies?','क्या आपको किसी चीज़ से एलर्जी है, जिसके बारे में आप जानते हैं?','உங்களுக்குத் தெரிந்த ஒவ்வாமை ஏதேனும் உள்ளதா?','ನಿಮಗೆ ತಿಳಿದಿರುವ ಯಾವುದೇ ಅಲರ್ಜಿ ಇದೆಯೇ?'],
 'no-allergies':['No known allergies.','मुझे किसी एलर्जी की जानकारी नहीं है।','எனக்குத் தெரிந்த ஒவ்வாமை எதுவும் இல்லை.','ನನಗೆ ತಿಳಿದಿರುವ ಅಲರ್ಜಿ ಇಲ್ಲ.'],
 confirm:['Can you confirm the information you shared?','क्या आप दी गई जानकारी की पुष्टि कर सकते हैं?','நீங்கள் பகிர்ந்த தகவலை உறுதிப்படுத்த முடியுமா?','ನೀವು ಹಂಚಿಕೊಂಡ ಮಾಹಿತಿಯನ್ನು ದೃಢಪಡಿಸಬಹುದೇ?'],
 followup:['Would you like to discuss the follow-up plan?','क्या आप आगे की देखभाल की योजना पर बात करना चाहेंगे?','தொடர்ந்து கவனிப்பதற்கான திட்டத்தைப் பற்றிப் பேச விரும்புகிறீர்களா?','ಮುಂದಿನ ಆರೈಕೆ ಯೋಜನೆ ಕುರಿತು ಚರ್ಚಿಸಲು ಬಯಸುವಿರಾ?'],
 thanks:['Thank you. I have recorded your symptoms.','धन्यवाद। मैंने आपके लक्षण दर्ज कर लिए हैं।','நன்றி. உங்கள் அறிகுறிகளைப் பதிவு செய்துள்ளேன்.','ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ದಾಖಲಿಸಿದ್ದೇನೆ.'],
 goodbye:['Thank you. This consultation is complete.','धन्यवाद। यह परामर्श पूरा हुआ।','நன்றி. இந்த ஆலோசனை முடிந்தது.','ಧನ್ಯವಾದಗಳು. ಈ ಸಮಾಲೋಚನೆ ಮುಗಿದಿದೆ.']
};
const consultationRoles = ['patient', 'doctor'];
const consultationSample = ['stomach','duration','two-days','location','abdomen','intensity','six','allergies','no-allergies','thanks'];
const consultationPhrase = (key, language) => consultationPhrases[key][Object.keys(consultationLanguages).indexOf(language)];
const normalizeConsultationText = text => text.normalize().trim().replace(/\s+/gu, ' ').replace(/[.!?।]+$/u, '').toLowerCase();
const newConsultationDrafts = () => ({patient:'', doctor:''});
const createConsultationState = patientLanguage => ({
 languages:{patient:patientLanguage, doctor:'en-IN'}, drafts:newConsultationDrafts(), sessions:[]
});
const consultationStatusLabel = status => ({pending:'Pending', active:'In progress', ended:'Completed'}[status] || 'No consultation');
let nextConsultationId = 0;

function initConsultation({get, patient, readReport, speak, defaultLanguage, summary}){
 const ui = name => get('consult-' + name);
 const field = (role, name) => ui(role + '-' + name);
 const recognitionApi = window.SpeechRecognition || window.webkitSpeechRecognition;
 const localRecognition = typeof recognitionApi?.available === 'function' && 'processLocally' in recognitionApi.prototype;
 let sample;
 let owner;
 let recognition;
 let voiceCheck = 0;
 let viewedId;

 function profileState(){
   return owner.consultation ??= createConsultationState(defaultLanguage());
 }
 const state = () => sample || profileState();
 const session = () => state().sessions.find(item => item.id === viewedId) || state().sessions.at(-1);
 const active = () => session()?.status === 'active';

 function createRecord(status){
   const date = new Date().toISOString();
   const record = {
     id:'consultation-' + ++nextConsultationId, patientId:sample ? 'sample-patient' : owner.id,
     doctorId:demoDoctor.id, queuedAt:status === 'pending' ? date : null, startedAt:status === 'active' ? date : null, endedAt:null,
     patientLanguage:state().languages.patient, doctorLanguage:state().languages.doctor,
     patientReport:sample ? sample.report : readReport(), messages:[], doctorEntries:{}, status, simulated:!!sample
   };
   state().sessions.push(record);
   return record;
 }

 function begin(){
   const existing = state().sessions.find(record => record.status !== 'ended');
   const record = existing || createRecord('active');
   viewedId = record.id;
   if (record.status === 'pending'){
     record.status = 'active';
     record.startedAt = new Date().toISOString();
     record.patientReport = readReport();
     record.patientLanguage = state().languages.patient;
     record.doctorLanguage = state().languages.doctor;
   }
   render();
 }

 function appendMessage(role, original, phraseKey){
   const sourceLanguage = state().languages[role];
   const targetLanguage = state().languages[role === 'patient' ? 'doctor' : 'patient'];
   const normalized = normalizeConsultationText(original);
   const key = phraseKey || (normalized && Object.keys(consultationPhrases).find(id =>
     normalizeConsultationText(consultationPhrase(id, sourceLanguage)) === normalized));
   session().messages.push({
     speaker:role, original, sourceLanguage, targetLanguage, at:new Date().toISOString(), phraseKey:key || null,
     translation:sourceLanguage === targetLanguage ? null : key ? consultationPhrase(key, targetLanguage) : null,
     translationStatus:sourceLanguage === targetLanguage ? 'same-language' : key ? 'prewritten' : 'unavailable'
   });
   renderTimeline();
 }

 function button(label, handler){
   const node = document.createElement('button');
   node.type = 'button';
   node.className = 'soft';
   node.textContent = label;
   node.onclick = handler;
   return node;
 }

 function paragraph(label, value, locale){
   const node = document.createElement('p');
   const heading = document.createElement('strong');
   const content = document.createElement('span');
   heading.textContent = label + ' · ';
   content.textContent = value;
   if (locale) content.lang = locale;
   node.append(heading, content);
   return node;
 }

 function play(text, language){
   speak(text, {language, status:ui('audio-status'), requireVoice:true, localOnly:true,
     messages:['No suitable local voice is available. You can read the message above.', 'Playing message…', 'Playback finished.']});
 }

 async function copy(message){
   const text = message.translation ? message.original + '\n' + message.translation : message.original;
   try {
     await navigator.clipboard.writeText(text);
     ui('status').textContent = 'Message copied.';
   } catch {
     ui('status').textContent = 'Clipboard access is unavailable. Select and copy the message text directly.';
   }
 }

 function renderTimeline(){
   const messages = session()?.messages || [];
   ui('timeline-empty').hidden = messages.length > 0;
   ui('message-count').textContent = messages.length ? 'Messages: ' + messages.length : '';
   ui('timeline').replaceChildren(...messages.map(message => {
     const item = document.createElement('li');
     const role = message.speaker === 'patient' ? 'Patient' : 'Doctor';
     item.append(paragraph(role, new Date(message.at).toLocaleTimeString([], {hour:'numeric', minute:'2-digit'})));
     item.append(paragraph('Original (' + consultationLanguages[message.sourceLanguage] + ')', message.original, message.sourceLanguage));
     if (message.translation){
       item.append(paragraph('Simulated translation (' + consultationLanguages[message.targetLanguage] + ')', message.translation, message.targetLanguage));
     } else if (message.translationStatus === 'unavailable'){
       item.append(paragraph(consultationLanguages[message.targetLanguage], 'Live translation is unavailable for this message.'));
     } else {
       item.append(paragraph(consultationLanguages[message.targetLanguage], 'Both speakers are using the same language.'));
     }
     const controls = document.createElement('div');
     controls.className = 'row';
     controls.append(button('Listen to original', () => play(message.original, message.sourceLanguage)));
     if (message.translation) controls.append(button('Listen to translation', () => play(message.translation, message.targetLanguage)));
     controls.append(button('Copy message', () => copy(message)));
     item.append(controls);
     return item;
   }));
   for (const role of consultationRoles){
     const latest = messages.findLast(message => message.speaker === role);
     const incoming = messages.findLast(message => message.speaker !== role);
     field(role, 'original').replaceChildren(latest
       ? paragraph('Original sent', latest.original, latest.sourceLanguage)
       : paragraph('Original sent', 'No message yet.'));
     const received = incoming?.translation ?? (incoming?.translationStatus === 'same-language' ? incoming.original : null);
     field(role, 'received').replaceChildren(incoming
       ? paragraph('Received (' + consultationLanguages[incoming.targetLanguage] + ')',
           received ?? 'Live translation is unavailable. See the original in the conversation.',
           received ? incoming.targetLanguage : null)
       : paragraph('Received', 'No message yet.'));
     field(role, 'listen').disabled = !received;
     field(role, 'listen').onclick = () => { if (received) play(received, incoming.targetLanguage); };
   }
   ui('clear').disabled = !messages.length || !!sample;
   summary?.update(session(), state().sessions);
 }

 function renderReport(){
   const report = sample ? sample.report : active() ? session().patientReport : readReport();
   ui('report').replaceChildren(
     paragraph('Patient', report.nickname),
     paragraph('Age / sex', [report.age, report.sex].filter(value => value !== '').join(' / ') || 'Not reported'),
     paragraph('Health details selected', report.conditions.join(', ') || 'None reported'),
     paragraph('Body regions', report.bodyAreas.join(', ') || 'None marked'),
     paragraph('Pain intensity', report.painIntensity === '' ? 'Not reported' : report.painIntensity + ' / 10'),
     paragraph('Symptom duration', report.duration || 'Not reported'),
     paragraph('Discomfort type', report.discomfort || 'Not reported'),
     paragraph('Visual symptoms', report.symptoms.map(({label, bodyArea}) => label + (bodyArea ? ' (' + bodyArea + ')' : '')).join(', ') || 'None selected'),
     paragraph('Additional patient information', report.additional || 'Not reported')
   );
 }

 function phraseOptions(role){
   const empty = document.createElement('option');
   empty.textContent = 'Choose a sample phrase';
   empty.value = '';
   field(role, 'phrase').replaceChildren(empty, ...Object.keys(consultationPhrases).map(key => {
     const option = document.createElement('option');
     option.value = key;
     option.textContent = consultationPhrase(key, state().languages[role]);
     option.lang = state().languages[role];
     return option;
   }));
   field(role, 'phrase').value = '';
 }

 function render(){
   const current = session();
   const languages = state().languages;
   ui('patient-name').textContent = sample ? sample.report.nickname : owner.name;
   ui('doctor-name').textContent = demoDoctor.name + ' · ' + demoDoctor.specialty;
   ui('session-state').textContent = current?.status === 'ended' ? 'Consultation ended' : active() ? 'Consultation active' :
     current?.status === 'pending' ? 'Consultation pending' : 'Ready to start';
   ui('start').disabled = active() || !!sample;
   ui('end').disabled = !active() || !!sample;
   ui('swap').disabled = !!sample;
   ui('sample').hidden = !!sample;
   ui('exit-sample').hidden = !sample;
   ui('next').hidden = !sample;
   ui('next').disabled = !sample || !active();
   ui('sample-step').textContent = sample ? 'Sample message ' + sample.step + ' of ' + consultationSample.length : '';
   for (const role of consultationRoles){
     field(role, 'language').value = languages[role];
     field(role, 'language').disabled = !!sample;
     field(role, 'text').lang = languages[role];
     field(role, 'text').value = state().drafts[role];
     for (const name of ['text', 'send', 'phrase']) field(role, name).disabled = !active() || !!sample;
     phraseOptions(role);
   }
   updateMic();
   for (const key of ['instructions','followUp','notes']){
     const field = ui('entry-' + key);
     const entry = session()?.doctorEntries[key];
     field.value = entry?.text || '';
     field.lang = entry?.language || languages.doctor;
     field.disabled = !active() || !!sample;
   }
   renderTimeline();
   renderReport();
 }

 function updateMic(){
   for (const role of consultationRoles){
     const recording = recognition?.role === role;
     const mic = field(role, 'mic');
     mic.textContent = recording ? 'Stop microphone' : 'Start microphone';
     mic.setAttribute('aria-pressed', String(recording));
     mic.disabled = !localRecognition || !active() || !!sample || (!!recognition && !recording);
   }
 }

 function stopInput(){
   voiceCheck++;
   if (recognition){
     const input = recognition.instance;
     recognition = null;
     input.abort();
   }
   updateMic();
 }

 async function microphone(role){
   if (!localRecognition || !active() || sample) return;
   if (recognition?.role === role){
     ui('mic-status').textContent = 'Finishing transcription…';
     recognition.instance.stop();
     return;
   }
   const check = ++voiceCheck;
   const language = state().languages[role];
   ui('mic-status').textContent = 'Checking for an on-device language pack…';
   try {
     const availability = await recognitionApi.available({langs:[language], processLocally:true});
     if (check !== voiceCheck) return;
     if (availability !== 'available'){
       ui('mic-status').textContent = 'On-device recognition for this language is unavailable. Type your message instead.';
       return;
     }
     const instance = new recognitionApi();
     instance.lang = language;
     instance.processLocally = true;
     instance.interimResults = false;
     let failed = false;
     recognition = {role, instance};
     instance.onstart = () => {
       if (recognition?.instance === instance) ui('mic-status').textContent = 'Microphone active for the ' + role + '.';
     };
     instance.onresult = event => {
       if (recognition?.instance !== instance) return;
       const text = event.results[event.resultIndex][0].transcript.trim();
       const draft = [state().drafts[role], text].filter(Boolean).join(' ').slice(0, 600);
       state().drafts[role] = field(role, 'text').value = draft;
     };
     instance.onerror = () => {
       if (recognition?.instance !== instance) return;
       failed = true;
       ui('mic-status').textContent = 'Microphone unavailable or permission denied. Type your message instead.';
     };
     instance.onend = () => {
       if (recognition?.instance !== instance) return;
       recognition = null;
       updateMic();
       if (!failed) ui('mic-status').textContent = 'Microphone off. Review or correct the draft before sending.';
     };
     instance.start();
     updateMic();
   } catch {
     if (check !== voiceCheck) return;
     recognition = null;
     updateMic();
     ui('mic-status').textContent = 'On-device recognition could not start. Type your message instead.';
   }
 }

 function resetControls(){
   stopInput();
   window.speechSynthesis?.cancel();
   for (const id of ['audio-status', 'mic-status', 'status']) ui(id).textContent = '';
   ui('clear-confirmation').hidden = true;
 }

 function refresh(){
   const next = patient();
   if (owner !== next){
     sample = null;
     viewedId = undefined;
     owner = next;
     resetControls();
   }
   render();
 }

 function end(){
   if (!active()) return;
   resetControls();
   session().status = 'ended';
   session().endedAt = new Date().toISOString();
   session().completedSummary = captureConsultationSummary(session());
   state().drafts = newConsultationDrafts();
   render();
 }

 function updateLanguages(){
   if (active()){
     session().patientLanguage = state().languages.patient;
     session().doctorLanguage = state().languages.doctor;
   }
   render();
 }

 for (const key of ['instructions','followUp','notes']){
   const field = ui('entry-' + key);
   field.oninput = () => {
     if (!active() || sample) return;
     const entries = session().doctorEntries;
     const text = field.value.trim();
     if (text) entries[key] = {text, language:entries[key]?.language || state().languages.doctor};
     else delete entries[key];
     summary?.update(session(), state().sessions);
   };
 }

 for (const role of consultationRoles){
   field(role, 'language').replaceChildren(...Object.entries(consultationLanguages).map(([code, label]) => {
     const option = document.createElement('option');
     option.value = code;
     option.textContent = label;
     return option;
   }));
   field(role, 'language').onchange = () => {
     resetControls();
     state().languages[role] = field(role, 'language').value;
     updateLanguages();
   };
   field(role, 'phrase').onchange = () => {
     const key = field(role, 'phrase').value;
     if (!key) return;
     field(role, 'text').value = state().drafts[role] = consultationPhrase(key, state().languages[role]);
     field(role, 'text').focus();
   };
   field(role, 'text').oninput = () => { state().drafts[role] = field(role, 'text').value; };
   field(role, 'form').onsubmit = event => {
     event.preventDefault();
     if (!active() || sample) return;
     const original = field(role, 'text').value.trim();
     if (!original){
       ui('status').textContent = 'Enter a message before sending.';
       field(role, 'text').focus();
       return;
     }
     if (recognition){
       ui('status').textContent = 'Stop the microphone and review the draft before sending.';
       return;
     }
     voiceCheck++;
     ui('mic-status').textContent = '';
     appendMessage(role, original);
     state().drafts[role] = field(role, 'text').value = '';
     field(role, 'phrase').value = '';
     ui('status').textContent = 'Message sent in this demo.';
     field(role, 'text').focus();
   };
   field(role, 'mic').onclick = () => microphone(role);
 }

 ui('mic-help').textContent = localRecognition
   ? 'Microphone input uses an installed on-device language pack only. Select Start microphone to request access and review the transcript before sending. No audio is saved.'
   : 'On-device speech recognition is unavailable in this browser. Use the text fields. This demo does not send microphone audio to an online service.';
 ui('start').onclick = () => {
   if (!active() && !sample){
     begin();
     field('patient', 'text').focus();
   }
 };
 ui('end').onclick = () => { end(); ui('start').focus(); };
 ui('stop-audio').onclick = () => { window.speechSynthesis?.cancel(); ui('audio-status').textContent = 'Audio stopped.'; };
 ui('swap').onclick = () => {
   resetControls();
   const languages = state().languages;
   [languages.patient, languages.doctor] = [languages.doctor, languages.patient];
   updateLanguages();
   ui('status').textContent = 'Languages swapped for new messages. Existing messages retain their languages.';
 };
 ui('clear').onclick = () => {
   ui('clear-confirmation').hidden = false;
   ui('cancel-clear').focus();
 };
 ui('cancel-clear').onclick = () => {
   ui('clear-confirmation').hidden = true;
   ui('clear').focus();
 };
 ui('confirm-clear').onclick = () => {
   resetControls();
   session().messages = [];
   if (session().completedSummary) session().completedSummary = captureConsultationSummary(session());
   renderTimeline();
   ui('status').textContent = 'Conversation history cleared.';
   (active() ? field('patient', 'text') : ui('start')).focus();
 };
 ui('sample').onclick = () => {
   resetControls();
   viewedId = undefined;
   sample = {
     languages:{patient:'hi-IN', doctor:'en-IN'}, drafts:newConsultationDrafts(), sessions:[], step:0,
     report:{nickname:'Asha (fictional sample)', age:'32', sex:'', conditions:[],
       bodyAreas:['Abdomen'], painIntensity:'6', regionIntensity:{Abdomen:6}, duration:'Two days', discomfort:'Pain',
       symptoms:[{id:'stomach-pain', label:'Stomach pain', bodyArea:'Abdomen'}]}
   };
   begin();
   ui('next').focus();
 };
 ui('next').onclick = () => {
   if (!sample || !active()) return;
   const role = consultationRoles[sample.step % 2];
   const key = consultationSample[sample.step++];
   appendMessage(role, consultationPhrase(key, state().languages[role]), key);
   ui('sample-step').textContent = 'Sample message ' + sample.step + ' of ' + consultationSample.length;
   if (sample.step === consultationSample.length){
     end();
     ui('exit-sample').focus();
   }
 };
 ui('exit-sample').onclick = () => {
   resetControls();
   sample = null;
   viewedId = undefined;
   render();
   ui('sample').focus();
 };
 refresh();
 return {
   refresh, pause:resetControls,
   queue(){
     if (sample || state().sessions.some(record => record.status !== 'ended')) return;
     viewedId = createRecord('pending').id;
     render();
   },
   openRecord(id, action){
     resetControls();
     sample = null;
     viewedId = id;
     if (action === 'start') begin();
     else render();
     if (action === 'summary') summary?.openRecord(session());
     else if (active()) field('patient', 'text').focus();
     else ui('session-state').focus();
   }
 };
}
