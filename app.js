const exercisePool = {
  desk: [
    ["踝泵", "脚跟不离地，脚尖向上向下，带动小腿轻轻收缩。"],
    ["肩绕环", "肩膀向后慢慢画圈，保持下巴微收。"],
    ["坐姿脊柱旋转", "坐稳后左右转身，呼气时转，吸气回正。"],
    ["站姿髋部绕环", "双手扶髋，骨盆小范围画圈。"],
    ["胸肩打开", "双手在身后相扣或扶墙，胸口轻轻打开。"],
    ["小腿靠墙拉伸", "脚跟踩实，膝盖伸直，感受小腿后侧拉长。"],
    ["腹式呼吸", "鼻吸口呼，腹部自然起伏，不憋气。"]
  ],
  morning: [
    ["原地踏步", "脚步轻快，手臂自然摆动。"],
    ["猫牛式", "吸气抬头展胸，呼气拱背，幅度温和。"],
    ["站姿侧弯", "一手上举，身体向对侧轻轻延展。"],
    ["髋屈肌拉伸", "前后弓步，后侧髋前方轻轻打开。"],
    ["腿后侧动态拉伸", "脚跟点地，髋部向后，背部保持长。"],
    ["颈部点头", "下巴轻点再回正，动作慢。"],
    ["收尾呼吸", "站稳后做三轮缓慢呼吸。"]
  ],
  sleep: [
    ["颈侧拉伸", "耳朵靠向肩膀，手臂自然下沉。"],
    ["抱膝放松", "仰卧或坐姿抱膝，腰背放松。"],
    ["臀部拉伸", "一侧脚踝搭在另一侧大腿上，轻轻靠近身体。"],
    ["腿后侧拉伸", "膝盖可微屈，保持呼吸顺畅。"],
    ["靠墙抬腿", "双腿靠墙或垫高，肩颈放松。"],
    ["腹式呼吸", "每次呼气比吸气略长。"]
  ],
  legs: [
    ["踝泵", "脚尖上勾下压，节奏轻快。"],
    ["提踵", "扶墙踮脚再落下，脚跟慢慢回地。"],
    ["原地踏步", "脚掌完整落地，膝盖自然抬起。"],
    ["小腿靠墙拉伸", "左右各做，脚尖朝前。"],
    ["腿后侧拉伸", "髋部向后坐，背部保持舒展。"],
    ["靠墙抬腿", "双腿垫高，脚踝轻轻活动。"],
    ["收尾呼吸", "放慢呼吸，感受腿部松下来。"]
  ],
  shoulders: [
    ["颈部点头", "下巴轻收，后颈拉长。"],
    ["肩绕环", "向后画圈，动作慢而圆。"],
    ["墙面天使", "背靠墙，手臂沿墙缓慢上下。"],
    ["胸肩打开", "扶门框或墙面，胸口向前。"],
    ["肩胛夹背", "肩胛骨向后下方轻收，再放松。"],
    ["坐姿脊柱旋转", "转动胸椎，不硬拧脖子。"],
    ["腹式呼吸", "呼气时放松肩膀。"]
  ],
  back: [
    ["猫牛式", "脊柱一节一节活动，避免憋气。"],
    ["婴儿式或桌面前伸", "不方便跪姿时扶桌向后坐。"],
    ["站姿侧弯", "肋骨向外打开，腰侧拉长。"],
    ["臀部拉伸", "髋部放松，减轻腰背牵拉感。"],
    ["髋屈肌拉伸", "骨盆微微后收，避免塌腰。"],
    ["抱膝放松", "腰背轻贴垫面或坐姿抱膝。"],
    ["收尾呼吸", "把呼吸带到腰背两侧。"]
  ]
};

const replacements = {
  knee: new Set(["提踵", "髋屈肌拉伸", "原地踏步"]),
  waist: new Set(["抱膝放松", "猫牛式", "婴儿式或桌面前伸"]),
  shoulder: new Set(["墙面天使", "胸肩打开"]),
  "no-floor": new Set(["抱膝放松", "靠墙抬腿", "猫牛式", "婴儿式或桌面前伸", "臀部拉伸"])
};

const safeFallbacks = [
  ["踝泵", "坐姿完成，脚尖上勾下压，节奏轻快。"],
  ["腹式呼吸", "坐姿或站姿，鼻吸口呼，肩膀放松。"],
  ["肩绕环", "小范围画圈，不耸肩。"],
  ["坐姿脊柱旋转", "双脚踩地，轻轻转动胸背。"]
];

const sceneNames = {
  desk: "久坐后",
  morning: "起床",
  sleep: "睡前",
  legs: "腿部",
  shoulders: "肩颈",
  back: "腰背"
};

