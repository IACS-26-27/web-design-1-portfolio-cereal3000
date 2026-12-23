// When you add a portfolio interaction, write a short comment explaining
// what a visitor does and what changes on the page.

//everything below is ai slop, I need to see if it works
const btn = document.getElementById('clickBtn');
const counterDisplay = document.getElementById('counter');

let clickTimestamps = [];
const TIME_WINDOW = 1000; // 1.00 seconds in milliseconds
const TARGET_CLICKS = 10;

// Helper function to clean old timestamps and update the UI
function updateClickCount() {
  const now = performance.now();
  // Keep only timestamps from the last 1000ms
  clickTimestamps = clickTimestamps.filter(time => now - time <= TIME_WINDOW);
  counterDisplay.textContent = clickTimestamps.length;
}

btn.addEventListener('click', () => {
  const now = performance.now();
  clickTimestamps.push(now);

  updateClickCount();

  if (clickTimestamps.length >= TARGET_CLICKS) {
    triggerEvent();
    // Optional: Clear the array so the event doesn't fire again on the 11th click
    clickTimestamps = [];
  }
});

// Continuously update the counter display even when you stop clicking
setInterval(updateClickCount, 50);

function triggerEvent() {
  alert("10 clicks in 1 second reached!");
  // Put your custom event code here
}
</script >