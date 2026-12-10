const prescriptionFields = [
 ['name','Medicine name','दवा का नाम','மருந்தின் பெயர்','ಔಷಧದ ಹೆಸರು'],
 ['strength','Strength','दवा की शक्ति','மருந்தின் வலிமை','ಔಷಧದ ಸಾಮರ್ಥ್ಯ'],
 ['dosage','Dose','खुराक','மருந்தளவு','ಔಷಧದ ಪ್ರಮಾಣ'],
 ['frequency','Frequency','कितनी बार','எத்தனை முறை','ಎಷ್ಟು ಬಾರಿ'],
 ['duration','Duration','अवधि','கால அளவு','ಅವಧಿ'],
 ['timing','Timing','समय','நேரம்','ಸಮಯ'],
 ['food','Food instructions','भोजन संबंधी निर्देश','உணவு வழிமுறைகள்','ಆಹಾರ ಸೂಚನೆಗಳು'],
 ['instructions','Additional instructions','अतिरिक्त निर्देश','கூடுதல் வழிமுறைகள்','ಹೆಚ್ಚುವರಿ ಸೂಚನೆಗಳು']
];
const prescriptionLocales = ['en-IN','hi-IN','ta-IN','kn-IN'];
const prescriptionText = [
 ['Reviewed instructions','समीक्षित निर्देश','மதிப்பாய்வு செய்த வழிமுறைகள்','ಪರಿಶೀಲಿಸಿದ ಸೂಚನೆಗಳು'],
 ['Not recorded','दर्ज नहीं है','பதிவு செய்யப்படவில்லை','ದಾಖಲಾಗಿಲ್ಲ'],
 ['Translation unavailable. Ask a qualified professional to translate this instruction.','अनुवाद उपलब्ध नहीं है। इस निर्देश के लिए किसी योग्य पेशेवर से अनुवाद कराएँ।','மொழிபெயர்ப்பு கிடைக்கவில்லை. இந்த வழிமுறையை மொழிபெயர்க்க தகுதியான நிபுணரை அணுகவும்.','ಅನುವಾದ ಲಭ್ಯವಿಲ್ಲ. ಈ ಸೂಚನೆಯನ್ನು ಅನುವಾದಿಸಲು ಅರ್ಹ ವೃತ್ತಿಪರರನ್ನು ಕೇಳಿ.'],
 ['Demo wording. Medical translations require human verification.','डेमो पाठ। चिकित्सा अनुवाद की मानव समीक्षा आवश्यक है।','மாதிரி உரை. மருத்துவ மொழிபெயர்ப்புகளை மனிதர் சரிபார்க்க வேண்டும்.','ಮಾದರಿ ಪಠ್ಯ. ವೈದ್ಯಕೀಯ ಅನುವಾದಗಳನ್ನು ಮಾನವರು ಪರಿಶೀಲಿಸಬೇಕು.'],
 ['Listen to Instructions','निर्देश सुनें','வழிமுறைகளைக் கேளுங்கள்','ಸೂಚನೆಗಳನ್ನು ಕೇಳಿ'],
 ['Stop audio','ऑडियो बंद करें','ஒலியை நிறுத்தவும்','ಧ್ವನಿಯನ್ನು ನಿಲ್ಲಿಸಿ'],
 ['A suitable local voice is unavailable. Read the instructions on screen.','उपयुक्त स्थानीय आवाज़ उपलब्ध नहीं है। स्क्रीन पर निर्देश पढ़ें।','பொருத்தமான உள்ளூர் குரல் கிடைக்கவில்லை. திரையில் உள்ள வழிமுறைகளைப் படிக்கவும்.','ಸೂಕ್ತ ಸ್ಥಳೀಯ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ಪರದೆಯಲ್ಲಿರುವ ಸೂಚನೆಗಳನ್ನು ಓದಿ.'],
 ['Playing reviewed instructions…','समीक्षित निर्देश सुनाए जा रहे हैं…','மதிப்பாய்வு செய்த வழிமுறைகள் வாசிக்கப்படுகின்றன…','ಪರಿಶೀಲಿಸಿದ ಸೂಚನೆಗಳನ್ನು ಓದಲಾಗುತ್ತಿದೆ…'],
 ['Playback finished.','ऑडियो समाप्त।','ஒலி முடிந்தது.','ಧ್ವನಿ ಮುಗಿದಿದೆ.'],
 ['Audio stopped.','ऑडियो बंद है।','ஒலி நிறுத்தப்பட்டது.','ಧ್ವನಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ.']
];
// Exact, field-specific demo phrases. Keep quantities and timing in the source record unchanged.
const prescriptionPhrases = {
 dosage:{'One tablet':['1 tablet','1 गोली','1 மாத்திரை','1 ಮಾತ್ರೆ']},
 duration:{'3 days':['3 days','3 दिन','3 நாட்கள்','3 ದಿನಗಳು']},
 timing:{
   '8:00 AM':['8:00 AM','8:00 AM','8:00 AM','8:00 AM','morning'],
   Morning:['Morning','सुबह','காலை','ಬೆಳಿಗ್ಗೆ','morning'],
   Afternoon:['Afternoon','दोपहर','பிற்பகல்','ಮಧ್ಯಾಹ್ನ','afternoon'],
   Evening:['Evening','शाम','மாலை','ಸಂಜೆ','evening'],
   Night:['Night','रात','இரவு','ರಾತ್ರಿ','night']
 },
 food:{
   'Before food':['Before food','खाने से पहले','உணவுக்கு முன்','ಊಟಕ್ಕೆ ಮೊದಲು','before'],
   'After food':['After food','खाने के बाद','உணவுக்குப் பிறகு','ಊಟದ ನಂತರ','after'],
   'After breakfast':['After breakfast','नाश्ते के बाद','காலை உணவுக்குப் பிறகு','ಬೆಳಗಿನ ಉಪಾಹಾರದ ನಂತರ','after']
 },
 instructions:{
   'Call the sample clinic on day 4':['Call the sample clinic on day 4','दिन 4 पर नमूना क्लिनिक को फ़ोन करें','4ஆம் நாள் மாதிரி மருத்துவமனைக்கு அழைக்கவும்','4ನೇ ದಿನ ಮಾದರಿ ಚಿಕಿತ್ಸಾಲಯಕ್ಕೆ ಕರೆ ಮಾಡಿ']
 }
};
const prescriptionIndicators = {
 morning:['Morning','सुबह','காலை','ಬೆಳಿಗ್ಗೆ','M3 16h18M7 16a5 5 0 0 1 10 0M12 5v3M5 9l2 2m10 0 2-2M5 20h14'],
 afternoon:['Afternoon','दोपहर','பிற்பகல்','ಮಧ್ಯಾಹ್ನ','M12 3v2m0 14v2M3 12h2m14 0h2M6 6l1 1m10 10 1 1m0-12-1 1M7 17l-1 1m10-6a4 4 0 1 1-8 0 4 4 0 1 1 8 0'],
 evening:['Evening','शाम','மாலை','ಸಂಜೆ','M3 16h18M7 16a5 5 0 0 1 10 0M12 3v7m-3-3 3 3 3-3M5 20h14'],
 night:['Night','रात','இரவு','ರಾತ್ರಿ','M19 16a8 8 0 0 1-11-11 8 8 0 1 0 11 11Zm-2-9h4m-2-2v4'],
 before:['Before food','खाने से पहले','உணவுக்கு முன்','ಊಟಕ್ಕೆ ಮೊದಲು','M11 7a7 7 0 1 1 0 10M3 12h8m-3-3 3 3-3 3'],
 after:['After food','खाने के बाद','உணவுக்குப் பிறகு','ಊಟದ ನಂತರ','M12 7a7 7 0 1 0 0 10m1-5h8m-3-3 3 3-3 3']
};

