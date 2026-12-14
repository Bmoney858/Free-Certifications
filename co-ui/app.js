(() => {
  const STORAGE_PREFIX = "co-ui-companion:";

  function storageKey(name) {
    return `${STORAGE_PREFIX}${name}`;
  }

  function bindPersistedCheckboxes(root) {
    if (!root) return;
    root.querySelectorAll('input[type="checkbox"][data-persist]').forEach((input) => {
      const key = storageKey(input.getAttribute("data-persist"));
      try {
        input.checked = localStorage.getItem(key) === "1";
      } catch {
        /* private mode / blocked storage */
      }
      input.addEventListener("change", () => {
        try {
          localStorage.setItem(key, input.checked ? "1" : "0");
        } catch {
          /* ignore */
        }
      });
    });
  }

  function resetChecklist(form) {
    if (!form) return;
    form.querySelectorAll('input[type="checkbox"][data-persist]').forEach((input) => {
      input.checked = false;
      try {
        localStorage.removeItem(storageKey(input.getAttribute("data-persist")));
      } catch {
        /* ignore */
      }
    });
  }

  bindPersistedCheckboxes(document.getElementById("weekly-checklist"));
  bindPersistedCheckboxes(document.getElementById("doc-checklist"));
  bindPersistedCheckboxes(document.getElementById("pi-checklist"));
  bindPersistedCheckboxes(document.getElementById("followup-checklist"));
  bindPersistedCheckboxes(document.getElementById("appeal-checklist"));

  const resetWeekly = document.getElementById("reset-weekly");
  if (resetWeekly) {
    resetWeekly.addEventListener("click", () => {
      resetChecklist(document.getElementById("weekly-checklist"));
    });
  }
})();
