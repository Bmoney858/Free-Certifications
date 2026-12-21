(() => {
  "use strict";
  const KEY = "co-ui-companion:claimant-workspace:v1";
  const $ = (id) => document.getElementById(id);
  const safeRead = () => {
    try { return JSON.parse(localStorage.getItem(KEY) || '{"status":{},"reminders":[],"weeks":[]}'); }
    catch { return {status:{},reminders:[],weeks:[]}; }
  };
  let state = safeRead();
  const persist = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch { return false; }
  };
  const announce = (message) => { const node=$("ws-save-status"); if(node) node.textContent=message; };
  const render = () => {
    for (const [key,id] of Object.entries({monetary:"ws-monetary",issue:"ws-issue",payment:"ws-payment",checked:"ws-checked"})) {
      if ($(id)) $(id).value = state.status[key] || "";
    }
    const reminders=$("ws-reminders");
    if(reminders) {
      reminders.replaceChildren();
      if(!state.reminders.length){const li=document.createElement("li");li.textContent="No reminders saved.";reminders.append(li);}
      state.reminders.forEach((item,index)=>{
        const li=document.createElement("li");
        const label=document.createElement("span");
        label.textContent=(item.date ? item.date+" — " : "")+item.note;
        const remove=document.createElement("button");remove.type="button";remove.textContent="Remove";remove.setAttribute("aria-label","Remove reminder "+(index+1));
        remove.addEventListener("click",()=>{state.reminders.splice(index,1);persist();render();});
        li.append(label,document.createTextNode(" "),remove);reminders.append(li);
      });
    }
    const body=$("ws-weeks");
    if(body){
      body.replaceChildren();
      if(!state.weeks.length){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=3;td.textContent="No weeks logged yet.";tr.append(td);body.append(tr);}
      state.weeks.forEach((week,index)=>{
        const tr=document.createElement("tr");
        for(const value of [week.date,week.status]){const td=document.createElement("td");td.textContent=value;tr.append(td);}
        const td=document.createElement("td"),remove=document.createElement("button");remove.type="button";remove.textContent="Remove";remove.addEventListener("click",()=>{state.weeks.splice(index,1);persist();render();});td.append(remove);tr.append(td);body.append(tr);
      });
    }
  };
  $("ws-save")?.addEventListener("click",()=>{
    state.status={monetary:$("ws-monetary").value,issue:$("ws-issue").value,payment:$("ws-payment").value,checked:$("ws-checked").value};
    announce(persist()?"Status snapshot saved on this device.":"Could not save. Browser storage may be unavailable or full.");
  });
  $("ws-reminder-save")?.addEventListener("click",()=>{
    const note=$("ws-reminder-note").value.trim(),date=$("ws-reminder-date").value;
    if(!note){announce("Enter a neutral reminder note first.");return;}
    state.reminders.push({date,note});$("ws-reminder-note").value="";persist();render();announce("Reminder saved on this device.");
  });
  $("ws-week-form")?.addEventListener("submit",(event)=>{
    event.preventDefault();const date=$("ws-week-ending").value;if(!date)return;
    if(state.weeks.some(w=>w.date===date)){announce("That week is already in your log. Remove it first to change its status.");return;}
    state.weeks.push({date,status:$("ws-week-status").value});state.weeks.sort((a,b)=>a.date.localeCompare(b.date));persist();event.target.reset();render();announce("Week added to your personal log.");
  });
  $("ws-export")?.addEventListener("click",()=>{
    const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob),link=document.createElement("a");
    link.href=url;link.download="co-ui-private-workspace.json";link.click();URL.revokeObjectURL(url);
    announce("Workspace export prepared. Store the file somewhere private.");
  });
  $("ws-clear")?.addEventListener("click",()=>{
    if(!window.confirm("Clear this CO UI Companion workspace from this browser? This cannot be undone."))return;
    state={status:{},reminders:[],weeks:[]};
    try{localStorage.removeItem(KEY);}catch{}
    render();announce("This device's workspace was cleared.");
  });
  render();
})();