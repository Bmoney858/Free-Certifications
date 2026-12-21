(() => {
  "use strict";
  const STORAGE_KEY = "co-ui-companion:hold-center:v1";
  const scenarios = {
    "not-submitted": {
      title: "Prepare and submit the requested information",
      summary: "Use the exact request in MyUI+ to identify what is missing and how CDLE wants it submitted.",
      caution: "Never email identity documents or enter sensitive identifiers into this companion. Use only the official submission method named by CDLE.",
      tasks: [
        "Open MyUI+ and read the full Program Integrity / identity notice, including every instruction and due date.",
        "Identify exactly which documents or verification steps CDLE requested; do not assume a generic list is sufficient.",
        "Check whether the notice directs you to MyUI+, ID.me, or another official process and follow that route.",
        "Prepare clear, complete copies in the format requested. Do not alter documents or send extra sensitive information unless requested.",
        "Submit through the official channel and save the confirmation or receipt privately.",
        "Return to MyUI+ and check the issue status and inbox for any additional request.",
        "Continue weekly payment requests as directed while the issue is under review."
      ]
    },
    "submitted-pending": {
      title: "Confirm receipt and monitor the pending issue",
      summary: "A submitted document does not necessarily mean the review is complete. Check what MyUI+ says was received and whether CDLE has asked for anything else.",
      caution: "Avoid repeatedly uploading the same documents unless CDLE asks you to. If the portal does not show receipt or the instructions are unclear, contact CDLE through an official claimant support channel.",
      tasks: [
        "Open MyUI+ and confirm the issue is still Pending; note the exact issue label and current message.",
        "Check the upload / submission history for each requested item and any receipt or confirmation.",
        "Compare the submitted items against the original notice so you can spot anything missing or rejected.",
        "Read new inbox messages and mailed notices for a follow-up request or a different submission instruction.",
        "If receipt is unclear or the status has not changed, contact CDLE using the official contact route and ask whether the submission was received and whether anything else is required.",
        "Keep a private record of submission dates, confirmation references, and any CDLE response.",
        "Continue weekly payment requests as directed while the issue remains unresolved."
      ]
    },
    "verified-held": {
      title: "Find out what is still preventing payment",
      summary: "Identity verification and payment release may be separate steps. Check whether another eligibility issue or hold remains before taking further action.",
      caution: "Do not assume that an identity verification success message automatically clears every issue or releases payment. CDLE makes the official determination.",
      tasks: [
        "Check MyUI+ for the exact status of the Program Integrity / identity issue and any separate monetary payment hold.",
        "Review the Issues and Determinations area for other Pending issues, determinations, or requests.",
        "Read the latest inbox messages and mailed notices for a specific next action or missing item.",
        "If no action is listed but payment remains held, contact CDLE through an official claimant support channel and ask what issue remains open and what action, if any, is required.",
        "Ask whether the verification result has been received and associated with the correct claim, without sending sensitive identifiers through an unofficial channel.",
        "Record the contact date and response privately, then recheck MyUI+ for updated notices.",
        "Continue weekly payment requests as directed while the hold is unresolved."
      ]
    },
    "multiple-issues": {
      title: "Separate each issue and handle its own instructions",
      summary: "More than one Pending issue can exist at the same time. Completing an identity request may not resolve a separate separation or eligibility review.",
      caution: "Do not combine unrelated responses or assume one upload satisfies every issue. Follow each notice's own instructions and deadline.",
      tasks: [
        "Open the Issues and Determinations area in MyUI+ and identify every issue shown as Pending or requiring action.",
        "For each issue, read its own notice, requested action, submission method, and deadline.",
        "Make a private offline list using neutral labels only (for example, identity review and separation review); do not enter employer names or claim identifiers here.",
        "Complete the identity / Program Integrity steps through the exact official channel requested.",
        "For any separate separation or employment issue, answer the specific questions and provide only the evidence CDLE requests through MyUI+.",
        "Check each issue separately for receipt, follow-up requests, and status changes.",
        "If the portal does not make clear which issue is holding payment, ask CDLE to identify each unresolved issue and the next action for each.",
        "Continue weekly payment requests as directed while the issues are reviewed."
      ]
    },
    "determination": {
      title: "Protect the appeal deadline shown on the determination",
      summary: "A determination is different from a pending review. Read the entire notice and use the appeal instructions and deadline printed on that notice.",
      caution: "Appeal deadlines and filing instructions depend on the notice and applicable rules. Do not rely on a generic date calculator here; use the deadline and filing method in the official determination and seek qualified help promptly if unclear.",
      tasks: [
        "Read the entire determination, including the issue decided, reasons, effective date, and appeal instructions.",
        "Find the exact appeal deadline and permitted filing methods stated in the notice; calendar the deadline immediately.",
        "If you disagree, prepare a concise explanation of which finding you dispute and why, supported by relevant documents or records.",
        "Follow the determination's instructions to file the appeal through the official CDLE process and keep proof of filing.",
        "Watch MyUI+ and your mail for hearing notices, evidence instructions, and additional deadlines.",
        "Organize relevant records and a timeline privately; do not upload or store sensitive documents in this companion.",
        "Continue weekly payment requests as directed while the appeal is pending."
      ]
    }
  };
  const $ = (id) => document.getElementById(id);
  const read = () => {
    try { const value=JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}");return value&&typeof value==="object"?value:{}; }
    catch { return {}; }
  };
  let saved=read();
  const select=$("hold-scenario"),tasks=$("hold-task-list"),progress=$("hold-progress-list");
  if(!select||!tasks||!progress)return;
  const checkedFor=(id)=>Array.isArray(saved[id])?saved[id]:[];
  const persist=()=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(saved));return true;}catch{return false;}};
  const render=()=>{
    const id=select.value,scenario=scenarios[id]||scenarios["not-submitted"],checked=checkedFor(id);
    $("hold-stage-title").textContent=scenario.title;
    $("hold-stage-summary").textContent=scenario.summary;
    $("hold-stage-caution").textContent=scenario.caution;
    tasks.replaceChildren();
    scenario.tasks.forEach((task)=>{const li=document.createElement("li");li.textContent=task;tasks.append(li);});
    progress.replaceChildren();
    scenario.tasks.forEach((task,index)=>{
      const label=document.createElement("label");label.className="hold-progress-row";
      const input=document.createElement("input");input.type="checkbox";input.checked=checked.includes(index);input.addEventListener("change",()=>{
        const next=new Set(checkedFor(id));input.checked?next.add(index):next.delete(index);saved[id]=Array.from(next).sort((a,b)=>a-b);persist();renderCount();
      });
      const span=document.createElement("span");span.textContent=task;label.append(input,span);progress.append(label);
    });
    renderCount();
  };
  const renderCount=()=>{
    const total=(scenarios[select.value]||scenarios["not-submitted"]).tasks.length;
    const count=checkedFor(select.value).filter(i=>Number.isInteger(i)&&i>=0&&i<total).length;
    $("hold-progress-count").textContent=count+" of "+total+" complete";
  };
  select.addEventListener("change",()=>{saved.selected=select.value;persist();render();});
  $("hold-reset")?.addEventListener("click",()=>{
    if(!window.confirm("Reset the checklist for this scenario on this device?"))return;
    saved[select.value]=[];persist();render();
  });
  if(scenarios[saved.selected])select.value=saved.selected;
  render();
})();