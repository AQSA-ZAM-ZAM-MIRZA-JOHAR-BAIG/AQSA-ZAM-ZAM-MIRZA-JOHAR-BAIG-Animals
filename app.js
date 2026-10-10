// ========================================================
// ANIMAL WORLD - Interactive Logic for Kids
// By Aqsa Zam Zam Mirza Johar Baig (Aqsa Mirza)
// ========================================================

const ANIMALS_DATA = [
  { id: "lion", name: "Mighty Lion", emoji: "🦁", category: "jungle", baby: "Cub", food: "Carnivore (Meat)", home: "Sunny African Savannah", soundPhonetic: "ROAAAR!", speech: "Roar! I am a proud lion! King of the jungle!", soundFreq: 120, badge: "King of the Jungle", fact: "A lion's roar can be heard 5 miles away! Lion families live in warm groups called prides." },
  { id: "elephant", name: "African Elephant", emoji: "🐘", category: "jungle", baby: "Calf", food: "Herbivore (Grasses & Fruit)", home: "Tropical Grasslands", soundPhonetic: "PAWOOO!", speech: "Pawoo! I am an elephant, the biggest land animal!", soundFreq: 220, badge: "Gentle Giant", fact: "Elephants have over 40,000 muscles in their long trunks and can give big hugs!" },
  { id: "giraffe", name: "Spotted Giraffe", emoji: "🦒", category: "jungle", baby: "Calf", food: "Herbivore (Acacia leaves)", home: "Savannah Woodlands", soundPhonetic: "HUMMM!", speech: "Hello down there! I am a tall giraffe with a purple tongue!", soundFreq: 180, badge: "Sky Reacher", fact: "Giraffes are the tallest animals on Earth! Their tongues are over 45 cm long!" },
  { id: "monkey", name: "Playful Monkey", emoji: "🐵", category: "jungle", baby: "Infant", food: "Omnivore (Bananas & Berries)", home: "Rainforest Canopies", soundPhonetic: "OO-OO AH-AH!", speech: "Ooh ooh aah aah! I love swinging through tall trees!", soundFreq: 500, badge: "Tree Acrobat", fact: "Monkeys have clever tails that grip branches just like an extra hand!" },
  { id: "tiger", name: "Bengal Tiger", emoji: "🐯", category: "jungle", baby: "Cub", food: "Carnivore (Meat)", home: "Tropical Jungles", soundPhonetic: "GRRR-ROAR!", speech: "Grrr! I am a majestic tiger with beautiful orange stripes!", soundFreq: 140, badge: "Striped Hunter", fact: "Every single tiger has a unique pattern of stripes — no two are the same!" },
  { id: "panda", name: "Giant Panda", emoji: "🐼", category: "jungle", baby: "Cub", food: "Herbivore (Bamboo)", home: "Bamboo Forests", soundPhonetic: "CRUNCH-SQUEAK!", speech: "Crunch crunch! I am a cuddly panda eating sweet bamboo!", soundFreq: 280, badge: "Bamboo Lover", fact: "Giant pandas spend up to 12 hours a day happily munching on bamboo!" },
  { id: "dolphin", name: "Bottlenose Dolphin", emoji: "🐬", category: "ocean", baby: "Calf", food: "Carnivore (Fish)", home: "Warm Turquoise Oceans", soundPhonetic: "CLICK-WHISTLE!", speech: "Click whistle! I love leaping over sparkling ocean waves!", soundFreq: 750, badge: "Ocean Acrobat", fact: "Dolphins call each other by unique signature whistles, just like human names!" },
  { id: "whale", name: "Blue Whale", emoji: "🐋", category: "ocean", baby: "Calf", food: "Carnivore (Krill)", home: "Deep Oceans", soundPhonetic: "WOOO-SONG!", speech: "Woooosh! I am the biggest creature on planet Earth!", soundFreq: 80, badge: "Ocean Titan", fact: "A blue whale is longer than three big school buses parked in a line!" },
  { id: "octopus", name: "Clever Octopus", emoji: "🐙", category: "ocean", baby: "Hatchling", food: "Carnivore (Crabs)", home: "Coral Reefs", soundPhonetic: "SWISH-SWISH!", speech: "Swish swish! I have eight arms and three beating hearts!", soundFreq: 330, badge: "Camouflage Master", fact: "An octopus has 8 arms, 3 hearts, blue blood, and can change color in 1 second!" },
  { id: "turtle", name: "Green Sea Turtle", emoji: "🐢", category: "ocean", baby: "Hatchling", food: "Omnivore (Seagrass)", home: "Tropical Seas", soundPhonetic: "PADDLE-SPLASH!", speech: "Splash! I carry my smooth green shell on long ocean trips!", soundFreq: 200, badge: "Ancient Mariner", fact: "Sea turtles have swam in Earth's oceans since the time of the dinosaurs!" },
  { id: "clownfish", name: "Striped Clownfish", emoji: "🐠", category: "ocean", baby: "Fry", food: "Omnivore (Plankton)", home: "Coral Reefs", soundPhonetic: "BLUB-BLUB!", speech: "Blub blub! Look at my bright orange and white stripes!", soundFreq: 600, badge: "Reef Explorer", fact: "Clownfish live safely inside stinging sea anemones with a special coat!" },
  { id: "crab", name: "Speedy Beach Crab", emoji: "🦀", category: "ocean", baby: "Zoea", food: "Omnivore (Sea plants)", home: "Sandy Beaches", soundPhonetic: "CLICK-CLACK!", speech: "Click clack! Watch me scuttle sideways across the warm sand!", soundFreq: 420, badge: "Sideways Walker", fact: "Crabs walk sideways because their knees bend outward! They have pincers." },
  { id: "cow", name: "Gentle Dairy Cow", emoji: "🐮", category: "farm", baby: "Calf", food: "Herbivore (Fresh Grass)", home: "Green Meadows & Barns", soundPhonetic: "MOOOOO!", speech: "Moo moo! I give fresh milk and love grazing in the sunshine!", soundFreq: 150, badge: "Milk Producer", fact: "Cows have best friends and get sad if they are apart! They see all around." },
  { id: "horse", name: "Galloping Horse", emoji: "🐴", category: "farm", baby: "Foal", food: "Herbivore (Oats & Apples)", home: "Pastures & Stables", soundPhonetic: "NEIGHHH!", speech: "Neigh! Clip clop clip clop! I can run like the wind!", soundFreq: 350, badge: "Speed Runner", fact: "Horses can sleep standing up! They can gallop very fast across fields." },
  { id: "sheep", name: "Fluffy Woolly Sheep", emoji: "🐑", category: "farm", baby: "Lamb", food: "Herbivore (Clover & Grass)", home: "Rolling Grassy Hills", soundPhonetic: "BAAAA!", speech: "Baaa! My wool is as soft and fluffy as a warm blanket!", soundFreq: 260, badge: "Woolly Pal", fact: "Sheep have wonderful memories and recognize more than 50 different faces!" },
  { id: "pig", name: "Cheerful Piglet", emoji: "🐷", category: "farm", baby: "Piglet", food: "Omnivore (Veggies & Grains)", home: "Cozy Farm Pens", soundPhonetic: "OINK-OINK!", speech: "Oink oink! I love taking cooling mud baths in the sunshine!", soundFreq: 310, badge: "Mud Splasher", fact: "Pigs are among the smartest animals! Mud protects their skin from sun." },
  { id: "dog", name: "Playful Farm Dog", emoji: "🐶", category: "farm", baby: "Puppy", food: "Omnivore (Pet food)", home: "Warm Cozy Homes", soundPhonetic: "WOOF-WOOF!", speech: "Woof woof! Wag wag wag! I love playing fetch with you!", soundFreq: 450, badge: "Human's Best Friend", fact: "A dog's sense of smell is over 10,000 times stronger than humans!" },
  { id: "rabbit", name: "Bouncing Bunny", emoji: "🐰", category: "farm", baby: "Kit / Bunny", food: "Herbivore (Carrots & Greens)", home: "Burrows & Meadows", soundPhonetic: "THUMP-THUMP!", speech: "Hop hop! Look at my long twitchy ears and little tail!", soundFreq: 520, badge: "Hop Champion", fact: "When bunnies are happy, they do an acrobatic twisting leap called a 'Binky'!" },
  { id: "penguin", name: "Emperor Penguin", emoji: "🐧", category: "arctic", baby: "Chick", food: "Carnivore (Fish & Krill)", home: "Antarctic Sea Ice", soundPhonetic: "HONK-SQUAWK!", speech: "Squawk! I waddle on ice and zoom like an arrow underwater!", soundFreq: 480, badge: "Ice Slider", fact: "Penguins slide on their bellies across ice like sleds and swim up to 15 mph!" },
  { id: "polar-bear", name: "Snowy Polar Bear", emoji: "🐻‍❄️", category: "arctic", baby: "Cub", food: "Carnivore (Marine diet)", home: "Arctic Sea Ice", soundPhonetic: "GROWL-HUFF!", speech: "Huff huff! My warm coat keeps me cozy in freezing blizzards!", soundFreq: 110, badge: "Arctic Monarch", fact: "A polar bear's fur is translucent and hollow, and their skin is jet black!" },
  { id: "seal", name: "Playful Harp Seal", emoji: "🦭", category: "arctic", baby: "Pup", food: "Carnivore (Fish)", home: "Ice Floes & Glacial Bays", soundPhonetic: "BARK-CHIRP!", speech: "Arf arf! I love diving deep into crystal-clear cold ocean waters!", soundFreq: 380, badge: "Ice Pup", fact: "Baby seal pups have pure snow-white fur to hide safely on the ice!" },
  { id: "parrot", name: "Rainbow Macaw Parrot", emoji: "🦜", category: "sky", baby: "Chick", food: "Herbivore (Fruits & Seeds)", home: "Rainforest Canopies", soundPhonetic: "SQUAWK-HELLO!", speech: "Squawk! Hello there! Look at my red, blue, and yellow feathers!", soundFreq: 650, badge: "Talking Bird", fact: "Parrots can mimic human words! Some colorful macaws live over 60 years." },
  { id: "owl", name: "Wise Barn Owl", emoji: "🦉", category: "sky", baby: "Owlet", food: "Carnivore (Tiny mice)", home: "Hollow Trees & Barns", soundPhonetic: "HOOO-HOOO!", speech: "Hooo hooo! I fly silently through starry night skies!", soundFreq: 240, badge: "Night Guardian", fact: "Owls can rotate their heads up to 270 degrees and fly totally silently!" },
  { id: "butterfly", name: "Monarch Butterfly", emoji: "🦋", category: "sky", baby: "Caterpillar", food: "Herbivore (Flower Nectar)", home: "Sunlit Flower Meadows", soundPhonetic: "FLUTTER-FLUTTER!", speech: "Flutter flutter! I used to be a caterpillar, and now I have wings!", soundFreq: 700, badge: "Wing Dancer", fact: "Butterflies taste flower nectar using tiny sensors on their feet!" }
];

