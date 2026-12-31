(() => {
  const panel = document.querySelector('[data-launch-plan]');
  if (!panel) return;
  const fields = [...panel.querySelectorAll('input')];
  const result = panel.querySelector('output');
  const download = panel.querySelector('button');
  let plan = '';
  function update(){
    if(panel.dataset.launchPlan === 'seats'){
      if(fields.some(f=>!f.validity.valid || !Number.isInteger(f.valueAsNumber))){
        result.textContent='Enter whole numbers within the ranges shown.';
        download.disabled=true;
        return;
      }
      const [sessions,seats,waiting]=fields.map(f=>f.valueAsNumber);
      const summary=sessions*seats+' confirmed seats · '+sessions*waiting+' waitlist places · '+sessions*(seats+waiting)+' total places';
      result.textContent=summary;
      plan=[summary,'','1. Make a copy of your Google Form. Add a required multiple-choice question: Which session would you like?','2. Add these regular choices and set each FormGuard limit:',...Array.from({length:sessions},(_,i)=>'Session '+(i+1)+' — '+seats+' seats'),waiting?'3. Create a separate waitlist form with these choices and limits. Share its link when regular seats fill. Waitlist entries do not confirm seats.':'3. Leave the waitlist off.',...(waiting?Array.from({length:sessions},(_,i)=>'Session '+(i+1)+' waitlist — '+waiting+' places'):[]),'4. Test with a limit of one on a copy. Submit, reopen the respondent link and verify the full option disappears. Restore the intended limits before sharing.','Removal happens after submission. Simultaneous responses can exceed the limit.'].join('\n');
      panel.querySelector('pre').textContent=plan;
      download.disabled=false;
    }else{
      const done=fields.filter(f=>f.checked).length;
      result.textContent=done===fields.length?'Checklist complete. Review the copy before switching the live workflow.':done+' of '+fields.length+' checks complete';
    }
  }
  panel.addEventListener('input',()=>{
    update();
    if(download?.disabled)panel.querySelector('pre').textContent='';
  });
  if(download)download.onclick=()=>{
    update();if(download.disabled)return;
    const url=URL.createObjectURL(new Blob([plan],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='formguard-session-plan.txt';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),10000);
  };
  update();
})();
