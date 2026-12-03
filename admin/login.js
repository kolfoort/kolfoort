import {loginAccess} from './login-access.js?v=mfa-order-20261203';
import {config} from './portal-config.js';
import {portalStorage} from './portal-session.js?v=20261203';
import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.102.0';
const db=createClient(config.url,config.publishableKey,{auth:{storage:portalStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
const $=id=>document.getElementById(id);let factorId;
function checked(result){if(result.error)throw result.error;return result.data}
async function finish(){
 const access=await loginAccess(db);
 if(access.step==='login')return;
 if(access.step==='ready'){location.replace('./#hours');return;}
 factorId=access.factorId;
 $('login').hidden=true;$('mfa').hidden=false;$('status').textContent='Bevestig je login met je authenticator.';$('code').focus();
}

async function run(form,fn){$('error').hidden=true;const button=form.querySelector('button[type="submit"]');button.disabled=true;try{await fn()}catch(error){$('error').textContent=error.message;$('error').hidden=false}finally{button.disabled=false}}
$('remember').checked=localStorage.getItem('vip-remember-device')==='yes';
$('login').onsubmit=e=>{e.preventDefault();run($('login'),async()=>{if($('remember').checked)localStorage.setItem('vip-remember-device','yes');else localStorage.removeItem('vip-remember-device');checked(await db.auth.signInWithPassword({email:$('email').value.trim(),password:$('password').value}));$('password').value='';await finish()})};
$('mfa').onsubmit=e=>{e.preventDefault();run($('mfa'),async()=>{checked(await db.auth.mfa.challengeAndVerify({factorId,code:$('code').value.trim()}));$('code').value='';await finish()})};
$('cancel').onclick=async()=>{await db.auth.signOut();location.reload()};
finish().catch(error=>{$('error').textContent=error.message;$('error').hidden=false});