const QUIZ_LIST = [
  {
    emoji: "🦒",
    question: "Which animal has the longest neck in the whole world?",
    options: ["🦒 Giraffe", "🐘 Elephant", "🦁 Lion", "🐵 Monkey"],
    correct: 0,
    hint: "It can nibble fresh green leaves right off the tops of tall acacia trees!"
  },
  {
    emoji: "🦁",
    question: "Who is known as the proud 'King of the Jungle'?",
    options: ["🐼 Panda", "🦁 Lion", "🐰 Rabbit", "🐧 Penguin"],
    correct: 1,
    hint: "It has a big golden fluffy mane and gives a mighty roar!"
  },
  {
    emoji: "🐧",
    question: "Which cute bird wears a tuxedo and loves sliding on icy snow?",
    options: ["🦜 Parrot", "🦉 Owl", "🐧 Penguin", "🦋 Butterfly"],
    correct: 2,
    hint: "It waddles on cold ice and swims as fast as an arrow underwater!"
  },
  {
    emoji: "🐮",
    question: "Which friendly farm friend gives us yummy milk and says 'Moooo'?",
    options: ["🐴 Horse", "🐮 Cow", "🐶 Dog", "🐷 Pig"],
    correct: 1,
    hint: "It loves chewing sweet green grass in peaceful meadows!"
  },
  {
    emoji: "🐬",
    question: "Which playful sea creature leaps high out of ocean waves?",
    options: ["🐬 Dolphin", "🦒 Giraffe", "🦁 Lion", "🐘 Elephant"],
    correct: 0,
    hint: "It clicks, whistles, and loves doing flips in turquoise water!"
  }
];

