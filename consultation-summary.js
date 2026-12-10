// Demo interface labels. Medical wording and sample content require qualified bilingual review.
const summaryLabels = {
 'en-IN': 'Consultation summary|Draft|Completed|Summary language|Patient information|Patient-reported symptoms|Body map assessment|Consultation conversation|Doctor’s recorded instructions|Not recorded|Patient nickname|Age|Sex|Reported health information|Patient language|Doctor language|Consultation ID|Started|Ended|Fictional doctor|Status|Visual symptoms|Questionnaire responses|Warning signs selected|Symptom duration|Discomfort type|Overall pain intensity|Body region|Pain intensity|Front|Back|Patient|Doctor|Original|Simulated translation|Translation unavailable. Original text is shown.|Instructions entered|Follow-up recorded|Additional doctor notes|Generated from recorded information. Demo translations require human verification.|Patient view|Doctor view|Fictional sample',
 'hi-IN': 'परामर्श सारांश|मसौदा|पूरा हुआ|सारांश की भाषा|रोगी की जानकारी|रोगी द्वारा बताए गए लक्षण|शरीर का मानचित्र|परामर्श की बातचीत|डॉक्टर के दर्ज निर्देश|दर्ज नहीं किया गया|रोगी का उपनाम|आयु|लिंग|बताई गई स्वास्थ्य जानकारी|रोगी की भाषा|डॉक्टर की भाषा|परामर्श आईडी|शुरू हुआ|समाप्त हुआ|काल्पनिक डॉक्टर|स्थिति|चित्रों से चुने गए लक्षण|प्रश्नावली के उत्तर|चुने गए चेतावनी संकेत|लक्षणों की अवधि|तकलीफ़ का प्रकार|दर्द की कुल तीव्रता|शरीर का हिस्सा|दर्द की तीव्रता|सामने|पीछे|रोगी|डॉक्टर|मूल संदेश|डेमो अनुवाद|अनुवाद उपलब्ध नहीं है। मूल पाठ दिखाया गया है।|दर्ज निर्देश|दर्ज आगे की देखभाल|डॉक्टर के अतिरिक्त नोट|दर्ज जानकारी से तैयार। डेमो अनुवाद की मानव समीक्षा आवश्यक है।|रोगी की भाषा|डॉक्टर की भाषा|काल्पनिक उदाहरण',
 'ta-IN': 'ஆலோசனைச் சுருக்கம்|வரைவு|முடிந்தது|சுருக்க மொழி|நோயாளியின் தகவல்|நோயாளி தெரிவித்த அறிகுறிகள்|உடல் வரைபட மதிப்பீடு|ஆலோசனை உரையாடல்|மருத்துவரின் பதிவுசெய்த அறிவுறுத்தல்கள்|பதிவு செய்யப்படவில்லை|நோயாளியின் புனைப்பெயர்|வயது|பாலினம்|தெரிவித்த உடல்நலத் தகவல்|நோயாளியின் மொழி|மருத்துவரின் மொழி|ஆலோசனை அடையாள எண்|தொடங்கியது|முடிந்தது|கற்பனை மருத்துவர்|நிலை|படங்களில் தேர்ந்தெடுத்த அறிகுறிகள்|கேள்வித்தாள் பதில்கள்|தேர்ந்தெடுத்த எச்சரிக்கை அறிகுறிகள்|அறிகுறிகளின் காலம்|அசௌகரிய வகை|ஒட்டுமொத்த வலியின் தீவிரம்|உடல் பகுதி|வலியின் தீவிரம்|முன்பக்கம்|பின்பக்கம்|நோயாளி|மருத்துவர்|மூலச் செய்தி|மாதிரி மொழிபெயர்ப்பு|மொழிபெயர்ப்பு இல்லை. மூல உரை காட்டப்படுகிறது.|பதிவுசெய்த அறிவுறுத்தல்கள்|பதிவுசெய்த தொடர் பராமரிப்பு|மருத்துவரின் கூடுதல் குறிப்புகள்|பதிவுசெய்த தகவலில் இருந்து உருவாக்கப்பட்டது. மாதிரி மொழிபெயர்ப்புகளை மனிதர் சரிபார்க்க வேண்டும்.|நோயாளி மொழியில்|மருத்துவர் மொழியில்|கற்பனை மாதிரி',
 'kn-IN': 'ಸಮಾಲೋಚನೆಯ ಸಾರಾಂಶ|ಕರಡು|ಪೂರ್ಣಗೊಂಡಿದೆ|ಸಾರಾಂಶದ ಭಾಷೆ|ರೋಗಿಯ ಮಾಹಿತಿ|ರೋಗಿ ತಿಳಿಸಿದ ಲಕ್ಷಣಗಳು|ದೇಹದ ನಕ್ಷೆಯ ಮೌಲ್ಯಮಾಪನ|ಸಮಾಲೋಚನೆಯ ಸಂಭಾಷಣೆ|ವೈದ್ಯರು ದಾಖಲಿಸಿದ ಸೂಚನೆಗಳು|ದಾಖಲಾಗಿಲ್ಲ|ರೋಗಿಯ ಅಡ್ಡಹೆಸರು|ವಯಸ್ಸು|ಲಿಂಗ|ತಿಳಿಸಿದ ಆರೋಗ್ಯ ಮಾಹಿತಿ|ರೋಗಿಯ ಭಾಷೆ|ವೈದ್ಯರ ಭಾಷೆ|ಸಮಾಲೋಚನೆಯ ಗುರುತು ಸಂಖ್ಯೆ|ಆರಂಭ|ಮುಕ್ತಾಯ|ಕಾಲ್ಪನಿಕ ವೈದ್ಯರು|ಸ್ಥಿತಿ|ಚಿತ್ರಗಳಿಂದ ಆಯ್ದ ಲಕ್ಷಣಗಳು|ಪ್ರಶ್ನಾವಳಿಯ ಉತ್ತರಗಳು|ಆಯ್ದ ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳು|ಲಕ್ಷಣಗಳ ಅವಧಿ|ಅಸ್ವಸ್ಥತೆಯ ವಿಧ|ಒಟ್ಟಾರೆ ನೋವಿನ ತೀವ್ರತೆ|ದೇಹದ ಭಾಗ|ನೋವಿನ ತೀವ್ರತೆ|ಮುಂಭಾಗ|ಹಿಂಭಾಗ|ರೋಗಿ|ವೈದ್ಯರು|ಮೂಲ ಸಂದೇಶ|ಮಾದರಿ ಅನುವಾದ|ಅನುವಾದ ಲಭ್ಯವಿಲ್ಲ. ಮೂಲ ಪಠ್ಯವನ್ನು ತೋರಿಸಲಾಗಿದೆ.|ದಾಖಲಿಸಿದ ಸೂಚನೆಗಳು|ದಾಖಲಿಸಿದ ಮುಂದಿನ ಆರೈಕೆ|ವೈದ್ಯರ ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪಣಿಗಳು|ದಾಖಲಿತ ಮಾಹಿತಿಯಿಂದ ರಚಿಸಲಾಗಿದೆ. ಮಾದರಿ ಅನುವಾದಗಳನ್ನು ಮಾನವರು ಪರಿಶೀಲಿಸಬೇಕು.|ರೋಗಿಯ ಭಾಷೆಯಲ್ಲಿ|ವೈದ್ಯರ ಭಾಷೆಯಲ್ಲಿ|ಕಾಲ್ಪನಿಕ ಮಾದರಿ'
};
const summaryKeys = [
 'title','draft','completed','language','patientInfo','symptoms','body','conversation','doctorNotes','missing',
 'nickname','age','sex','health','patientLanguage','doctorLanguage','id','started','ended','doctor','status',
 'visual','questionnaire','warning','duration','discomfort','overallIntensity','region','intensity','front','back',
 'patient','doctorRole','original','translated','unsupported','instructions','followUp','notes','footer',
 'patientView','doctorView','sample'
];
const summaryLanguageCodes = Object.keys(consultationLanguages);
const summaryLanguages = ['English', 'हिन्दी', 'தமிழ்', 'ಕನ್ನಡ'];
const summaryAdditional = ['Additional patient information','रोगी की अतिरिक्त जानकारी','நோயாளியின் கூடுதல் தகவல்','ರೋಗಿಯ ಹೆಚ್ಚುವರಿ ಮಾಹಿತಿ'];
const summaryHistory = ['Consultation record','परामर्श रिकॉर्ड','ஆலோசனைப் பதிவு','ಸಮಾಲೋಚನೆಯ ದಾಖಲೆ'];
const summaryQuestionnaire = {
 'en-IN': ['Cough','Runny or stuffy nose','Sneezing','Fever or chills','Body aches','Sudden onset','Emergency warning-sign checkbox','Worsening symptoms or fever lasting over 4 days'],
 'hi-IN': ['खाँसी','नाक बहना या बंद होना','छींक आना','बुखार या ठंड लगना','बदन दर्द','अचानक शुरू होना','आपात चेतावनी संकेत का विकल्प','बढ़ते लक्षण या चार दिन से अधिक बुखार'],
 'ta-IN': ['இருமல்','மூக்கு ஒழுகுதல் அல்லது அடைப்பு','தும்மல்','காய்ச்சல் அல்லது குளிர் நடுக்கம்','உடல் வலி','திடீரெனத் தொடங்கியது','அவசர எச்சரிக்கை அறிகுறிக்கான தேர்வு','மோசமடையும் அறிகுறிகள் அல்லது நான்கு நாட்களுக்கு மேல் நீடிக்கும் காய்ச்சல்'],
 'kn-IN': ['ಕೆಮ್ಮು','ಮೂಗು ಸೋರುವುದು ಅಥವಾ ಕಟ್ಟಿಕೊಳ್ಳುವುದು','ಸೀನು','ಜ್ವರ ಅಥವಾ ಚಳಿ','ಮೈ ಕೈ ನೋವು','ಇದ್ದಕ್ಕಿದ್ದಂತೆ ಆರಂಭ','ತುರ್ತು ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣದ ಆಯ್ಕೆ','ಹೆಚ್ಚುತ್ತಿರುವ ಲಕ್ಷಣಗಳು ಅಥವಾ ನಾಲ್ಕು ದಿನಗಳಿಗಿಂತ ಹೆಚ್ಚು ಜ್ವರ']
};
const summaryDiscomfort = {
 'hi-IN': ['दर्द','दबाव','जलन','खुजली','झुनझुनी','अन्य तकलीफ़'],
 'ta-IN': ['வலி','அழுத்தம்','எரிச்சல்','அரிப்பு','முள் குத்தும் உணர்வு','பிற அசௌகரியம்'],
 'kn-IN': ['ನೋವು','ಒತ್ತಡ','ಉರಿ','ತುರಿಕೆ','ಜುಮ್ಮೆನಿಸುವಿಕೆ','ಇತರೆ ಅಸ್ವಸ್ಥತೆ']
};

