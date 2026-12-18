/* ===========================================================
   إعدادات الأغنية  ← عدّل الأرقام دي بس (بالثواني)
   حط ملف الأغنية في نفس الفولدر باسم: enta-omri.mp3
   =========================================================== */
const SONG = {
  start: 259, // تبدأ من الثانية كام في الملف (مثلاً 62 = دقيقة و2 ثانية)
  end: 318, // تقف/تعيد عند الثانية كام (الملف مدته 5 دقايق و20 ثانية)
  volume: 0.7, // مستوى الصوت من 0 لـ 1
  fadeMs: 2000, // مدة التدرج في الدخول والخروج
};

const messages = [
  {
    title: "مكانتك عندي",
    text: `أريدكِ أن تعرفي أنكِ من الأشخاص الذين أقدّر وجودهم في حياتي.

أقدّر حديثي معكِ، وأحب أن أراكِ بخير.

أتمنى أن تعرفي دائمًا أن لكِ مكانة طيبة عندي.

أقدّر حديثي معكِ، وأحب أن أراكِ بخير، ويسعدني أن أعرف أن أيامكِ تسير على نحو يرضيكِ. وربما لا أجد دائمًا الكلمات المناسبة لأقول ما أريد، لكن هذا لا يعني أن وجودكِ أمر عادي أو أنني لا أقدّره.

أتمنى أن تعرفي دائمًا أن لكِ مكانة طيبة عندي، وأنكِ لستِ بحاجة إلى فعل شيء استثنائي حتى تستحقي التقدير. يكفي أن تكوني أنتِ، بكل ما فيكِ من صفات وتفاصيل تجعل منكِ شخصًا مميزًا بطريقتكِ الخاصة.`,
  },
  {
    title: "أمنياتي لكِ",
    text: `في عامكِ الجديد، أتمنى لكِ أيامًا أكثر هدوءًا، وأخبارًا تسرّ قلبكِ، وأوقاتًا تشعرين فيها بأن الحياة تمنحكِ شيئًا جميلًا مقابل كل ما تبذلينه من جهد.

أتمنى أن تصلي إلى الأشياء التي تحلمين بها، حتى تلك التي لا تتحدثين عنها كثيرًا، وأن تجدي القوة عندما تصبح الأمور صعبة، والراحة عندما تتعبين، والشخص الذي يستمع إليكِ عندما تحتاجين إلى الكلام.

وأتمنى ألّا تكون سعادتكِ مؤجلة دائمًا إلى أن يتحقق شيء معين؛ بل أن تجدي أسبابًا صغيرة للفرح في أيامكِ العادية أيضًا. تستحقين أن تعيشي لحظات جميلة، وأن تصنعي ذكريات تحبين العودة إليها، وأن تنظري إلى نفسكِ يومًا بفخر لما تجاوزتِه وما أصبحتِ عليه.`,
  },
  {
    title: "تذكّري دائمًا",
    text: `أريدكِ أن تتذكري أن قيمتكِ لا تتوقف على رأي أحد فيكِ، ولا على مقدار الاهتمام الذي يمنحكِ إياه الآخرون. لا تقللي من نفسكِ بسبب يوم صعب، ولا تجعلي موقفًا واحدًا يجعلكِ تنسين كل الأشياء الجميلة التي فيكِ.

من حقكِ أن تحزني عندما يضايقكِ شيء، وأن تتعبي عندما تصبح الأيام ثقيلة، وأن تأخذي وقتكِ حتى تستعيدي هدوءكِ. ليس مطلوبًا منكِ أن تكوني قوية طوال الوقت، ولا أن تظهري أنكِ بخير عندما لا تكونين كذلك.

أتمنى أن تجدي دائمًا من يقدّركِ بصدق، ويحترم مشاعركِ، ويمنحكِ مساحة لتكوني على طبيعتكِ. والأهم من ذلك، أتمنى أن تنظري إلى نفسكِ بعين أكثر لطفًا، وأن تتذكري أن فيكِ الكثير مما يستحق التقدير، حتى في الأيام التي يصعب عليكِ فيها رؤية ذلك.`,
  },
  {
    title: "لأن هذا اليوم يخصكِ",
    text: `في النهاية، أردتُ أن تكون هذه التهنئة أكثر من مجرد كلمات تُقال في عيد الميلاد ثم تُنسى. أردتُ أن أترك لكِ شيئًا جميلًا تقرئينه، ويذكّركِ بأن هناك من يتمنى لكِ الخير بصدق، ويقدّر وجودكِ، ويسعده أن يراكِ تحققين ما تتمنين.

شكرًا لكِ على الأحاديث واللحظات التي جعلت الأيام ألطف، وعلى التفاصيل البسيطة التي قد لا تنتبهين إلى أثرها، لكنها تترك ذكرى جميلة لدى الآخرين.

كل عام وأنتِ بخير . أتمنى أن يكون عامكِ الجديد بداية لأشياء تحبينها، وأبواب تُفتح لكِ في الوقت المناسب، وأيام تحمل لكِ من الخير أكثر مما تتوقعين. أتمنى أن تظلي قريبة من الأشياء التي تمنحكِ السعادة، وألّا تنسي أبدًا أنكِ تستحقين حياة مليئة بالطمأنينة والفرح.`,
  },
];