const fictionalPrescription = {
 name:'sample-prescription.png',
 url:'/sample-prescription.png',
 raw:'MediVaani | Sample prescription\n\nDEMO ONLY — FICTIONAL — DO NOT USE FOR TREATMENT\nPatient: Sample Patient\nMedicine: Example Tablet (placeholder)\nSample schedule: One tablet at 8:00 AM for 3 days\nFood instructions: After breakfast\nFollow-up: Call the sample clinic on day 4',
 fields:{name:'Example Tablet (placeholder)', strength:'', dosage:'One tablet', frequency:'', duration:'3 days',
   timing:'8:00 AM', food:'After breakfast', instructions:'Call the sample clinic on day 4'}
};
const prescriptionTypes = new Set(['image/png','image/jpeg','image/webp','application/pdf']);
const prescriptionConsultations = patient => patient.consultation?.sessions || [];
const prescriptionStatus = record => record.reviewedAt ? 'Confirmed in demo' : 'Review required';
const prescriptionTitle = record => record.sample ? 'Fictional sample prescription' : record.filename || 'Manual prescription draft';
const recorded = value => value || 'Not recorded';
let prescriptionSequence = 0;

function prescriptionNode(tag, text){
 const node = document.createElement(tag);
 if (text !== undefined) node.textContent = text;
 return node;
}

