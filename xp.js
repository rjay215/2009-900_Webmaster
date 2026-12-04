
(function () {
  const XP_PER_LEVEL = 100;           
  const STORAGE_KEY = "experiencePoints";

  function loadXP() {
    try {
      return parseInt(localStorage.getItem(STORAGE_KEY), 10) || 0;
    } catch (e) {
      return 0;
    }
  }

  function saveXP(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      
    }
  }

  let experiencePoints = loadXP();

  
  const wrapper = document.createElement("div");
  wrapper.className = "xp-wrapper";
  wrapper.innerHTML = `
    <button type="button" class="progress-row" aria-expanded="false" aria-controls="xp-panel">
      <span class="lesson-progress"><span class="lesson-progress-fill"></span></span>
      <span class="xp-label">Experience points: <span class="xp-value"></span></span>
    </button>
    <div class="xp-panel" id="xp-panel" hidden>
      <h2>Your progress</h2>
      <p><strong>Level:</strong> <span class="xp-level"></span></p>
      <p><strong>Total XP:</strong> <span class="xp-total"></span></p>
      <p><strong>Next level in:</strong> <span class="xp-next"></span> XP</p>
    </div>
  `;

  const nav = document.querySelector("nav");
  if (nav) {
    nav.after(wrapper);
  } else {
    document.body.prepend(wrapper);
  }

  const button = wrapper.querySelector(".progress-row");
  const panel = wrapper.querySelector(".xp-panel");

  function render() {
    const level = Math.floor(experiencePoints / XP_PER_LEVEL) + 1;
    const intoLevel = experiencePoints % XP_PER_LEVEL;

    wrapper.querySelector(".lesson-progress-fill").style.width =
      (intoLevel / XP_PER_LEVEL) * 100 + "%";
    wrapper.querySelector(".xp-value").textContent = experiencePoints;
    wrapper.querySelector(".xp-level").textContent = level;
    wrapper.querySelector(".xp-total").textContent = experiencePoints;
    wrapper.querySelector(".xp-next").textContent = XP_PER_LEVEL - intoLevel;
  }

  function setPanel(open) {
    panel.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  }

  
  button.addEventListener("click", function () {
    setPanel(panel.hidden);
  });

  document.addEventListener("click", function (e) {
    if (!wrapper.contains(e.target)) setPanel(false);
  });





  
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setPanel(false);
  });

  window.addEventListener("storage", function (e) {
    if (e.key === STORAGE_KEY) {
      experiencePoints = loadXP();
      render();
    }
  });
  window.addXP = function (amount) {
    experiencePoints += amount;
    saveXP(experiencePoints);
    render();
  };

  window.resetXP = function () {
    experiencePoints = 0;
    saveXP(experiencePoints);
    render();
  };

  render();
})();