function captureConsultationSummary(session){
 return structuredClone({
   id:session.id, patientId:session.patientId, doctor:{...demoDoctor}, startedAt:session.startedAt,
   endedAt:session.endedAt, patientLanguage:session.patientLanguage, doctorLanguage:session.doctorLanguage,
   status:session.status, simulated:session.simulated, patientReport:session.patientReport,
   messages:session.messages, doctorEntries:session.doctorEntries || {}
 });
}

function createCompactBodyMap(sideRegions, side, areas, label){
 const svg = (tag, attributes) => {
   const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
   Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, String(value)));
   return node;
 };
 const figure = document.createElement('figure');
 const map = svg('svg', {viewBox:'0 0 260 320', 'aria-hidden':'true', focusable:'false'});
 map.append(svg('use', {href:'#body-silhouette', class:'summary-silhouette'}));
 map.append(svg('use', {href:side === 'front' ? '#body-face-detail' : '#body-spine-detail', class:'summary-map-detail'}));
 for (const [name, x, y] of sideRegions){
   const number = areas.indexOf(name) + 1;
   if (!number) continue;
   map.append(svg('circle', {cx:x * 2.6, cy:y * 3.2, r:15}));
   const marker = svg('text', {x:x * 2.6, y:y * 3.2, 'text-anchor':'middle', 'dominant-baseline':'central'});
   marker.textContent = String(number);
   map.append(marker);
 }
 const caption = document.createElement('figcaption');
 caption.textContent = label;
 figure.append(map, caption);
 return figure;
}


