const visualSymptoms = [
 ['fever', 'Fever', 'बुखार', 'காய்ச்சல்', 'ಜ್ವರ', 'M14 18V6a2 2 0 0 0-4 0v12a4 4 0 1 0 4 0ZM12 11v9m5-13h4m-4 4h3', 3],
 ['headache', 'Headache', 'सिरदर्द', 'தலைவலி', 'ತಲೆನೋವು', 'M8 26v-5l-3-1 3-6a8 8 0 0 1 15 2v10M17 6l-3 7h4l-2 6'],
 ['cough', 'Cough', 'खाँसी', 'இருமல்', 'ಕೆಮ್ಮು', 'M5 27v-6a8 8 0 1 1 13-7l3 3-4 2v4h-5v4m10-7 4-2m-4 5h5m-5 2 4 2', 0],
 ['sore-throat', 'Sore throat', 'गले में दर्द', 'தொண்டை வலி', 'ಗಂಟಲು ನೋವು', 'M10 5v8l-5 4v10h19V17l-5-4V5m-9 11 4 2 4-2m-4 4v4'],
 ['runny-nose', 'Runny nose', 'नाक बहना', 'மூக்கு ஒழுகுதல்', 'ಮೂಗು ಸೋರುವುದು', 'M13 5v7l-6 6a3 3 0 0 0 3 3h8m3-3c-7 7-3 11 0 11s7-4 0-11Z', 1],
 ['chest-pain', 'Chest pain', 'सीने में दर्द', 'நெஞ்சு வலி', 'ಎದೆ ನೋವು', 'M10 5v4L5 12v15h20V12l-5-3V5M8 18h5l2-5 2 9 2-4h3'],
 ['stomach-pain', 'Stomach pain', 'पेट दर्द', 'வயிற்று வலி', 'ಹೊಟ್ಟೆ ನೋವು', 'M10 5c0 7 3 9 6 8s3-4 6-3c6 2 3 12-3 14-5 2-7-2-12 3m10-9 2-2m-5 1v-3'],
 ['nausea', 'Nausea', 'जी मिचलाना', 'குமட்டல்', 'ವಾಕರಿಕೆ', 'M9 19a9 9 0 1 1 16-6m-15 0h1m7 0h1m-8 5q3-3 6 0m-9 6q4-4 8 0t8 0'],
 ['vomiting', 'Vomiting', 'उल्टी', 'வாந்தி', 'ವಾಂತಿ', 'M5 23v-4a8 8 0 1 1 13-7l3 3-5 2v4h-4v2m6-3 6 2m-5 1 4 3m-6 0 2 2'],
 ['dizziness', 'Dizziness', 'चक्कर आना', 'தலைச்சுற்றல்', 'ತಲೆ ಸುತ್ತುವುದು', 'M10 27v-4a8 8 0 1 1 12-7l3 3-5 2v4h-5v2M5 9c-6-3 2-8 11-6s10 6 3 7'],
 ['breathing-difficulty', 'Breathing difficulty', 'साँस लेने में कठिनाई', 'மூச்சுத் திணறல்', 'ಉಸಿರಾಟದ ತೊಂದರೆ', 'M15 5v11m0-3-5 6m5-6 5 6M12 13c-4-7-10 3-10 10 0 5 10 4 10-1m6-9c4-7 10 3 10 10 0 5-10 4-10-1'],
 ['fatigue', 'Fatigue', 'थकान', 'சோர்வு', 'ದಣಿವು', 'M5 9h19v13H5Zm19 4h3v5h-3M8 12v7m3-3h4'],
 ['joint-pain', 'Joint pain', 'जोड़ों में दर्द', 'மூட்டு வலி', 'ಕೀಲು ನೋವು', 'M5 5l8 8a4 4 0 0 1 1 5l-6 8m2-22 8 8a7 7 0 0 1 1 8l-5 7m8-14 4-3m-3 7h5m-6 4 4 3'],
 ['skin-irritation', 'Skin irritation', 'त्वचा में जलन', 'தோல் எரிச்சல்', 'ಚರ್ಮದ ಕಿರಿಕಿರಿ', 'M5 22q3-3 6 0t6 0 6 0m-18 4h18M9 11h1m7 5h1m3-7h1m-8-4h1m-7 12h1'],
 ['body-aches', 'Body aches', 'बदन दर्द', 'உடல் வலி', 'ಮೈ ಕೈ ನೋವು', 'M17 6a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Zm-8 8 5-3 6 3m-6-3v8l-4 8m4-8 5 8M4 12l2 2-2 2m22 2-2 2 2 2', 4],
 ['other', 'Other discomfort', 'अन्य तकलीफ़', 'பிற அசௌகரியம்', 'ಇತರೆ ಅಸ್ವಸ್ಥತೆ', 'M26 14a11 11 0 0 1-11 11H5l2-4a11 11 0 1 1 19-7ZM10 14h1m4 0h1m4 0h1']
];

