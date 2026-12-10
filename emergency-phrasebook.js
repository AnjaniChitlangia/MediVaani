const phrasebookLanguages = {
 'en-IN':'English', 'hi-IN':'हिन्दी', 'ta-IN':'தமிழ்', 'kn-IN':'ಕನ್ನಡ'
};
const phrasebookCategories = {
 general:['General emergency assistance','M8 3h8v5h5v8h-5v5H8v-5H3V8h5z'],
 breathing:['Breathing difficulties','M12 3v8m0 0-3 3m3-3 3 3M9 9C5 5 2 13 3 18c1 4 6 3 7-1m5-8c4-4 7 4 6 9-1 4-6 3-7-1'],
 pain:['Pain and discomfort','M3 12h5l3-7 3 14 3-7h4'],
 allergy:['Allergies','M12 3 2 21h20zM12 9v5m0 3v1'],
 injury:['Injuries and bleeding','M12 3c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12z'],
 conditions:['Existing medical conditions','M4 4h16v16H4zm3 8h3l2-4 2 8 2-4h2'],
 medication:['Medication-related communication','M6 18a5 5 0 0 1 0-7l5-5a5 5 0 0 1 7 7l-5 5a5 5 0 0 1-7 0zm3-10 7 7'],
 transport:['Hospital and ambulance assistance','M3 17V7h11v10m0-7h4l3 3v4H3m5-8v5m-2-2h4m-2 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'],
 communication:['Communication with doctors','M4 5h16v11h-8l-5 4v-4H4zm4 5h8m-8 3h5']
};

