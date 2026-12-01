export function confirmAction(message: string): Promise<boolean> {
  return new Promise((resolve) => {
    const dialog = document.createElement("dialog");
    dialog.className = "confirmation-dialog";
    dialog.setAttribute("aria-labelledby", "confirmation-title");
    dialog.setAttribute("aria-describedby", "confirmation-message");

    const header = document.createElement("header");
    const title = document.createElement("h2");
    title.id = "confirmation-title";
    title.textContent = "Confirm action";
    header.append(title);
    const content = document.createElement("div");
    content.className = "confirmation-content";
    const description = document.createElement("p");
    description.id = "confirmation-message";
    const text = message.trim();
    description.textContent = /^are you sure you want to/i.test(text) ? text : `Are you sure you want to ${text.charAt(0).toLowerCase()}${text.slice(1)}`;
    const actions = document.createElement("div");
    actions.className = "confirmation-actions";
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "btn";
    cancel.textContent = "Cancel";
    const confirm = document.createElement("button");
    confirm.type = "button";
    confirm.className = "btn primary";
    confirm.textContent = "Confirm";
    cancel.addEventListener("click", () => dialog.close("cancel"));
    confirm.addEventListener("click", () => dialog.close("confirm"));
    dialog.addEventListener("close", () => {
      const accepted = dialog.returnValue === "confirm";
      dialog.remove();
      resolve(accepted);
    }, { once: true });
    actions.append(cancel, confirm);
    content.append(description, actions);
    dialog.append(header, content);
    document.body.append(dialog);
    dialog.showModal();
    cancel.focus();
  });
}