// Local demonstration translations. Have a qualified bilingual reviewer verify the medical wording before clinical use.
const symptomCopy = {
 'en-IN': 'Show us how you feel|Choose the pictures that describe how you feel.|Language|Search symptoms|No matching symptoms.|Your symptom report|Selected symptoms|Body map areas|None selected|Link a marked area|Use the body map above to mark an area.|Listen to symptoms|Clear symptoms|Save symptom report|Saved report|Saved for this profile until reload.|Patient report only. Demo translations need human verification.|Audio unavailable. The symptom names are shown on screen.|Playing symptom names…|Audio finished.',
 'hi-IN': 'बताएँ कि आप कैसा महसूस कर रहे हैं|अपनी तकलीफ़ दिखाने वाले चित्र चुनें।|भाषा|लक्षण खोजें|कोई मिलता-जुलता लक्षण नहीं मिला।|आपके लक्षणों की रिपोर्ट|चुने गए लक्षण|शरीर के चिह्नित हिस्से|कुछ नहीं चुना|चिह्नित हिस्सा जोड़ें|ऊपर शरीर के चित्र पर एक हिस्सा चिह्नित करें।|लक्षण सुनें|लक्षण हटाएँ|लक्षणों की रिपोर्ट सहेजें|सहेजी गई रिपोर्ट|पेज दोबारा लोड होने तक इस प्रोफ़ाइल में सहेजी गई है।|यह रोगी की रिपोर्ट है। डेमो के अनुवाद की मानव समीक्षा आवश्यक है।|ऑडियो उपलब्ध नहीं है। लक्षणों के नाम स्क्रीन पर हैं।|लक्षणों के नाम सुनाए जा रहे हैं…|ऑडियो समाप्त।',
 'ta-IN': 'நீங்கள் எப்படி உணர்கிறீர்கள் என்பதைக் காட்டுங்கள்|உங்கள் அறிகுறிகளைக் காட்டும் படங்களைத் தேர்ந்தெடுக்கவும்.|மொழி|அறிகுறிகளைத் தேடுங்கள்|பொருந்தும் அறிகுறிகள் இல்லை.|உங்கள் அறிகுறி அறிக்கை|தேர்ந்தெடுத்த அறிகுறிகள்|உடல் வரைபடப் பகுதிகள்|எதுவும் தேர்ந்தெடுக்கப்படவில்லை|குறித்த பகுதியை இணைக்கவும்|மேலே உள்ள உடல் வரைபடத்தில் ஒரு பகுதியைக் குறிக்கவும்.|அறிகுறிகளைக் கேளுங்கள்|அறிகுறிகளை நீக்கவும்|அறிகுறி அறிக்கையைச் சேமிக்கவும்|சேமித்த அறிக்கை|பக்கத்தை மீண்டும் ஏற்றும் வரை இந்தச் சுயவிவரத்தில் சேமிக்கப்பட்டுள்ளது.|இது நோயாளியின் அறிக்கை. மாதிரி மொழிபெயர்ப்புகளை மனிதர் சரிபார்க்க வேண்டும்.|ஒலி கிடைக்கவில்லை. அறிகுறிகளின் பெயர்கள் திரையில் உள்ளன.|அறிகுறிகளின் பெயர்கள் வாசிக்கப்படுகின்றன…|ஒலி முடிந்தது.',
 'kn-IN': 'ನಿಮಗೆ ಹೇಗನಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ತೋರಿಸಿ|ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ತೋರಿಸುವ ಚಿತ್ರಗಳನ್ನು ಆರಿಸಿ.|ಭಾಷೆ|ಲಕ್ಷಣಗಳನ್ನು ಹುಡುಕಿ|ಹೊಂದುವ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ.|ನಿಮ್ಮ ಲಕ್ಷಣಗಳ ವರದಿ|ಆಯ್ದ ಲಕ್ಷಣಗಳು|ದೇಹದ ನಕ್ಷೆಯ ಭಾಗಗಳು|ಏನನ್ನೂ ಆಯ್ಕೆ ಮಾಡಿಲ್ಲ|ಗುರುತಿಸಿದ ಭಾಗವನ್ನು ಜೋಡಿಸಿ|ಮೇಲಿನ ದೇಹದ ನಕ್ಷೆಯಲ್ಲಿ ಒಂದು ಭಾಗವನ್ನು ಗುರುತಿಸಿ.|ಲಕ್ಷಣಗಳನ್ನು ಕೇಳಿ|ಲಕ್ಷಣಗಳ ಆಯ್ಕೆ ತೆರವುಗೊಳಿಸಿ|ಲಕ್ಷಣಗಳ ವರದಿ ಉಳಿಸಿ|ಉಳಿಸಿದ ವರದಿ|ಪುಟವನ್ನು ಮರುಲೋಡ್ ಮಾಡುವವರೆಗೆ ಈ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.|ಇದು ರೋಗಿಯ ವರದಿ. ಮಾದರಿ ಅನುವಾದಗಳನ್ನು ಮಾನವರು ಪರಿಶೀಲಿಸಬೇಕು.|ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ಲಕ್ಷಣಗಳ ಹೆಸರುಗಳು ಪರದೆಯಲ್ಲಿವೆ.|ಲಕ್ಷಣಗಳ ಹೆಸರುಗಳನ್ನು ಓದಲಾಗುತ್ತಿದೆ…|ಧ್ವನಿ ಮುಗಿದಿದೆ.'
};

