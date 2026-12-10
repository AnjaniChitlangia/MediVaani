const reminderLocales = {
 'en-IN':['Medication reminder','A medication reminder is due. Open MediVaani to review it.','Reminder for','Demo notification','A suitable on-device voice is unavailable.','Playing reminder…','Playback finished.'],
 'hi-IN':['दवा की याद','दवा की याद का समय हो गया है। देखने के लिए MediVaani खोलें।','इसके लिए याद','डेमो सूचना','उपयुक्त स्थानीय आवाज़ उपलब्ध नहीं है।','याद सुनाई जा रही है…','ऑडियो समाप्त।'],
 'ta-IN':['மருந்து நினைவூட்டல்','மருந்து நினைவூட்டல் நேரம் வந்துவிட்டது. பார்க்க MediVaani-ஐத் திறக்கவும்.','இதற்கான நினைவூட்டல்','மாதிரி அறிவிப்பு','பொருத்தமான உள்ளூர் குரல் கிடைக்கவில்லை.','நினைவூட்டல் ஒலிக்கிறது…','ஒலி முடிந்தது.'],
 'kn-IN':['ಔಷಧಿ ಜ್ಞಾಪನೆ','ಔಷಧಿ ಜ್ಞಾಪನೆಯ ಸಮಯ ಬಂದಿದೆ. ನೋಡಲು MediVaani ತೆರೆಯಿರಿ.','ಇದಕ್ಕಾಗಿ ಜ್ಞಾಪನೆ','ಮಾದರಿ ಸೂಚನೆ','ಸೂಕ್ತ ಸ್ಥಳೀಯ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ.','ಜ್ಞಾಪನೆಯನ್ನು ಓದಲಾಗುತ್ತಿದೆ…','ಧ್ವನಿ ಮುಗಿದಿದೆ.']
};
const scheduledStatuses = ['Pending','Taken','Missed','Skipped'];
const reminderFrequencies = {once:'One time', daily:'Daily', weekly:'Weekly'};
const reminderLocalDate = date => [date.getFullYear(), date.getMonth() + 1, date.getDate()]
 .map((part, index) => String(part).padStart(index ? 2 : 4, '0')).join('-');
const reminderState = patient => patient.reminderState ??= {plans:[], doses:[], nextId:0};
const scheduledMedicationEvents = patient => (patient.reminderState?.doses || []).filter(dose => dose.status !== 'Pending')
 .map(dose => ({patientId:patient.id, reminderId:dose.planId, status:dose.status, time:dose.recordedAt,
   scheduledAt:dose.dueAt, medicine:dose.name, demonstration:!!dose.demonstration}));

function reminderTime(date, time){
 if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return NaN;
 const value = new Date(date + 'T' + time);
 const clock = [value.getHours(), value.getMinutes()].map(part => String(part).padStart(2, '0')).join(':');
 return reminderLocalDate(value) === date && clock === time ? value.getTime() : NaN;
}

function nextReminderDate(plan, date){
 if (plan.frequency === 'once') return '';
 const day = new Date(date + 'T12:00');
 day.setDate(day.getDate() + (plan.frequency === 'weekly' ? 7 : 1));
 const next = reminderLocalDate(day);
 return next <= plan.endDate ? next : '';
}

function reconcileReminderPlan(state, plan, now){
 if (plan.paused) return false;
 let changed = false;
 while (plan.nextDate){
   const date = plan.nextDate;
   const dueAt = reminderTime(date, plan.time);
   // A nonexistent local clock time (for example, across a DST gap) is skipped.
   if (Number.isFinite(dueAt) && dueAt >= plan.effectiveAt){
     const id = plan.id + ':' + dueAt;
     if (!state.doses.some(dose => dose.id === id)){
       state.doses.push({id, planId:plan.id, name:plan.name, dosage:plan.dosage, dueAt,
         status:'Pending', recordedAt:null, notified:false});
       changed = true;
     }
     if (dueAt > now) break;
   }
   plan.nextDate = nextReminderDate(plan, date);
   changed = true;
 }
 return changed;
}

function medicationScheduleOverview(patient, now = Date.now()){
 const {plans = [], doses = []} = patient.reminderState || {};
 return {
   plans, upcoming:doses.filter(dose => dose.status === 'Pending' && dose.dueAt > now).sort((a,b) => a.dueAt-b.dueAt),
   overdue:doses.filter(dose => dose.status === 'Pending' && dose.dueAt <= now).sort((a,b) => b.dueAt-a.dueAt)
 };
}

