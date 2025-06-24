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

  const outputLine = document.querySelector('.protocol-body .output-line');
  if (outputLine) {
    const steps = [
      { text: 'Initializing tensor protocol...', pause: 900 },
      { text: 'Preparing secure connection...', pause: 700 },
      { text: 'Ready for secure transmission', pause: 0 }
    ];
    let stepIndex = 0;
    const prefix = '> ';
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
        outputLine.textContent = prefix + outputLine.textContent.slice(prefix.length, prefix.length + i);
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
      typeText(step.text, function() {
        if (stepIndex < steps.length - 1) {
          setTimeout(function() {
            deleteText(function() {
              stepIndex++;
              runStep();
            });
          }, step.pause);
        }
      });
    }
    runStep();
  }

  const commandEl = document.querySelector('.command');
  if (commandEl) {
    const commandText = 'fetch tensorboy_ai_playbook.pdf';
    let i = 0;
    let cursorSpan = document.createElement('span');
    cursorSpan.className = 'terminal-blink-cursor';
    cursorSpan.textContent = '|';
    commandEl.textContent = '';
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
      cursorSpan.style.visibility = cursorSpan.style.visibility === 'hidden' ? 'visible' : 'hidden';
    }, 500);
  }
});

// Typewriter animation for protocol-title (fixed 'T' with dynamic suffix)
(function() {
  const suffixes = ["ENSOR", "ERMINAL", "OMORROW", "ACTICAL", "ECH"];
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

  type();
})();