const symptomRegionNames = {
 'hi-IN': 'सिर|गला|सीना|पेट|बाँहें या हाथ|पैर|सिर का पिछला हिस्सा|गर्दन का पिछला हिस्सा|पीठ का ऊपरी हिस्सा|पीठ का निचला हिस्सा|बाँहों का पिछला हिस्सा|पैरों का पिछला हिस्सा',
 'ta-IN': 'தலை|தொண்டை|நெஞ்சு|வயிறு|கைகள்|கால்கள்|தலையின் பின்பகுதி|கழுத்தின் பின்பகுதி|மேல் முதுகு|கீழ் முதுகு|கைகளின் பின்பகுதி|கால்களின் பின்பகுதி',
 'kn-IN': 'ತಲೆ|ಗಂಟಲು|ಎದೆ|ಹೊಟ್ಟೆ|ತೋಳುಗಳು ಅಥವಾ ಕೈಗಳು|ಕಾಲುಗಳು ಅಥವಾ ಪಾದಗಳು|ತಲೆಯ ಹಿಂಭಾಗ|ಕುತ್ತಿಗೆಯ ಹಿಂಭಾಗ|ಬೆನ್ನಿನ ಮೇಲ್ಭಾಗ|ಬೆನ್ನಿನ ಕೆಳಭಾಗ|ತೋಳುಗಳ ಹಿಂಭಾಗ|ಕಾಲುಗಳ ಹಿಂಭಾಗ'
};

const symptomPictogram = path => '<svg viewBox="0 0 30 30" aria-hidden="true" focusable="false"><path d="' + path + '"/></svg>';