function initMedicationReminders({get, profiles, activePatient, language, speak, onChange, now = Date.now}){
 const ui = key => get('medication-' + key);
 let patient;
 let editingId;
 let lastNotice;
 const fields = ['name','dosage','date','frequency','end'];
 const field = key => key === 'time' ? get('dose-time') : ui(key);
 const make = (tag, text) => {
   const node = document.createElement(tag);
   if (text !== undefined) node.textContent = text;
   return node;
 };
 const button = (label, handler) => {
   const node = make('button', label);
   node.type = 'button';
   node.className = 'soft';
   node.onclick = handler;
   return node;
 };
 const supportedSources = () => (patient?.prescriptions || []).filter(record => record.reviewedAt)
   .flatMap(record => record.medications.filter(medicine => medicine.reviewStatus === 'reviewed')
     .map(medicine => ({record, medicine})));
 const lookupSource = id => supportedSources().find(({medicine}) => medicine.id === id);
 const dateText = time => new Date(time).toLocaleString(language());
 const copy = () => reminderLocales[language()] || reminderLocales['en-IN'];
 const notificationApi = () => window.Notification;

 function renderNotice(){
   if (!lastNotice) return;
   const strings = copy();
   ui('notice').textContent = (lastNotice.demo ? strings[3] : strings[0]) + ' · ' +
     strings[2] + ' ' + lastNotice.name + '.';
   ui('banner').hidden = !!lastNotice.dismissed;
   ui('banner-text').textContent = lastNotice.demo ? strings[3] : strings[1];
 }

 function notify(dose, demo){
   lastNotice = {name:dose.name, demo};
   renderNotice();
   ui('listen').disabled = false;
   const systemNotification = notificationApi();
   if (ui('allow-notifications').checked && systemNotification?.permission === 'granted'){
     const strings = copy();
     try {new systemNotification(demo ? strings[3] : strings[0], {body:strings[1], tag:'medivaani-' + dose.id});}
     catch {ui('notification-status').textContent = 'Browser notification unavailable. The reminder is shown here.';}
   }
 }

 function tick(){
   const time = now();
   let changed = false;
   for (const profile of profiles){
     const state = profile.reminderState;
     if (!state) continue;
     for (const plan of state.plans){
       if (reconcileReminderPlan(state, plan, time)) changed = true;
     }
   }
   const due = medicationScheduleOverview(patient, time).overdue.filter(dose => !dose.notified);
   if (due.length){
     due.forEach(dose => {dose.notified = true;});
     notify(due[0], false);
     changed = true;
   }
   if (changed){ render(); onChange(); }
 }

 function updateFrequency(){
   const recurring = ['daily','weekly'].includes(field('frequency').value);
   ui('end-label').hidden = !recurring;
   field('end').required = recurring;
   field('end').disabled = !recurring;
 }

 function renderSources(){
   const previous = ui('source').value;
   const options = [make('option', 'Manual entry')];
   options[0].value = '';
   for (const {record, medicine} of supportedSources()){
     const option = make('option', medicine.fields.name + (record.sample ? ' · Fictional sample' : '') + ' · ' + record.id);
     option.value = medicine.id;
     options.push(option);
   }
   ui('source').replaceChildren(...options);
   ui('source').value = lookupSource(previous) ? previous : '';
   if (previous && !ui('source').value){
     field('name').value = field('dosage').value = '';
     ui('confirm').checked = false;
     loadSource('');
     ui('status').textContent = 'The selected prescription is no longer reviewed. Select another record or enter details manually.';
   }
 }

 function loadSource(id){
   const source = lookupSource(id);
   ui('source-reference').textContent = source ?
     'Recorded frequency: ' + (source.medicine.fields.frequency || 'Not recorded') +
     ' · Recorded timing: ' + (source.medicine.fields.timing || 'Not recorded') +
     ' · Recorded duration: ' + (source.medicine.fields.duration || 'Not recorded') +
     '. Enter and verify the schedule explicitly.' : '';
   return source;
 }

 function clearForm(){
   editingId = undefined;
   for (const key of [...fields,'time']) field(key).value = '';
   field('date').value = reminderLocalDate(new Date(now()));
   ui('source').value = '';
   loadSource('');
   ui('confirm').checked = false;
   get('schedule').textContent = 'Activate reminder';
   ui('cancel-edit').hidden = true;
   updateFrequency();
 }

 function edit(plan){
   editingId = plan.id;
   field('name').value = plan.name;
   field('dosage').value = plan.dosage;
   const today = reminderLocalDate(new Date(now()));
   field('date').value = plan.date < today ? today : plan.date;
   field('time').value = plan.time;
   field('frequency').value = plan.frequency;
   field('end').value = plan.endDate;
   ui('source').value = lookupSource(plan.medicationId) ? plan.medicationId : '';
   loadSource(ui('source').value);
   ui('confirm').checked = false;
   get('schedule').textContent = 'Save reminder changes';
   ui('cancel-edit').hidden = false;
   updateFrequency();
   field('name').focus();
 }

 function runDemo(plan){
   const state = reminderState(patient);
   const id = plan.id + ':demo';
   let dose = state.doses.find(item => item.id === id);
   if (!dose){
     dose = {id, planId:plan.id, name:plan.name, dosage:plan.dosage, dueAt:now(),
       status:'Pending', recordedAt:null, notified:true, demonstration:true};
     state.doses.push(dose);
   }
   notify(dose, true);
   render();
   onChange();
   ui('notice').focus();
 }

 function render(){
   renderSources();
   const state = reminderState(patient);
   const time = now();
   const {upcoming, overdue} = medicationScheduleOverview(patient, time);
   ui('plans').replaceChildren(...state.plans.map(plan => {
     const item = make('li');
     const actions = make('div');
     actions.className = 'row';
     actions.append(button('Edit', () => edit(plan)), button(plan.paused ? 'Resume' : 'Pause', () => {
       tick();
       plan.paused = !plan.paused;
       if (plan.paused) state.doses = state.doses.filter(dose => dose.planId !== plan.id || dose.status !== 'Pending' || dose.dueAt <= now());
       else plan.effectiveAt = now();
       tick();
       render();
       onChange();
       ui('plans').focus();
     }), button('Demo notification', () => runDemo(plan)), button('Delete', () => {
       ui('delete-choice').textContent = plan.name;
       ui('delete-confirmation').hidden = false;
       ui('confirm-delete').onclick = () => {
         state.plans = state.plans.filter(item => item !== plan);
         state.doses = state.doses.filter(dose => dose.planId !== plan.id || dose.status !== 'Pending');
         if (editingId === plan.id) clearForm();
         ui('delete-confirmation').hidden = true;
         render();
         onChange();
         ui('plans').focus();
       };
       ui('cancel-delete').focus();
     }));
     const next = upcoming.find(dose => dose.planId === plan.id);
     item.append(make('strong', plan.name), make('p', [plan.dosage, reminderFrequencies[plan.frequency],
       plan.time, plan.endDate ? 'Through ' + plan.endDate : plan.date,
       plan.paused ? 'Paused' : next ? 'Next: ' + dateText(next.dueAt) : 'No upcoming dose'].join(' · ')), actions);
     return item;
   }));
   if (!state.plans.length) ui('plans').append(make('li', 'No reminders scheduled for this patient.'));
   updateDoseLists();
   const doses = [...state.doses].sort((a,b) => b.dueAt-a.dueAt);
   ui('history').replaceChildren(...doses.map(dose => {
     const item = make('li');
     const status = make('select');
     status.setAttribute('aria-label', 'Status for ' + dose.name + ', ' + dateText(dose.dueAt));
     for (const value of scheduledStatuses){
       const option = make('option', value);
       option.value = value;
       status.append(option);
     }
     status.value = dose.status;
     status.disabled = dose.dueAt > time && dose.status === 'Pending';
     const updated = make('small', dose.recordedAt ? 'Updated ' + dateText(dose.recordedAt) : '');
     status.onchange = () => {
       if (status.disabled || !scheduledStatuses.includes(status.value) || status.value === dose.status) return;
       dose.status = status.value;
       dose.recordedAt = now();
       updated.textContent = 'Updated ' + dateText(dose.recordedAt);
       ui('status').textContent = 'Status updated for ' + dose.name + '.';
       updateDoseLists();
       onChange();
     };
     item.append(make('span', dose.name + ' · ' + dose.dosage + ' · ' + dateText(dose.dueAt) +
       (dose.demonstration ? ' · Demo dose' : '')), status, updated);
     return item;
   }));
   if (!doses.length) ui('history').append(make('li', 'No medication doses recorded.'));
 }

 function updateDoseLists(){
   const {upcoming, overdue} = medicationScheduleOverview(patient, now());
   for (const [id, doses, fallback] of [['upcoming',upcoming,'No upcoming reminders.'],['overdue',overdue,'No overdue reminders.']]){
     ui(id).replaceChildren(...(doses.length ? doses.map(dose => make('li', dose.name + ' · ' + dateText(dose.dueAt) +
       (dose.demonstration ? ' · Demo dose' : ''))) : [make('li', fallback)]));
   }
 }

 function refresh(){
   const next = activePatient();
   if (patient !== next){
     patient = next;
     lastNotice = undefined;
     ui('notice').textContent = ui('status').textContent = ui('audio-status').textContent = '';
     ui('banner').hidden = true;
     ui('listen').disabled = true;
     ui('delete-confirmation').hidden = true;
     clearForm();
   }
   ui('patient').textContent = patient.name;
   tick();
   render();
   renderNotice();
 }

 ui('source').onchange = () => {
   const source = loadSource(ui('source').value);
   if (source){
     field('name').value = source.medicine.fields.name;
     field('dosage').value = source.medicine.fields.dosage;
   }
   ui('confirm').checked = false;
 };
 for (const key of [...fields,'time']) field(key).oninput = () => {ui('confirm').checked = false;};
 field('frequency').onchange = updateFrequency;
 ui('cancel-edit').onclick = () => {clearForm(); field('name').focus();};
 ui('cancel-delete').onclick = () => {ui('delete-confirmation').hidden = true; ui('plans').focus();};
 ui('form').onsubmit = event => {
   event.preventDefault();
   const [name, dosage, date, frequency, end] = fields.map(key => field(key).value.trim());
   const time = field('time').value;
   const today = reminderLocalDate(new Date(now()));
   const source = lookupSource(ui('source').value);
   if (!name || !dosage || !Number.isFinite(reminderTime(date,time)) || date < today || !Object.hasOwn(reminderFrequencies, frequency) ||
       (frequency !== 'once' && (end < date || !Number.isFinite(reminderTime(end,'12:00')))) || !ui('confirm').checked){
     ui('status').textContent = 'Enter a name, dose, valid local schedule and confirmation. Recurring reminders need an end date.';
     return;
   }
   if (ui('source').value && !source){
     ui('status').textContent = 'This prescription is no longer reviewed. Choose a reviewed record or use manual entry.';
     return;
   }
   const state = reminderState(patient);
   const existing = state.plans.find(plan => plan.id === editingId);
   if (existing) state.doses = state.doses.filter(dose => dose.planId !== existing.id || dose.status !== 'Pending' || dose.dueAt <= now());
   const plan = existing || {id:patient.id + '-reminder-' + ++state.nextId, paused:false};
   Object.assign(plan, {name, dosage, date, time, frequency, endDate:frequency === 'once' ? '' : end,
     nextDate:date, effectiveAt:existing ? now() : 0, medicationId:source?.medicine.id || '',
     prescriptionId:source?.record.id || '', confirmedAt:now()});
   if (!existing) state.plans.push(plan);
   clearForm();
   tick();
   render();
   onChange();
   ui('status').textContent = existing ? 'Reminder updated.' : 'Reminder activated.';
 };
 ui('allow-notifications').onchange = async () => {
   if (!ui('allow-notifications').checked){ ui('notification-status').textContent = 'Browser notifications off.'; return; }
   try {
     const api = notificationApi();
     const result = api?.permission === 'granted' ? 'granted' : await api?.requestPermission();
     ui('allow-notifications').checked = ui('allow-notifications').checked && result === 'granted';
     ui('notification-status').textContent = ui('allow-notifications').checked ? 'Browser notifications on while this app is running.' :
       'Browser notifications unavailable or declined. In-app reminders still work.';
   } catch {
     ui('allow-notifications').checked = false;
     ui('notification-status').textContent = 'Browser notifications unavailable. In-app reminders still work.';
   }
 };
 ui('listen').onclick = () => {
   if (!lastNotice) return;
   const strings = copy();
   speak(strings[2] + ' ' + lastNotice.name, {status:ui('audio-status'), requireVoice:true, localOnly:true, messages:strings.slice(4)});
 };
 ui('dismiss-banner').onclick = () => {
   if (lastNotice) lastNotice.dismissed = true;
   ui('banner').hidden = true;
 };
 ui('stop').onclick = () => {window.speechSynthesis?.cancel(); ui('audio-status').textContent = '';};
 refresh();
 window.setInterval?.(tick, 1000);
 return {refresh, tick, renderSources};
}
