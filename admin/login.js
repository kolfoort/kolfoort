import {config} from './portal-config.js';
import {portalStorage} from './portal-session.js?v=20261203';
import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.102.0';
const db=createClient(config.url,config.publishableKey,{auth:{storage:portalStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
const $=id=>document.getElementById(id);let factorId;
function checked(result){if(result.error)throw result.error;return result.data}
async function finish(){
 const {session}=checked(await db.auth.getSession());if(!session)return;
 const member=checked(await db.from('portal_members').select('active,is_admin').eq('user_id',session.user.id).single());
 if(!member.active||!member.is_admin){await db.auth.signOut();throw Error('Dit account heeft geen toegang tot de administratie.');}
 const security=checked(await db.rpc('my_portal_security'));
 if(security?.active&&security.allowed){location.replace('./#hours');return;}
 const factors=checked(await db.auth.mfa.listFactors());factorId=factors.totp?.find(f=>f.status==='verified')?.id;
 if(!factorId)throw Error('Je account vereist aanvullende beveiliging. Rond de bestaande accountbeveiliging eerst af in je VIP-account.');
 $('login').hidden=true;$('mfa').hidden=false;$('status').textContent='Bevestig je login met je authenticator.';$('code').focus();
}
async function run(form,fn){$('error').hidden=true;const button=form.querySelector('button[type="submit"]');button.disabled=true;try{await fn()}catch(error){$('error').textContent=error.message;$('error').hidden=false}finally{button.disabled=false}}
$('remember').checked=localStorage.getItem('vip-remember-device')==='yes';
$('login').onsubmit=e=>{e.preventDefault();run($('login'),async()=>{if($('remember').checked)localStorage.setItem('vip-remember-device','yes');else localStorage.removeItem('vip-remember-device');checked(await db.auth.signInWithPassword({email:$('email').value.trim(),password:$('password').value}));$('password').value='';await finish()})};
$('mfa').onsubmit=e=>{e.preventDefault();run($('mfa'),async()=>{checked(await db.auth.mfa.challengeAndVerify({factorId,code:$('code').value.trim()}));$('code').value='';await finish()})};
$('cancel').onclick=async()=>{await db.auth.signOut();location.reload()};
finish().catch(error=>{$('error').textContent=error.message;$('error').hidden=false});