const motionTypes = [
  { keys: ["踝泵", "靠墙抬腿"], type: "ankle", hint: "脚踝有节奏活动，带动小腿放松。" },
  { keys: ["肩绕环", "肩胛夹背"], type: "shoulder", hint: "肩膀慢慢画圈，不要耸肩。" },
  { keys: ["坐姿脊柱旋转", "髋部绕环"], type: "twist", hint: "随呼吸转动，动作不要猛。" },
  { keys: ["站姿侧弯", "颈侧拉伸"], type: "side", hint: "向一侧延展，保持呼吸顺畅。" },
  { keys: ["胸肩打开"], type: "open", hint: "胸口展开，肩膀向后下方放松。" },
  { keys: ["小腿靠墙拉伸", "提踵"], type: "calf", hint: "脚跟踩实或慢慢抬落，感受小腿后侧。" },
  { keys: ["腿后侧", "臀部拉伸"], type: "hamstring", hint: "髋部向后，膝盖可以微屈。" },
  { keys: ["髋屈肌"], type: "hip", hint: "骨盆微收，髋前侧轻轻打开。" },
  { keys: ["原地踏步"], type: "march", hint: "轻快踏步，让身体热起来。" },
  { keys: ["腹式呼吸", "收尾呼吸"], type: "breath", hint: "呼气放慢，肩颈和腹部都放松。" },
  { keys: ["墙面天使"], type: "wall", hint: "手臂贴近墙面，慢慢上下滑动。" },
  { keys: ["猫牛式", "婴儿式", "抱膝"], type: "side", hint: "幅度小一点，找到舒服的活动范围。" },
  { keys: ["颈部点头"], type: "breath", hint: "下巴轻点，后颈拉长，不要甩头。" }
];

let routine = [];
let activeIndex = 0;
let remaining = 0;
let timerId = null;

const form = document.querySelector("#planner");
const stepsEl = document.querySelector("#steps");
const routineTitle = document.querySelector("#routine-title");
const totalTime = document.querySelector("#total-time");
const motionStage = document.querySelector("#motion-stage");
const currentLabel = document.querySelector("#current-label");
const timerTime = document.querySelector("#timer-time");
const startPause = document.querySelector("#start-pause");
const prevStep = document.querySelector("#prev-step");
const nextStep = document.querySelector("#next-step");
const complete = document.querySelector("#complete");
const streak = document.querySelector("#streak");

function getFormState() {
  const data = new FormData(form);
  return {
    scene: data.get("scene"),
    duration: Number(data.get("duration")),
    intensity: data.get("intensity"),
    limits: data.getAll("limits")
  };
}

function secondsFor(duration, intensity) {
  const base = {
    5: [35, 45],
    10: [55, 75],
    15: [75, 105],
    20: [100, 140]
  }[duration];
  const factor = intensity === "soft" ? 0.9 : intensity === "warm" ? 1.12 : 1;
  return base.map((value) => Math.round((value * factor) / 5) * 5);
}

function getMotion(name) {
  return motionTypes.find((item) => item.keys.some((key) => name.includes(key))) || {
    type: "breath",
    hint: "动作慢一点，配合自然呼吸。"
  };
}

function buildRoutine() {
  const state = getFormState();
  const blocked = new Set();
  state.limits.forEach((limit) => {
    const names = replacements[limit];
    if (names) names.forEach((name) => blocked.add(name));
  });

  const pool = exercisePool[state.scene];
  const targetCount = state.duration <= 5 ? 5 : state.duration <= 10 ? 7 : state.duration <= 15 ? 9 : 11;
  const [shortSeconds, longSeconds] = secondsFor(state.duration, state.intensity);
  const selected = pool.filter(([name]) => !blocked.has(name));

  while (selected.length < targetCount) {
    const candidate = safeFallbacks[selected.length % safeFallbacks.length];
    if (!selected.some(([name]) => name === candidate[0])) selected.push(candidate);
    else break;
  }

  routine = selected.slice(0, targetCount).map(([name, cue], index) => {
    const motion = getMotion(name);
    return {
      name,
      cue,
      motion,
      seconds: index === targetCount - 1 ? longSeconds : shortSeconds
    };
  });

  activeIndex = 0;
  stopTimer();
  renderRoutine(state);
}

function renderRoutine(state) {
  const minutes = Math.round(routine.reduce((sum, item) => sum + item.seconds, 0) / 60);
  routineTitle.textContent = `${sceneNames[state.scene]} ${minutes} 分钟舒展`;
  totalTime.textContent = `${minutes} 分钟`;
  stepsEl.innerHTML = "";

  routine.forEach((step, index) => {
    const item = document.createElement("li");
    item.className = `step${index === activeIndex ? " is-active" : ""}`;
    item.innerHTML = `
      <div class="step__index">${index + 1}</div>
      ${renderMotionFigure(step.motion.type, "motion-preview", `${step.name}示意`)}
      <div>
        <p class="step__name">${step.name}</p>
        <p class="step__cue">${step.cue}</p>
      </div>
      <div class="step__time">${formatTime(step.seconds)}</div>
    `;
    item.addEventListener("click", () => setActive(index));
    stepsEl.appendChild(item);
  });

  remaining = routine[activeIndex]?.seconds || 0;
  updateActiveStep();
  updateTimerText();
}