// Fixed demonstration translations, pending native-speaker and clinical review.
// Each row contains a stable phrase ID, category, and English, Hindi, Tamil, and Kannada.
const emergencyPhrases = [
 ['help','general','I need medical help.','मुझे चिकित्सा सहायता चाहिए।','எனக்கு மருத்துவ உதவி வேண்டும்.','ನನಗೆ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಬೇಕು.'],
 ['urgent','general','This is an emergency.','यह आपात स्थिति है।','இது ஓர் அவசர நிலை.','ಇದು ತುರ್ತು ಪರಿಸ್ಥಿತಿ.'],
 ['stay','general','Please stay with me.','कृपया मेरे साथ रहें।','தயவுசெய்து என்னுடன் இருங்கள்.','ದಯವಿಟ್ಟು ನನ್ನ ಜೊತೆಯಲ್ಲಿರಿ.'],
 ['breath','breathing','I cannot breathe properly.','मुझे ठीक से साँस नहीं आ रही है।','என்னால் சரியாக மூச்சு விட முடியவில்லை.','ನನಗೆ ಸರಿಯಾಗಿ ಉಸಿರಾಡಲು ಆಗುತ್ತಿಲ್ಲ.'],
 ['wheeze','breathing','I am wheezing.','साँस लेते समय सीटी जैसी आवाज़ आ रही है।','மூச்சு விடும்போது விசில் போன்ற சத்தம் வருகிறது.','ಉಸಿರಾಡುವಾಗ ಸಿಳ್ಳೆಯಂತಹ ಶಬ್ದ ಬರುತ್ತಿದೆ.'],
 ['chest','pain','I have chest pain.','मेरे सीने में दर्द है।','எனக்கு நெஞ்சு வலி உள்ளது.','ನನಗೆ ಎದೆ ನೋವು ಇದೆ.'],
 ['dizzy','pain','I feel dizzy.','मुझे चक्कर आ रहे हैं।','எனக்குத் தலை சுற்றுகிறது.','ನನಗೆ ತಲೆ ಸುತ್ತುತ್ತಿದೆ.'],
 ['abdomen','pain','I have pain in my abdomen.','मेरे पेट में दर्द है।','எனக்கு வயிற்று வலி உள்ளது.','ನನಗೆ ಹೊಟ್ಟೆ ನೋವು ಇದೆ.'],
 ['medicine-allergy','allergy','I am allergic to this medicine.','मुझे इस दवा से एलर्जी है।','இந்த மருந்து எனக்கு ஒவ்வாமையை ஏற்படுத்துகிறது.','ನನಗೆ ಈ ಔಷಧಿಯಿಂದ ಅಲರ್ಜಿ ಆಗುತ್ತದೆ.'],
 ['food-allergy','allergy','I have a food allergy.','मुझे किसी खाने की चीज़ से एलर्जी है।','எனக்கு உணவு ஒவ்வாமை உள்ளது.','ನನಗೆ ಆಹಾರ ಅಲರ್ಜಿ ಇದೆ.'],
 ['bleeding','injury','I am bleeding.','मेरा खून बह रहा है।','எனக்கு இரத்தம் வருகிறது.','ನನಗೆ ರಕ್ತಸ್ರಾವವಾಗುತ್ತಿದೆ.'],
 ['fall','injury','I fell and hurt myself.','गिरने से मुझे चोट लगी है।','நான் கீழே விழுந்து காயமடைந்தேன்.','ನಾನು ಬಿದ್ದು ಗಾಯ ಮಾಡಿಕೊಂಡೆ.'],
 ['diabetes','conditions','I have diabetes.','मुझे मधुमेह है।','எனக்கு நீரிழிவு நோய் உள்ளது.','ನನಗೆ ಮಧುಮೇಹ ಇದೆ.'],
 ['asthma','conditions','I have asthma.','मुझे दमा है।','எனக்கு ஆஸ்துமா உள்ளது.','ನನಗೆ ಅಸ್ತಮಾ ಇದೆ.'],
 ['took-medicine','medication','I have already taken this medicine.','मैंने यह दवा पहले ही ले ली है।','நான் இந்த மருந்தை ஏற்கெனவே எடுத்துக்கொண்டேன்.','ನಾನು ಈ ಔಷಧಿಯನ್ನು ಈಗಾಗಲೇ ತೆಗೆದುಕೊಂಡಿದ್ದೇನೆ.'],
 ['show-prescription','medication','Please look at my prescription.','कृपया मेरा दवा का पर्चा देखें।','தயவுசெய்து என் மருந்துச் சீட்டைப் பாருங்கள்.','ದಯವಿಟ್ಟು ನನ್ನ ಔಷಧಿ ಚೀಟಿಯನ್ನು ನೋಡಿ.'],
 ['ambulance','transport','I need an ambulance.','मुझे एम्बुलेंस चाहिए।','எனக்கு ஆம்புலன்ஸ் வேண்டும்.','ನನಗೆ ಆಂಬ್ಯುಲೆನ್ಸ್ ಬೇಕು.'],
 ['hospital','transport','Where is the nearest hospital?','सबसे नज़दीकी अस्पताल कहाँ है?','அருகிலுள்ள மருத்துவமனை எங்கே உள்ளது?','ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆ ಎಲ್ಲಿದೆ?'],
 ['language','communication','I cannot understand your language.','मुझे आपकी भाषा समझ में नहीं आती।','உங்கள் மொழி எனக்குப் புரியவில்லை.','ನನಗೆ ನಿಮ್ಮ ಭಾಷೆ ಅರ್ಥವಾಗುತ್ತಿಲ್ಲ.'],
 ['slow','communication','Please speak slowly.','कृपया धीरे बोलिए।','தயவுசெய்து மெதுவாகப் பேசுங்கள்.','ದಯವಿಟ್ಟು ನಿಧಾನವಾಗಿ ಮಾತನಾಡಿ.'],
 ['interpreter','communication','I need an interpreter.','मुझे दुभाषिया चाहिए।','எனக்கு ஒரு மொழிபெயர்ப்பாளர் வேண்டும்.','ನನಗೆ ಒಬ್ಬ ದುಭಾಷಿ ಬೇಕು.'],
 ['write','communication','Please write it down for me.','कृपया इसे मेरे लिए लिख दीजिए।','தயவுசெய்து இதை எனக்கு எழுதித் தாருங்கள்.','ದಯವಿಟ್ಟು ಇದನ್ನು ನನಗಾಗಿ ಬರೆದುಕೊಡಿ.']
];
const emergencyQuickIds = ['help', 'breath', 'chest', 'ambulance', 'interpreter'];
const emergencyFavoritesKey = 'medivaani-emergency-phrase-ids';

