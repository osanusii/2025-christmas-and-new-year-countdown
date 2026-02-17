const countdown = setInterval(() => {
  const now = new Date();

  // Target Dates
  const christmasDate = new Date(2025, 11, 26, 0, 0, 0); // Dec 26, 2025
  const newYearDate = new Date(2026, 0, 1, 0, 0, 0);     // Jan 1, 2026

  const christmasDiff = christmasDate - now;
  const newYearDiff = newYearDate - now;

  const christmasTimer = document.getElementById("time");
  const newYearTimer = document.getElementById("timer");

  // ---------- CHRISTMAS COUNTDOWN ----------
  if (christmasDiff <= 0) {
    christmasTimer.innerHTML = "Merry Christmas 🎄🧑‍🎄🎅";
    document.getElementById('lego1').style.display = "none"; 
  } else {
    const days = Math.floor(christmasDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((christmasDiff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((christmasDiff / (1000 * 60)) % 60);
    const seconds = Math.floor((christmasDiff / 1000) % 60);

    christmasTimer.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  // ---------- NEW YEAR COUNTDOWN ----------
  if (newYearDiff <= 0) {
    newYearTimer.innerHTML = "Happy New Year 🎉🎆";
    document.getElementById('lego').style.display = "none"; 
    clearInterval(countdown); // stop interval after New Year
  } else {
    const day = Math.floor(newYearDiff / (1000 * 60 * 60 * 24));
    const hour = Math.floor((newYearDiff / (1000 * 60 * 60)) % 24);
    const minute = Math.floor((newYearDiff / (1000 * 60)) % 60);
    const second = Math.floor((newYearDiff / 1000) % 60);

    newYearTimer.innerHTML = `${day}d ${hour}h ${minute}m ${second}s`;
  }

}, 1000);
