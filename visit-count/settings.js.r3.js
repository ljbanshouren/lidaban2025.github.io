(() => {
  const host = 'formsuite.dev', path = location.pathname;
  if (window.top !== window || location.origin !== 'https://' + host || document.querySelector('[data-visit-settings]')) return;
  if (!["/","/pricing","/review-after-first-success","/resources/","/resources/demo-videos","/resources/google-workspace-add-ons-first-run-checklist","/resources/find-google-workspace-add-on-after-install","/resources/google-forms-registration-workflow-limits-confirmation-emails","/resources/google-forms-add-ons-response-limits-confirmation-emails","/resources/google-forms-choices-from-sheets-with-capacity-limits","/resources/google-forms-choices-from-google-sheets","/resources/google-sheets-add-ons-formulas-mail-merge-document-generation","/docforge/","/docforge/google-sheets-document-generation-guide","/docforge/google-docs-template-merge-from-google-sheets","/docforge/google-docs-template-merge-fields-not-replacing-from-google-sheets","/docforge/google-sheets-generate-letters-from-rows","/docforge/offer-letter-generator-from-google-sheets","/docforge/acceptance-letter-generator-from-google-sheets","/docforge/google-sheets-rows-to-pdf","/docforge/pdf-report-generator-from-google-sheets","/docforge/generate-one-pdf-from-google-sheets-before-batch","/docforge/google-sheets-rows-to-printable-documents","/docforge/certificate-generator-from-google-sheets","/docforge/permissions","/more-tools","/formflow/","/formflow/google-forms-approval-workflow-guide","/formflow/approve-reject-google-forms-responses-by-email","/formflow/google-forms-approval-status-in-google-sheets","/formflow/power-automate-approval-workflow-alternative-google-forms","/formflow/form-approvals-alternative","/formflow/form-approvals-pricing-alternative","/formflow/free-google-forms-approval-workflow","/formflow/google-forms-approval-workflow-without-apps-script","/formflow/why-google-forms-approval-email-is-not-sending","/formflow/test-google-forms-approval-workflow-before-launch","/formflow/review-after-first-success","/formflow/privacy-policy","/formflow/terms-of-service","/formguard/","/formguard/formlimiter-alternative-google-forms","/formguard/close-google-forms-after-n-responses","/formguard/google-forms-close-after-100-responses","/formguard/google-forms-stop-responses-when-full","/formguard/test-google-forms-response-limit-before-launch","/formguard/can-google-forms-close-automatically-after-100-responses","/formguard/can-google-forms-hide-workshop-option-when-it-is-full","/formguard/can-google-forms-stop-volunteer-signups-when-a-role-is-full","/formguard/google-forms-session-capacity-choice-quota","/formguard/google-forms-limit-signups-per-time-slot","/formguard/google-forms-limit-checkbox-choices-per-option","/formguard/google-forms-full-but-still-accepts-responses","/formguard/close-google-forms-after-a-deadline","/formguard/google-forms-still-accepting-responses-after-deadline","/formguard/google-forms-registration-deadline-seat-limit","/formguard/google-forms-rsvp-deadline-capacity-limit","/formguard/google-forms-rsvp-limit-seats","/formguard/google-forms-event-registration-full-message","/formguard/google-forms-waitlist-after-capacity","/formguard/google-forms-waitlist-link-in-closed-message","/formguard/what-to-show-when-google-form-is-full","/formguard/google-forms-choice-quota-vs-inventory-tracking","/formguard/google-forms-response-limit-race-condition","/formguard/google-forms-limit-responses-guide","/formguard/google-forms-choice-limiter-guide","/formguard/schedule-google-forms-open-close-guide","/formguard/permissions","/formguard/privacy-policy","/formguard/terms-of-service","/formmerge/","/formmerge/personalized-email-from-google-sheets-guide","/formmerge/send-email-to-each-row-in-google-sheets","/formmerge/application-feedback-email-from-google-sheets","/formmerge/event-notification-email-from-google-sheets","/formmerge/mail-merge-sent-but-gmail-recipients-did-not-receive-email","/formmerge/send-test-email-from-google-sheets-before-mail-merge","/formmerge/mail-merge-from-google-sheets-with-gmail","/formmerge/permissions","/formnotifier/","/formnotifier/google-forms-email-notifications-guide","/formnotifier/send-google-forms-confirmation-email-after-submit","/formnotifier/google-forms-send-confirmation-email-to-respondent-and-owner","/formnotifier/google-forms-custom-confirmation-email-with-form-answers","/formnotifier/google-forms-confirmation-email-template-examples","/formnotifier/google-forms-registration-confirmation-email","/formnotifier/google-forms-autoresponder-email","/formnotifier/notify-team-when-google-form-is-submitted","/formnotifier/google-forms-notification-to-multiple-recipients","/formnotifier/google-forms-shared-inbox-notification-setup","/formnotifier/google-forms-preflight-email-setup-checklist","/formnotifier/test-google-forms-confirmation-email-before-launch","/formnotifier/google-forms-respondent-confirmation-email-not-received","/formnotifier/google-forms-support-request-confirmation-email","/formnotifier/google-forms-notification-addon-for-admissions","/formnotifier/permissions","/formnotifier/why-google-forms-notification-email-is-not-sending","/formnotifier/google-forms-notification-email-not-received","/formnotifier/google-forms-email-report-after-send","/formranger/","/formranger/dynamic-google-forms-dropdown-guide","/formranger/import-google-forms-choices-from-google-sheets","/formranger/test-google-forms-dynamic-choices-before-launch","/formranger/review-after-first-success","/formranger/auto-update-google-forms-dropdown-from-google-sheets","/formranger/google-forms-long-dropdown-list-from-google-sheets","/formranger/google-forms-dropdown-from-google-sheets-without-apps-script","/formranger/google-forms-dependent-dropdown-from-google-sheets","/formranger/google-forms-dropdown-not-updating-from-google-sheets","/formranger/formranger-alternative-google-forms","/formranger/form-ranger-no-data-in-column","/formranger/form-ranger-duplicate-choices","/formranger/google-forms-section-routing-choice-update-risk","/formranger/populate-google-forms-multiple-choice-from-google-sheets","/formranger/google-forms-checkbox-list-from-google-sheets","/formranger/google-forms-grid-choices-from-google-sheets","/formranger/permissions","/formguard/formranger-alternative-google-forms","/formguard/choice-eliminator-alternative-google-forms","/formguard/google-forms-response-limit","/formguard/google-forms-choice-limit","/formguard/google-forms-timer-add-on","/formguard/event-registration-google-forms","/formguard/appointment-booking-google-forms","/formguard/workshop-signup-google-forms","/formguard/quiz-timer-google-forms","/formguard/class-signup-google-forms","/formguard/google-forms-limits-guides","/formguard/google-forms-limit-each-option","/formranger/google-forms-dynamic-choices-with-capacity","/resources/google-forms-workshop-registration-from-sheets","/install","/choose-google-workspace-addon","/sheetformula/","/sheetformula/google-sheets-formula-fixer","/sheetformula/excel-formula-fixer","/sheetformula/vlookup-formula-fixer","/sheetformula/google-sheets-formula-generator","/sheetformula/formula-explainer","/formguard/schools","/formguard/dpa","/formranger/google-forms-time-slot-sign-up-limits","/formranger/choice-eliminator-alternative-google-forms","/formguard/google-forms-student-data-privacy","/formguard/security","/formmerge/yet-another-mail-merge-yamm-alternative","/formmerge/send-bulk-email-from-google-sheets-past-gmail-daily-limit","/formranger/choice-sync","/docforge/autocrat-alternative-google-docs-merge","/formguard/limit-google-form-responses-close-automatically","/formmerge/mailmeteor-alternative-google-sheets-mail-merge","/docforge/document-studio-alternative-google-sheets","/formranger/choicetide-alternative-google-forms","/formmerge/form-mule-alternative-google-sheets","/docforge/autocrat-alternative-google-sheets-document-merge","/formmerge/form-mule-not-sending-emails","/formmerge/prevent-duplicate-mail-merge-emails-google-sheets","/formguard/lista-de-presenca-google-forms","/formflow/meeting-request-form-workflow","/formflow/leave-request-form-google-forms","/formflow/purchase-request-form-google-forms","/formflow/approval-notification-email-template","/formmerge/one-row-mail-merge-preview"].includes(path) || navigator.doNotTrack === '1' || navigator.globalPrivacyControl || navigator.webdriver) return;
  const language = document.documentElement.lang.slice(0,2);
  const [title,description,yes,no,enabled,disabled] = ({
    zh:['访问统计','允许向 Google Analytics 发送本网站公开页面的访问记录？只发送公开路径，不含输入内容、链接参数或文件。可随时关闭。','允许','拒绝','已启用','已关闭'],
    es:['Privacidad','¿Permites que Google Analytics cuente las visitas a páginas públicas? No enviamos archivos, formularios ni parámetros. Puedes retirar el permiso aquí.','Permitir','Rechazar','Activo','Inactivo'],
    pt:['Privacidade','Permitir que o Google Analytics conte visitas a páginas públicas? Sem arquivos, formulários ou parâmetros. Você pode revogar aqui.','Permitir','Recusar','Ativo','Desativado']
  })[language] || ['Analytics preferences','Allow Google Analytics on public pages? No files, form entries or URL parameters. Change this in the footer.','Allow','Decline','Enabled','Off'];
  const key = 'public-page-count-v1';
  let permission = false, frame, decided = false;
  try { const choice = localStorage.getItem(key); decided = choice === 'yes' || choice === 'no'; permission = choice === 'yes'; } catch {}
  const box = document.createElement('details');
  box.dataset.visitSettings = '';
  const add = (kind, text) => { const node = document.createElement(kind); node.textContent=text; box.append(node); return node; };
  const label = add('summary', title);
  add('p',description);
  const allow = add('button',yes);
  box.append(' ');
  const decline = add('button',no);
  allow.type = decline.type = 'button';
  const result = add('p','');
  result.setAttribute('role','status');
  const header = document.querySelector('header') || document.querySelector('main');
  function position(firstVisit) {
    box.open = firstVisit;
    if (firstVisit) {
      box.dataset.firstVisit = 'true';
      if (header?.tagName === 'HEADER') header.after(box);
      else if (header) header.before(box);
      else document.body.append(box);
    } else {
      delete box.dataset.firstVisit;
      document.body.append(box);
    }
  }
  position(!decided);
  function update(value, save) {
    permission = value;
    if (save) position(false);
    if (save || decided) {
      label.textContent = title + ' · ' + (value ? enabled : disabled);
    }
    if (save) try { localStorage.setItem(key, value?'yes':'no'); } catch {}
    result.textContent = value ? enabled : disabled;
    allow.disabled = value;
    if (!value) {
      if(frame?.cleanup) frame.cleanup(); frame?.remove(); frame = undefined;
      try { sessionStorage.removeItem(key); } catch {}
      return;
    }
    if (frame) return;
    let id = crypto.randomUUID();
    try { id = sessionStorage.getItem(key) || id; sessionStorage.setItem(key,id); } catch {}
    if (!/^[0-9a-f-]{36}$/.test(id)) return;
    frame = document.createElement('iframe');
    const counterOrigin = 'https://www.formsuite.dev';
    // Never grant same-origin access to a frame on the product's own origin.
    if (counterOrigin === location.origin) return;
    frame.hidden = true;
    frame.setAttribute('credentialless','');
    frame.setAttribute('sandbox','allow-scripts allow-same-origin');
    frame.referrerPolicy='no-referrer';
    frame.title=title;
    frame.addEventListener('load', () => {
      if (permission && frame && frame.contentWindow) frame.contentWindow.postMessage({path,id},counterOrigin);
    }, {once:true});
    const owner = frame;
    const feedback = event => {
      if (!permission || owner !== frame || event.origin !== counterOrigin || event.source !== owner.contentWindow) return;
      if (event.data === 'counter-ready') owner.contentWindow.postMessage({path,id}, counterOrigin);
      if (event.data === 'counter-dispatched') { result.textContent = enabled + ' · Tag ready'; window.removeEventListener?.('message', feedback); }
      if (event.data === 'counter-blocked') { result.textContent = enabled + ' · Tag unavailable'; window.removeEventListener?.('message', feedback); }
    };
    window.addEventListener('message',feedback);
    owner.cleanup=()=>window.removeEventListener?.('message',feedback);
    frame.addEventListener('error',()=>{ if (owner === frame) result.textContent=enabled+' · Connection unavailable'; });
    frame.src=counterOrigin+'/visit-count/r3/';
    document.body.append(frame);
  }
  allow.onclick=()=>update(true,true);
  decline.onclick=()=>update(false,true);
  window.addEventListener('storage', e => { if (!e.key || e.key===key) {
      decided = e.newValue === 'yes' || e.newValue === 'no';
      position(!decided);
      update(e.newValue==='yes',false);
    } });
  update(permission,false);
})();