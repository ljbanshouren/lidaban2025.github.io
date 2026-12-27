
const $=id=>document.getElementById(id),plans={"guard": "FormGuard Pro \u00b7 $29 once for 12 months", "choice": "Choice Sync Pro \u00b7 $29/year, auto-renews"},params=new URLSearchParams(location.search);
const plan=params.get('plan'),returned=params.get('return');
if(returned)history.replaceState(null,'','/account/');
if(Object.hasOwn(plans,plan))$('intro').prepend(plans[plan]+' · ');
function fail(e){$('error').textContent=e.message==='wait'?'Please wait a minute before trying again.':e.message==='sign_in_required'?'Your session expired. Sign in again.':'Unable to connect. Please reload and allow Google sign-in and pop-ups.';$('retry').hidden=false}
async function api(path,data){
 const r=await fetch('/api/member/'+path,{cache:'no-store',...(data?{method:'POST',body:JSON.stringify(data),headers:{'Content-Type':'application/json'}}:{})});
 const v=await r.json();if(!r.ok)throw Error(v.error);return v
}
function row(parent,text,label,fn){
 const el=document.createElement('article'),span=document.createElement('span'),b=document.createElement('button');
 span.textContent=text;b.textContent=label;b.onclick=async()=>{b.disabled=true;try{await fn(span)}catch(e){fail(e)}finally{b.disabled=false}};
 el.append(span,b);$(parent).append(el);return b
}
async function start(){
 const state=await api('orders');
 if(!state.signedIn){
  const {nonce,clientId}=await api('nonce',{});
  const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';
  script.onerror=()=>fail(Error());script.onload=()=>{
   google.accounts.id.initialize({client_id:clientId,nonce,callback:async({credential})=>{try{await api('google',{credential});location.reload()}catch(e){fail(e)}}});
   $('login').textContent='';google.accounts.id.renderButton($('login'),{size:'large',theme:'outline',text:'signin_with'});
  };document.head.append(script);return
 }
 $('login').hidden=true;$('member').hidden=false;$('title').textContent=state.displayName||'Your account';$('intro').textContent=state.email||'Signed in with Google · Sign in again to display your email';
 const confirmed=state.orders.filter(o=>o.status==='paid').length;
 $('usage').prepend(confirmed+' confirmed purchases in recent orders. ');
 $('usage').append(' Check the license panel in the add-on for remaining usage and expiry.');
 $('out').onclick=()=>api('logout',{}).then(()=>location.reload()).catch(fail);
 if(!state.orders.length)$('orders').textContent='No new orders yet.';
 for(const o of state.orders){
  const prefix=plans[o.plan]+' · Ref '+o.requestId.slice(-8)+' · '+new Date(o.createdAt).toLocaleDateString()+' · ';
  const button=row('orders',prefix+o.status,'Refresh status',async span=>{span.textContent=prefix+(await api('status',{requestId:o.requestId})).status});
  if(o.requestId===returned){
    let attempts=0;
    const check=async()=>{if(button.disabled)return;button.disabled=true;
      try{const state=(await api('status',{requestId:o.requestId})).status;
       const text=button.parentElement.querySelector('span');text.textContent=prefix+state;
       if(state==='paid'){$('usage').textContent='Payment confirmed. Open the purchased add-on in Google Forms and activate your license with the key sent by email.';$('access').scrollIntoView({block:'center'})}
       else if(state==='pending'){text.textContent+=' · Still confirming. Do not pay again.';if(++attempts<6)setTimeout(check,5000)}
      }catch{ $('error').textContent='Payment verification delayed. Refresh the order instead of paying again.' }
      finally{button.disabled=false}
    };check()
  }
 }
 for(const key of Object.keys(plans).filter(k=>!Object.hasOwn(plans,plan)||plan===k))
 row('plans',plans[key],'Continue to Creem',async()=>location.assign((await api('checkout',{plan:key})).url)).className='buy'
}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});start().catch(fail);
