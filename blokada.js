(() => {
  const today = new Date();
  const lastUnlockedDay = today.getMonth() === 11 ? today.getDate() : 0;
  const currentPage = window.location.pathname;
  const dayPage = currentPage.match(/(?:^|\/)dzien-(\d+)\.html$/i);

  // On a day page, send visitors back to the calendar if that day is not open yet.
  if (dayPage) {
    const dayNumber = Number(dayPage[1]);
    if (dayNumber > lastUnlockedDay) {
      window.location.replace("index.html");
    }
    return;
  }

  // On the calendar page, disable doors for future dates.
  const style = document.createElement("style");
  style.textContent = `
    .door.locked {
      cursor: not-allowed;
      filter: grayscale(0.65);
      opacity: 0.55;
    }
    .door.locked:hover {
      transform: none;
      background: #b3313b;
      box-shadow: 0 5px 0 #76212a;
    }
  `;
  document.head.appendChild(style);

  document.querySelectorAll("a.door[href]").forEach((door) => {
    const match = door.getAttribute("href").match(/dzien-(\d+)\.html/i);
    if (!match) return;

    const dayNumber = Number(match[1]);
    if (dayNumber <= lastUnlockedDay) return;

    door.classList.add("locked");
    door.setAttribute("aria-disabled", "true");
    door.setAttribute("tabindex", "-1");
    door.addEventListener("click", (event) => event.preventDefault());
  });
})();
