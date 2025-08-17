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

document.addEventListener("DOMContentLoaded", function () {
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

  animateCount("followers-count", 200, 2000);
  animateCount("hackathons-count", 50, 2000);
  animateCount("resources-count", 500, 2000);
  animateCount("countries-count", 15, 2000);

  const communityHeader = document.querySelector(
    ".community-header .highlight"
  );
  if (communityHeader) {
    let value = 50000;
    communityHeader.textContent = value.toLocaleString();
    function incrementRandomly() {
      const increment = Math.floor(Math.random() * 4) + 1;
      let target = value + increment;
      let step = () => {
        value++;
        communityHeader.textContent = value.toLocaleString();
        if (value < target) {
          setTimeout(step, 20); // Fast animation for each digit
        } else {
          const delay = Math.random() * 1990 + 10;
          setTimeout(incrementRandomly, delay);
        }
      };
      step();
    }
    setTimeout(incrementRandomly, Math.random() * 1990 + 10);
  }

  const outputLine = document.querySelector(".protocol-body .output-line");
  if (outputLine) {
    const steps = [
      { text: "Initializing tensor protocol...", pause: 900 },
      { text: "Preparing secure connection...", pause: 700 },
      { text: "Ready for secure transmission", pause: 0 },
    ];
    let stepIndex = 0;
    const prefix = "> ";
    function typeText(text, cb) {
      let i = 0;
      function typeChar() {
        outputLine.textContent = prefix + text.slice(0, i);
        if (i < text.length) {
          i++;
          setTimeout(typeChar, 40);
        } else {
          cb && cb();
        }
      }
      typeChar();
    }
    function deleteText(cb) {
      let i = outputLine.textContent.length - prefix.length;
      function delChar() {
        outputLine.textContent =
          prefix +
          outputLine.textContent.slice(prefix.length, prefix.length + i);
        if (i > 0) {
          i--;
          setTimeout(delChar, 25);
        } else {
          cb && cb();
        }
      }
      delChar();
    }
    function runStep() {
      const step = steps[stepIndex];
      typeText(step.text, function () {
        if (stepIndex < steps.length - 1) {
          setTimeout(function () {
            deleteText(function () {
              stepIndex++;
              runStep();
            });
          }, step.pause);
        }
      });
    }
    runStep();
  }

  const commandEl = document.querySelector(".command");
  if (commandEl) {
    const commandText = "fetch tensorboy_ai_playbook.pdf";
    let i = 0;
    let cursorSpan = document.createElement("span");
    cursorSpan.className = "terminal-blink-cursor";
    cursorSpan.textContent = "|";
    commandEl.textContent = "";
    commandEl.appendChild(cursorSpan);
    function typeChar() {
      if (i < commandText.length) {
        commandEl.textContent = commandText.slice(0, i + 1);
        commandEl.appendChild(cursorSpan);
        i++;
        setTimeout(typeChar, 60);
      }
    }
    typeChar();
    setInterval(() => {
      cursorSpan.style.visibility =
        cursorSpan.style.visibility === "hidden" ? "visible" : "hidden";
    }, 500);
  }
});

// Typewriter animation for protocol-title (fixed 'T' with dynamic suffix)
(function () {
  const suffixes = ["ENSOR", "ERMINAL", "OMORROW", "ACTICAL", "ECH"];
  const suffixEl = document.querySelector(".typewriter-suffix");
  const cursorEl = document.querySelector(".typewriter-cursor");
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
      cursorEl.style.opacity = cursorEl.style.opacity === "0" ? "1" : "0";
    }
  }, 500);

  type();
})();