function initEmergencyPhrasebook({get, speak, defaultLanguage}){
 const ui = id => get('phrasebook-' + id);
 const languageCodes = Object.keys(phrasebookLanguages);
 const phraseById = new Map(emergencyPhrases.map(phrase => [phrase[0], phrase]));
 const favorites = new Set();
 const quickButtons = new Map();
 let enlargedId;
 let returnFocus;
 let chosenLanguages = false;
 try {
   const stored = JSON.parse(localStorage.getItem(emergencyFavoritesKey) || '[]');
   if (Array.isArray(stored)) stored.filter(id => phraseById.has(id)).forEach(id => favorites.add(id));
 } catch {}

 function node(tag, text){
   const element = document.createElement(tag);
   if (text !== undefined) element.textContent = text;
   return element;
 }
 function button(label, handler, primary = false){
   const element = node('button', label);
   element.type = 'button';
   element.className = primary ? 'primary' : 'soft';
   element.onclick = handler;
   return element;
 }
 function phraseText(phrase, language){
   return phrase[2 + languageCodes.indexOf(language)];
 }
 function source(){return ui('source').value;}
 function target(){return ui('target').value;}
 function speech(phrase, locale){
   speak(phraseText(phrase, locale), {language:locale, requireVoice:true, localOnly:true,
     status:ui(enlargedId ? 'show-audio' : 'audio'),
     messages:['No matching on-device voice is available. You can still show the text.', 'Playing phrase…', 'Playback finished.']});
 }
 function displayText(phrase, locale, className){
   const text = node('p', phraseText(phrase, locale));
   text.lang = locale;
   text.className = className;
   return text;
 }
 function updateEnlarged(){
   const phrase = phraseById.get(enlargedId);
   if (!phrase) return;
   for (const [side, locale] of [['original',source()],['translation',target()]]){
     const element = ui('show-' + side);
     element.lang = locale;
     element.textContent = phraseText(phrase, locale);
     ui('show-' + side + '-language').textContent = phrasebookLanguages[locale];
   }
 }
 function enlarge(id, trigger){
   enlargedId = id;
   returnFocus = trigger;
   updateEnlarged();
   ui('show-audio').textContent = '';
   if (!ui('dialog').open) ui('dialog').showModal();
   ui('close').focus();
 }
 function saveFavorite(id, control){
   if (favorites.has(id)) favorites.delete(id);
   else favorites.add(id);
   try {
     localStorage.setItem(emergencyFavoritesKey, JSON.stringify([...favorites]));
     ui('status').textContent = favorites.has(id) ? 'Phrase saved on this device.' : 'Phrase removed from saved phrases.';
   } catch {
     ui('status').textContent = 'Browser storage is unavailable. Saved phrases are kept in this tab only.';
   }
   if (ui('saved-only').checked){
     render();
     ui('saved-only').focus();
   } else {
     control.setAttribute('aria-pressed', String(favorites.has(id)));
     control.textContent = favorites.has(id) ? 'Saved' : 'Save phrase';
   }
 }
 function makeCard(phrase){
   const [id, category] = phrase;
   const [label, path] = phrasebookCategories[category];
   const card = node('article');
   card.className = 'panel phrasebook-card';
   const heading = node('h3', label);
   const icon = node('span');
   icon.className = 'phrasebook-icon';
   icon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + path + '"/></svg>';
   heading.append(icon);
   const actions = node('div');
   actions.className = 'row';
   const show = button('Show large', () => enlarge(id, show), true);
   show.setAttribute('aria-label', 'Show large: ' + phraseText(phrase, source()));
   const listen = button('Listen to translation', () => speech(phrase, target()));
   listen.setAttribute('aria-label', 'Listen to translation: ' + phraseText(phrase, source()));
   const save = button(favorites.has(id) ? 'Saved' : 'Save phrase', () => saveFavorite(id, save));
   save.setAttribute('aria-pressed', String(favorites.has(id)));
   save.setAttribute('aria-label', 'Save phrase: ' + phraseText(phrase, source()));
   actions.append(show, listen, save);
   card.append(heading, displayText(phrase, source(), 'phrasebook-source'),
     displayText(phrase, target(), 'phrasebook-target'), actions);
   return card;
 }
 function render(){
   const search = ui('search').value.normalize().trim().toLocaleLowerCase();
   const category = ui('category').value;
   const matches = emergencyPhrases.filter(([id, group, ...translations]) =>
     (!category || category === group) && (!ui('saved-only').checked || favorites.has(id)) &&
     (!search || [phrasebookCategories[group][0], ...translations].some(text => text.normalize().toLocaleLowerCase().includes(search))));
   ui('quick').hidden = !!search || !!category || ui('saved-only').checked;
   for (const [id, quick] of quickButtons){
     quick.lang = source();
     quick.textContent = phraseText(phraseById.get(id), source());
   }
   ui('list').replaceChildren(...matches.map(makeCard));
   ui('count').textContent = matches.length ? matches.length + (matches.length === 1 ? ' phrase' : ' phrases') :
     'No matching phrases. Try another search or clear the filters.';
   updateEnlarged();
 }
 function setLanguages(from, to){
   ui('source').value = languageCodes.includes(from) ? from : 'en-IN';
   ui('target').value = languageCodes.includes(to) ? to : 'hi-IN';
   stopAudio();
   render();
 }
 function stopAudio(){
   window.speechSynthesis?.cancel();
   ui('audio').textContent = ui('show-audio').textContent = '';
 }
 function openFrom(from, to){
   if (from || to){
     chosenLanguages = true;
     setLanguages(from || defaultLanguage(), to || (from === 'en-IN' ? 'hi-IN' : 'en-IN'));
   } else if (!chosenLanguages){
     const locale = defaultLanguage();
     setLanguages(locale, locale === 'en-IN' ? 'hi-IN' : 'en-IN');
   }
 }

 for (const side of ['source','target']){
   ui(side).replaceChildren(...Object.entries(phrasebookLanguages).map(([code, label]) => {
     const option = node('option', label);
     option.value = option.lang = code;
     return option;
   }));
   ui(side).onchange = () => {chosenLanguages = true; stopAudio(); render();};
 }
 for (const [id, [label]] of Object.entries(phrasebookCategories)){
   const option = node('option', label);
   option.value = id;
   ui('category').append(option);
 }
 for (const id of emergencyQuickIds){
   const phrase = phraseById.get(id);
   const quick = button(phraseText(phrase, 'en-IN'), () => enlarge(id, quick));
   quickButtons.set(id, quick);
   ui('quick-actions').append(quick);
 }
 ui('search').oninput = ui('category').onchange = ui('saved-only').onchange = render;
 ui('swap').onclick = () => {chosenLanguages = true; setLanguages(target(), source());};
 ui('show-listen').onclick = () => {if (enlargedId) speech(phraseById.get(enlargedId), target());};
 ui('close').onclick = () => ui('dialog').close();
 ui('dialog').onclose = () => {enlargedId = undefined; stopAudio(); returnFocus?.focus();};
 ui('demo').onclick = () => {
   chosenLanguages = true;
   ui('search').value = ui('category').value = '';
   ui('saved-only').checked = false;
   setLanguages('ta-IN', 'hi-IN');
   enlarge('breath', ui('demo'));
 };
 openFrom();
 return {openFrom, stopAudio};
}