// Audio Context & Voice Engine
let audioContext = null;

function playTone(freq = 440, type = 'triangle', duration = 0.3) {
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.4, audioContext.currentTime + duration);

    gain.gain.setValueAtTime(0.25, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start();
    osc.stop(audioContext.currentTime + duration);
  } catch (err) {
    console.log('Audio tone error:', err);
  }
}

function playWinChime() {
  playTone(523.25, 'triangle', 0.18);
  setTimeout(() => playTone(659.25, 'triangle', 0.18), 120);
  setTimeout(() => playTone(783.99, 'triangle', 0.35), 240);
}

function playWrongTone() {
  playTone(280, 'sawtooth', 0.2);
  setTimeout(() => playTone(200, 'sawtooth', 0.25), 140);
}

function speakVoice(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.95;
    utter.pitch = 1.15;
    window.speechSynthesis.speak(utter);
  }
}

// ========================================================
// CATEGORY FILTERING (PRE-RENDERED CARDS)
// ========================================================
function setupFilters() {
  const tabs = document.querySelectorAll('.tab-btn');
  const cards = document.querySelectorAll('.animal-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const filter = tab.getAttribute('data-filter');
      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });

      playTone(480, 'sine', 0.15);
    });
  });
}

// ========================================================
// ANIMAL MODAL
// ========================================================
let currentModalAnimal = null;

