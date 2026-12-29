type PrayerStep = {
  name: string;
  time: string;
  href: string;
  description: string;
};

const prayerSteps: PrayerStep[] = [
  { name: "Fajr", time: "Morning", href: "reading.html?folder=fajr", description: "Begin with remembrance and intention." },
  { name: "Dhuhr", time: "Midday", href: "reading.html?folder=dhuhr", description: "Pause for Salah and beneficial knowledge." },
  { name: "Asr", time: "Afternoon", href: "reading.html?folder=asr", description: "Renew patience and responsibility." },
  { name: "Maghrib", time: "Evening", href: "reading.html?folder=maghrib", description: "Gather the family for a short reading." },
  { name: "Isha", time: "Night", href: "reading.html?folder=isha", description: "Close the day with remembrance." }
];

function renderPrayerJourney(): void {
  const mount = document.querySelector<HTMLElement>("#journeyMount");
  if (!mount) return;
  mount.innerHTML = prayerSteps.map((step, index) =>
    '<a class="journey-step" href="' + step.href + '">' +
      '<span class="journey-number">' + String(index + 1).padStart(2, "0") + '</span>' +
      '<span class="journey-copy"><strong>' + step.name + '</strong><small>' + step.time + ' · ' + step.description + '</small></span>' +
      '<span class="journey-arrow" aria-hidden="true">→</span></a>'
  ).join("");
}

document.addEventListener("DOMContentLoaded", renderPrayerJourney);