(() => {
  const get = id => document.getElementById(id);
  const status = get('decision');
  if (status) {
    const request = status.dataset.request;
    for (const button of document.querySelectorAll('[data-result]')) {
      button.onclick = () => {
        const state = button.dataset.result;
        status.dataset.state = state;
        status.textContent = 'Sample sheet · '+request+' · '+state;
        get('next-step').textContent = status.dataset[state.toLowerCase()];
      };
    }
  }
  for (const button of document.querySelectorAll('[data-copy]')) {
    button.onclick = async () => {
      const content = get(button.dataset.copy);
      const feedback = get(button.dataset.copy+'-feedback');
      try {
        await navigator.clipboard.writeText(content.innerText);
        feedback.textContent='Copied.';
      } catch {
        const range=document.createRange();
        range.selectNodeContents(content);
        const selection=window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        feedback.textContent='Select Copy on your device.';
      }
    };
  }
  const draft=get('message');
  if(!draft)return;
  const kind=get('kind'), person=get('person'), topic=get('topic'), deadline=get('deadline');
  function update(){
    const who=person.value.trim()||'[Name]',item=topic.value.trim()||'[Topic]',by=deadline.value.trim()||'[Date]';
    const lines={
      initial:['Please confirm: '+item,'Could you confirm '+item+' by '+by+'? Please reply if another date would work better.'],
      reminder:['Following up: '+item,'I am following up on '+item+'. If you already replied, thank you. Otherwise, could you respond by '+by+'?'],
      closed:['Confirmed: '+item,'Thank you for confirming '+item+'. No further action is needed.']
    };
    const [subject,body]=lines[kind.value];
    draft.textContent='Subject: '+subject+'\n\nHi '+who+',\n\n'+body+'\n\nThanks,\n[Your name]';
    get('message-feedback').textContent='';
    get('review').textContent=kind.value==='reminder'?'Check for replies and remove anyone who already responded before following up.':'Verify the recipient and replace all placeholders before sending.';
  }
  for(const field of [kind,person,topic,deadline])field.addEventListener('input',update);
  get('reset').onclick=()=>{person.value='';topic.value='';deadline.value='';kind.value='initial';update()};
  update();
})();
