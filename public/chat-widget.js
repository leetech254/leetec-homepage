(() => {
  const panel = document.getElementById("whatsapp-chat-panel");
  const toggle = document.getElementById("whatsapp-chat-toggle");
  const close = document.getElementById("whatsapp-chat-close");
  const message = document.getElementById("whatsapp-chat-message");

  if (!panel || !toggle || !close || !message) return;

  const setOpen = (open) => {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close WhatsApp chat" : "Open WhatsApp chat");

    if (open) {
      window.requestAnimationFrame(() => message.focus());
    } else {
      toggle.focus();
    }
  };

  toggle.addEventListener("click", () => setOpen(panel.hidden));
  close.addEventListener("click", () => setOpen(false));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) setOpen(false);
  });
})();