function initSymptomReport({get, currentProfile, selectedAreas, regionNames, speak, invalidateAssessment, changeLanguage}){
 const languages = ['en-IN', 'hi-IN', 'ta-IN', 'kn-IN'];
 const uiIds = ['title','help','language-label','search-label','empty','summary-title','count-label','areas-label','none','link-label','link-help','audio','clear','save','saved-title','saved-note','review'];
 const questionnaire = index => get('symptom-' + index);
 const row = name => get('visual-' + name);
 const names = new Map();
 const cards = new Map();
 const links = new Map();
 let copy;
 let locale;
 let active;

 function report(){
   const bodyAreas = [...selectedAreas];
   return {
     bodyAreas,
     symptoms: visualSymptoms.filter(([key,,,,,, index]) =>
       index === undefined ? active.visualDraft.includes(key) : questionnaire(index).checked
     ).map(([key]) => ({id:key, bodyArea:bodyAreas.includes(links.get(key)) ? links.get(key) : null}))
   };
 }

 function regionName(name){
   return symptomRegionNames[locale]?.split('|')[regionNames.indexOf(name)] || name;
 }

 function filter(){
   const query = row('search').value.trim().normalize().toLocaleLowerCase(locale);
   let visible = 0;
   visualSymptoms.forEach(([key, english]) => {
     const card = cards.get(key);
     card.hidden = ![names.get(key), english].some(label => label.normalize().toLocaleLowerCase(locale).includes(query));
     if (!card.hidden) visible++;
   });
   row('empty').hidden = visible > 0;
 }

 function renderSaved(){
   const saved = active.savedSymptomReport;
   row('saved').hidden = !saved;
   if (!saved) return;
   row('saved-areas').textContent = saved.bodyAreas.map(regionName).join(', ') || copy[8];
   row('saved-list').replaceChildren(...saved.symptoms.map(({id:key, bodyArea}) => {
     const item = document.createElement('li');
     item.textContent = names.get(key) + (bodyArea ? ' — ' + regionName(bodyArea) : '');
     return item;
   }));
 }

 function render(){
   const {symptoms, bodyAreas} = report();
   const selected = new Set(symptoms.map(symptom => symptom.id));
   for (const [key, area] of links){
     if (!selected.has(key) || !selectedAreas.has(area)) links.delete(key);
   }
   for (const [key, card] of cards) card.setAttribute('aria-pressed', String(selected.has(key)));
   row('count').textContent = String(symptoms.length);
   row('areas').textContent = bodyAreas.map(regionName).join(', ') || copy[8];
   row('none').hidden = symptoms.length > 0;
   row('link-help').hidden = !symptoms.length || !!bodyAreas.length;
   row('audio').disabled = !symptoms.length;
   row('clear').disabled = !symptoms.length && !active.savedSymptomReport;
   row('save').disabled = !symptoms.length && !bodyAreas.length;
   row('selected').replaceChildren(...symptoms.map(({id:key, bodyArea}) => {
     const item = document.createElement('li');
     item.textContent = names.get(key);
     if (!bodyAreas.length) return item;
     const select = document.createElement('select');
     select.id = 'visual-region-' + key;
     select.setAttribute('aria-label', names.get(key) + ' — ' + copy[9]);
     for (const area of ['', ...bodyAreas]){
       const option = document.createElement('option');
       option.value = area;
       option.textContent = area ? regionName(area) : copy[9];
       select.append(option);
     }
     select.value = bodyArea || '';
     select.onchange = () => {
       if (selectedAreas.has(select.value)) links.set(key, select.value);
       else links.delete(key);
     };
     item.append(select);
     return item;
   }));
   renderSaved();
 }

 function setLanguage(value){
   locale = value;
   copy = symptomCopy[locale].split('|');
   row('section').lang = locale;
   row('language').value = locale;
   uiIds.forEach((name, index) => { row(name).textContent = copy[index]; });
   row('saved-areas-label').textContent = copy[7];
   row('search').placeholder = copy[3];
   row('audio-status').textContent = '';
   visualSymptoms.forEach(([key, ...labels]) => {
     const label = labels[languages.indexOf(locale)];
     names.set(key, label);
     cards.get(key).lastElementChild.textContent = label;
   });
   filter();
   render();
 }

 function loadProfile(){
   active = currentProfile();
   active.visualDraft ??= [];
   links.clear();
   for (const [, , , , , , index] of visualSymptoms){
     if (index !== undefined) questionnaire(index).checked = (active.visualQuestionnaire || []).includes(index);
   }
   row('search').value = '';
   row('audio-status').textContent = '';
   filter();
   render();
 }

 function saveDraft(){
   active.visualQuestionnaire = visualSymptoms.flatMap(([, , , , , , index]) =>
     index !== undefined && questionnaire(index).checked ? [index] : []
   );
 }

 for (const [key, , , , , path, index] of visualSymptoms){
   const card = document.createElement('button');
   card.type = 'button';
   card.className = 'soft visual-symptom-card';
   card.innerHTML = symptomPictogram(path);
   card.append(document.createElement('span'));
   card.onclick = () => {
     if (index !== undefined){
       questionnaire(index).checked = !questionnaire(index).checked;
       invalidateAssessment();
     } else {
       active.visualDraft = active.visualDraft.includes(key)
         ? active.visualDraft.filter(symptom => symptom !== key)
         : [...active.visualDraft, key];
     }
     render();
   };
   cards.set(key, card);
   row('cards').append(card);
 }
 row('search').oninput = filter;
 row('search').onkeydown = event => { if (event.key === 'Enter') event.preventDefault(); };
 row('language').onchange = () => changeLanguage(row('language').value);
 row('audio').onclick = () => speak(report().symptoms.map(({id:key}) => names.get(key)).join(', '),
   {status:row('audio-status'), messages:copy.slice(17), requireVoice:true});
 row('save').onclick = () => {
   active.savedSymptomReport = report();
     (active.symptomSavedTimes ??= []).push(Date.now());
   renderSaved();
 };
 row('clear').onclick = () => {
   active.visualDraft = [];
   active.visualQuestionnaire = [];
   delete active.savedSymptomReport;
   loadProfile();
   invalidateAssessment();
   row('search').focus();
 };

 active = currentProfile();
 active.visualDraft ??= [];
 setLanguage(get('language').value);
 return {render, setLanguage, saveDraft, loadProfile, report};
}