/* ---------- الرسائل: الترحيب + الرسائل الأربعة + الختام ---------- */
const welcomeText = [
  "كل عام وأنتِ بخير ، وكل عام وأنتِ أقرب إلى الأشياء التي تحبينها، وأبعد عن كل ما يحزنكِ.",
  "أتمنى أن يكون عامكِ الجديد مليئًا بالأيام الجميلة، والضحكات التي تأتي من القلب، واللحظات التي تتمنين لو أنها تدوم طويلًا.",
  "أتمنى أن تجدي في أيامكِ القادمة ما يسعد قلبكِ، وأن تبقى ابتسامتكِ حاضرة، وأن تحملي معكِ من هذا العام ذكريات جميلة تستحق أن تُروى مرة أخرى.",
  "ولأن الكلمات الجميلة لا تنتهي عند تهنئة واحدة، فلديّ لكِ المزيد من الأمنيات والكلمات.",
].join("\n\n");

const endingText = [
  "أتمنى أن يحمل لكِ عامكِ الجديد أيامًا جميلة، وراحةً لقلبكِ، وأمنيات تتحقق واحدةً تلو الأخرى.",
  "أتمنى أن تجدي دائمًا ما يسعدكِ، وأن تبقى ابتسامتكِ حاضرة، وأن تعرفي كم أن وجودكِ يترك أثرًا جميلًا.",
  "شكرًا لكِ على كل حديث جميل وكل لحظة لطيفة. أتمنى لكِ عامًا يليق بقلبكِ، مليئًا بالطمأنينة والفرح والأشياء التي تحبينها.",
].join("\n\n");

const letters = [
  { title: "عيد ميلاد سعيد يا أغلى ما عندي 🎂", text: welcomeText },
  ...messages,
  { title: "كل عام وأنتِ بخير يا رينو ❤️", text: endingText },
];

/* ---------- عناصر الصفحة ---------- */
const $ = (id) => document.getElementById(id);
const envScreen = $("envelope-screen");
const reader = $("reader");
const envelope = $("envelope");
const letterEl = $("letter");
const prevBtn = $("prev-button");
const nextBtn = $("next-button");
const replayBtn = $("replay-button");
const dotsBox = $("dots");
let current = 0;

const bouquet = $("bouquet");
const video = $("bouquet-video");
const INTRO_SECONDS = 4; // مدة مقدمة الفيديو، بعدها بيكرر الباقة بس

function showScreen(el) {
  [envScreen, reader, bouquet].forEach((s) =>
    s.classList.toggle("is-active", s === el),
  );
  document.body.classList.toggle("is-bouquet", el === bouquet);
  window.scrollTo(0, 0);
}

function renderText(text) {
  const box = $("letter-text");
  box.textContent = "";
  text.split(/\n\s*\n/).forEach((para) => {
    const p = document.createElement("p");
    p.textContent = para.trim();
    box.appendChild(p);
  });
}

function showLetter() {
  const l = letters[current];
  $("letter-title").textContent = l.title;
  renderText(l.text);

  letterEl.classList.remove("rise");
  void letterEl.offsetWidth;
  letterEl.classList.add("rise");

  [...dotsBox.children].forEach((dot, i) => {
    dot.className = i < current ? "done" : i === current ? "current" : "";
  });

  const last = current === letters.length - 1;
  prevBtn.hidden = current === 0;
  nextBtn.textContent = last ? "افتحي الهدية 💐" : "التالي";
  replayBtn.hidden = !last;
  window.scrollTo(0, 0);
}

