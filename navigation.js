const panels = [...document.querySelectorAll("main > section")];
const links = [...document.querySelectorAll(".site-nav a")];

function showCurrentSection(moveFocus = false) {
  // Keep the current section open when the skip link moves focus to <main>.
  if (window.location.hash === "#content" && moveFocus) {
    return;
  }

  const current = panels.find(panel => "#" + panel.id === window.location.hash) ?? panels[0];

  for (const panel of panels) {
    panel.hidden = panel !== current;
  }

  for (const link of links) {
    if (link.hash === "#" + current.id) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  document.title = "Chantal David | " + current.dataset.title;
  if (moveFocus) {
    current.querySelector("h2").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

showCurrentSection();
window.addEventListener("hashchange", () => showCurrentSection(true));
