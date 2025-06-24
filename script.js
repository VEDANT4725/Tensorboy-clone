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

  const communityHeader = document.querySelector('.community-header .highlight');
  if (communityHeader) {
    let value = 50000;
    communityHeader.textContent = value.toLocaleString();
    function incrementRandomly() {
      const increment = Math.floor(Math.random() * 2) + 1;
      let target = value + increment;
      let step = () => {
        value++;
        communityHeader.textContent = value.toLocaleString();
        if (value < target) {
          setTimeout(step, 10); // Fast animation for each digit
        } else {
          const delay = Math.random() * 1990 + 5;
          setTimeout(incrementRandomly, delay);
        }
      };
      step();
    }
    setTimeout(incrementRandomly, Math.random() * 1990 + 5);
  }

  // Stat-item hover logic
  const statItems = document.querySelectorAll('.stat-item');

  // Define the words for each stat-item (by index)
  const statWords = [
    ["FOLLOWERS", "FOCUS", "FORWARD", "FIREWALL", "FILES"], // 1st stat-item
    ["HACKATHONS", "HOSTS", "HASHES", "HUBS", "HACKING"],   // 2nd stat-item (example)
    ["RESOURCES", "REGISTRY", "ROUTERS", "ROUTINES", "RAIDS"],    // 3rd stat-item (example)
    ["COUNTRIES", "CLUSTERS", "CORES", "CONSOLES", "CYPHER"]         // 4th stat-item (example)
  ];

  statItems.forEach((item, idx) => {
    const desc = item.querySelector('.stat-description');
    const label = item.querySelector('.stat-label');
    if (!desc || !label) return;
    const originalDesc = desc.textContent;
    const originalLabel = label.textContent;
    const words = statWords[idx] || [originalDesc];

    let hoverActive = false;
    let timeoutIds = [];

    function setLabelFromDesc(descText) {
      label.textContent = descText.slice(0,2).toUpperCase();
    }

    function randomizeWords() {
      // Pick a random number of words to show (between 1 and all, but not always all)
      const numWords = Math.floor(Math.random() * (words.length - 1)) + 1;
      // Shuffle the words array
      const shuffled = words.slice().sort(() => Math.random() - 0.5);
      // Always start with the original word
      let sequence = [originalDesc];
      // Add up to numWords random words (excluding the original if possible)
      let i = 0;
      while (sequence.length < numWords + 1 && i < shuffled.length) {
        if (shuffled[i] !== originalDesc) sequence.push(shuffled[i]);
        i++;
      }
      // Randomize the order after the first
      const first = sequence[0];
      const rest = sequence.slice(1).sort(() => Math.random() - 0.5);
      return [first, ...rest];
    }

    function onHover() {
      if (hoverActive) return;
      hoverActive = true;
      const sequence = randomizeWords();
      let step = 0;
      function showNext() {
        if (!hoverActive) return;
        if (step < sequence.length) {
          desc.textContent = sequence[step];
          setLabelFromDesc(sequence[step]);
          step++;
          timeoutIds.push(setTimeout(showNext, 500));
        } else {
          // After last, revert to original
          timeoutIds.push(setTimeout(() => {
            desc.textContent = originalDesc;
            setLabelFromDesc(originalDesc);
            hoverActive = false;
          }, 500));
        }
      }
      showNext();
    }

    function onLeave() {
      hoverActive = false;
      timeoutIds.forEach(id => clearTimeout(id));
      timeoutIds = [];
      desc.textContent = originalDesc;
      setLabelFromDesc(originalDesc);
    }

    item.addEventListener('mouseenter', onHover);
    item.addEventListener('mouseleave', onLeave);
  });

  // === Typewriter effect for protocol-title ===
  const suffixes = ["ENSOR","ACTICAL", "ERMINAL", "OMORROW", "ECH"];
  const mainEl = document.querySelector('.typewriter-main');
  const suffixEl = document.querySelector('.typewriter-suffix');
  const cursorEl = document.querySelector('.typewriter-cursor');
  let suffixIndex = 0;
  let charIndex = 0;
  let typing = true;

  function type() {
    if (!suffixEl) return;
    const suffix = suffixes[suffixIndex];
    if (typing) {
      if (charIndex < suffix.length) {
        suffixEl.textContent += suffix[charIndex];
        charIndex++;
        setTimeout(type, 90);
      } else {
        typing = false;
        setTimeout(type, 1200);
      }
    } else {
      if (charIndex > 0) {
        suffixEl.textContent = suffix.slice(0, charIndex - 1);
        charIndex--;
        setTimeout(type, 50);
      } else {
        typing = true;
        suffixIndex = (suffixIndex + 1) % suffixes.length;
        setTimeout(type, 400);
      }
    }
  }

  // Blinking cursor
  setInterval(() => {
    if (cursorEl) {
      cursorEl.style.opacity = cursorEl.style.opacity === '0' ? '1' : '0';
    }
  }, 500);

  // Start typewriter effect
  if (mainEl && suffixEl && cursorEl) {
    suffixEl.textContent = '';
    type();
  }
});