function openAnimalModal(animal) {
  currentModalAnimal = animal;
  const overlay = document.getElementById('modal-overlay');
  const emojiEl = document.getElementById('modal-emoji');
  const nameEl = document.getElementById('modal-animal-name');
  const badgesEl = document.getElementById('modal-badges');
  const factEl = document.getElementById('modal-fact');
  const infoEl = document.getElementById('modal-info');
  const soundBtn = document.getElementById('modal-sound-btn');

  emojiEl.textContent = animal.emoji;
  nameEl.textContent = animal.name;
  badgesEl.innerHTML = `
    <span class="modal-badge">⭐ ${animal.badge}</span>
    <span class="modal-badge">📍 ${animal.home}</span>
  `;
  factEl.textContent = animal.fact;
  infoEl.innerHTML = `
    <div class="modal-info-item">
      <strong>BABY NAME</strong>
      ${animal.baby}
    </div>
    <div class="modal-info-item">
      <strong>FAVORITE FOOD</strong>
      ${animal.food}
    </div>
    <div class="modal-info-item">
      <strong>ANIMAL SOUND</strong>
      ${animal.soundPhonetic}
    </div>
    <div class="modal-info-item">
      <strong>HOME HABITAT</strong>
      ${animal.home}
    </div>
  `;
  soundBtn.textContent = `🔊 Hear ${animal.name} Speak!`;

  overlay.style.display = 'flex';
  playTone(animal.soundFreq || 350, 'triangle', 0.3);
  speakVoice(animal.speech);
}

function closeAnimalModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.style.display = 'none';
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function setupModal() {
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');
  const soundBtn = document.getElementById('modal-sound-btn');

  closeBtn.addEventListener('click', closeAnimalModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeAnimalModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.style.display === 'flex') {
      closeAnimalModal();
    }
  });

  soundBtn.addEventListener('click', () => {
    if (currentModalAnimal) {
      playTone(currentModalAnimal.soundFreq || 400, 'triangle', 0.4);
      speakVoice(currentModalAnimal.speech);
    }
  });

  // Attach card & button clicks
  document.querySelectorAll('.animal-card').forEach(card => {
    const animalId = card.getAttribute('data-id');
    const animal = ANIMALS_DATA.find(a => a.id === animalId);
    if (!animal) return;

    // "Learn More" button
    const learnBtn = card.querySelector('.details-quick-btn');
    if (learnBtn) {
      learnBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openAnimalModal(animal);
      });
    }

    // Quick sound button
    const soundQuickBtn = card.querySelector('.sound-quick-btn');
    if (soundQuickBtn) {
      soundQuickBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playTone(animal.soundFreq || 350, 'triangle', 0.35);
        speakVoice(animal.speech);
      });
    }

    // Clicking card itself opens modal
    card.addEventListener('click', () => openAnimalModal(animal));
  });
}

