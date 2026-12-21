(() => {
  "use strict";
  const KEY = "co-ui-companion:claimant-workspace:v1";
  const $ = (id) => document.getElementById(id);
  const empty = () => ({status:{},reminders:[],weeks:[]});
  const read = () => {
    try { const value=JSON.parse(localStorage.getItem(KEY)||"null"); return value&&typeof value==="object"?{...empty(),...value,status:value.status||{},reminders:Array.isArray(value.reminders)?value.reminders:[],weeks:Array.isArray(value.weeks)?value.weeks:[]}:empty(); }
    catch { return empty(); }
  };
  let state=read(), statusDirty=false;
  const statusFields={monetary:"ws-monetary",issue:"ws-issue",payment:"ws-payment",checked:"ws-checked"};
  const announce=(id,message)=>{const node=$(id);if(node)node.textContent=message;};
  const statusDraft=()=>Object.fromEntries(Object.entries(statusFields).map(([key,id])=>[key,$(id)?.value||""]));
  const renderStatus=(value=state.status)=>{for(const [key,id] of Object.entries(statusFields)){if($(id))$(id).value=value[key]||"";}};
  const writeLatest=async mutate=>{
    const apply=()=>{const latest=read();mutate(latest);try{localStorage.setItem(KEY,JSON.stringify(latest));state=latest;return true;}catch{return false;}};
    try {
      if(navigator.locks?.request) return await navigator.locks.request(KEY,{mode:"exclusive"},apply);
      const before=localStorage.getItem(KEY);
      const latest=read();mutate(latest);
      if(localStorage.getItem(KEY)!==before)return false;
      localStorage.setItem(KEY,JSON.stringify(latest));state=latest;return true;
    } catch { return false; }
  };
  const renderLists=()=>{
    const reminders=$("ws-reminders");
    if(reminders){reminders.replaceChildren();if(!state.reminders.length){const li=document.createElement("li");li.textContent="No reminders saved.";reminders.append(li);}
      state.reminders.forEach(item=>{const li=document.createElement("li"),label=document.createElement("span");label.textContent=(item.date?item.date+" — ":"")+item.note;const remove=document.createElement("button");remove.type="button";remove.textContent="Remove";remove.setAttribute("aria-label","Remove reminder "+item.id);remove.addEventListener("click",async()=>{const ok=await writeLatest(s=>{s.reminders=s.reminders.filter(x=>x.id!==item.id);});if(ok){renderLists();announce("ws-reminder-feedback","Reminder removed and saved.");}else announce("ws-reminder-feedback","Could not save this change. Your stored data was not confirmed; retry.");});li.append(label,document.createTextNode(" "),remove);reminders.append(li);});
    }
    const body=$("ws-weeks");if(body){body.replaceChildren();if(!state.weeks.length){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=3;td.textContent="No weeks logged yet.";tr.append(td);body.append(tr);}
      state.weeks.forEach(week=>{const tr=document.createElement("tr");for(const value of [week.date,week.status]){const td=document.createElement("td");td.textContent=value;tr.append(td);}const td=document.createElement("td"),remove=document.createElement("button");remove.type="button";remove.textContent="Remove";remove.addEventListener("click",async()=>{const ok=await writeLatest(s=>{s.weeks=s.weeks.filter(x=>x.date!==week.date);});if(ok){renderLists();announce("ws-week-feedback","Week removed and saved.");}else announce("ws-week-feedback","Could not save this change. Your stored data was not confirmed; retry.");});td.append(remove);tr.append(td);body.append(tr);});
    }
  };
  Object.values(statusFields).forEach(id=>$(id)?.addEventListener("input",()=>{statusDirty=true;announce("ws-save-status","Unsaved status changes.");}));
  $("ws-save")?.addEventListener("click",async()=>{const draft=statusDraft(),ok=await writeLatest(s=>{s.status=draft;});if(ok){statusDirty=false;announce("ws-save-status","Status snapshot saved on this device.");}else announce("ws-save-status","Could not save. Browser storage may be unavailable or another tab changed the workspace; retry.");});
  let reminderSaving=false;
  $("ws-reminder-save")?.addEventListener("click",async()=>{if(reminderSaving)return;reminderSaving=true;const button=$("ws-reminder-save");if(button)button.disabled=true;try{const note=$("ws-reminder-note").value.trim(),date=$("ws-reminder-date").value;if(!note){announce("ws-reminder-feedback","Enter a neutral reminder note first.");return;}const item={id:(crypto.randomUUID?.()||String(Date.now())+Math.random()),date,note};const ok=await writeLatest(s=>{s.reminders.push(item);});if(ok){$("ws-reminder-note").value="";renderLists();announce("ws-reminder-feedback","Reminder saved on this device.");}else announce("ws-reminder-feedback","Could not save. Your reminder is still in the entry field; retry.");}finally{reminderSaving=false;if(button)button.disabled=false;}});
  $("ws-week-form")?.addEventListener("submit",async event=>{event.preventDefault();const date=$("ws-week-ending").value;if(!date)return;const status=$("ws-week-status").value;let duplicate=false;const ok=await writeLatest(s=>{duplicate=s.weeks.some(w=>w.date===date);if(!duplicate){s.weeks.push({date,status});s.weeks.sort((a,b)=>a.date.localeCompare(b.date));}});if(!ok){announce("ws-week-feedback","Could not save. Your entry was not confirmed; retry.");return;}if(duplicate){announce("ws-week-feedback","That week is already in your log. Remove it first to change its status.");return;}event.target.reset();renderLists();announce("ws-week-feedback","Week added to your personal log.");});
  $("ws-export")?.addEventListener("click",()=>{state=read();const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="co-ui-private-workspace.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);announce("ws-save-status","Workspace export prepared. Store the file somewhere private.");});
  $("ws-clear")?.addEventListener("click",async()=>{if(!window.confirm("Clear this CO UI Companion workspace from this browser? This cannot be undone."))return;let ok=false;try{if(navigator.locks?.request){ok=await navigator.locks.request(KEY,{mode:"exclusive"},()=>{localStorage.removeItem(KEY);state=empty();return true;});}else{localStorage.removeItem(KEY);state=empty();ok=true;}}catch{}if(ok){statusDirty=false;renderStatus();renderLists();announce("ws-save-status","This device's workspace was cleared.");announce("ws-reminder-feedback","");announce("ws-week-feedback","");}else announce("ws-save-status","Could not clear browser storage. No success was reported.");});
  window.addEventListener("storage",event=>{if(event.key!==KEY)return;state=read();renderLists();if(!statusDirty)renderStatus();else announce("ws-save-status","Another tab updated saved data. Your unsaved status edits are preserved; save again to apply them.");});
  renderStatus();renderLists();
})();