function initConsultationSummary({get, regions}){
 const ui = id => get('summary-' + id);
 let currentSession;
 let displayedSession;
 let availableSessions = [];
 let locale;
 let open = false;
 const regionNames = Object.values(regions).flat().map(([name]) => name);
 const languageName = code => summaryLanguages[summaryLanguageCodes.indexOf(code)] || code;
 const regionName = name => symptomRegionNames[locale]?.split('|')[regionNames.indexOf(name)] || name;
 const symptomName = ({id, label}) => visualSymptoms.find(([key]) => key === id)?.[summaryLanguageCodes.indexOf(locale) + 1] || label;
 const make = (tag, text) => {
   const node = document.createElement(tag);
   if (text !== undefined) node.textContent = text;
   return node;
 };

 function render(){
   if (!open || !currentSession) return;
   const record = displayedSession.completedSummary || captureConsultationSummary(displayedSession);
   const report = record.patientReport;
   const copy = summaryLabels[locale].split('|');
   const t = Object.fromEntries(summaryKeys.map((key, index) => [key, copy[index]]));
   const formatDate = value => value ? new Date(value).toLocaleString(locale) : '';
   const listed = entries => entries?.length ? new Intl.ListFormat(locale).format(entries) : '';
   const showValue = (value, language) => {
     const node = make('span', String(value === '' || value == null ? t.missing : value));
     if (value && language) node.lang = language;
     return node;
   };
   const fields = rows => {
     const list = make('dl');
     for (const [label, value, language] of rows){
       const detail = make('dd');
       detail.append(showValue(value, language));
       list.append(make('dt', label), detail);
     }
     return list;
   };
   const section = (label, ...content) => {
     const block = make('section');
     block.append(make('h4', label), ...content);
     return block;
   };
   ui('panel').lang = locale;
   ui('title').textContent = t.title;
   ui('language-label').textContent = t.language;
   ui('patient-view').textContent = t.patientView;
   ui('doctor-view').textContent = t.doctorView;
   ui('language').value = locale;
   ui('footer').textContent = t.footer;
   ui('history-label').textContent = summaryHistory[summaryLanguageCodes.indexOf(locale)];
   ui('history-field').hidden = availableSessions.length < 2;
   ui('history').replaceChildren(...availableSessions.map(session => {
     const option = make('option', session.id + ' · ' + formatDate(session.startedAt));
     option.value = session.id;
     return option;
   }));
   ui('history').value = displayedSession.id;

   const patient = section(t.patientInfo, fields([
     [t.nickname, report.nickname], [t.age, report.age], [t.sex, report.sex, 'en-IN'],
     [t.health, listed(report.conditions), 'en-IN'],
     [t.patientLanguage, languageName(record.patientLanguage)], [t.doctorLanguage, languageName(record.doctorLanguage)],
     [t.id, record.id], [t.started, formatDate(record.startedAt)], [t.ended, formatDate(record.endedAt)],
     [t.doctor, record.doctor.name + ' · ' + record.doctor.specialty, 'en-IN'],
     [t.status, [record.status === 'ended' ? t.completed : t.draft, record.simulated && t.sample].filter(Boolean).join(' · ')]
   ]));
   const questionnaire = summaryQuestionnaire[locale];
   const duration = record.simulated && report.duration === 'Two days' ? consultationPhrase('two-days', locale) : report.duration;
   const discomfortIndex = ['Pain','Pressure','Burning','Itching','Tingling','Other discomfort'].indexOf(report.discomfort);
   const discomfort = summaryDiscomfort[locale]?.[discomfortIndex] || report.discomfort;
   const symptoms = section(t.symptoms, fields([
     [t.visual, listed(report.symptoms.map(symptom => symptomName(symptom) +
       (symptom.bodyArea ? ' (' + regionName(symptom.bodyArea) + ')' : '')))],
     [t.questionnaire, listed(report.questionnaire?.map(index => questionnaire[index]))],
     [t.warning, listed(report.warningSigns?.map(index => questionnaire[index]))],
     [t.duration, duration], [t.discomfort, discomfort],
     [summaryAdditional[summaryLanguageCodes.indexOf(locale)] + ' (' + t.original + ')', report.additional]
   ]));
   const body = section(t.body, fields([[t.overallIntensity, report.painIntensity === '' ? '' : report.painIntensity + ' / 10']]));
   if (report.bodyAreas.length){
     const maps = make('div');
     maps.className = 'summary-body-maps';
     for (const side of ['front', 'back']){
       if (regions[side].some(([name]) => report.bodyAreas.includes(name))) maps.append(createCompactBodyMap(regions[side], side, report.bodyAreas, t[side]));
     }
     const table = make('table');
     const head = make('thead');
     const headers = make('tr');
     for (const label of ['#', t.region, t.intensity]){
       const th = make('th', label);
       th.scope = 'col';
       headers.append(th);
     }
     head.append(headers);
     const rows = make('tbody');
     report.bodyAreas.forEach((name, index) => {
       const intensity = report.regionIntensity?.[name];
       const row = make('tr');
       row.append(make('td', String(index + 1)), make('td', regionName(name)), make('td', intensity == null ? t.missing : intensity + ' / 10'));
       rows.append(row);
     });
     table.append(head, rows);
     body.append(maps, table);
   } else body.append(make('p', t.missing));
   const conversation = section(t.conversation);
   if (!record.messages.length) conversation.append(make('p', t.missing));
   else {
     const list = make('ol');
     for (const message of record.messages){
       const item = make('li');
       const speaker = message.speaker === 'patient' ? t.patient : t.doctorRole;
       const translated = message.sourceLanguage === locale ? null
         : message.phraseKey ? consultationPhrase(message.phraseKey, locale)
         : message.targetLanguage === locale ? message.translation : null;
       const rows = [[t.original + ' (' + languageName(message.sourceLanguage) + ')', message.original, message.sourceLanguage]];
       if (translated) rows.push([t.translated + ' (' + languageName(locale) + ')', translated, locale]);
       item.append(make('strong', speaker + ' · ' + formatDate(message.at)), fields(rows));
       if (!translated && message.sourceLanguage !== locale) item.append(make('p', t.unsupported));
       list.append(item);
     }
     conversation.append(list);
   }
   const notes = section(t.doctorNotes, fields(['instructions','followUp','notes'].map(key => {
     const entry = record.doctorEntries[key];
     return [t[key], entry?.text, entry?.language];
   })));
   if (Object.values(record.doctorEntries).some(entry => entry.text && entry.language !== locale)){
     notes.append(make('p', t.unsupported));
   }
   ui('content').replaceChildren(patient, symptoms, body, conversation, notes);
 }

 function changeLanguage(value){
   locale = value;
   render();
 }
 function update(session, sessions){
   availableSessions = sessions.filter(record => record.status !== 'pending');
   if (session !== currentSession){
     currentSession = session;
     displayedSession = session;
     open = false;
     locale = session?.patientLanguage || 'en-IN';
     ui('content').replaceChildren();
     ui('history').replaceChildren();
   }
   ui('generate').disabled = !session || session.status === 'pending';
   ui('generate').textContent = session?.status === 'active' ? 'Preview draft summary' : 'Generate Consultation Summary';
   ui('panel').hidden = !open;
   render();
 }
 ui('language').replaceChildren(...summaryLanguageCodes.map((code, index) => {
   const option = make('option', summaryLanguages[index]);
   option.value = option.lang = code;
   return option;
 }));
 ui('language').onchange = () => changeLanguage(ui('language').value);
 ui('patient-view').onclick = () => changeLanguage(displayedSession.patientLanguage);
 ui('doctor-view').onclick = () => changeLanguage(displayedSession.doctorLanguage);
 ui('history').onchange = () => {
   displayedSession = availableSessions.find(session => session.id === ui('history').value) || currentSession;
   changeLanguage(displayedSession.patientLanguage);
 };
 function openRecord(record){
   if (!record || record.status === 'pending') return;
   if (record.status === 'ended') record.summaryGeneratedAt ??= new Date().toISOString();
   open = true;
   displayedSession = record;
   update(currentSession, availableSessions);
   ui('title').focus();
 }
 ui('generate').onclick = () => openRecord(currentSession);
 return {update, openRecord};
}