function initPhrasebookOfflineStatus({get, browser = navigator, host = window}){
 const state = get('phrasebook-network');
 const offline = get('phrasebook-offline');
 const updates = get('phrasebook-updates');
 const serviceWorker = browser.serviceWorker;
 let ready = false;
 let supported = true;
 let failed = false;
 function render(){
   state.textContent = browser.onLine === false ? 'Offline' : 'Online';
   offline.textContent = ready ? 'Offline resources ready on this browser.' : !supported ?
     'Offline setup requires HTTPS or the localhost server and a browser with service workers.' : failed ?
       'Offline setup failed. Reconnect and reload this page to try again.' : 'Preparing offline resources…';
 }
 host.addEventListener('online', render);
 host.addEventListener('offline', render);
 if (!serviceWorker){
   supported = false;
   render();
   return;
 }
 async function checkCache(){
   const controller = serviceWorker.controller;
   if (!controller) return;
   const channel = new MessageChannel();
   let timeout;
   const complete = new Promise(resolve => {
     channel.port1.onmessage = event => resolve(event.data === true);
     timeout = setTimeout(() => resolve(false), 4000);
   });
   try {
     controller.postMessage('medivaani-offline-ready', [channel.port2]);
     ready = await complete;
   } catch { ready = false; }
   finally {
     clearTimeout(timeout);
     channel.port1.close();
   }
   failed = !ready;
   render();
 }
 render();
 serviceWorker.addEventListener('controllerchange', () => {void checkCache();});
 function updateNotice(registration){
   updates.hidden = !registration.waiting;
 }
 serviceWorker.register('/service-worker.js', {updateViaCache:'none'}).then(registration => {
   updateNotice(registration);
   function watchInstall(){
     const worker = registration.installing;
     worker?.addEventListener('statechange', () => {
       updateNotice(registration);
       if (worker.state === 'redundant' && !serviceWorker.controller){failed = true; render();}
     });
   }
   watchInstall();
   registration.addEventListener('updatefound', watchInstall);
   if (serviceWorker.controller) void checkCache();
 }).catch(() => {
   if (!serviceWorker.controller){failed = true; render();}
   else void checkCache();
 });
}
