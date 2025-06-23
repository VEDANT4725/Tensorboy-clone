document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
      threshold: 0.65,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.65) {
          entry.target.classList.add("show-on-scroll");
          
        } else {
          entry.target.classList.remove("show-on-scroll");
          
        }
      });
    }, observerOptions);

    document.querySelectorAll(".reveal-on-scroll").forEach((section) => {
      observer.observe(section);
    });
  });

document.addEventListener('DOMContentLoaded', function () {
  function animateCount(id, end, duration) {
    const el = document.getElementById(id);
    if (!el) return;
    const start = 0;
    const startTime = performance.now();

    function animate(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      if (progress < 1) {
        el.textContent = value;
        requestAnimationFrame(animate);
      } else {
        el.textContent = end;
      }
    }
    requestAnimationFrame(animate);
  }

  animateCount('followers-count', 200, 2000);
  animateCount('hackathons-count', 50, 2000);
  animateCount('resources-count', 500, 2000);
  animateCount('countries-count', 15, 2000);
});
