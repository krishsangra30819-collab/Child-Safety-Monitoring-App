const $ = id => document.getElementById(id);
let cloud, auth, db, user, demoMode = true, register = false, busy = false, epoch = 0;
let data = {profile:{}, location:null, alerts:[]};
const sample = {childName:'Sample Child',age:10,grade:'5th',guardian:'Sample Guardian',contact:''};
const fields = Object.keys(sample);
const say = (id,msg) => $(id).textContent = msg;
const blank = () => ({profile:{},location:null,alerts:[]});
function render(){
 const view=$('profileView'); view.replaceChildren(); view.className='profile-grid';
 const labels=['Name','Age','Class','Guardian','Emergency contact'];
 fields.forEach((k,i)=>{const d=document.createElement('div');d.textContent=labels[i]+': '+(data.profile[k]||'Not set');view.append(d);$(k).value=data.profile[k]??'';});
 const l=data.location; say('locationStatus',l?`Latitude: ${l.latitude.toFixed(6)} | Longitude: ${l.longitude.toFixed(6)} | Accuracy: ${Math.round(l.accuracy)} m | ${new Date(l.timestamp).toLocaleString()}`:'Location access not requested yet.');
 $('alerts').replaceChildren(); data.alerts.slice().reverse().forEach(a=>{const li=document.createElement('li');li.textContent=new Date(a.timestamp).toLocaleString()+' — SOS recorded'+(a.location?' (last available location attached)':' (no location)');$('alerts').append(li);});
}
async function save(next){if(!demoMode){await cloud.setDoc(cloud.doc(db,'users',user.uid),next);} data=next;render();}
function openDashboard(){epoch++;$('loginScreen').hidden=true;$('dashboard').hidden=false;$('profileForm').hidden=true;say('sessionMode',demoMode?'Demo mode: sample data, temporary memory only.':'Firebase mode: data saved to your own account.');render();}
function closeDashboard(){epoch++;data=blank();user=null;$('dashboard').hidden=true;$('loginScreen').hidden=false;$('password').value='';say('sosStatus','');say('status','');}
async function start(){
 if(!window.FIREBASE_CONFIG){say('mode','Local demonstration mode. Use parent@gmail.com / 123456, or open demo.');return;}
 try{const base='https://www.gstatic.com/firebasejs/10.14.1/';const [a,b,c]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);cloud={...b,...c};const app=a.initializeApp(window.FIREBASE_CONFIG);auth=b.getAuth(app);db=c.getFirestore(app);await b.setPersistence(auth,b.inMemoryPersistence);say('mode','Firebase mode enabled. Register or log in.');}catch(e){say('mode','Firebase initialization failed. Demo mode is available.');cloud=null;auth=null;}
}
$('toggleAuth').onclick=()=>{register=!register;say('authButton',register?'Create Account':'Login');say('toggleText',register?'Already have an account?':"Don't have an account?");say('toggleAuth',register?'Back to Login':'Register Here');};
$('demo').onclick=()=>{if(busy)return;demoMode=true;data={...blank(),profile:{...sample}};openDashboard();};
$('authForm').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;try{const email=$('email').value.trim(),pw=$('password').value;if(auth){const result=await (register?cloud.createUserWithEmailAndPassword(auth,email,pw):cloud.signInWithEmailAndPassword(auth,email,pw));user=result.user;demoMode=false;const snap=await cloud.getDoc(cloud.doc(db,'users',user.uid));data=snap.exists()?snap.data():blank();}else{if(register)throw Error('Registration requires Firebase setup. Use the demo login for now.');if(email!=='parent@gmail.com'||pw!=='123456')throw Error('Invalid demo credentials.');demoMode=true;data={...blank(),profile:{...sample}};}say('authMessage','');openDashboard();}catch(e){say('authMessage',e.message);if(auth&&auth.currentUser)await cloud.signOut(auth).catch(()=>{});}finally{busy=false;}};
$('logout').onclick=async()=>{if(busy)return;busy=true;try{if(!demoMode)await cloud.signOut(auth);closeDashboard();}catch(e){say('status',e.message);}finally{busy=false;}};
$('edit').onclick=()=>{$('profileForm').hidden=!$('profileForm').hidden;};
async function action(fn){if(busy)return;busy=true;try{await fn();}catch(e){say('status','Could not complete action: '+e.message);}finally{busy=false;}}
$('profileForm').onsubmit=e=>{e.preventDefault();action(async()=>{const profile=Object.fromEntries(fields.map(k=>[k,$(k).value.trim()]));await save({...data,profile});$('profileForm').hidden=true;say('status','Profile saved.');});};
$('request').onclick=()=>{if(!navigator.geolocation){say('locationStatus','Location is not supported.');return;}const current=epoch;say('locationStatus','Waiting for permission...');navigator.geolocation.getCurrentPosition(p=>{if(current!==epoch)return;action(async()=>{const {latitude,longitude,accuracy}=p.coords;await save({...data,location:{latitude,longitude,accuracy,timestamp:p.timestamp}});});},e=>{if(current===epoch)say('locationStatus','Location unavailable: '+e.message);},{enableHighAccuracy:true,timeout:15000,maximumAge:0});};
$('sendSOS').onclick=()=>action(async()=>{if(!confirm('Save a demonstration SOS record? No message will be sent.'))return;await save({...data,alerts:[...data.alerts,{timestamp:Date.now(),location:data.location}].slice(-30)});say('sosStatus','SOS record saved. No external alert sent.');});
$('clear').onclick=()=>action(async()=>{if(confirm('Clear profile, location and SOS records?')){await save(blank());say('sosStatus','');say('status','Project data cleared.');}});
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>$(b.dataset.target).scrollIntoView({behavior:'smooth'}));start();
