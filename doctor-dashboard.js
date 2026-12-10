function dashboardDoseStats(events){
 const taken = events.filter(event => event.status === 'Taken').length;
 const missed = events.filter(event => event.status === 'Missed').length;
 const skipped = events.filter(event => event.status === 'Skipped').length;
 return {taken, missed, skipped, total:taken + missed + skipped, rate:taken + missed ? Math.round(100 * taken / (taken + missed)) : null};
}

function initDoctorDashboard({get, profiles, activePatient, selectPatient, readIntake, regions, questionnaire,
 medication, legacyMedication, consultation, openConsultation, openPrescription, loadFictionalProfiles, resetDemo}){
 const ui = id => get('dashboard-' + id);
 const byRecent = (a, b) => b.time - a.time;
 const timeText = value => value ? new Date(value).toLocaleString() : 'Not recorded';
 const make = (tag, content) => {
   const node = document.createElement(tag);
   if (content !== undefined) node.textContent = content;
   return node;
 };
 const entries = patient => patient.consultation?.sessions || [];
 const preferred = patient => patient.preferredLanguage || patient.consultation?.languages.patient || 'en-IN';
 const selected = () => activePatient();
 let recordId;
 let lastPatient;

 function activity(patient){
   const result = [];
   const add = (time, label) => { if (time) result.push({time:new Date(time).getTime(), label, patientId:patient.id}); };
   add(patient.createdAt, 'Patient profile created');
   patient.symptomSavedTimes?.forEach(time => add(time, 'Symptom information saved'));
   entries(patient).forEach(record => {
     add(record.queuedAt, 'Consultation queued');
     add(record.startedAt, 'Consultation started');
     add(record.endedAt, 'Consultation completed');
     add(record.summaryGeneratedAt, 'Consultation summary generated');
     add(record.summaryReviewedAt, 'Consultation summary reviewed');
     add(record.followUp?.recordedAt, 'Follow-up recorded');
     add(record.followUp?.completedAt, 'Follow-up completed');
   });
   medication(patient).forEach(event => add(event.time, 'Medication dose ' + event.status.toLowerCase()));
   return result.sort(byRecent);
 }

 function renderList(node, values, empty){
   node.replaceChildren(...(values.length ? values : [empty]).map(value => make('li', value)));
 }

 function statOverview(){
   const all = profiles.flatMap(entries);
   const today = new Date();
   const localDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
   const counts = Object.fromEntries(['ended','pending','active'].map(status => [
     status, all.filter(record => record.status === status).length
   ]));
   const events = profiles.flatMap(medication);
   const doseStats = dashboardDoseStats(events);
   const upcoming = all.filter(record => record.followUp && !record.followUp.completedAt && record.followUp.date >= localDate);
   const legacy = legacyMedication();
   ui('total').textContent = String(profiles.length);
   for (const status of ['ended','pending','active']) ui(status).textContent = String(counts[status]);
   ui('upcoming').textContent = String(upcoming.length);
   ui('doses').textContent = String(doseStats.total);
   const missedPatients = profiles.map(patient => ({patient, missed:dashboardDoseStats(medication(patient)).missed})).filter(item => item.missed);
   ui('missed-follow-up').hidden = !missedPatients.length;
   renderList(ui('missed-patients'), missedPatients.map(({patient,missed}) =>
     patient.name + ' · ' + missed + ' recorded missed ' + (missed === 1 ? 'dose' : 'doses')), '');
   ui('upcoming-list').hidden = !upcoming.length;
   ui('upcoming-list').replaceChildren(...upcoming.sort((a, b) => a.followUp.date.localeCompare(b.followUp.date)).map(record => {
     const patient = profiles.find(item => item.id === record.patientId);
     return make('li', record.followUp.date + ' · ' + patient.name);
   }));
   ui('legacy').hidden = !legacy.length;
   ui('legacy-alert').textContent = legacy[0]?.status === 'Missed' ? 'The latest unassigned dose was marked missed.' : '';
   renderList(ui('legacy-list'), legacy.map(event => event.status + ' · ' + timeText(event.time)), '');
 }

 function renderPatientList(){
   const term = ui('search').value.trim().toLowerCase();
   const language = ui('language').value;
   const status = ui('status-filter').value;
   const rows = profiles.map(patient => ({
     patient,
     intake:readIntake(patient),
     last:entries(patient).at(-1),
     recent:activity(patient)[0]?.time || 0
   })).filter(({patient, last}) =>
     (!term || (patient.name + ' ' + patient.id).toLowerCase().includes(term)) &&
     (!language || preferred(patient) === language) &&
     (!status || (last?.status || 'none') === status)
   );
   if (ui('sort').value === 'name') rows.sort((a, b) => a.patient.name.localeCompare(b.patient.name));
   else rows.sort((a, b) => b.recent - a.recent || a.patient.name.localeCompare(b.patient.name));
   ui('patient-count').textContent = rows.length + ' matching ' + (rows.length === 1 ? 'patient' : 'patients');
   ui('patient-list').replaceChildren(...rows.map(({patient, intake, last}) => {
     const item = make('li');
     const choice = make('button', patient.name + ' · ' + patient.id);
     choice.type = 'button';
     choice.className = 'soft';
     choice.setAttribute('aria-pressed', String(patient === selected()));
     choice.onclick = () => {
       selectPatient(patient);
       refresh();
       ui('patient-heading').focus();
     };
     item.append(choice,
       make('p', [consultationLanguages[preferred(patient)], intake.age ? 'Age ' + intake.age : '', consultationStatusLabel(last?.status)].filter(Boolean).join(' · ')),
       make('p', 'Symptoms: ' + (intake.symptoms.map(symptom => symptom.label).join(', ') || 'None recorded')),
       make('p', 'Latest consultation: ' + timeText(last?.startedAt)),
       make('p', 'Medication: ' + (medication(patient)[0]?.status || 'No activity')));
     return item;
   }));
   if (!rows.length) ui('patient-list').append(make('li', 'No patients match your search and filters.'));
 }

 function renderIntake(report){
   ui('health').textContent = report.conditions.join(', ') || 'No health information recorded.';
   ui('patient-additional').textContent = report.additional || '';
   ui('body-maps').replaceChildren(...Object.entries(regions)
     .filter(([, areas]) => areas.some(([name]) => report.bodyAreas.includes(name)))
     .map(([side, areas]) => createCompactBodyMap(areas, side, report.bodyAreas, side === 'front' ? 'Front' : 'Back')));
   renderList(ui('body-regions'), report.bodyAreas.map((name, index) => {
     const rating = report.regionIntensity?.[name];
     return (index + 1) + '. ' + name + ' · ' + (rating == null ? 'Pain intensity not recorded' : rating + ' / 10');
   }), 'No body regions marked.');
   const overall = report.painIntensity === '' ? 'Not recorded' : report.painIntensity + ' / 10';
   ui('discomfort').textContent = 'Overall pain: ' + overall + ' · Discomfort: ' + (report.discomfort || 'Not recorded') +
     ' · Duration: ' + (report.duration || 'Not recorded');
   ui('symptom-list').replaceChildren(...report.symptoms.map(({id, label, bodyArea}) => {
     const item = make('li');
     const icon = visualSymptoms.find(([key]) => key === id);
     if (icon){
       const artwork = make('span');
       artwork.innerHTML = symptomPictogram(icon[5]);
       item.append(artwork);
     }
     item.append(make('span', label + (bodyArea ? ' · ' + bodyArea : '')));
     return item;
   }));
   if (!report.symptoms.length) ui('symptom-list').append(make('li', 'No visual symptoms recorded.'));
   ui('questionnaire').textContent = (report.questionnaire || []).map(index => questionnaire[index]).join(', ') || 'No questionnaire symptoms selected.';
   ui('warnings').textContent = (report.warningSigns || []).map(index => summaryQuestionnaire['en-IN'][index]).join(', ') || 'No warning signs recorded.';
 }

 const record = () => entries(selected()).find(item => item.id === recordId) || entries(selected()).at(-1);

 function renderRecord(){
   const current = record();
   ui('records').replaceChildren(...entries(selected()).slice().reverse().map(item => {
     const option = make('option', item.id + ' · ' + consultationStatusLabel(item.status));
     option.value = item.id;
     return option;
   }));
   ui('records').disabled = !current;
   ui('records').value = current?.id || '';
   ui('record-status').textContent = consultationStatusLabel(current?.status);
   ui('record-date').textContent = 'Started: ' + timeText(current?.startedAt) + ' · Ended: ' + timeText(current?.endedAt);
   ui('record-languages').textContent = current
     ? 'Patient: ' + consultationLanguages[current.patientLanguage] + ' · Doctor: ' + consultationLanguages[current.doctorLanguage]
     : 'No consultation languages recorded.';
   const open = entries(selected()).find(item => item.status !== 'ended');
   ui('queue').disabled = !!open;
   ui('start').textContent = open?.status === 'active' ? 'Resume consultation' : 'Start consultation';
   ui('open').disabled = !current;
   ui('summary').disabled = !current || current.status === 'pending';
   ui('review').disabled = current?.status !== 'ended' || !current.summaryGeneratedAt || !!current.summaryReviewedAt;
   ui('review-status').textContent = current?.status === 'ended'
     ? current.summaryReviewedAt ? 'Reviewed · ' + timeText(current.summaryReviewedAt) : 'Completed summary awaiting review'
     : current?.status === 'active' ? 'Draft summary' : 'Summary not available.';
   ui('record-notes').textContent = current?.doctorEntries.notes?.text || 'No additional doctor notes recorded.';
   ui('record-instructions').textContent = current?.doctorEntries.followUp?.text || 'No follow-up instructions recorded.';
   ui('messages').replaceChildren(...(current?.messages || []).map(message => {
     const item = make('li');
     const original = make('span', message.original);
     original.lang = message.sourceLanguage;
     item.append(make('strong', (message.speaker === 'patient' ? 'Patient' : 'Doctor') +
       ' · ' + consultationLanguages[message.sourceLanguage] + ' · ' + timeText(message.at)), original);
     if (message.translation){
       const translated = make('span', message.translation);
       translated.lang = message.targetLanguage;
       item.append(make('small', 'Simulated translation · ' + consultationLanguages[message.targetLanguage]), translated);
     } else if (message.translationStatus === 'unavailable') item.append(make('small', 'Live translation unavailable.'));
     return item;
   }));
   if (!current?.messages.length) ui('messages').append(make('li', 'No messages recorded.'));
   ui('follow-date').value = current?.followUp?.date || '';
   ui('follow-note').value = current?.followUp?.note || '';
   for (const key of ['follow-date','follow-note','follow-save']) ui(key).disabled = !current || current.status === 'pending';
   ui('follow-complete').disabled = !current?.followUp || !!current.followUp.completedAt;
   ui('follow-state').textContent = current?.followUp
     ? current.followUp.completedAt ? 'Completed · ' + timeText(current.followUp.completedAt) : 'Recorded · ' + current.followUp.date
     : 'No follow-up date recorded.';
 }

 function refresh(){
   const patient = selected();
   if (patient !== lastPatient){
     recordId = undefined;
     lastPatient = patient;
     ui('feedback').textContent = '';
     ui('confirm-reset').hidden = true;
   }
   statOverview();
   renderPatientList();
   const intake = readIntake(patient);
   ui('patient-heading').textContent = patient.name;
   ui('patient-meta').textContent = patient.id + ' · ' + consultationLanguages[preferred(patient)] +
     ' · Age: ' + (intake.age || 'Not recorded');
   renderIntake(intake);
   renderRecord();
   renderDashboardPrescriptions(patient, ui('prescriptions'), openPrescription);
   const events = medication(patient);
   const stats = dashboardDoseStats(events);
   const {plans, upcoming, overdue} = medicationScheduleOverview(patient);
   renderList(ui('scheduled'), plans.map(plan => plan.name + ' · ' + plan.dosage + ' · ' +
     reminderFrequencies[plan.frequency] + (plan.paused ? ' · Paused' : '')), 'No medications scheduled.');
   const doseLabel = dose => dose.name + ' · ' + timeText(dose.dueAt) + (dose.demonstration ? ' · Demo dose' : '');
   renderList(ui('medication-upcoming'), upcoming.map(doseLabel), 'No upcoming reminders.');
   renderList(ui('medication-overdue'), overdue.map(doseLabel), 'No overdue doses.');
   ui('adherence').textContent = stats.total
     ? (stats.rate === null ? 'Adherence unavailable' : stats.rate + '%') + ' · ' + stats.taken + ' taken / ' +
       (stats.taken + stats.missed) + ' taken or missed (' + stats.missed + ' missed, ' + stats.skipped + ' skipped).'
     : 'No medication activity recorded';
   renderList(ui('activity'), activity(patient).map(event => timeText(event.time) + ' · ' + event.label), 'No activity recorded.');
 }

 for (const [code, label] of Object.entries(consultationLanguages)){
   const option = make('option', label);
   option.value = code;
   ui('language').append(option);
 }
 ui('search').oninput = renderPatientList;
 for (const key of ['language','status-filter','sort']) ui(key).onchange = renderPatientList;
 ui('records').onchange = () => { recordId = ui('records').value; renderRecord(); };
 ui('queue').onclick = () => {
   consultation.queue();
   recordId = undefined;
   refresh();
   ui('feedback').textContent = 'Consultation marked pending.';
   ui('start').focus();
 };
 ui('start').onclick = () => openConsultation(undefined, 'start');
 ui('open').onclick = () => openConsultation(record()?.id);
 ui('summary').onclick = () => openConsultation(record()?.id, 'summary');
 ui('review').onclick = () => {
   const current = record();
   if (current?.status !== 'ended' || !current.summaryGeneratedAt || current.summaryReviewedAt) return;
   current.summaryReviewedAt = new Date().toISOString();
   refresh();
   ui('feedback').textContent = 'Summary marked reviewed.';
   ui('summary').focus();
 };
 ui('follow-form').onsubmit = event => {
   event.preventDefault();
   const current = record();
   const date = ui('follow-date').value;
   const note = ui('follow-note').value.trim();
   if (!current || current.status === 'pending' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
   if (current.followUp?.date === date && current.followUp.note === note) return;
   current.followUp = {date, note, recordedAt:new Date().toISOString(), completedAt:null};
   refresh();
   ui('feedback').textContent = 'Demo follow-up recorded.';
 };
 ui('follow-complete').onclick = () => {
   const followUp = record()?.followUp;
   if (!followUp || followUp.completedAt) return;
   followUp.completedAt = new Date().toISOString();
   refresh();
   ui('feedback').textContent = 'Demo follow-up marked complete.';
   ui('follow-save').focus();
 };
 ui('seed').onclick = () => {
   const count = loadFictionalProfiles();
   refresh();
   ui('feedback').textContent = count ? 'Fictional profiles added to the existing patient list.' : 'The fictional profiles are already loaded.';
 };
 ui('reset').onclick = () => { ui('confirm-reset').hidden = false; ui('keep-data').focus(); };
 ui('keep-data').onclick = () => { ui('confirm-reset').hidden = true; ui('reset').focus(); };
 ui('clear-data').onclick = () => {
   resetDemo();
   ui('confirm-reset').hidden = true;
   ui('search').value = ui('language').value = ui('status-filter').value = '';
   ui('sort').value = 'activity';
   refresh();
   ui('feedback').textContent = 'Demo patient records and medication activity reset.';
   ui('seed').focus();
 };
 refresh();
 return {refresh};
}