function recordedPrescriptionRows(record){
 return record.medications.map(medicine => {
   const item = prescriptionNode('li');
   item.append(prescriptionNode('strong', recorded(medicine.fields.name)),
     prescriptionNode('p', prescriptionFields.slice(1).map(([field,label]) => label + ' · ' +
       recorded(medicine.fields[field])).join(' · ')));
   if (medicine.uncertain) item.append(prescriptionNode('p', 'Uncertain or unreadable information flagged.'));
   return item;
 });
}

function renderDashboardPrescriptions(patient, container, openPrescription){
 const records = patient.prescriptions || [];
 container.replaceChildren(...[...records].reverse().map(record => {
   const card = prescriptionNode('article');
   card.className = 'notice prescription-dashboard-card';
   const list = prescriptionNode('ul');
   list.replaceChildren(...recordedPrescriptionRows(record));
   if (!record.medications.length) list.append(prescriptionNode('li', 'No medication fields recorded.'));
   const open = prescriptionNode('button', 'Open prescription workspace');
   open.className = 'soft';
   open.type = 'button';
   open.onclick = () => openPrescription(record.id);
   card.append(prescriptionNode('h4', prescriptionTitle(record)), prescriptionNode('p', prescriptionStatus(record)),
     prescriptionNode('p', new Date(record.createdAt).toLocaleString() + ' · Consultation: ' + recorded(record.consultationId)),
     list, open);
   return card;
 }));
 if (!records.length) container.append(prescriptionNode('p', 'No prescription records for this patient.'));
}