// ========================================================
// SOUNDBOARD (AUTHENTIC REAL ANIMAL VOICES)
// ========================================================
let activeRealAudio = null;

function setupSoundboard() {
  const statusEl = document.getElementById('sound-player-status');
  const btns = document.querySelectorAll('.soundboard-btn');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-sb-name');
      const audioSrc = btn.getAttribute('data-audio-src');

      // Stop any previously playing real audio
      if (activeRealAudio) {
        activeRealAudio.pause();
        activeRealAudio.currentTime = 0;
        activeRealAudio = null;
      }

      // Remove .playing class from all buttons
      btns.forEach(b => b.classList.remove('playing'));

      if (audioSrc) {
        btn.classList.add('playing');
        if (statusEl) {
          statusEl.innerHTML = `🔊 Playing Real Wild Voice: <strong>${name}</strong>! 🐾`;
        }

        const audio = new Audio(audioSrc);
        activeRealAudio = audio;

        audio.play().then(() => {
          // Audio started playing
        }).catch(err => {
          console.warn('Audio play error:', err);
          btn.classList.remove('playing');
          // If browser audio blocked, gentle chime fallback
          playTone(350, 'triangle', 0.4);
        });

        audio.onended = () => {
          btn.classList.remove('playing');
          if (statusEl) {
            statusEl.innerHTML = `✅ Finished listening to <strong>${name}</strong>! Click another animal! 🌟`;
          }
          activeRealAudio = null;
        };

        audio.onerror = () => {
          btn.classList.remove('playing');
          if (statusEl) {
            statusEl.innerHTML = `💡 Click another animal to hear its call!`;
          }
          activeRealAudio = null;
        };
      }
    });
  });
}

// ========================================================
// FACTS CAROUSEL
// ========================================================
let activeFact = 0;
let factTimer = null;

function showFact(idx) {
  const cards = document.querySelectorAll('.fact-card');
  const dots = document.querySelectorAll('.fact-dot');
  if (cards.length === 0) return;

  activeFact = (idx + cards.length) % cards.length;
  cards.forEach((card, i) => {
    card.classList.toggle('active', i === activeFact);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === activeFact);
  });
}

function setupFactsCarousel() {
  const prevBtn = document.getElementById('fact-prev');
  const nextBtn = document.getElementById('fact-next');
  const dots = document.querySelectorAll('.fact-dot');
  const carousel = document.getElementById('facts-carousel');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      showFact(activeFact - 1);
      playTone(400, 'sine', 0.1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      showFact(activeFact + 1);
      playTone(400, 'sine', 0.1);
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-idx'), 10);
      showFact(idx);
      playTone(400, 'sine', 0.1);
    });
  });

  // Auto rotate every 6 seconds
  factTimer = setInterval(() => {
    showFact(activeFact + 1);
  }, 6000);

  if (carousel) {
    carousel.addEventListener('mouseenter', () => clearInterval(factTimer));
    carousel.addEventListener('mouseleave', () => {
      factTimer = setInterval(() => showFact(activeFact + 1), 6000);
    });
  }
}

// ========================================================
// INTERACTIVE QUIZ GAME
// ========================================================
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function loadQuizItem() {
  quizAnswered = false;
  const q = QUIZ_LIST[quizIndex];
  const progressFill = document.getElementById('quiz-progress-fill');
  const counter = document.getElementById('quiz-counter');
  const emoji = document.getElementById('quiz-emoji');
  const question = document.getElementById('quiz-question');
  const options = document.getElementById('quiz-options');
  const feedback = document.getElementById('quiz-feedback');
  const nextBtn = document.getElementById('quiz-next-btn');

  const pct = ((quizIndex + 1) / QUIZ_LIST.length) * 100;
  progressFill.style.width = `${pct}%`;
  counter.textContent = `Question ${quizIndex + 1} of ${QUIZ_LIST.length}`;
  emoji.textContent = q.emoji;
  question.textContent = q.question;
  feedback.textContent = '';
  feedback.style.color = '';
  nextBtn.style.display = 'none';

  options.innerHTML = q.options.map((opt, i) => `
    <button class="quiz-option" data-idx="${i}">${opt}</button>
  `).join('');

  options.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = parseInt(btn.getAttribute('data-idx'), 10);
      onAnswerChosen(selected, btn);
    });
  });
}