function setActive(index) {
  activeIndex = Math.max(0, Math.min(index, routine.length - 1));
  remaining = routine[activeIndex].seconds;
  stopTimer();
  updateTimerText();
  updateActiveStep();
}

function updateActiveStep() {
  [...stepsEl.children].forEach((item, index) => {
    item.classList.toggle("is-active", index === activeIndex);
  });
  renderMotionStage();
}

function formatTime(seconds) {
  const min = Math.floor(seconds / 60).toString().padStart(2, "0");
  const sec = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${min}:${sec}`;
}

function updateTimerText() {
  const step = routine[activeIndex];
  currentLabel.textContent = step ? step.name : "准备开始";
  timerTime.textContent = formatTime(remaining);
}

function renderMotionStage() {
  const step = routine[activeIndex];
  if (!step) return;

  motionStage.innerHTML = `
    <div class="motion-panel__art">
      ${renderMotionFigure(step.motion.type, "", `${step.name}动作示意`)}
    </div>
    <div class="motion-panel__text">
      <p class="motion-panel__name">${step.name}</p>
      <p class="motion-panel__cue">${step.cue}</p>
      <p class="motion-panel__hint">${step.motion.hint}</p>
    </div>
  `;
}

function renderMotionFigure(type, wrapperClass, label) {
  return `
    <div class="${wrapperClass}" data-motion="${type}" role="img" aria-label="${label}">
      <svg class="motion-figure" viewBox="0 0 240 220" aria-hidden="true">
        <circle class="motion-breath figure-accent" cx="120" cy="105" r="62"></circle>
        <path class="figure-accent" d="M50 175 C85 194 155 194 190 175"></path>
        <g class="motion-body">
          <g class="motion-head">
            <circle class="figure-skin" cx="120" cy="49" r="24"></circle>
            <path class="figure-hair" d="M96 48 C96 25 112 17 130 24 C141 28 148 37 147 51 C137 43 121 38 101 45 Z"></path>
            <path class="figure-face" d="M111 52 Q115 55 119 52"></path>
            <path class="figure-face" d="M128 52 Q132 55 136 52"></path>
            <path class="figure-face" d="M116 63 Q123 68 132 63"></path>
          </g>
          <path class="figure-shirt" d="M101 78 Q120 68 139 78 L149 128 Q120 141 91 128 Z"></path>
          <g class="motion-left-arm">
            <path class="figure-arm-outline" d="M105 88 C82 98 70 117 61 139"></path>
            <path class="figure-arm" d="M105 88 C82 98 70 117 61 139"></path>
            <circle class="figure-skin" cx="60" cy="141" r="7"></circle>
          </g>
          <g class="motion-right-arm">
            <path class="figure-arm-outline" d="M135 88 C158 98 170 117 179 139"></path>
            <path class="figure-arm" d="M135 88 C158 98 170 117 179 139"></path>
            <circle class="figure-skin" cx="180" cy="141" r="7"></circle>
          </g>
          <g class="motion-left-leg">
            <path class="figure-pants" d="M111 127 C101 147 89 166 73 186"></path>
            <path class="motion-left-foot figure-shoe" d="M72 186 L48 188"></path>
          </g>
          <g class="motion-right-leg">
            <path class="figure-pants" d="M129 127 C139 147 151 166 167 186"></path>
            <path class="motion-right-foot figure-shoe" d="M168 186 L192 188"></path>
          </g>
        </g>
      </svg>
    </div>
  `;
}

function startTimer() {
  if (timerId || !routine.length) return;
  startPause.textContent = "暂停";
  timerId = window.setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      if (activeIndex < routine.length - 1) {
        activeIndex += 1;
        remaining = routine[activeIndex].seconds;
        updateActiveStep();
      } else {
        stopTimer();
        remaining = 0;
      }
    }
    updateTimerText();
  }, 1000);
}

function stopTimer() {
  if (timerId) window.clearInterval(timerId);
  timerId = null;
  startPause.textContent = "开始训练";
}

function toggleTimer() {
  if (timerId) stopTimer();
  else startTimer();
}

function updateStreak() {
  const count = Number(localStorage.getItem("stretchFlowCount") || "0");
  streak.textContent = `已完成 ${count} 次`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildRoutine();
});

startPause.addEventListener("click", toggleTimer);
prevStep.addEventListener("click", () => setActive(activeIndex - 1));
nextStep.addEventListener("click", () => setActive(activeIndex + 1));
complete.addEventListener("click", () => {
  stopTimer();
  localStorage.setItem("stretchFlowCount", String(Number(localStorage.getItem("stretchFlowCount") || "0") + 1));
  updateStreak();
});

buildRoutine();
updateStreak();