function initPrescriptionScanner({get, activePatient, language, changeLanguage, speak, onChange}){
 const ui = key => get('prescription-' + key);
 let patient;
 let documentSource;
 let zoom = 100;
 let reviewTicked = false;
 let reviewedSpeech = '';
 let handoffId;
 const currentRecord = () => patient.prescriptions?.find(record => record.id === patient.activePrescriptionId);

 function stopAudio(){
   window.speechSynthesis?.cancel();
   ui('audio-status').textContent = '';
 }

 function releaseDocument(){
   if (documentSource?.objectUrl) URL.revokeObjectURL(documentSource.url);
   documentSource = undefined;
   zoom = 100;
   get('preview').replaceChildren();
   get('clear-file').hidden = true;
   ui('zoom').hidden = true;
   ui('pdf-tools').hidden = true;
   ui('scan').disabled = true;
 }

 function newRecord(filename = '', sample = false){
   const record = {
     id:'prescription-' + ++prescriptionSequence, patientId:patient.id, filename, sample,
     createdAt:new Date().toISOString(), consultationId:'', sourceLanguage:'en-IN', sourceText:'',
     simulatedText:'', medications:[], reviewedAt:null, nextMedication:0
   };
   (patient.prescriptions ??= []).push(record);
   patient.activePrescriptionId = record.id;
   reviewTicked = false;
   return record;
 }

 function addMedication(record, fields = {}, provenance = 'manual'){
   const medicine = {
     id:record.id + '-medication-' + ++record.nextMedication, patientId:patient.id, prescriptionId:record.id,
     fields:Object.fromEntries(prescriptionFields.map(([key]) => [key, fields[key] || ''])),
     provenance, uncertain:false, reviewStatus:'unreviewed'
   };
   record.medications.push(medicine);
   return medicine;
 }

 function invalidateReview(record){
   if (record.reviewedAt) stopAudio();
   record.reviewedAt = null;
   record.medications.forEach(medicine => {medicine.reviewStatus = 'unreviewed';});
   reviewTicked = false;
   renderReview();
   changed();
 }

 function changed(){
   renderHandoff();
   onChange();
 }

 function formatSize(size){
   if (!Number.isFinite(size)) return '';
   if (size < 1024) return ' · ' + size + ' B';
   if (size < 1024 ** 2) return ' · ' + (size / 1024).toFixed(1) + ' KB';
   return ' · ' + (size / 1024 ** 2).toFixed(1) + ' MB';
 }

 function renderDocument(){
   const source = documentSource;
   const pdf = source.type === 'application/pdf';
   const preview = prescriptionNode(pdf ? 'iframe' : 'img');
   preview.title = 'Prescription preview';
   preview.alt = source.sample ? 'Fictional sample prescription' : 'Uploaded prescription';
   preview.src = source.url;
   preview.onerror = () => {
     if (documentSource === source) get('file-status').textContent =
       'This document could not be previewed. Try opening the original or replacing the file. Manual entry is available.';
   };
   const link = prescriptionNode('a', 'Open original file');
   link.href = source.url;
   link.target = '_blank';
   link.rel = 'noopener';
   get('preview').replaceChildren(preview, prescriptionNode('br'), link);
   get('file-status').textContent = source.name + formatSize(source.size);
   get('clear-file').hidden = false;
   ui('zoom').hidden = pdf;
   ui('pdf-tools').hidden = !pdf;
   ui('scan').disabled = !source.sample || !!currentRecord().simulatedText;
   renderZoom();
 }

 function renderZoom(){
   if (!documentSource || documentSource.type === 'application/pdf') return;
   const preview = get('preview').children[0];
   preview.style.width = zoom + '%';
   ui('zoom-value').textContent = zoom + '%';
   ui('zoom-out').disabled = zoom <= 75;
   ui('zoom-in').disabled = zoom >= 200;
 }

 function upload(file){
   if (!file) return;
   if (!prescriptionTypes.has(file.type) || file.size === 0){
     get('file-status').textContent = file.size === 0 ? 'This file is empty. Choose another document.' :
       'Unsupported file. Choose a PNG, JPEG, WebP, or PDF file.';
     return;
   }
   let url;
   try {url = URL.createObjectURL(file);}
   catch {get('file-status').textContent = 'The browser could not open this file. Try another document.'; return;}
   stopAudio();
   releaseDocument();
   newRecord(file.name);
   documentSource = {url, type:file.type, name:file.name, size:file.size, objectUrl:true, sample:false};
   renderDocument();
   ui('scan-status').textContent = 'Uploaded files can be previewed. Image OCR, PDF text extraction, and scanned PDF OCR are unavailable. Enter the information manually.';
   render();
   changed();
 }

 function renderRecordPicker(record){
   const choices = [prescriptionNode('option', 'New prescription workspace')];
   choices[0].value = '';
   for (const item of patient.prescriptions || []){
     const option = prescriptionNode('option', prescriptionTitle(item) + ' · ' + item.id);
     option.value = item.id;
     choices.push(option);
   }
   ui('records').replaceChildren(...choices);
   ui('records').value = record?.id || '';
   const none = prescriptionNode('option', 'No associated consultation');
   none.value = '';
   ui('consultation').replaceChildren(none, ...prescriptionConsultations(patient).map(item => {
     const option = prescriptionNode('option', item.id + ' · ' + consultationStatusLabel(item.status));
     option.value = item.id;
     return option;
   }));
   ui('consultation').value = record?.consultationId || '';
   ui('consultation').disabled = !record;
 }

 function renderMedications(focusMedicine){
   const record = currentRecord();
   let focusInput;
   ui('medications').replaceChildren(...(record?.medications || []).map((medicine, index) => {
     const card = prescriptionNode('fieldset');
     card.className = 'prescription-medication';
     card.append(prescriptionNode('legend', 'Medication ' + (index + 1)));
     const source = prescriptionNode('p', medicine.provenance === 'simulated' ? 'Simulated sample extraction' :
       medicine.provenance === 'corrected' ? 'Manually corrected sample record' : 'Manually entered');
     card.append(source);
     const fields = prescriptionNode('div');
     fields.className = 'prescription-field-grid';
     for (const [key, title] of prescriptionFields){
       const label = prescriptionNode('label');
       const input = prescriptionNode(key === 'instructions' ? 'textarea' : 'input');
       input.value = medicine.fields[key];
       if (medicine === focusMedicine && key === 'name') focusInput = input;
       label.append(prescriptionNode('span', title), input);
       input.maxLength = key === 'instructions' ? 600 : 180;
       input.placeholder = 'Not recorded';
       input.oninput = () => {
         medicine.fields[key] = input.value.trim();
         if (medicine.provenance === 'simulated'){
           medicine.provenance = 'corrected';
           source.textContent = 'Manually corrected sample record';
         }
         invalidateReview(record);
       };
       fields.append(label);
     }
     const uncertainty = prescriptionNode('label');
     uncertainty.className = 'prescription-check';
     const checkbox = prescriptionNode('input');
     checkbox.type = 'checkbox';
     checkbox.checked = medicine.uncertain;
     checkbox.onchange = () => {medicine.uncertain = checkbox.checked; invalidateReview(record);};
     uncertainty.append(checkbox, ' Uncertain or unreadable fields need review');
     const remove = prescriptionNode('button', 'Remove medication ' + (index + 1));
     remove.type = 'button';
     remove.className = 'soft';
     remove.onclick = () => {
       record.medications = record.medications.filter(item => item !== medicine);
       invalidateReview(record);
       renderMedications();
       ui('add').focus();
     };
     card.append(fields, uncertainty, remove);
     return card;
   }));
   focusInput?.focus();
 }

 function renderReview(){
   const record = currentRecord();
   const complete = record?.medications.length && record.medications.every(item => item.fields.name && !item.uncertain);
   ui('review-check').checked = reviewTicked || !!record?.reviewedAt;
   ui('review-check').disabled = !complete || !!record?.reviewedAt;
   ui('confirm').disabled = !complete || !reviewTicked || !!record?.reviewedAt;
   ui('record-status').textContent = record ? prescriptionStatus(record) : 'No prescription record selected';
   ui('review-help').textContent = record && !complete ?
     'Enter a recorded name for each medication and resolve any flagged unreadable information before confirming.' : '';
   ui('to-reminder').disabled = !record?.reviewedAt;
   renderExplanation();
 }

 function explainIndicator(kind, index, phrase){
   const labels = prescriptionIndicators[kind];
   const badge = prescriptionNode('span');
   badge.className = 'prescription-indicator';
   badge.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + labels[4] + '"/></svg>';
   badge.append(prescriptionNode('span', labels[index] + (kind === 'morning' && phrase === '8:00 AM' ? ' · 8:00 AM' : '')));
   return badge;
 }

 function renderExplanation(){
   const record = currentRecord();
   const locale = language();
   const index = prescriptionLocales.indexOf(locale);
   const copy = prescriptionText.map(text => text[index]);
   ui('target-language').value = locale;
   ui('explanation').lang = locale;
   ui('explanation').hidden = !record?.reviewedAt;
   ui('explanation-title').textContent = copy[0];
   ui('translation-review').textContent = copy[3];
   ui('listen').textContent = copy[4];
   ui('stop').textContent = copy[5];
   const spoken = [];
   const blocks = (record?.reviewedAt ? record.medications : []).map(medicine => {
     const card = prescriptionNode('article');
     card.className = 'notice prescription-explanation-card';
     const title = prescriptionNode('h4', medicine.fields.name);
     title.lang = record.sourceLanguage;
     const list = prescriptionNode('dl');
     const phrases = [];
     for (const [key, ...labels] of prescriptionFields.slice(1)){
       const value = medicine.fields[key];
       const supported = record.sourceLanguage === 'en-IN' && Object.hasOwn(prescriptionPhrases[key] || {}, value)
         ? prescriptionPhrases[key][value] : null;
       const numericStrength = key === 'strength' && /^[\d.,]+\s*(?:mg|mcg|g|mL|IU)$/u.test(value);
       const detail = prescriptionNode('dd');
       const description = prescriptionNode('span', supported ? supported[index] : value || copy[1]);
       if (!supported && value) description.lang = record.sourceLanguage;
       detail.append(description);
       if (supported){
         phrases.push(labels[index] + ': ' + supported[index]);
         if (supported[4]) detail.append(explainIndicator(supported[4], index, value));
         if (supported[index] !== value){
           const original = prescriptionNode('small', value);
           original.lang = record.sourceLanguage;
           detail.append(original);
         }
       } else if (value && !numericStrength && record.sourceLanguage !== locale){
         detail.append(prescriptionNode('small', copy[2]));
       }
       list.append(prescriptionNode('dt', labels[index]), detail);
     }
     if (phrases.length) spoken.push(medicine.fields.name + '. ' + phrases.join('. '));
     card.append(title, list);
     return card;
   });
   reviewedSpeech = spoken.join('. ');
   ui('listen').disabled = !reviewedSpeech;
   ui('translated').replaceChildren(...blocks);
 }

 function renderHandoff(){
   const record = patient.prescriptions?.find(item => item.id === handoffId && item.reviewedAt);
   ui('handoff').hidden = !record;
   ui('handoff-records').replaceChildren(...(record ? recordedPrescriptionRows(record) : []));
   const complete = record?.medications.every(item => ['dosage','frequency','timing','duration'].every(key => item.fields[key]));
   ui('handoff-status').textContent = complete ? 'Reviewed fields are available. Select the medication below and explicitly confirm its schedule.' :
     'Dose, frequency, timing, or duration is missing. Verify and enter any missing details manually before activating a reminder.';
 }

 function render(){
   const record = currentRecord();
   ui('patient').textContent = patient.name;
   renderRecordPicker(record);
   ui('source-language').value = record?.sourceLanguage || 'en-IN';
   ui('source-language').disabled = !record;
   ui('source-text').value = record?.sourceText || '';
   ui('source-text').disabled = !record;
   ui('raw').hidden = !record?.simulatedText;
   ui('raw-text').textContent = record?.simulatedText || '';
   renderMedications();
   renderReview();
   renderHandoff();
 }

 function openRecord(id){
   stopAudio();
   reviewTicked = false;
   const current = currentRecord();
   if (id !== current?.id) releaseDocument();
   const record = patient.prescriptions?.find(item => item.id === id);
   patient.activePrescriptionId = record?.id;
   if (record?.sample && !documentSource){
     documentSource = {...fictionalPrescription, type:'image/png', sample:true};
     renderDocument();
   }
   get('file-status').textContent = documentSource ? documentSource.name + formatSize(documentSource.size)
     : record?.filename ? 'Original file is no longer attached. Review the recorded fields or select a file to start a new record.' : '';
   ui('scan-status').textContent = record?.sample && !record.simulatedText ?
     'Ready to simulate extraction from the bundled fictional sample.' : '';
   render();
 }

 function refresh(){
   const next = activePatient();
   if (patient !== next){
     releaseDocument();
     handoffId = undefined;
     patient = next;
     openRecord(next.activePrescriptionId);
   } else renderHandoff();
 }

 get('rx').onchange = () => {upload(get('rx').files[0]); get('rx').value = '';};
 ui('drop').ondragover = event => {event.preventDefault(); ui('drop').classList.toggle('dragging', true);};
 ui('drop').ondragleave = () => ui('drop').classList.toggle('dragging', false);
 ui('drop').ondrop = event => {
   event.preventDefault();
   ui('drop').classList.toggle('dragging', false);
   const files = event.dataTransfer.files;
   if (files.length > 1) get('file-status').textContent = 'Select or drop one document at a time.';
   else upload(files[0]);
 };
 ui('replace').onclick = () => get('rx').click();
 get('clear-file').onclick = () => {
   releaseDocument();
   get('rx').value = '';
   get('file-status').textContent = 'File removed. The prescription record is retained in this profile.';
   ui('scan-status').textContent = '';
   get('rx').focus();
 };
 ui('zoom-out').onclick = () => {zoom = Math.max(75, zoom - 25); renderZoom();};
 ui('zoom-in').onclick = () => {zoom = Math.min(200, zoom + 25); renderZoom();};
 ui('sample').onclick = () => {
   releaseDocument();
   const record = newRecord(fictionalPrescription.name, true);
   openRecord(record.id);
   changed();
   ui('scan').focus();
 };
 ui('scan').onclick = () => {
   const record = currentRecord();
   if (!documentSource?.sample || !record?.sample || record.simulatedText) return;
   record.simulatedText = fictionalPrescription.raw;
   addMedication(record, fictionalPrescription.fields, 'simulated');
   invalidateReview(record);
   ui('scan').disabled = true;
   ui('scan-status').textContent = 'Simulation complete. The text is bundled with the fictional sample. Strength and frequency were not recorded.';
   render();
   ui('raw-heading').focus();
 };
 ui('manual').onclick = () => {
   releaseDocument();
   const record = newRecord();
   openRecord(record.id);
   changed();
   ui('source-text').focus();
 };
 ui('records').onchange = () => openRecord(ui('records').value);
 ui('consultation').onchange = () => {
   const record = currentRecord();
   if (record){
     const id = ui('consultation').value;
     record.consultationId = prescriptionConsultations(patient).some(item => item.id === id) ? id : '';
     changed();
   }
 };
 ui('source-text').oninput = () => {
   const record = currentRecord();
   if (!record) return;
   record.sourceText = ui('source-text').value;
   invalidateReview(record);
 };
 ui('source-language').onchange = () => {
   const record = currentRecord();
   if (!record) return;
   record.sourceLanguage = ui('source-language').value;
   invalidateReview(record);
 };
 ui('add').onclick = () => {
   const record = currentRecord() || newRecord();
   const medicine = addMedication(record);
   invalidateReview(record);
   renderRecordPicker(record);
   ui('source-language').disabled = ui('source-text').disabled = false;
   renderMedications(medicine);
 };
 ui('review-check').onchange = () => {reviewTicked = ui('review-check').checked; renderReview();};
 ui('confirm').onclick = () => {
   const record = currentRecord();
   if (!record || record.reviewedAt || !reviewTicked || !record.medications.length ||
     record.medications.some(item => !item.fields.name || item.uncertain)) return;
   record.reviewedAt = new Date().toISOString();
   record.medications.forEach(medicine => {medicine.reviewStatus = 'reviewed';});
   renderReview();
   changed();
   ui('explanation-title').focus();
 };
 ui('target-language').onchange = () => changeLanguage(ui('target-language').value);
 ui('listen').onclick = () => {
   if (reviewedSpeech && currentRecord()?.reviewedAt){
     const index = prescriptionLocales.indexOf(language());
     speak(reviewedSpeech, {status:ui('audio-status'), requireVoice:true, localOnly:true,
       messages:prescriptionText.slice(6,9).map(text => text[index])});
   }
 };
 ui('stop').onclick = () => {stopAudio(); ui('audio-status').textContent = prescriptionText[9][prescriptionLocales.indexOf(language())];};
 ui('to-reminder').onclick = () => {
   if (!currentRecord()?.reviewedAt) return;
   handoffId = currentRecord().id;
   renderHandoff();
   location.hash = 'plan';
 };
 ui('close-handoff').onclick = () => {handoffId = undefined; renderHandoff(); get('schedule').focus();};
 refresh();
 return {refresh, openRecord, renderExplanation, stopAudio};
}