function onAnswerChosen(chosenIdx, btnEl) {
  if (quizAnswered) return;
  quizAnswered = true;

  const q = QUIZ_LIST[quizIndex];
  const feedback = document.getElementById('quiz-feedback');
  const nextBtn = document.getElementById('quiz-next-btn');
  const allBtns = document.querySelectorAll('.quiz-option');

  allBtns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.correct) {
      b.classList.add('correct');
    }
  });

  if (chosenIdx === q.correct) {
    quizScore++;
    btnEl.classList.add('correct');
    feedback.textContent = '🎉 Super Job! That is 100% correct! 🌟';
    feedback.style.color = 'var(--green)';
    playWinChime();
    speakVoice('Great job! That is completely correct!');
  } else {
    btnEl.classList.add('wrong');
    feedback.textContent = `💡 Good try! ${q.hint}`;
    feedback.style.color = 'var(--primary)';
    playWrongTone();
    speakVoice('Good try! The correct answer is ' + q.options[q.correct]);
  }

  if (quizIndex < QUIZ_LIST.length - 1) {
    nextBtn.textContent = 'Next Question ➡️';
    nextBtn.style.display = 'inline-flex';
  } else {
    nextBtn.textContent = 'See Final Score 🏆';
    nextBtn.style.display = 'inline-flex';
  }
}

function showFinalScore() {
  const card = document.getElementById('quiz-card');
  const result = document.getElementById('quiz-result');
  const progressFill = document.getElementById('quiz-progress-fill');
  progressFill.style.width = '100%';

  card.style.display = 'none';
  result.style.display = 'block';

  let emoji = '🌟';
  let title = 'Awesome Animal Explorer!';
  let msg = 'You have learned so much about our amazing animal friends!';

  if (quizScore === QUIZ_LIST.length) {
    emoji = '🏆';
    title = 'Super Animal Expert!';
    msg = 'Perfect score! Aqsa Zam Zam Mirza Johar Baig is super proud of you!';
  } else if (quizScore >= 3) {
    emoji = '🎉';
    title = 'Fantastic Job!';
    msg = 'You know so many animals! Play again to score 5 out of 5!';
  } else {
    emoji = '🐾';
    title = 'Good Try Little Explorer!';
    msg = 'Keep exploring the animal cards and soundboard to master all animals!';
  }

  result.innerHTML = `
    <span class="result-emoji">${emoji}</span>
    <h3 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 0.6rem; color: var(--accent);">${title}</h3>
    <div class="result-score">${quizScore} / ${QUIZ_LIST.length}</div>
    <p class="result-msg">${msg}</p>
    <button class="btn btn-primary" id="btn-replay-quiz">🔄 Play Again</button>
  `;

  playWinChime();
  speakVoice(title + '! You scored ' + quizScore + ' out of ' + QUIZ_LIST.length);

  document.getElementById('btn-replay-quiz').addEventListener('click', () => {
    quizIndex = 0;
    quizScore = 0;
    card.style.display = 'block';
    result.style.display = 'none';
    loadQuizItem();
  });
}

function setupQuiz() {
  const nextBtn = document.getElementById('quiz-next-btn');
  nextBtn.addEventListener('click', () => {
    quizIndex++;
    if (quizIndex < QUIZ_LIST.length) {
      loadQuizItem();
    } else {
      showFinalScore();
    }
  });

  // Attach handlers to the pre-rendered initial question buttons
  const initBtns = document.querySelectorAll('.quiz-options .quiz-option');
  initBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      onAnswerChosen(idx, btn);
    });
  });
}

// ========================================================
// MOBILE NAVIGATION
// ========================================================
function setupNav() {
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.textContent = '☰';
      });
    });
  }
}

// ========================================================
// DOM READY INITIALIZATION
// ========================================================
document.addEventListener('DOMContentLoaded', () => {
  setupFilters();
  setupModal();
  setupSoundboard();
  setupFactsCarousel();
  setupQuiz();
  setupNav();
  console.log('🐾 Animal World by Aqsa Zam Zam Mirza Johar Baig initialized with full interactive features!');
});
