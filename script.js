(() => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const screen = document.getElementById("screen");
  const startButton = document.getElementById("start-button");
  const endRestartButton = document.getElementById("end-restart-button");
  const retryLevelButton = document.getElementById("retry-level-button");
  const menuOptions = document.getElementById("menu-options");
  const levelOptions = document.getElementById("level-options");
  const instructionsPanel = document.getElementById("instructions-panel");
  const exitPanel = document.getElementById("exit-panel");
  const endOptions = document.getElementById("end-options");
  const title = document.getElementById("screen-title");
  const copy = document.getElementById("screen-copy");
  const kicker = document.getElementById("screen-kicker");
  const levelValue = document.getElementById("level-value");
  const healthValue = document.getElementById("health-value");
  const scoreValue = document.getElementById("score-value");
  const countdownValue = document.getElementById("countdown-value");
  const dawnReadout = document.querySelector(".dawn-readout");
  const relayProgress = document.getElementById("relay-progress");
  const starProgress = document.getElementById("star-progress");
  const polarityStatus = document.getElementById("polarity-status");
  const polarityReadout = document.getElementById("polarity-readout");
  const surgeReadout = document.getElementById("surge-readout");
  const surgeStatus = document.getElementById("surge-status");
  const cellMeter = document.getElementById("cell-meter");
  const objectiveText = document.getElementById("objective-text");
  const toast = document.getElementById("toast");
  const interactPrompt = document.getElementById("interact-prompt");
  const interactLabel = document.getElementById("interact-label");
  const astrolabePanel = document.getElementById("astrolabe-panel");
  const astrolabeModel = document.getElementById("astrolabe-model");
  const alignmentSummary = document.getElementById("alignment-summary");
  const alignmentStatus = document.getElementById("alignment-status");
  const alignmentCount = document.getElementById("alignment-count");
  const targetProgress = document.getElementById("target-progress");
  const pauseIndicator = document.getElementById("pause-indicator");
  const triangulationOverlay = document.getElementById("triangulation-overlay");
  const starTriangle = document.getElementById("star-triangle");
  const victoryOptions = document.getElementById("victory-options");
  const victoryScoreValue = document.getElementById("victory-score-value");
  const continueButton = document.getElementById("continue-button");
  const levelRating = document.getElementById("level-rating");
  const levelRatingScore = document.getElementById("level-rating-score");
  const levelStarRating = document.getElementById("level-star-rating");
  const levelRatingBreakdown = document.getElementById("level-rating-breakdown");
  const levelStarLedger = document.getElementById("level-star-ledger");
  const width = canvas.width;
  const height = canvas.height;
  const musicNotes = [220, 261.63, 329.63, 293.66, 196, 246.94, 293.66, 261.63];

  const levels = [
    { name: "NORTH ARRAY", tint: "#6ce3d0", starTargets: [[46, 173, 318], [82, 201, 327]], cells: [[170, 170], [575, 500], [580, 170]], hazards: [{ x: 360, y: 290, min: 310, max: 660, speed: 76 }], astrolabe: [480, 340] },
    { name: "ION GALLERY", tint: "#74c8ee", starTargets: [[118, 251, 26], [156, 286, 42]], cells: [[180, 465], [575, 180], [850, 405]], hazards: [{ x: 470, y: 245, min: 330, max: 720, speed: 100 }, { x: 430, y: 390, min: 270, max: 650, speed: -83 }], stations: [[150, 170], [425, 350], [850, 170]], blockStarts: [{ x: 300, y: 205, polarity: 1 }, { x: 700, y: 390, polarity: -1 }], astrolabe: [480, 190] },
    { name: "HEART CONDUIT", tint: "#e5ba79", starTargets: [[224, 72, 151], [270, 116, 194]], cells: [[160, 300], [580, 170], [575, 500]], hazards: [{ x: 430, y: 215, min: 300, max: 700, speed: 117 }, { x: 550, y: 385, min: 300, max: 710, speed: -104 }], astrolabe: [480, 340] }
  ];
  const blockers = [
    { x: 198, y: 76, w: 118, h: 82 }, { x: 198, y: 442, w: 118, h: 82 },
    { x: 396, y: 76, w: 142, h: 62 }, { x: 396, y: 462, w: 142, h: 62 },
    { x: 646, y: 77, w: 106, h: 78 }, { x: 646, y: 445, w: 106, h: 78 }
  ];
  const levelTwoMachinery = [
    { x: 245, y: 82, w: 110, h: 62 }, { x: 510, y: 82, w: 130, h: 66 }, { x: 745, y: 82, w: 110, h: 62 },
    { x: 220, y: 435, w: 120, h: 68 }, { x: 500, y: 435, w: 120, h: 68 }, { x: 725, y: 435, w: 120, h: 68 }
  ];
  const levelTwoTrenchBarriers = [
    { x: 22, y: 264, w: 58, h: 72 }, { x: 160, y: 264, w: 620, h: 72 }, { x: 860, y: 264, w: 79, h: 72 }
  ];
  const levelTwoCollisionRects = [...levelTwoMachinery, ...levelTwoTrenchBarriers];
  const plasmaRoutes = [
    [[30, 200], [115, 200], [155, 240], [215, 240]],
    [[750, 240], [820, 240], [860, 200], [930, 200]],
    [[30, 400], [115, 400], [155, 360], [215, 360]],
    [[750, 360], [820, 360], [860, 400], [930, 400]],
    [[330, 42], [330, 165], [365, 200]],
    [[615, 400], [615, 435], [590, 458]]
  ];
  const levelTwoPlasmaRoutes = [
    [[42, 68], [180, 68], [215, 106], [450, 106], [492, 149], [910, 149]],
    [[42, 218], [185, 218], [222, 186], [455, 186], [500, 220], [910, 220]],
    [[42, 382], [195, 382], [232, 418], [470, 418], [510, 377], [910, 377]],
    [[42, 526], [190, 526], [225, 490], [465, 490], [510, 530], [910, 530]],
    [[117, 244], [117, 285], [117, 315], [117, 355]],
    [[820, 244], [820, 285], [820, 315], [820, 355]]
  ];
  const stationLocations = [[350, 185], [575, 445], [810, 185]];
  const plasmaBlockStarts = [
    { x: 300, y: 220, polarity: 1, lane: 0, sequence: 1 },
    { x: 660, y: 220, polarity: -1, lane: 0, sequence: 1 },
    { x: 170, y: 300, polarity: 1, lane: 0, sequence: 2 },
    { x: 820, y: 300, polarity: -1, lane: 0, sequence: 2 },
    { x: 300, y: 390, polarity: 1, lane: 1, sequence: 1 },
    { x: 660, y: 390, polarity: -1, lane: 1, sequence: 1 },
    { x: 180, y: 470, polarity: 1, lane: 1, sequence: 2 },
    { x: 810, y: 470, polarity: -1, lane: 1, sequence: 2 }
  ];
  const relayLaneDefinitions = [
    { id: 0, y: 220, gapStart: 420, gapEnd: 540, label: "RELAY A", nextSequence: 1, pairsRequired: 2 },
    { id: 1, y: 390, gapStart: 420, gapEnd: 540, label: "RELAY B", nextSequence: 1, pairsRequired: 2 }
  ];
  const relayLaneObstacles = [
    { x: 392, y: 198, w: 28, h: 44 },
    { x: 540, y: 198, w: 28, h: 44 },
    { x: 392, y: 368, w: 28, h: 44 },
    { x: 540, y: 368, w: 28, h: 44 }
  ];
  const electricalSurgeTemplates = [
    { x: 220, y: 180, w: 130, h: 80, phase: 0 },
    { x: 570, y: 250, w: 150, h: 90, phase: 2.4 },
    { x: 760, y: 420, w: 120, h: 75, phase: 4.8 }
  ];
  const ringAngles = [[18, 132, 294], [30, 110, 220]];
  const initialRingAngles = [[18, 132, 294], [30, 110, 220]];
  const ringSizes = [.96, .76, .55];
  const ringTilts = [67, 54, 38];
  const mechanisms = [
    { name: "POLAR LOCK", stars: ["POLAR", "VEGA", "SIRIUS"] },
    { name: "CYGNUS LOCK", stars: ["DENEB", "RIGEL", "ALTAIR"] }
  ];
  const alignmentTolerance = 7;
  const runDuration = 150;
  const keys = new Set();
  const player = { x: 94, y: 300, radius: 12, speed: 205, health: 3, invulnerable: 0 };
  let levelIndex = 0;
  let collected = 0;
  let score = 0;
  let levelStarRatings = [0, 0, 0];
  let surgeHits = 0;
  let levelVictoryRecorded = false;
  let currentLevelRating = null;
  let levelStartDawnSeconds = runDuration;
  let levelStartScore = 0;
  let state = "menu";
  let levelCells = [];
  let stations = [];
  let plasmaBlocks = [];
  let hazards = [];
  let electricalSurges = [];
  let selectedRing = 0;
  let selectedMechanism = 0;
  let selectedBlock = -1;
  let draggingRing = null;
  let draggingBlock = -1;
  let lastPointerAngle = 0;
  let astrolabeOpen = false;
  let blockMode = false;
  let bridgeActive = false;
  let relayLanes = [];
  let alignmentRewarded = [false, false];
  let dawnSeconds = runDuration;
  let previousTime = 0;
  let elapsed = 0;
  let toastTimer = 0;
  let audioContext = null;
  let masterGain = null;
  let audioMusicGain = null;
  let musicStarted = false;
  let musicTimer = null;
  let musicNoteIndex = 0;
  let lastRingSoundAt = 0;
  let visualEffects = [];

  function initializeAudio() {
    if (!audioContext) {
      const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextConstructor) return false;
      audioContext = new AudioContextConstructor();
      masterGain = audioContext.createGain();
      masterGain.gain.value = .55;
      masterGain.connect(audioContext.destination);
      audioMusicGain = audioContext.createGain();
      audioMusicGain.gain.value = .22;
      audioMusicGain.connect(masterGain);
    }
    if (audioContext.state === "suspended") {
      audioContext.resume().then(startBackgroundMusic, () => {
        showToast("AUDIO OUTPUT UNAVAILABLE");
      });
    } else {
      startBackgroundMusic();
    }
    return true;
  }

  function startBackgroundMusic() {
    if (!audioContext || musicStarted) return;
    musicStarted = true;
    [
      { frequency: 55, type: "sine", volume: .12 },
      { frequency: 82.41, type: "triangle", volume: .035 }
    ].forEach(({ frequency, type, volume }) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.value = volume;
      oscillator.connect(gain);
      gain.connect(audioMusicGain);
      oscillator.start();
    });
    musicTimer = window.setInterval(() => {
      const frequency = musicNotes[musicNoteIndex % musicNotes.length];
      musicNoteIndex++;
      playTone(frequency, .72, "sine", .055, audioMusicGain);
    }, 920);
  }

  function playTone(frequency, duration, type = "sine", volume = .1, destination = masterGain) {
    if (!audioContext || !destination) return;
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    envelope.gain.setValueAtTime(.0001, now);
    envelope.gain.exponentialRampToValueAtTime(Math.max(.0002, volume), now + .025);
    envelope.gain.exponentialRampToValueAtTime(.0001, now + duration);
    oscillator.connect(envelope);
    envelope.connect(destination);
    oscillator.start(now);
    oscillator.stop(now + duration + .04);
  }

  function playSound(effect) {
    if (!initializeAudio() || !audioContext || audioContext.state !== "running") return;
    if (effect === "button") {
      playTone(680, .07, "triangle", .09);
      playTone(920, .09, "sine", .045);
    } else if (effect === "rotate") {
      const now = performance.now();
      if (now - lastRingSoundAt < 85) return;
      lastRingSoundAt = now;
      playTone(430 + (selectedRing * 55), .045, "triangle", .035);
    } else if (effect === "surge-warning") {
      playTone(740, .13, "square", .07);
      window.setTimeout(() => playTone(560, .16, "square", .06), 145);
    } else if (effect === "surge-active") {
      playTone(155, .42, "sawtooth", .13);
      playTone(310, .27, "square", .065);
    } else if (effect === "connect") {
      playTone(390, .14, "triangle", .1);
      window.setTimeout(() => playTone(590, .17, "triangle", .1), 100);
      window.setTimeout(() => playTone(880, .24, "sine", .12), 210);
    } else if (effect === "victory") {
      [392, 494, 587, 784].forEach((frequency, index) => {
        window.setTimeout(() => playTone(frequency, .48, "sine", .11), index * 130);
      });
    } else if (effect === "defeat") {
      [440, 349, 261, 174].forEach((frequency, index) => {
        window.setTimeout(() => playTone(frequency, .4, "triangle", .11), index * 170);
      });
    } else if (effect === "plasma") {
      playTone(170, .22, "sawtooth", .075);
      playTone(1040, .13, "sine", .045);
    }
  }

  function spawnVisualBurst(x, y, color, count = 24) {
    for (let index = 0; index < count; index++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 35 + Math.random() * 135;
      visualEffects.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        life: .45 + Math.random() * .65,
        duration: .45 + Math.random() * .65,
        size: 1.5 + Math.random() * 3
      });
    }
  }

  function updateVisualEffects(delta) {
    visualEffects.forEach((effect) => {
      effect.x += effect.vx * delta;
      effect.y += effect.vy * delta;
      effect.vx *= .97;
      effect.vy *= .97;
      effect.life -= delta;
    });
    visualEffects = visualEffects.filter((effect) => effect.life > 0);
  }

  function drawVisualEffects() {
    visualEffects.forEach((effect) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, effect.life / effect.duration);
      ctx.fillStyle = effect.color;
      ctx.shadowColor = effect.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(effect.x, effect.y, effect.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function setupLevel() {
    const level = levels[levelIndex];
    elapsed = 0;
    ringAngles.forEach((angles, index) => angles.splice(0, angles.length, ...initialRingAngles[index]));
    selectedMechanism = 0;
    astrolabeModel.classList.remove("mechanism-secondary");
    levelCells = level.cells.map(([x, y], index) => ({ x, y, phase: index * 1.8, collected: false }));
    stations = (level.stations || stationLocations).map(([x, y], index) => ({ x, y, index, activated: false }));
    plasmaBlocks = plasmaBlockStarts.map((block) => ({ ...block }));
    relayLanes = relayLaneDefinitions.map((lane) => ({ ...lane, bridgeActive: false, pairsComplete: 0 }));
    electricalSurges = electricalSurgeTemplates.map((zone) => ({ ...zone, state: "cooldown", warned: false }));
    hazards = level.hazards.map((hazard, index) => ({ ...hazard, phase: index * 2 }));
    collected = 0;
    surgeHits = 0;
    levelVictoryRecorded = false;
    currentLevelRating = null;
    levelStartDawnSeconds = dawnSeconds;
    levelStartScore = score;
    selectedBlock = -1;
    draggingBlock = -1;
    blockMode = false;
    bridgeActive = false;
    player.x = 94;
    player.y = 300;
    player.invulnerable = 0;
    alignmentRewarded = [false, false];
    updateHud();
    updateRingReadouts();
  }

  function angleDistance(first, second) {
    const difference = Math.abs(first - second) % 360;
    return Math.min(difference, 360 - difference);
  }

  function alignedRingCount(mechanismIndex = selectedMechanism) {
    const targets = levels[levelIndex].starTargets[mechanismIndex];
    return ringAngles[mechanismIndex].reduce((count, angle, index) => {
      return count + Number(angleDistance(angle, targets[index]) <= alignmentTolerance);
    }, 0);
  }

  function alignedMechanismCount() {
    return mechanisms.reduce((count, _, index) => count + Number(alignedRingCount(index) === ringAngles[index].length), 0);
  }

  function ringsAligned() {
    return alignedMechanismCount() === mechanisms.length;
  }

  function updateHud() {
    levelValue.innerHTML = `${String(levelIndex + 1).padStart(2, "0")} <span>/ 03</span>`;
    healthValue.textContent = `${"♥ ".repeat(Math.max(0, player.health))}`.trim() || "—";
    healthValue.classList.toggle("low", player.health === 1);
    scoreValue.textContent = String(score).padStart(4, "0");
    cellMeter.setAttribute("aria-label", `${collected} of 3 charge cells collected`);
    cellMeter.querySelectorAll(".meter-cell").forEach((cell, index) => cell.classList.toggle("filled", index < collected));
    objectiveText.textContent = !bridgeActive
      ? `BRIDGE RELAYS ${relayLanes.filter((lane) => lane.bridgeActive).length}/${relayLanes.length} · SEQUENCE ${relayLanes.map((lane) => lane.nextSequence).join("/")}`
      : `TRIANGULATE STAR TARGETS ${alignedMechanismCount()} / ${mechanisms.length}`;
    relayProgress.textContent = `${relayLanes.filter((lane) => lane.bridgeActive).length} / ${relayLanes.length} RELAYS`;
    starProgress.textContent = `${alignedMechanismCount()} / ${mechanisms.length} STARLOCKS`;
    polarityStatus.textContent = relayLanes.map((lane) => `${lane.label.slice(-1)}${lane.pairsComplete}/${lane.pairsRequired}`).join(" · ");
    polarityReadout.classList.toggle("complete", relayLanes.every((lane) => lane.bridgeActive));
  }

  function updateDawnDisplay() {
    const remaining = Math.ceil(dawnSeconds);
    countdownValue.textContent = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
    dawnReadout.classList.toggle("urgent", remaining <= 45);
    dawnReadout.classList.toggle("critical", remaining <= 15);
  }

  function calculateLevelRating() {
    const correctPairs = relayLanes.reduce((total, lane) => total + lane.pairsComplete, 0);
    const alignedTargets = alignedMechanismCount();
    const timeRatio = levelStartDawnSeconds > 0
      ? Math.max(0, Math.min(1, dawnSeconds / levelStartDawnSeconds))
      : 0;
    const timePoints = Math.floor(timeRatio * 1200);
    const polarityPoints = correctPairs * 150;
    const alignmentPoints = alignedTargets * 250;
    const surgePoints = Math.max(0, 300 - surgeHits * 100);
    const total = timePoints + polarityPoints + alignmentPoints + surgePoints;
    const stars = total >= 2100 ? 3 : total >= 1550 ? 2 : 1;
    return { correctPairs, alignedTargets, timePoints, polarityPoints, alignmentPoints, surgePoints, total, stars };
  }

  function renderLevelRating(rating) {
    levelRating.hidden = false;
    levelRatingScore.textContent = String(rating.total).padStart(4, "0");
    levelStarRating.textContent = `${"★".repeat(rating.stars)}${"☆".repeat(3 - rating.stars)}`;
    levelStarRating.setAttribute("aria-label", `${rating.stars} of 3 stars`);
    levelRatingBreakdown.textContent = `TIME +${rating.timePoints} · POLARITY +${rating.polarityPoints} · ALIGNMENT +${rating.alignmentPoints} · SURGE SAFETY +${rating.surgePoints}`;
    levelStarLedger.textContent = levelStarRatings
      .map((stars, index) => `L${index + 1} ${"★".repeat(stars)}${"☆".repeat(3 - stars)}`)
      .join("   ");
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    toastTimer = 1.5;
  }

  function showScreen(kind) {
    state = kind;
    levelRating.hidden = true;
    if (["victory", "level-two-victory", "complete"].includes(kind)) {
      playSound("victory");
      spawnVisualBurst(480, 300, "#92ffe0", 44);
    } else if (kind === "gameover" || kind === "dawn") {
      playSound("defeat");
      spawnVisualBurst(480, 300, "#ff8b79", 36);
    }
    screen.classList.remove("hidden");
    pauseIndicator.hidden = true;
    astrolabeOpen = false;
    astrolabePanel.hidden = true;
    draggingRing = null;
    menuOptions.hidden = true;
    levelOptions.hidden = true;
    instructionsPanel.hidden = true;
    exitPanel.hidden = true;
    endOptions.hidden = true;
    victoryOptions.hidden = true;

    if (kind === "menu") {
      menuOptions.hidden = false;
      kicker.textContent = "ORBITAL GRID AUTHORITY // 2189";
      title.innerHTML = "Conduit<br><span>Astrolabe</span>";
      copy.textContent = "A dead grid. Three unstable sectors. Bring the orbital substation back online.";
    } else if (kind === "levels") {
      levelOptions.hidden = false;
      kicker.textContent = "MISSION SELECT // 3 SECTORS";
      title.innerHTML = "Choose your<br><span>drop zone.</span>";
      copy.textContent = "Relay trenches shift with each sector. Pair numbered +/− blocks in order across both lanes, avoid surge zones, then triangulate both targets.";
    } else if (kind === "instructions") {
      instructionsPanel.hidden = false;
      kicker.textContent = "FIELD MANUAL // OPERATIVE 07";
      title.innerHTML = "Know the<br><span>current.</span>";
      copy.textContent = "Move opposite-polarity blocks across each relay gap, open the astrolabe, switch mechanisms, and align both star-bearing targets before dawn.";
    } else if (kind === "exit") {
      exitPanel.hidden = false;
      kicker.textContent = "END OF TRANSMISSION";
      title.innerHTML = "Going<br><span>dark.</span>";
      copy.textContent = "The astrolabe will be here when you're ready.";
    } else if (kind === "gameover") {
      endOptions.hidden = false;
      kicker.textContent = "SUIT INTEGRITY // CRITICAL";
      title.innerHTML = "Critical<br><span>failure.</span>";
      copy.textContent = `A critical electrical hazard depleted your suit. ${score} field points recovered. Restart the run or retry this level.`;
      endRestartButton.innerHTML = 'RESTART RUN <span aria-hidden="true">↗</span>';
    } else if (kind === "dawn") {
      endOptions.hidden = false;
      kicker.textContent = "DAWN CYCLE // GRID LOST";
      title.innerHTML = "Night<br><span>is over.</span>";
      copy.textContent = `Dawn arrived before both star targets were aligned. ${score} field points secured. Restart the run or retry this level.`;
      endRestartButton.innerHTML = 'RESTART RUN <span aria-hidden="true">↗</span>';
    } else if (kind === "victory") {
      victoryOptions.hidden = false;
      continueButton.hidden = false;
      kicker.textContent = `LEVEL ${levelIndex + 1} // STARLOCK COMPLETE`;
      title.innerHTML = `LEVEL ${levelIndex + 1}<br><span>VICTORY</span>`;
      copy.textContent = "Both star targets are fully triangulated before dawn. The relay network is stable.";
      victoryScoreValue.textContent = String(score).padStart(4, "0");
      renderLevelRating(currentLevelRating);
    } else if (kind === "level-two-victory") {
      victoryOptions.hidden = false;
      continueButton.hidden = true;
      kicker.textContent = "LEVEL 2 // MISSION COMPLETE";
      title.innerHTML = "LEVEL 2<br><span>VICTORY</span>";
      copy.textContent = "Both star targets are fully triangulated before dawn. Level 2 is complete.";
      victoryScoreValue.textContent = String(score).padStart(4, "0");
      renderLevelRating(currentLevelRating);
    } else {
      endOptions.hidden = false;
      kicker.textContent = "GRID RESTORED // ALL SECTORS ONLINE";
      title.innerHTML = "Power<br><span>restored.</span>";
      copy.textContent = `The conduit is stable. You restored all three sectors with ${score} field points.`;
      endRestartButton.innerHTML = 'RUN IT AGAIN <span aria-hidden="true">↗</span>';
      if (kind === "complete") renderLevelRating(currentLevelRating);
    }
  }

  function startRun(selectedLevel = 0) {
    levelIndex = selectedLevel;
    score = 0;
    levelStarRatings = [0, 0, 0];
    player.health = 3;
    dawnSeconds = runDuration;
    updateDawnDisplay();
    setupLevel();
    screen.classList.add("hidden");
    state = "running";
    showToast(`SECTOR 0${levelIndex + 1} // ${levels[levelIndex].name}`);
  }

  function retryCurrentLevel() {
    score = levelStartScore;
    player.health = 3;
    dawnSeconds = runDuration;
    updateDawnDisplay();
    levelStarRatings[levelIndex] = 0;
    setupLevel();
    screen.classList.add("hidden");
    state = "running";
    showToast(`RETRY // LEVEL 0${levelIndex + 1}`);
  }

  function continueLevel() {
    if (levelIndex >= levels.length - 1) {
      showScreen("complete");
      return;
    }
    levelIndex++;
    setupLevel();
    screen.classList.add("hidden");
    state = "running";
    showToast(`SECTOR 0${levelIndex + 1} // ${levels[levelIndex].name}`);
  }

  function roundRect(x, y, w, h, radius) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
  }

  function drawBackground() {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#0b1c28");
    gradient.addColorStop(.52, "#0a1924");
    gradient.addColorStop(1, "#101c26");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(110, 169, 181, .055)";
    ctx.lineWidth = 1;
    for (let x = 20; x < width; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let y = 20; y < height; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(103, 210, 199, .16)";
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 10]);
    ctx.beginPath(); ctx.moveTo(42, 300); ctx.lineTo(905, 300); ctx.stroke();
    ctx.setLineDash([]);

    drawCable([[30, 200], [115, 200], [155, 240], [215, 240]], "#42a9b5");
    drawCable([[750, 240], [820, 240], [860, 200], [930, 200]], "#42a9b5");
    drawCable([[30, 400], [115, 400], [155, 360], [215, 360]], "#42a9b5");
    drawCable([[750, 360], [820, 360], [860, 400], [930, 400]], "#42a9b5");
    drawCable([[330, 42], [330, 165], [365, 200]], "#2c7482");
    drawCable([[615, 400], [615, 435], [590, 458]], "#2c7482");

    ctx.strokeStyle = "rgba(111, 145, 151, .35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(21, 21, width - 42, height - 42);
    ctx.strokeStyle = "rgba(119, 191, 194, .25)";
    ctx.lineWidth = 1;
    ctx.strokeRect(31, 31, width - 62, height - 62);
    drawCornerMarks();
  }

  function drawLevelTwoBackground() {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#071522");
    gradient.addColorStop(.48, "#0b1c2a");
    gradient.addColorStop(1, "#101326");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(23, 52, 70, .62)";
    ctx.fillRect(30, 39, 900, 218);
    ctx.fillStyle = "rgba(31, 37, 61, .68)";
    ctx.fillRect(30, 343, 900, 218);
    ctx.strokeStyle = "rgba(104, 170, 197, .11)";
    ctx.lineWidth = 1;
    for (let x = 40; x <= 920; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 40); ctx.lineTo(x, 257); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, 343); ctx.lineTo(x, 560); ctx.stroke();
    }
    for (let y = 50; y <= 250; y += 32) {
      ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(930, y); ctx.stroke();
    }
    for (let y = 352; y <= 550; y += 32) {
      ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(930, y); ctx.stroke();
    }

    const trench = ctx.createLinearGradient(0, 260, 0, 340);
    trench.addColorStop(0, "#0c2530");
    trench.addColorStop(.5, "#030a12");
    trench.addColorStop(1, "#111e34");
    ctx.fillStyle = trench;
    ctx.fillRect(21, 260, 918, 80);
    for (let x = 30; x < 930; x += 24) {
      ctx.fillStyle = x % 48 === 30 ? "rgba(85, 172, 190, .11)" : "rgba(50, 109, 133, .08)";
      ctx.fillRect(x, 273, 12, 53);
    }
    ctx.shadowColor = "#48d8e2";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "rgba(91, 220, 223, .65)";
    ctx.fillRect(22, 258, 916, 2);
    ctx.fillStyle = "rgba(125, 139, 232, .64)";
    ctx.fillRect(22, 340, 916, 2);
    ctx.shadowBlur = 0;

    drawCable([[42, 68], [180, 68], [215, 106], [450, 106], [492, 149], [910, 149]], "#3eafdf");
    drawCable([[42, 218], [185, 218], [222, 186], [455, 186], [500, 220], [910, 220]], "#61d9c7");
    drawCable([[42, 382], [195, 382], [232, 418], [470, 418], [510, 377], [910, 377]], "#bd7be0");
    drawCable([[42, 526], [190, 526], [225, 490], [465, 490], [510, 530], [910, 530]], "#e39a6f");
    drawCable([[117, 244], [117, 285], [117, 315], [117, 355]], "#77e3d4");
    drawCable([[820, 244], [820, 285], [820, 315], [820, 355]], "#b990ff");

    ctx.strokeStyle = "rgba(130, 185, 199, .44)";
    ctx.lineWidth = 2;
    ctx.strokeRect(21, 21, width - 42, height - 42);
    ctx.strokeStyle = "rgba(125, 173, 202, .25)";
    ctx.lineWidth = 1;
    ctx.strokeRect(31, 31, width - 62, height - 62);
    ctx.fillStyle = "rgba(144, 204, 218, .65)";
    ctx.font = "8px monospace";
    ctx.fillText("UPPER RELAY LANE // A", 45, 74);
    ctx.fillStyle = "rgba(190, 159, 225, .65)";
    ctx.fillText("LOWER RELAY LANE // B", 45, 544);
    drawCornerMarks();
  }

  function pointOnRoute(points, progress) {
    const segments = [];
    let totalLength = 0;
    for (let index = 1; index < points.length; index++) {
      const start = points[index - 1];
      const end = points[index];
      const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
      segments.push({ start, end, length });
      totalLength += length;
    }

    let remaining = progress * totalLength;
    for (const segment of segments) {
      if (remaining <= segment.length) {
        const ratio = remaining / segment.length;
        return [
          segment.start[0] + (segment.end[0] - segment.start[0]) * ratio,
          segment.start[1] + (segment.end[1] - segment.start[1]) * ratio
        ];
      }
      remaining -= segment.length;
    }
    return points[points.length - 1];
  }

  function drawPlasma() {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const activeRoutes = levelIndex === 1 ? levelTwoPlasmaRoutes : plasmaRoutes;
    activeRoutes.forEach((route, routeIndex) => {
      ctx.beginPath();
      ctx.moveTo(route[0][0], route[0][1]);
      route.slice(1).forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.strokeStyle = "rgba(77, 227, 213, .22)";
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 19]);
      ctx.lineDashOffset = -elapsed * 44;
      ctx.stroke();
      ctx.setLineDash([]);

      for (let pulse = 0; pulse < 2; pulse++) {
        const progress = (elapsed * .16 + pulse * .5 + routeIndex * .13) % 1;
        const [x, y] = pointOnRoute(route, progress);
        const tailProgress = (progress - .018 + 1) % 1;
        const [tailX, tailY] = pointOnRoute(route, tailProgress);
        const glow = .5 + Math.sin(elapsed * 8 + pulse + routeIndex) * .35;
        ctx.globalAlpha = glow;
        ctx.strokeStyle = "#69ffe4";
        ctx.lineWidth = pulse === 0 ? 2 : 1;
        ctx.shadowColor = "#62f2dc";
        ctx.shadowBlur = 9;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.shadowColor = "#62f2dc";
        ctx.shadowBlur = 13;
        ctx.fillStyle = "#a9fff0";
        ctx.beginPath();
        ctx.arc(x, y, pulse === 0 ? 2.4 : 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.restore();
  }

  function drawCable(points, color) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    points.slice(1).forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    points.slice(1).forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.strokeStyle = "rgba(126, 234, 224, .28)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function drawCornerMarks() {
    ctx.strokeStyle = "rgba(103, 226, 211, .68)";
    ctx.lineWidth = 2;
    [[21, 21, 1, 1], [939, 21, -1, 1], [21, 579, 1, -1], [939, 579, -1, -1]].forEach(([x, y, dx, dy]) => {
      ctx.beginPath(); ctx.moveTo(x, y + dy * 15); ctx.lineTo(x, y); ctx.lineTo(x + dx * 15, y); ctx.stroke();
    });
  }

  function drawEquipment(item, index) {
    const { x, y, w, h } = item;
    ctx.save();
    ctx.shadowColor = "rgba(49, 194, 193, .11)";
    ctx.shadowBlur = 12;
    roundRect(x, y, w, h, 5);
    ctx.fillStyle = levelIndex === 1 ? "#192a3b" : "#132b35";
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(118, 198, 196, .36)";
    ctx.lineWidth = 1;
    roundRect(x, y, w, h, 5);
    ctx.stroke();

    ctx.fillStyle = levelIndex === 1 ? "#203c50" : "#1c3a43";
    roundRect(x + 9, y + 9, w - 18, h - 18, 3);
    ctx.fill();
    ctx.strokeStyle = "rgba(131, 215, 206, .15)";
    ctx.stroke();
    ctx.strokeStyle = "rgba(92, 176, 178, .24)";
    for (let line = 1; line <= 3; line++) {
      ctx.beginPath();
      ctx.moveTo(x + 18, y + line * (h / 4));
      ctx.lineTo(x + w - 18, y + line * (h / 4));
      ctx.stroke();
    }
    if (levelIndex === 1) {
      ctx.save();
      ctx.translate(x + w / 2, y + h / 2);
      ctx.rotate(elapsed * (index % 2 === 0 ? .35 : -.28));
      ctx.strokeStyle = "rgba(117, 215, 240, .34)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(0, 0, w * .28, h * .22, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, w * .2, h * .31, Math.PI / 3, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = levels[levelIndex].tint;
    ctx.globalAlpha = .68 + Math.sin(elapsed * 2 + index) * .16;
    ctx.fillRect(x + 14, y + 13, 4, 4);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#a9c7c7";
    ctx.font = "8px monospace";
    ctx.fillText(`${levelIndex === 1 ? "RELAY" : "TX"}-${String(index + 1).padStart(2, "0")}`, x + 24, y + 19);
    ctx.restore();
  }

  function drawGate() {
    const active = collected === 3 && stations.every((station) => station.activated) && ringsAligned() && bridgeActive;
    const pulse = .5 + Math.sin(elapsed * 3) * .5;
    ctx.save();
    ctx.translate(876, 300);
    ctx.strokeStyle = active ? `rgba(108, 227, 208, ${.55 + pulse * .4})` : "rgba(122, 147, 155, .35)";
    ctx.lineWidth = 3;
    ctx.shadowColor = active ? "#63dfcd" : "transparent";
    ctx.shadowBlur = active ? 18 + pulse * 10 : 0;
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 0, 25, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = active ? `rgba(93, 224, 206, ${.08 + pulse * .1})` : "rgba(137, 159, 163, .04)";
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = active ? "#a5f2e3" : "#7f969d";
    ctx.font = "9px monospace";
    ctx.textAlign = "center";
    ctx.fillText(active ? "OPEN" : "LOCKED", 876, 347);
    ctx.textAlign = "left";
  }

  function drawWorldAstrolabe() {
    const [x, y] = levels[levelIndex].astrolabe;
    const activeAngles = ringAngles[selectedMechanism];
    const activeTargets = levels[levelIndex].starTargets[selectedMechanism];
    ctx.save();
    ctx.translate(x, y);
    ctx.shadowColor = "#64e8d0";
    ctx.shadowBlur = 12;
    [30, 23, 16].forEach((radius, index) => {
      ctx.save();
      ctx.rotate(activeAngles[index] * Math.PI / 180);
      ctx.scale(1, .42 + index * .08);
      const aligned = angleDistance(activeAngles[index], activeTargets[index]) <= alignmentTolerance;
      ctx.strokeStyle = aligned
        ? "rgba(148, 255, 207, .96)"
        : ["rgba(94, 226, 205, .88)", "rgba(102, 184, 231, .83)", "rgba(227, 177, 115, .9)"][index];
      ctx.lineWidth = index === 0 ? 2 : 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = ctx.strokeStyle;
      ctx.fillRect(radius - 2, -2, 4, 4);
      ctx.restore();
    });
    ctx.shadowBlur = 8;
    ctx.fillStyle = "#b8fff0";
    ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = "rgba(141, 222, 209, .68)";
    ctx.font = "7px monospace";
    ctx.textAlign = "center";
    ctx.fillText("ASTROLABE", x, y + 43);
    ctx.textAlign = "left";
  }

  function drawCell(cell) {
    if (cell.collected) return;
    const bob = Math.sin(elapsed * 3 + cell.phase) * 4;
    const x = cell.x;
    const y = cell.y + bob;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(elapsed * .8 + cell.phase);
    ctx.shadowColor = levels[levelIndex].tint;
    ctx.shadowBlur = 16;
    ctx.fillStyle = levels[levelIndex].tint;
    ctx.globalAlpha = .8 + Math.sin(elapsed * 4 + cell.phase) * .15;
    ctx.beginPath();
    ctx.moveTo(0, -11); ctx.lineTo(8, -4); ctx.lineTo(8, 4); ctx.lineTo(0, 11); ctx.lineTo(-8, 4); ctx.lineTo(-8, -4); ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#eafff8";
    ctx.fillRect(-2, -4, 4, 8);
    ctx.restore();
  }

  function drawStation(station) {
    const pulse = .5 + Math.sin(elapsed * 3 + station.index) * .5;
    const active = station.activated;
    ctx.save();
    ctx.translate(station.x, station.y);
    ctx.shadowColor = active ? "#63dfcd" : "#c99b65";
    ctx.shadowBlur = active ? 12 + pulse * 8 : 5;
    ctx.fillStyle = active ? "rgba(80, 203, 185, .2)" : "rgba(191, 142, 84, .12)";
    ctx.strokeStyle = active ? `rgba(108, 227, 208, ${.55 + pulse * .35})` : "rgba(211, 165, 104, .55)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#132b35";
    ctx.strokeStyle = active ? "rgba(124, 245, 220, .8)" : "rgba(192, 177, 139, .62)";
    roundRect(-13, -10, 26, 20, 3);
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = active ? "#94f8df" : "#b5c5b7";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.moveTo(0, -7); ctx.lineTo(0, 7); ctx.stroke();
    ctx.fillStyle = active ? "#88f5d6" : "#e4bd7d";
    ctx.beginPath(); ctx.arc(0, 0, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    ctx.fillStyle = active ? "rgba(152, 242, 219, .82)" : "rgba(194, 187, 157, .72)";
    ctx.font = "7px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`${levelIndex === 1 ? "ASTRO" : "CTRL"}-0${station.index + 1}`, station.x, station.y + 32);
    ctx.textAlign = "left";
  }

  function drawEnergyBridge() {
    relayLanes.forEach((lane) => {
      if (!lane.bridgeActive) return;
      const positive = plasmaBlocks.find((block) => block.lane === lane.id && block.polarity > 0 && block.sequence === lane.pairsComplete);
      const negative = plasmaBlocks.find((block) => block.lane === lane.id && block.polarity < 0 && block.sequence === lane.pairsComplete);
      if (!positive || !negative) return;
      const pulse = (elapsed * .7) % 1;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.beginPath();
      ctx.moveTo(positive.x, positive.y);
      ctx.lineTo(negative.x, negative.y);
      ctx.strokeStyle = "rgba(83, 242, 216, .45)";
      ctx.lineWidth = 12;
      ctx.shadowColor = "#64ffe1";
      ctx.shadowBlur = 22;
      ctx.stroke();
      ctx.strokeStyle = "rgba(205, 255, 242, .95)";
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 9]);
      ctx.lineDashOffset = -elapsed * 50;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#d8fff3";
      ctx.shadowBlur = 15;
      ctx.beginPath();
      ctx.arc(positive.x + (negative.x - positive.x) * pulse, positive.y + (negative.y - positive.y) * pulse, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "#a9f8e5";
      ctx.font = "8px monospace";
      ctx.textAlign = "center";
      ctx.fillText(lane.label, (positive.x + negative.x) / 2, (positive.y + negative.y) / 2 - 12);
      ctx.textAlign = "left";
    });
  }

  function drawPlasmaBlock(block, index) {
    const selected = selectedBlock === index && blockMode;
    const positive = block.polarity > 0;
    const accent = positive ? "#63ead7" : "#f2a0d2";
    const size = 17;
    ctx.save();
    ctx.translate(block.x, block.y);
    ctx.rotate(Math.PI / 4);
    ctx.shadowColor = accent;
    ctx.shadowBlur = bridgeActive ? 19 : selected ? 17 : 10;
    ctx.fillStyle = positive ? "#103b43" : "#3c203b";
    ctx.strokeStyle = selected ? "#f5fff0" : accent;
    ctx.lineWidth = selected ? 2 : 1.5;
    ctx.fillRect(-size, -size, size * 2, size * 2);
    ctx.strokeRect(-size, -size, size * 2, size * 2);
    ctx.rotate(-Math.PI / 4);
    ctx.shadowBlur = 0;
    ctx.fillStyle = accent;
    ctx.font = "bold 20px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(positive ? "+" : "−", 0, 0);
    ctx.restore();

    ctx.fillStyle = accent;
    ctx.font = "7px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`${positive ? "POSITIVE" : "NEGATIVE"} S${block.sequence}`, block.x, block.y + 29);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  }

  function drawRelayLanes() {
    relayLanes.forEach((lane) => {
      ctx.save();
      ctx.strokeStyle = lane.bridgeActive ? "rgba(109, 255, 215, .82)" : "rgba(111, 164, 170, .38)";
      ctx.lineWidth = 4;
      ctx.setLineDash([18, 10]);
      ctx.beginPath();
      ctx.moveTo(48, lane.y);
      ctx.lineTo(lane.gapStart - 18, lane.y);
      ctx.moveTo(lane.gapEnd + 18, lane.y);
      ctx.lineTo(912, lane.y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = lane.bridgeActive ? "#79efca" : "#6b8991";
      ctx.fillRect(lane.gapStart - 28, lane.y - 22, 10, 44);
      ctx.fillRect(lane.gapEnd + 18, lane.y - 22, 10, 44);
      ctx.strokeStyle = lane.bridgeActive ? "#a8ffdc" : "#95b0b5";
      ctx.lineWidth = 1;
      ctx.strokeRect(lane.gapStart - 28, lane.y - 22, 10, 44);
      ctx.strokeRect(lane.gapEnd + 18, lane.y - 22, 10, 44);

      ctx.fillStyle = lane.bridgeActive ? "#a5ffd9" : "#829da3";
      ctx.font = "7px monospace";
      ctx.textAlign = "center";
      ctx.fillText(`${lane.label} ${lane.bridgeActive ? "LOCKED" : `PAIR ${lane.nextSequence} / ${lane.pairsRequired}`}`, 480, lane.y - 27);
      ctx.textAlign = "left";
      ctx.restore();
    });
  }

  function getSurgeState(zone) {
    const warningDuration = 1.8;
    const activeDuration = 1.4;
    const cycleDuration = 7.2;
    const cycleTime = (elapsed + zone.phase) % cycleDuration;
    if (cycleTime < warningDuration) return "warning";
    if (cycleTime < warningDuration + activeDuration) return "active";
    return "cooldown";
  }

  function drawElectricalSurges() {
    electricalSurges.forEach((zone) => {
      zone.state = getSurgeState(zone);
      if (zone.state === "cooldown") return;
      ctx.save();
      const pulse = .65 + Math.sin(elapsed * 10 + zone.phase) * .35;
      if (zone.state === "warning") {
        ctx.fillStyle = `rgba(255, 188, 91, ${.08 + pulse * .08})`;
        ctx.strokeStyle = `rgba(255, 196, 92, ${.65 + pulse * .35})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 7]);
      } else {
        ctx.fillStyle = `rgba(255, 86, 75, ${.18 + pulse * .16})`;
        ctx.strokeStyle = `rgba(255, 112, 92, ${.8 + pulse * .2})`;
        ctx.shadowColor = "#ff684f";
        ctx.shadowBlur = 18;
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 4]);
      }
      ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
      ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);
      ctx.setLineDash([]);
      ctx.shadowBlur = 0;
      ctx.fillStyle = zone.state === "warning" ? "#ffd18a" : "#ff9b82";
      ctx.font = "8px monospace";
      ctx.textAlign = "center";
      ctx.fillText(zone.state === "warning" ? "⚠ SURGE WARNING" : "⚡ VOLTAGE ACTIVE", zone.x + zone.w / 2, zone.y - 9);
      ctx.textAlign = "left";
      ctx.restore();
    });
  }

  function drawHazard(hazard) {
    const x = hazard.x;
    ctx.save();
    ctx.strokeStyle = "rgba(244, 136, 108, .22)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(hazard.min - 20, hazard.y); ctx.lineTo(hazard.max + 20, hazard.y); ctx.stroke();
    ctx.shadowColor = "#ff8c70";
    ctx.shadowBlur = 15;
    ctx.fillStyle = "#ff9276";
    ctx.beginPath(); ctx.arc(x, hazard.y, 7, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#ffe4ca";
    ctx.beginPath(); ctx.arc(x, hazard.y, 2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255, 151, 119, .55)";
    ctx.beginPath(); ctx.arc(x, hazard.y, 13 + Math.sin(elapsed * 6 + hazard.phase) * 2, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function drawPlayer() {
    if (player.invulnerable > 0 && Math.floor(elapsed * 14) % 2 === 0) return;
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.shadowColor = "#78eddb";
    ctx.shadowBlur = 17;
    ctx.fillStyle = "#d7fff1";
    ctx.beginPath(); ctx.arc(0, 0, player.radius, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#2ba99c";
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e5fff7";
    ctx.beginPath(); ctx.arc(2, -2, 2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(112, 235, 213, .6)";
    ctx.beginPath(); ctx.arc(0, 0, 17 + Math.sin(elapsed * 4) * 1.5, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function drawLabels() {
    ctx.fillStyle = "rgba(180, 214, 212, .55)";
    ctx.font = "9px monospace";
    ctx.fillText(`TRAINING ROOM // ${levels[levelIndex].name}`, 47, 54);
    ctx.textAlign = "right";
    ctx.fillText(`GRID STABILITY  ${Math.max(14, 100 - levelIndex * 12 - (3 - player.health) * 8)}%`, 913, 54);
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(117, 153, 160, .45)";
    ctx.font = "8px monospace";
    ctx.fillText("AUXILIARY POWER ROUTE  //  AUTHORIZED PERSONNEL ONLY", 48, 562);
  }

  function draw() {
    if (levelIndex === 1) drawLevelTwoBackground();
    else drawBackground();
    drawPlasma();
    drawRelayLanes();
    drawElectricalSurges();
    (levelIndex === 1 ? levelTwoMachinery : blockers).forEach(drawEquipment);
    drawGate();
    drawWorldAstrolabe();
    stations.forEach(drawStation);
    drawEnergyBridge();
    plasmaBlocks.forEach(drawPlasmaBlock);
    levelCells.forEach(drawCell);
    hazards.forEach(drawHazard);
    drawPlayer();
    drawVisualEffects();
    drawLabels();
  }

  function circleHitsRect(x, y, radius, rect) {
    const nearestX = Math.max(rect.x, Math.min(x, rect.x + rect.w));
    const nearestY = Math.max(rect.y, Math.min(y, rect.y + rect.h));
    const dx = x - nearestX;
    const dy = y - nearestY;
    return dx * dx + dy * dy < radius * radius;
  }

  function circleHitsCircle(firstX, firstY, firstRadius, secondX, secondY, secondRadius) {
    return Math.hypot(firstX - secondX, firstY - secondY) < firstRadius + secondRadius;
  }

  function getPlayerCollisionRects() {
    const equipmentRects = levelIndex === 1 ? [...levelTwoCollisionRects, ...relayLaneObstacles] : [...blockers, ...relayLaneObstacles];
    const openGapRects = equipmentRects.filter((rect) => {
      if (!relayLanes.length) return true;
      return !relayLanes.some((lane) => lane.bridgeActive
        && rect.y >= lane.y - 40
        && rect.y <= lane.y + 40
        && rect.x >= lane.gapStart - 40
        && rect.x <= lane.gapEnd + 40);
    });
    const surgeRects = electricalSurges
      .filter((zone) => getSurgeState(zone) === "active")
      .map((zone) => ({ x: zone.x, y: zone.y, w: zone.w, h: zone.h }));
    const stationRects = stations.map((station) => ({ x: station.x - 24, y: station.y - 24, w: 48, h: 48 }));
    const [astrolabeX, astrolabeY] = levels[levelIndex].astrolabe;
    const environmentRects = [
      ...stationRects,
      { x: astrolabeX - 28, y: astrolabeY - 28, w: 56, h: 56 },
      { x: 842, y: 266, w: 68, h: 68 }
    ];
    return [...openGapRects, ...surgeRects, ...environmentRects];
  }

  function getBridgePlatformRects() {
    return relayLanes
      .filter((lane) => lane.bridgeActive)
      .map((lane) => ({ x: lane.gapStart - 18, y: lane.y - 9, w: lane.gapEnd - lane.gapStart + 36, h: 18, bridgePlatform: true }));
  }

  function pointHitsPlasmaBlock(x, y, radius, ignoredIndex = -1) {
    return plasmaBlocks.some((block, index) => index !== ignoredIndex
      && circleHitsCircle(x, y, radius, block.x, block.y, 18));
  }

  function movePlasmaBlock(index, dx, dy) {
    const block = plasmaBlocks[index];
    if (!block || bridgeActive) return;
    const lane = relayLanes.find((item) => item.id === block.lane);
    if (lane?.bridgeActive) return;
    const radius = 22;
    const nextX = Math.max(48, Math.min(912, block.x + dx));
    const collisionRects = getPlayerCollisionRects();
    const hitsPlayerX = circleHitsCircle(nextX, block.y, radius, player.x, player.y, player.radius);
    if (!hitsPlayerX && !collisionRects.some((rect) => circleHitsRect(nextX, block.y, radius, rect))
      && !pointHitsPlasmaBlock(nextX, block.y, radius, index)) block.x = nextX;
    const nextY = Math.max(48, Math.min(552, block.y + dy));
    const hitsPlayerY = circleHitsCircle(block.x, nextY, radius, player.x, player.y, player.radius);
    if (!hitsPlayerY && !collisionRects.some((rect) => circleHitsRect(block.x, nextY, radius, rect))
      && !pointHitsPlasmaBlock(block.x, nextY, radius, index)) block.y = nextY;
    tryActivateBridge(false);
  }

  function movePlayer(dx, dy) {
    const collisionRects = getPlayerCollisionRects();
    const bridgePlatforms = getBridgePlatformRects();
    const nextX = Math.max(43, Math.min(917, player.x + dx));
    const hitsPlasmaX = pointHitsPlasmaBlock(nextX, player.y, player.radius);
    if (!collisionRects.some((rect) => circleHitsRect(nextX, player.y, player.radius, rect)) && !hitsPlasmaX) player.x = nextX;
    const nextY = Math.max(43, Math.min(557, player.y + dy));
    const hitsPlasmaY = pointHitsPlasmaBlock(player.x, nextY, player.radius);
    const blockedByPlasma = hitsPlasmaY && !bridgePlatforms.some((platform) => circleHitsRect(player.x, nextY, player.radius, platform));
    if (!collisionRects.some((rect) => circleHitsRect(player.x, nextY, player.radius, rect)) && !blockedByPlasma) player.y = nextY;
  }

  function tryActivateBridge(notifyWhenApart) {
    if (bridgeActive) return true;
    let newlyBridged = false;
    relayLanes.forEach((lane) => {
      if (lane.bridgeActive) return;
      const positive = plasmaBlocks.find((block) => block.lane === lane.id && block.polarity > 0 && block.sequence === lane.nextSequence);
      const negative = plasmaBlocks.find((block) => block.lane === lane.id && block.polarity < 0 && block.sequence === lane.nextSequence);
      const inGap = (block) => block.x >= lane.gapStart - 35 && block.x <= lane.gapEnd + 35;
      if (positive && negative && inGap(positive) && inGap(negative)
        && Math.abs(positive.y - lane.y) <= 42 && Math.abs(negative.y - lane.y) <= 42
        && Math.hypot(positive.x - negative.x, positive.y - negative.y) <= 56) {
        lane.pairsComplete++;
        lane.nextSequence++;
        newlyBridged = true;
        score += 150;
        playSound("connect");
        spawnVisualBurst((positive.x + negative.x) / 2, (positive.y + negative.y) / 2, "#8dffe1", 20);
        showToast(`${lane.label} SEQUENCE ${lane.pairsComplete} PAIRED // +100`);
        if (lane.pairsComplete >= lane.pairsRequired) lane.bridgeActive = true;
      }
    });

    bridgeActive = relayLanes.every((lane) => lane.bridgeActive);
    if (bridgeActive) {
      selectedBlock = -1;
      draggingBlock = -1;
      blockMode = false;
      score += 200;
      updateHud();
      showToast("TWO RELAY LANES LOCKED // BOTH BRIDGES STABLE +200");
      checkLevelVictory();
      return true;
    }
    if (newlyBridged) updateHud();
    if (notifyWhenApart) showToast("PAIR + / − BLOCKS INSIDE BOTH RELAY GAPS");
    return false;
  }

  function toggleBlockMode() {
    if (state !== "running") return;
    if (blockMode) {
      blockMode = false;
      selectedBlock = -1;
      showToast("OPERATIVE MOVEMENT // ACTIVE");
    } else if (bridgeActive) {
      showToast("ENERGY BRIDGE // STABLE");
    } else {
      blockMode = true;
      selectedBlock = selectedBlock < 0 ? 0 : selectedBlock;
      showToast("BLOCK SELECTED // MOVE WITH WASD OR ARROWS");
    }
  }

  function canvasPoint(event) {
    const bounds = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - bounds.left) * width / bounds.width,
      y: (event.clientY - bounds.top) * height / bounds.height
    };
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (state !== "running" || bridgeActive || astrolabeOpen || event.button !== 0) return;
    const point = canvasPoint(event);
    const blockIndex = plasmaBlocks.findIndex((block) => Math.hypot(point.x - block.x, point.y - block.y) < 27);
    if (blockIndex < 0) {
      blockMode = false;
      selectedBlock = -1;
      return;
    }
    selectedBlock = blockIndex;
    blockMode = true;
    draggingBlock = blockIndex;
    canvas.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  canvas.addEventListener("pointermove", (event) => {
    if (draggingBlock < 0) {
      if (state === "running" && !bridgeActive && !astrolabeOpen) {
        const point = canvasPoint(event);
        canvas.style.cursor = plasmaBlocks.some((block) => Math.hypot(point.x - block.x, point.y - block.y) < 27) ? "grab" : "default";
      }
      return;
    }
    const point = canvasPoint(event);
    const block = plasmaBlocks[draggingBlock];
    movePlasmaBlock(draggingBlock, point.x - block.x, point.y - block.y);
    event.preventDefault();
  });
  window.addEventListener("pointerup", () => { draggingBlock = -1; });
  window.addEventListener("pointercancel", () => { draggingBlock = -1; });

  function nearbyStation() {
    let closest = null;
    let closestDistance = 52;
    stations.forEach((station) => {
      if (station.activated) return;
      const distance = Math.hypot(player.x - station.x, player.y - station.y);
      if (distance < closestDistance) {
        closest = station;
        closestDistance = distance;
      }
    });
    return closest;
  }

  function isNearAstrolabe() {
    const [x, y] = levels[levelIndex].astrolabe;
    return Math.hypot(player.x - x, player.y - y) < 58;
  }

  function updateInteractionPrompt() {
    if (state !== "running") {
      interactPrompt.hidden = true;
      return;
    }
    if (isNearAstrolabe()) {
      interactPrompt.hidden = false;
      interactLabel.textContent = "OPEN ASTROLABE CONSOLE";
      return;
    }
    const station = nearbyStation();
    interactPrompt.hidden = !station;
    if (station) interactLabel.textContent = `SYNC CONTROL STATION 0${station.index + 1}`;
  }

  function interactWithStation() {
    if (state !== "running") return;
    if (isNearAstrolabe()) {
      openAstrolabe();
      return;
    }
    const station = nearbyStation();
    if (!station) return;
    station.activated = true;
    score += 150;
    updateHud();
    showToast(`CONTROL STATION 0${station.index + 1} // SYNCED +150`);
    updateInteractionPrompt();
  }

  function updateRingReadouts() {
    const activeAngles = ringAngles[selectedMechanism];
    const targets = levels[levelIndex].starTargets[selectedMechanism];
    const modelSize = astrolabeModel.clientWidth;
    const targetProgressCount = alignedMechanismCount();
    let totalSignal = 0;
    let aligned = 0;
    const starPoints = [];
    activeAngles.forEach((angle, index) => {
      const displayedAngle = `${String(angle).padStart(3, "0")}°`;
      const targetAngle = targets[index];
      const difference = angleDistance(angle, targetAngle);
      const signal = Math.round((1 - difference / 180) * 100);
      const isAligned = difference <= alignmentTolerance;
      totalSignal += signal;
      aligned += Number(isAligned);

      document.querySelector(`[data-angle-value="${index}"]`).textContent = displayedAngle;
      document.querySelector(`[data-target-angle="${index}"]`).textContent = `${String(targetAngle).padStart(3, "0")}°`;
      document.querySelector(`[data-star-name="${index}"]`).textContent = mechanisms[selectedMechanism].stars[index];
      document.querySelector(`[data-alignment-bar="${index}"]`).style.width = `${signal}%`;
      const ring = astrolabeModel.querySelector(`[data-ring="${index}"]`);
      const readout = document.querySelector(`[data-ring-select="${index}"]`);
      const star = astrolabeModel.querySelector(`[data-star="${index}"]`);
      star.setAttribute("aria-label", `${mechanisms[selectedMechanism].stars[index]} target bearing`);
      ring.style.setProperty("--ring-angle", `${angle}deg`);
      ring.setAttribute("aria-valuenow", String(angle));
      ring.classList.toggle("aligned", isAligned);
      readout.classList.toggle("aligned", isAligned);
      star.classList.toggle("aligned", isAligned);

      if (modelSize > 0) {
        const radius = modelSize * ringSizes[index] / 2;
        const radians = targetAngle * Math.PI / 180;
        const x = modelSize / 2 + Math.cos(radians) * radius;
        const y = modelSize / 2 + Math.sin(radians) * radius * Math.cos(ringTilts[index] * Math.PI / 180);
        star.style.left = `${x}px`;
        star.style.top = `${y}px`;
        starPoints.push(`${x / modelSize * 100},${y / modelSize * 100}`);
      }
    });
    if (starPoints.length === activeAngles.length) starTriangle.setAttribute("points", starPoints.join(" "));
    alignmentCount.textContent = `${aligned} / 3`;
    alignmentStatus.textContent = aligned === activeAngles.length
      ? `${mechanisms[selectedMechanism].name} LOCKED`
      : `${mechanisms[selectedMechanism].name} // SIGNAL ${Math.round(totalSignal / activeAngles.length)}%`;
    alignmentSummary.classList.toggle("locked", aligned === activeAngles.length);
    triangulationOverlay.classList.toggle("triangulated", aligned === activeAngles.length);
    targetProgress.textContent = `TARGETS ${targetProgressCount} / ${mechanisms.length}`;
    targetProgress.classList.toggle("complete", targetProgressCount === mechanisms.length);
    mechanisms.forEach((mechanism, mechanismIndex) => {
      const count = alignedRingCount(mechanismIndex);
      const tab = document.querySelector(`[data-mechanism-select="${mechanismIndex}"]`);
      document.getElementById(`mechanism-progress-${mechanismIndex}`).textContent = `${count} / 3`;
      tab.classList.toggle("aligned", count === ringAngles[mechanismIndex].length);
      tab.classList.toggle("selected", mechanismIndex === selectedMechanism);
      tab.setAttribute("aria-pressed", String(mechanismIndex === selectedMechanism));
    });
  }

  function selectRing(index) {
    selectedRing = (index + ringAngles[selectedMechanism].length) % ringAngles[selectedMechanism].length;
    astrolabeModel.querySelectorAll(".altitude-ring").forEach((ring, ringIndex) => {
      ring.classList.toggle("selected", ringIndex === selectedRing);
    });
    document.querySelectorAll(".ring-readout").forEach((readout, ringIndex) => {
      readout.classList.toggle("selected", ringIndex === selectedRing);
    });
  }

  function selectMechanism(index) {
    selectedMechanism = (index + mechanisms.length) % mechanisms.length;
    astrolabeModel.classList.toggle("mechanism-secondary", selectedMechanism === 1);
    draggingRing = null;
    updateRingReadouts();
    selectRing(selectedRing);
  }

  function rotateRing(index, amount) {
    playSound("rotate");
    const targetAngle = levels[levelIndex].starTargets[selectedMechanism][index];
    const activeAngles = ringAngles[selectedMechanism];
    const previousDifference = angleDistance(activeAngles[index], targetAngle);
    activeAngles[index] = (activeAngles[index] + Math.round(amount) % 360 + 360) % 360;
    updateRingReadouts();
    const currentDifference = angleDistance(activeAngles[index], targetAngle);
    const improved = currentDifference < previousDifference;
    const mechanismAligned = alignedRingCount(selectedMechanism) === activeAngles.length;
    document.querySelectorAll(".ring-readout").forEach((readout, ringIndex) => {
      readout.classList.toggle("improving", ringIndex === index && improved && !mechanismAligned);
    });
    alignmentSummary.classList.toggle("improving", improved && !mechanismAligned);
    alignmentSummary.classList.toggle("drifting", !improved && currentDifference > previousDifference);
    if (!mechanismAligned) {
      alignmentStatus.textContent = improved
        ? `SIGNAL GAIN // ${mechanisms[selectedMechanism].stars[index]} CLOSER`
        : `SIGNAL DRIFT // ${mechanisms[selectedMechanism].stars[index]}`;
    } else if (!alignmentRewarded[selectedMechanism]) {
      alignmentRewarded[selectedMechanism] = true;
      score += 250;
      showToast(`${mechanisms[selectedMechanism].name} TRIANGULATED // +250`);
    }
    updateHud();
    checkLevelVictory();
  }

  function checkLevelVictory() {
    if (levelVictoryRecorded || !ringsAligned() || dawnSeconds <= 0 || !["running", "astrolabe"].includes(state)) return;
    levelVictoryRecorded = true;
    currentLevelRating = calculateLevelRating();
    levelStarRatings[levelIndex] = currentLevelRating.stars;
    score += 500 + currentLevelRating.timePoints + currentLevelRating.surgePoints;
    updateHud();
    if (levelIndex === 1) {
      showScreen("level-two-victory");
    } else if (levelIndex === levels.length - 1) {
      showScreen("complete");
    } else {
      showScreen("victory");
    }
  }

  function openAstrolabe() {
    if (state !== "running") return;
    astrolabeOpen = true;
    state = "astrolabe";
    interactPrompt.hidden = true;
    astrolabePanel.hidden = false;
    updateRingReadouts();
    selectRing(selectedRing);
  }

  function closeAstrolabe() {
    if (!astrolabeOpen) return;
    astrolabeOpen = false;
    astrolabePanel.hidden = true;
    state = "running";
    keys.clear();
    updateInteractionPrompt();
  }

  function updateElectricalSurges() {
    let warningCount = 0;
    let activeCount = 0;
    electricalSurges.forEach((zone) => {
      const stateBefore = zone.state;
      zone.state = getSurgeState(zone);
      if (zone.state === "warning") warningCount++;
      if (zone.state === "active") activeCount++;
      if (zone.state === "warning" && stateBefore !== "warning" && state === "running") {
        playSound("surge-warning");
        showToast("SURGE WARNING // CLEAR THE ACTIVE ZONE");
      }
      if (zone.state === "active" && stateBefore !== "active" && state === "running") {
        playSound("surge-active");
        spawnVisualBurst(zone.x + zone.w / 2, zone.y + zone.h / 2, "#ff9b82", 12);
      }
      if (state !== "running" || zone.state !== "active" || player.invulnerable > 0) return;
      const nearestX = Math.max(zone.x, Math.min(player.x, zone.x + zone.w));
      const nearestY = Math.max(zone.y, Math.min(player.y, zone.y + zone.h));
      if (Math.hypot(player.x - nearestX, player.y - nearestY) < player.radius) {
        const hitX = player.x;
        const hitY = player.y;
        surgeHits++;
        player.health--;
        player.invulnerable = 1.5;
        player.x = 94;
        player.y = 300;
        score = Math.max(0, score - 75);
        spawnVisualBurst(hitX, hitY, "#ff6d61", 26);
        playSound("plasma");
        updateHud();
        showToast("VOLTAGE SURGE // SUIT DAMAGE -75");
        if (player.health <= 0) showScreen("gameover");
      }
    });
    surgeReadout.classList.toggle("warning", warningCount > 0);
    surgeReadout.classList.toggle("active", activeCount > 0);
    surgeStatus.textContent = activeCount > 0
      ? `VOLTAGE ACTIVE // ${activeCount}`
      : warningCount > 0
        ? `SURGE WARNING // ${warningCount}`
        : "NOMINAL";
  }

  function update(delta) {
    elapsed += delta;
    updateVisualEffects(delta);
    updateElectricalSurges();
    if (state === "running" || state === "astrolabe") {
      dawnSeconds = Math.max(0, dawnSeconds - delta);
      updateDawnDisplay();
      if (dawnSeconds <= 0) {
        showScreen("dawn");
        return;
      }
    }
    if (toastTimer > 0) {
      toastTimer -= delta;
      if (toastTimer <= 0) toast.classList.remove("visible");
    }
    if (state !== "running") {
      updateInteractionPrompt();
      return;
    }

    let horizontal = Number(keys.has("ArrowRight") || keys.has("d")) - Number(keys.has("ArrowLeft") || keys.has("a"));
    let vertical = Number(keys.has("ArrowDown") || keys.has("s")) - Number(keys.has("ArrowUp") || keys.has("w"));
    if (horizontal && vertical) {
      horizontal *= Math.SQRT1_2;
      vertical *= Math.SQRT1_2;
    }
    if (blockMode && selectedBlock >= 0 && !bridgeActive) {
      movePlasmaBlock(selectedBlock, horizontal * player.speed * delta, vertical * player.speed * delta);
    } else {
      movePlayer(horizontal * player.speed * delta, vertical * player.speed * delta);
    }

    hazards.forEach((hazard) => {
      hazard.x += hazard.speed * delta;
      if (hazard.x < hazard.min || hazard.x > hazard.max) {
        hazard.x = Math.max(hazard.min, Math.min(hazard.max, hazard.x));
        hazard.speed *= -1;
      }
      if (player.invulnerable <= 0 && Math.hypot(player.x - hazard.x, player.y - hazard.y) < player.radius + 9) {
        spawnVisualBurst(player.x, player.y, "#ff967d", 20);
        playSound("plasma");
        player.health--;
        player.invulnerable = 1.25;
        player.x = 94;
        player.y = 300;
        score = Math.max(0, score - 50);
        updateHud();
        showToast("ARC DISCHARGE // -50");
        if (player.health <= 0) showScreen("gameover");
      }
    });
    player.invulnerable = Math.max(0, player.invulnerable - delta);

    levelCells.forEach((cell) => {
      if (!cell.collected && Math.hypot(player.x - cell.x, player.y - cell.y) < 24) {
        cell.collected = true;
        collected++;
        score += 100;
        updateHud();
        showToast(`CHARGE CELL ${collected} / 3 // +100`);
      }
    });

    if (collected === 3 && stations.every((station) => station.activated) && ringsAligned() && bridgeActive && Math.hypot(player.x - 876, player.y - 300) < 39) {
      checkLevelVictory();
    }
    updateInteractionPrompt();
  }

  function frame(time) {
    const delta = Math.min((time - previousTime) / 1000 || 0, .04);
    previousTime = time;
    update(delta);
    draw();
    requestAnimationFrame(frame);
  }

  document.addEventListener("pointerdown", initializeAudio, { once: true });
  document.addEventListener("keydown", initializeAudio, { once: true });
  document.addEventListener("click", (event) => {
    if (event.target.closest("button")) playSound("button");
  }, true);
  startButton.addEventListener("click", () => startRun(0));
  endRestartButton.addEventListener("click", () => startRun(0));
  document.getElementById("victory-restart-button").addEventListener("click", retryCurrentLevel);
  retryLevelButton.addEventListener("click", retryCurrentLevel);
  document.getElementById("continue-button").addEventListener("click", continueLevel);
  document.getElementById("level-menu-button").addEventListener("click", () => showScreen("levels"));
  document.getElementById("instructions-menu-button").addEventListener("click", () => showScreen("instructions"));
  document.getElementById("exit-menu-button").addEventListener("click", () => showScreen("exit"));
  document.getElementById("return-menu-button").addEventListener("click", () => showScreen("menu"));
  document.querySelectorAll("[data-level]").forEach((button) => {
    button.addEventListener("click", () => startRun(Number(button.dataset.level)));
  });
  document.querySelectorAll("[data-back]").forEach((button) => {
    button.addEventListener("click", () => showScreen("menu"));
  });
  document.getElementById("astrolabe-close").addEventListener("click", closeAstrolabe);
  document.querySelectorAll("[data-ring-select]").forEach((button) => {
    button.addEventListener("click", () => selectRing(Number(button.dataset.ringSelect)));
  });
  document.querySelectorAll("[data-mechanism-select]").forEach((button) => {
    button.addEventListener("click", () => selectMechanism(Number(button.dataset.mechanismSelect)));
  });
  astrolabeModel.addEventListener("pointerdown", (event) => {
    const ring = event.target.closest(".altitude-ring");
    if (!ring || !astrolabeOpen) return;
    draggingRing = Number(ring.dataset.ring);
    selectRing(draggingRing);
    const bounds = astrolabeModel.getBoundingClientRect();
    lastPointerAngle = Math.atan2(event.clientY - (bounds.top + bounds.height / 2), event.clientX - (bounds.left + bounds.width / 2)) * 180 / Math.PI;
    ring.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  astrolabeModel.addEventListener("pointermove", (event) => {
    if (draggingRing === null) return;
    const bounds = astrolabeModel.getBoundingClientRect();
    const angle = Math.atan2(event.clientY - (bounds.top + bounds.height / 2), event.clientX - (bounds.left + bounds.width / 2)) * 180 / Math.PI;
    let difference = angle - lastPointerAngle;
    if (difference > 180) difference -= 360;
    if (difference < -180) difference += 360;
    rotateRing(draggingRing, difference);
    lastPointerAngle = angle;
  });
  window.addEventListener("pointerup", () => { draggingRing = null; });
  window.addEventListener("pointercancel", () => { draggingRing = null; });
  window.addEventListener("resize", () => {
    resizeCanvas();
    updateRingReadouts();
  });
  window.addEventListener("keydown", (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(key)) event.preventDefault();
    if (astrolabeOpen) {
      if (key === "r") {
        startRun(0);
      } else if (key === "Escape") {
        closeAstrolabe();
      } else if (key === "ArrowLeft" || key === "a") {
        rotateRing(selectedRing, -2);
      } else if (key === "ArrowRight" || key === "d") {
        rotateRing(selectedRing, 2);
      } else if (key === "ArrowUp" || key === "w") {
        rotateRing(selectedRing, 10);
      } else if (key === "ArrowDown" || key === "s") {
        rotateRing(selectedRing, -10);
      } else if (key === "q" || key === "e") {
        selectRing(selectedRing + (key === "q" ? -1 : 1));
      } else if (key === "1" || key === "2" || key === "3") {
        selectRing(Number(key) - 1);
      } else if (key === "z" || key === "x") {
        selectMechanism(selectedMechanism + (key === "z" ? -1 : 1));
      }
      return;
    }
    if (key === "b" && !event.repeat) {
      toggleBlockMode();
      return;
    }
    if (key === "Tab" && state === "running" && blockMode && !bridgeActive) {
      event.preventDefault();
      selectedBlock = (selectedBlock + 1) % plasmaBlocks.length;
      return;
    }
    if (key === "e" && !event.repeat) {
      if (state === "running") {
        if (blockMode) tryActivateBridge(true);
        else interactWithStation();
      }
      return;
    }
    if (key === "r") {
      if (["running", "paused", "gameover", "dawn", "victory", "level-two-victory", "complete"].includes(state)) startRun(0);
      return;
    }
    if (key === "Escape") {
      if (state === "running") {
        state = "paused";
        pauseIndicator.hidden = false;
      } else if (state === "paused") {
        state = "running";
        pauseIndicator.hidden = true;
      }
      return;
    }
    keys.add(key);
  });
  window.addEventListener("keyup", (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keys.delete(key);
  });
  window.addEventListener("blur", () => keys.clear());

  resizeCanvas();
  setupLevel();
  showScreen("menu");
  updateRingReadouts();
  selectRing(0);
  requestAnimationFrame(frame);
})();
