(() => {
  const root = document.querySelector(".slides");
  const slides = [...root.querySelectorAll(".slide")];
  const fragments = slides.map(slide => [...slide.querySelectorAll(".fragment")]);
  const progress = slides.map(() => 0);
  const previous = document.querySelector("#previous");
  const next = document.querySelector("#next");
  const counter = document.querySelector("#counter");
  let active = 0;

  function render(index) {
    const captions = fragments[index].filter(fragment =>
      fragment.closest(".captions") && fragments[index].indexOf(fragment) < progress[index]);
    const currentCaption = captions[captions.length - 1];
    fragments[index].forEach((fragment, position) => {
      const revealed = position < progress[index];
      const visible = revealed && (!fragment.closest(".captions") || fragment === currentCaption);
      fragment.classList.toggle("revealed", revealed);
      fragment.classList.toggle("current", fragment === currentCaption);
      fragment.setAttribute("aria-hidden", String(!visible));
    });
  }

  function sync() {
    counter.textContent = `${active + 1} / ${slides.length}`;
    previous.disabled = active === 0 && progress[active] === 0;
    next.disabled = active === slides.length - 1 && progress[active] === fragments[active].length;
    const hash = `#${slides[active].id}`;
    if (location.hash !== hash) {
      try {
        history.replaceState(null, "", hash);
      } catch {
        location.replace(hash);
      }
    }
  }

  function goTo(index, revealAll = false) {
    active = index;
    progress[active] = revealAll ? fragments[active].length : 0;
    render(active);
    slides[active].scrollIntoView({ block: "start", behavior: "instant" });
    slides[active].querySelector(".frame").scrollTop = 0;
    sync();
    const caption = slides[active].querySelector(".captions .current");
    if (caption) caption.scrollIntoView({ block: "nearest", behavior: "instant" });
  }

  function advance(direction) {
    if (direction > 0 && progress[active] < fragments[active].length) {
      progress[active]++;
    } else if (direction < 0 && progress[active] > 0) {
      progress[active]--;
    } else {
      const destination = active + direction;
      if (destination >= 0 && destination < slides.length) goTo(destination, direction < 0);
      return;
    }
    render(active);
    sync();
    const caption = slides[active].querySelector(".captions .current");
    if (caption) caption.scrollIntoView({ block: "nearest", behavior: "instant" });
  }

  previous.addEventListener("click", () => advance(-1));
  next.addEventListener("click", () => advance(1));
  document.addEventListener("keydown", event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest(".frame, a, button, input, textarea, select, details, summary, audio, video, [contenteditable], [tabindex]")) return;
    const forward = ["ArrowRight", "ArrowDown", "PageDown", " "];
    const backward = ["ArrowLeft", "ArrowUp", "PageUp"];
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      goTo(event.key === "Home" ? 0 : slides.length - 1);
    } else if (forward.includes(event.key) || backward.includes(event.key)) {
      event.preventDefault();
      advance(backward.includes(event.key) || (event.key === " " && event.shiftKey) ? -1 : 1);
    }
  });

  function followHash() {
    const index = slides.findIndex(slide => `#${slide.id}` === location.hash);
    if (index >= 0 && index !== active) goTo(index);
  }
  window.addEventListener("hashchange", followHash);
  fragments.forEach((_, index) => render(index));
  document.documentElement.classList.add("js");
  document.querySelector(".navigation").hidden = false;
  goTo(Math.max(0, slides.findIndex(slide => `#${slide.id}` === location.hash)));

  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.intersectionRatio > .5)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) {
      active = slides.indexOf(visible.target);
      sync();
    }
  }, { root, threshold: [.5, .75, 1] });
  slides.forEach(slide => observer.observe(slide));
})();
