// When you add a portfolio interaction, write a short comment explaining
// what a visitor does and what changes on the page.
const button = document.querySelector(".button");
let cps = [];


button.addEventListener('click', () => {
  const now = Date.now();

  cps.push(now);
  cps = cps.filter(timestamp => now - timestamp <= 1000);
  if (cps.length >= 10) {
    triggerEvent();

    function triggerEvent() {
      alert("insert thing later");
}