// Stat-item hover random description/label logic
(function () {
  // Define the words for each stat-item
  const statConfigs = [
    {
      defaultDesc: "FOLLOWERS",
      defaultLabel: "FO",
      words: ["FILES", "FOCUS", "FORWARD", "FIREWALL", "FOLLOWERS"],
    },
    {
      defaultDesc: "HACKATHONS",
      defaultLabel: "HA",
      words: ["HACKATHONS", "HUBS", "HACKING", "HOSTS", "HASHES"],
    },
    {
      defaultDesc: "RESOURCES",
      defaultLabel: "RE",
      words: ["RESOURCES", "REGISTRY", "ROUTERS", "ROUTINES", "RAIDS"],
    },
    {
      defaultDesc: "COUNTRIES",
      defaultLabel: "CO",
      words: ["COUNTRIES", "CYPHER", "CORES", "CONSOLES", "CLUSTERS"],
    },
  ];

  document.querySelectorAll(".stat-item").forEach((item, idx) => {
    const config = statConfigs[idx] || statConfigs[0];
    const descEl = item.querySelector(".stat-description");
    const labelEl = item.querySelector(".stat-label");
    if (!descEl || !labelEl) return;
    let interval = null;
    let timeout = null;
    let running = false;
    let lastWord = config.defaultDesc;

    function randomWord(exclude) {
      const pool = config.words.filter((w) => w !== exclude);
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function setDescAndLabel(word) {
      descEl.textContent = word;
      labelEl.textContent = word.slice(0, 2).toUpperCase();
    }

    function startRandomizing() {
      if (running) return;
      running = true;
      let changes = Math.floor(Math.random() * 3) + 2; // 2-4 changes
      let count = 0;
      function change() {
        let word = randomWord(lastWord);
        setDescAndLabel(word);
        lastWord = word;
        count++;
        if (count < changes) {
          interval = setTimeout(change, 500 + Math.random() * 200); // 500-700ms
        } else {
          timeout = setTimeout(() => {
            setDescAndLabel(config.defaultDesc);
            running = false;
          }, 350);
        }
      }
      change();
    }

    function reset() {
      clearTimeout(interval);
      clearTimeout(timeout);
      setDescAndLabel(config.defaultDesc);
      running = false;
    }

    item.addEventListener("mouseenter", startRandomizing);
    item.addEventListener("mouseleave", reset);
  });
})();

// Loader overlay typewriter effect (command prompt style)
(function () {
  const overlay = document.getElementById("loader-overlay");
  if (!overlay) return;
  const title = overlay.querySelector(".loader-title");
  const bootLine = document.getElementById("loader-boot");
  const cmdArrow = document.getElementById("loader-cmd-arrow");

  // Hide all lines initially
  title.textContent = "";
  bootLine.style.opacity = 0;
  cmdArrow.style.opacity = 0;

  // Create a single big blinking cursor and append it to the loader-title
  let bigCursor = document.createElement("span");
  bigCursor.className = "loader-title-cursor";
  bigCursor.textContent = "_";
  bigCursor.style.opacity = 0;
  title.appendChild(bigCursor);

  // Step 1: Fade in big cursor at the correct position (centered in loader-title)
  setTimeout(() => {
    bigCursor.style.transition = "opacity 70ms";
    bigCursor.style.opacity = 0.85;
    // Step 2: Blink big cursor only once, then type T.P*
    function blinkOnce() {
      bigCursor.style.opacity = 0.15;
      setTimeout(() => {
        bigCursor.style.opacity = 0.85;
        setTimeout(typeTitle, 100 + Math.random() * 100);
      }, 120 + Math.random() * 120);
    }
    setTimeout(blinkOnce, 200 + Math.random() * 200);
  }, 50);

  // Step 3: Type T.P* with typewriter effect and big cursor
  function typeTitle() {
    bigCursor.style.transition = "";
    let mainText = "T.P*";
    let i = 0;
    function type() {
      title.textContent = mainText.slice(0, i);
      title.appendChild(bigCursor);
      if (i < mainText.length) {
        i++;
        setTimeout(type, 200 + Math.random() * 90);
      } else {
        title.textContent = mainText;
        title.appendChild(bigCursor);
        setTimeout(moveToBoot, 200 + Math.random() * 200);
      }
    }
    type();
  }

  // Step 4: Print BOOT SEQUENCE INITIATED instantly
  function moveToBoot() {
    if (bigCursor.parentNode) bigCursor.parentNode.removeChild(bigCursor);
    bootLine.style.opacity = 1;
    bootLine.textContent = "> BOOT SEQUENCE INITIATED";
    setTimeout(moveToCmd, 120 + Math.random() * 120);
  }

  // Step 5: Show command line with green > and blinking small cursor
  function moveToCmd() {
    cmdArrow.style.opacity = 1;
    // Create the small cursor only now
    let cmdCursor = document.createElement("span");
    cmdCursor.className = "loader-cmd-cursor";
    cmdCursor.textContent = "_";
    cmdCursor.style.opacity = 1;
    cmdCursor.style.animation = "loader-blink 0.6s steps(1) infinite";
    document.querySelector(".loader-cmd").appendChild(cmdCursor);
    setTimeout(() => finishLoader(cmdCursor), 10 + Math.random() * 10);
  }

  // Step 6: Instantly remove overlay
  function finishLoader(cmdCursor) {
    cmdCursor.style.opacity = 0;
    overlay.classList.add("hide");
    overlay.style.opacity = 0;
    overlay.style.transition = "none";
    setTimeout(() => {
      overlay.remove();
    }, 0);
  }
})();

// Initialize Lenis
const lenis = new Lenis({
  autoRaf: true,
});

// Listen for the scroll event and log the event data
lenis.on("scroll", (e) => {
  console.log(e);
});