function next() {
  if (current < letters.length - 1) {
    current++;
    showLetter();
  } else openBouquet();
}

function openBouquet() {
  showScreen(bouquet);
  video.currentTime = 0;
  video.play().catch(() => {});
}
video.addEventListener("ended", () => {
  video.currentTime = INTRO_SECONDS;
  video.play().catch(() => {});
});
$("bouquet-back").addEventListener("click", () => {
  video.pause();
  showScreen(reader);
  showLetter();
});
function prev() {
  if (current > 0) {
    current--;
    showLetter();
  }
}

function openReader() {
  current = 0;
  dotsBox.innerHTML = letters.map(() => "<span></span>").join("");
  showScreen(reader);
  showLetter();
}

envelope.addEventListener("click", () => {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  $("envelope-screen").querySelector(".hint").style.visibility = "hidden";
  playSong();
  setTimeout(openReader, 1900);
});

nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", prev);
replayBtn.addEventListener("click", () => {
  current = 0;
  showLetter();
});

// RTL: السهم الأيسر = التالي
document.addEventListener("keydown", (e) => {
  if (!reader.classList.contains("is-active")) return;
  if (e.key === "ArrowLeft") next();
  if (e.key === "ArrowRight") prev();
});

/* ---------- الأغنية ---------- */
const song = $("song");
const soundBtn = $("sound-toggle");
let fadeTimer = null;
let muted = false;
let looping = false;

function fadeTo(target, ms, done) {
  clearInterval(fadeTimer);
  const from = song.volume;
  const t0 = performance.now();
  fadeTimer = setInterval(() => {
    const p = Math.min((performance.now() - t0) / ms, 1);
    song.volume = Math.max(0, Math.min(1, from + (target - from) * p));
    if (p >= 1) {
      clearInterval(fadeTimer);
      if (done) done();
    }
  }, 50);
}

function playSong() {
  // على الجوال لازم play() تتنده فورًا من الضغطة، وبعدها نحرك الأغنية للمقطع
  const seek = () => {
    song.currentTime = SONG.start;
  };
  song.volume = 0; // آيفون بيتجاهل الصوت التدريجي، وده طبيعي
  const started = song.play();
  if (song.readyState >= 1) seek();
  else song.addEventListener("loadedmetadata", seek, { once: true });
  if (started) {
    started
      .then(() => {
        soundBtn.hidden = false;
        fadeTo(SONG.volume, SONG.fadeMs);
      })
      .catch(() => {}); // لو الملف مش موجود أو المتصفح منع الصوت، الموقع يكمل عادي
  }
}

// قبل نهاية المقطع بشوية: تدرّج للصمت، وبعدين يرجع لبداية المقطع
song.addEventListener("timeupdate", () => {
  if (muted || looping) return;
  if (song.currentTime >= SONG.end - SONG.fadeMs / 1000) {
    looping = true;
    fadeTo(0, SONG.fadeMs, () => {
      song.currentTime = SONG.start;
      fadeTo(SONG.volume, SONG.fadeMs, () => (looping = false));
    });
  }
});

song.addEventListener("error", () => (soundBtn.hidden = true));

soundBtn.addEventListener("click", () => {
  muted = !muted;
  if (muted) {
    fadeTo(0, 400, () => song.pause());
    soundBtn.textContent = "🔇";
    soundBtn.setAttribute("aria-label", "تشغيل الموسيقى");
  } else {
    song.play().then(() => fadeTo(SONG.volume, 600));
    soundBtn.textContent = "🔊";
    soundBtn.setAttribute("aria-label", "إيقاف الموسيقى");
  }
});

/* ---------- أشياء كيوت بتطلع لفوق ---------- */
(function makeFloaties() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = $("floaties");
  const icons = ["🎀", "💗", "✨", "⭐", "🌸", "💖"];
  for (let i = 0; i < 16; i++) {
    const s = document.createElement("span");
    s.className = "floaty";
    s.textContent = icons[i % icons.length];
    s.style.left = Math.random() * 96 + "%";
    s.style.fontSize = 16 + Math.random() * 18 + "px";
    s.style.animationDuration = 11 + Math.random() * 9 + "s";
    s.style.animationDelay = -Math.random() * 16 + "s";
    s.style.setProperty("--drift", Math.random() * 80 - 40 + "px");
    s.style.setProperty("--spin", Math.random() * 60 - 30 + "deg");
    box.appendChild(s);
  }
})();
