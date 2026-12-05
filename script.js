
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

// قائمة الهاتف
menuButton.addEventListener("click", () => {
  navigation.classList.toggle("open");
  menuButton.textContent =
    navigation.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll("#navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.textContent = "☰";
  });
});

// شريط تقدم القراءة
window.addEventListener("scroll", () => {
  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;

  const percent = maxScroll > 0
    ? (window.scrollY / maxScroll) * 100
    : 0;

  document.getElementById("progress").style.width = percent + "%";
});

// إظهار العناصر عند الوصول إليها
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  ".section-title, .intro-copy, .intro-photo, .number-card, .monument-card, .architecture-card, .modern-event, .quiz-card"
).forEach(element => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

// تأثير 3D للبطاقات عند تحريك الفأرة
const desktopPointer =
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (desktopPointer) {
  document.querySelectorAll(".tilt").forEach(card => {
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * 5;
      const rotateX = ((centerY - y) / centerY) * 5;

      card.style.transform =
        `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
    });
  });
}

// محتوى المراحل التاريخية
const eras = [
  {
    number: "المرحلة الأولى",
    date: "638م تقريباً",
    symbol: "☪",
    title: "الفتح الإسلامي",
    description:
      "دخلت القدس في الحكم الإسلامي في عهد الخليفة عمر بن الخطاب رضي الله عنه، بعد أن أصبحت ضمن الدولة الإسلامية في بلاد الشام. وتذكر المصادر التاريخية أن عمر بن الخطاب تسلّم المدينة، ثم بدأت مرحلة جديدة من تنظيم شؤونها. وقد ارتبط اسم القدس في المصادر العربية باسم بيت المقدس، كما استُخدم اسم إيلياء في بعض النصوص القديمة. ومنذ ذلك الوقت أصبحت المدينة جزءاً من المجال الإداري والحضاري للدولة الإسلامية.",
    facts: [
      "الخليفة: عمر بن الخطاب",
      "القرن: السابع الميلادي",
      "الاسم العربي: بيت المقدس",
      "المنطقة: بلاد الشام"
    ]
  },
  {
    number: "المرحلة الثانية",
    date: "661–750م",
    symbol: "✦",
    title: "العصر الأموي",
    description:
      "كان العصر الأموي من أهم المراحل في تاريخ القدس العمراني. فقد اهتم خلفاء بني أمية بالمدينة، وأصبحت منطقة المسجد الأقصى مركزاً لمشروعات بناء كبيرة. ومن أبرز هذه الأعمال بناء قبة الصخرة بأمر الخليفة عبد الملك بن مروان، واكتمل بناؤها سنة 72هـ، أي 691–692م. كما ارتبط اسم الخليفة الوليد بن عبد الملك بأعمال البناء والتطوير في المسجد الأقصى. وتميزت هذه المرحلة باستخدام الفسيفساء والرخام والكتابات العربية والزخارف الهندسية، وهي عناصر تركت أثراً واضحاً في فن العمارة الإسلامية.",
    facts: [
      "أبرز خليفة: عبد الملك بن مروان",
      "قبة الصخرة: 691–692م",
      "فن بارز: الفسيفساء",
      "الأسلوب: العمارة الأموية"
    ]
  },
  {
    number: "المرحلة الثالثة",
    date: "750–1099م",
    symbol: "۞",
    title: "العصر العباسي والفاطمي",
    description:
      "تعاقب الحكم العباسي ثم الفاطمي على القدس. وشهدت المدينة خلال هذه الفترة تغيرات سياسية واقتصادية، كما تعرضت بعض مبانيها لأضرار نتيجة الزلازل، فاحتاجت إلى أعمال إصلاح وتجديد. واهتم الحكام الفاطميون بترميم عدد من المباني، ومنهم الخليفة الظاهر لإعزاز دين الله في القرن الحادي عشر. وتُظهر النقوش وأعمال الترميم أن المعالم الإسلامية في القدس لم تكن ثابتة، بل كانت تخضع للصيانة والتطوير بحسب ظروف كل عصر.",
    facts: [
      "الدولتان: العباسية والفاطمية",
      "الاهتمام: الترميم والصيانة",
      "القرن الحادي عشر: أعمال تجديد",
      "الطابع: استمرار العمران"
    ]
  },
  {
    number: "المرحلة الرابعة",
    date: "1099–1187م",
    symbol: "⌛",
    title: "فترة الحكم الصليبي",
    description:
      "في سنة 1099م سيطرت القوات الصليبية على القدس، واستمر حكمها للمدينة حتى استعادها صلاح الدين الأيوبي سنة 1187م بعد انتصاره في معركة حطين. وخلال هذه المرحلة تعرضت المدينة لتغيرات كبيرة في إدارتها ومبانيها. وتُعد هذه الفترة فاصلاً مهماً في تاريخ القدس؛ لأنها سبقت عودة الحكم الإسلامي الأيوبي ومرحلة إعادة تنظيم شؤون المدينة وترميم معالمها.",
    facts: [
      "بداية الفترة: 1099م",
      "نهاية الفترة: 1187م",
      "الحدث الفاصل: معركة حطين",
      "القائد الذي استعادها: صلاح الدين"
    ]
  },
  {
    number: "المرحلة الخامسة",
    date: "1187م وما بعده",
    symbol: "⚜",
    title: "العصر الأيوبي",
    description:
      "استعاد صلاح الدين الأيوبي القدس سنة 1187م، وبدأت مرحلة جديدة من تنظيم المدينة وترميم مبانيها. واهتم الأيوبيون بإعادة الحياة إلى المؤسسات التعليمية والخدمية، كما شهدت المدينة إنشاء أوقاف ومرافق لخدمة السكان والزوار. واستمرت أعمال الإصلاح في المباني التاريخية، وأصبحت القدس جزءاً مهماً من الدولة الأيوبية التي امتد نفوذها في مناطق واسعة من بلاد الشام ومصر.",
    facts: [
      "القائد: صلاح الدين الأيوبي",
      "استعادة القدس: 1187م",
      "أبرز الأعمال: الترميم",
      "المؤسسات: الأوقاف والمدارس"
    ]
  },
  {
    number: "المرحلة السادسة",
    date: "1250–1516م",
    symbol: "🏛",
    title: "العصر المملوكي",
    description:
      "شهدت القدس في العصر المملوكي نشاطاً عمرانياً وعلمياً مهماً. فقد انتشرت المدارس والزوايا والخوانق والمباني الوقفية، واهتم السلاطين والأمراء بإنشاء المؤسسات التي تخدم التعليم والإقامة والعبادة. كما تطورت بعض الأسواق والمرافق، وظهرت مبانٍ مملوكية تتميز بواجهاتها الحجرية والزخارف والأقواس والمداخل المزينة. وتُعد هذه المرحلة من الفترات التي ساهمت في تشكيل الطابع المعماري للبلدة القديمة.",
    facts: [
      "الفترة: 1250–1516م",
      "أبرز النشاطات: التعليم والعمران",
      "المباني: مدارس وزوايا",
      "الطراز: العمارة المملوكية"
    ]
  },
  {
    number: "المرحلة السابعة",
    date: "1516–1917م",
    symbol: "🏰",
    title: "العصر العثماني",
    description:
      "دخلت القدس تحت الحكم العثماني في أوائل القرن السادس عشر. ومن أبرز الأعمال التي ارتبطت بهذه المرحلة إعادة بناء أسوار البلدة القديمة في عهد السلطان سليمان القانوني، بين عامي 1537 و1541م تقريباً. كما شهدت قبة الصخرة أعمال تجديد، ومنها استبدال أجزاء من الزخارف الخارجية ببلاطات خزفية في منتصف القرن السادس عشر. واهتم العثمانيون أيضاً بالنوافير والمرافق العامة والأوقاف، فبقيت آثار هذه الأعمال واضحة في شكل المدينة حتى اليوم.",
    facts: [
      "السلطان: سليمان القانوني",
      "الأسوار: 1537–1541م",
      "أعمال أخرى: النوافير والأوقاف",
      "الأثر: أسوار البلدة القديمة"
    ]
  },
  {
    number: "المرحلة الثامنة",
    date: "1917م إلى اليوم",
    symbol: "📖",
    title: "التاريخ الحديث",
    description:
      "انتهى الحكم العثماني في القدس سنة 1917م، ثم دخلت المدينة مرحلة الانتداب البريطاني. وفي عام 1948م تغير وضع المدينة، فأصبحت القدس الغربية تحت السيطرة الإسرائيلية والقدس الشرقية تحت الإدارة الأردنية. وفي عام 1967م احتلت إسرائيل القدس الشرقية. ومنذ ذلك الوقت بقيت القدس في قلب الأحداث السياسية، مع استمرار أهمية حماية معالمها التاريخية والحفاظ على تراثها العمراني.",
    facts: [
      "1917م: نهاية الحكم العثماني",
      "1922م: فترة الانتداب",
      "1948م: تغير وضع المدينة",
      "1967م: احتلال القدس الشرقية"
    ]
  }
];

// عرض المرحلة المختارة
const eraTabs = document.querySelectorAll(".era-tab");

function showEra(index) {
  const era = eras[index];

  document.getElementById("eraNumber").textContent = era.number;
  document.getElementById("eraDate").textContent = era.date;
  document.getElementById("eraSymbol").textContent = era.symbol;
  document.getElementById("eraTitle").textContent = era.title;
  document.getElementById("eraDescription").textContent = era.description;

  const factsBox = document.getElementById("eraFacts");
  factsBox.innerHTML = "";

  era.facts.forEach(fact => {
    const item = document.createElement("div");
    item.className = "era-fact";
    item.textContent = fact;
    factsBox.appendChild(item);
  });

  eraTabs.forEach(tab => tab.classList.remove("active"));
  eraTabs[index].classList.add("active");

  const detail = document.getElementById("eraDetail");
  detail.style.animation = "none";
  void detail.offsetWidth;
  detail.style.animation = "detailIn .4s ease";
}

eraTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    showEra(Number(tab.dataset.era));
  });
});

showEra(0);

// أسئلة الاختبار
const questions = [
  {
    q: "من الخليفة الذي ارتبط به دخول القدس في الحكم الإسلامي؟",
    a: ["أبو بكر الصديق", "عمر بن الخطاب", "عثمان بن عفان", "علي بن أبي طالب"],
    correct: 1
  },
  {
    q: "من الخليفة الأموي الذي أمر ببناء قبة الصخرة؟",
    a: ["معاوية بن أبي سفيان", "الوليد بن عبد الملك", "عبد الملك بن مروان", "عمر بن عبد العزيز"],
    correct: 2
  },
  {
    q: "في أي عام استعاد صلاح الدين القدس؟",
    a: ["1099م", "1187م", "1250م", "1517م"],
    correct: 1
  },
  {
    q: "من السلطان الذي ارتبط بإعادة بناء أسوار القدس؟",
    a: ["محمد الفاتح", "سليمان القانوني", "عبد الحميد الثاني", "سليم الأول"],
    correct: 1
  },
  {
    q: "ما الشكل الهندسي الأساسي لقبة الصخرة؟",
    a: ["مربع", "دائري بالكامل", "مثمن", "مستطيل"],
    correct: 2
  }
];

let questionIndex = 0;
let totalScore = 0;
let hasAnswered = false;

const questionText = document.getElementById("questionText");
const answersBox = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");

function loadQuestion() {
  hasAnswered = false;

  const current = questions[questionIndex];

  document.getElementById("questionNumber").textContent =
    `السؤال ${questionIndex + 1} من ${questions.length}`;

  document.getElementById("score").textContent =
    `النتيجة: ${totalScore}`;

  document.getElementById("quizBar").style.width =
    `${(questionIndex / questions.length) * 100}%`;

  questionText.textContent = current.q;
  answersBox.innerHTML = "";
  feedback.textContent = "";
  nextButton.disabled = true;
  nextButton.textContent = "السؤال التالي ←";

  current.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.textContent = answer;

    button.addEventListener("click", () => checkAnswer(index));

    answersBox.appendChild(button);
  });
}

function checkAnswer(selected) {
  if (hasAnswered) return;

  hasAnswered = true;

  const correct = questions[questionIndex].correct;
  const options = answersBox.querySelectorAll("button");

  options.forEach((option, index) => {
    option.disabled = true;

    if (index === correct) {
      option.classList.add("correct");
    }

    if (index === selected && selected !== correct) {
      option.classList.add("wrong");
    }
  });

  if (selected === correct) {
    totalScore++;
    feedback.textContent = "إجابة صحيحة! أحسنت 👏";
  } else {
    feedback.textContent =
      `الإجابة الصحيحة: ${questions[questionIndex].a[correct]}`;
  }

  document.getElementById("score").textContent =
    `النتيجة: ${totalScore}`;

  nextButton.disabled = false;

  if (questionIndex === questions.length - 1) {
    nextButton.textContent = "عرض النتيجة";
  }
}

function showFinalResult() {
  document.getElementById("questionNumber").textContent = "انتهى الاختبار";
  document.getElementById("quizBar").style.width = "100%";

  questionText.textContent = "نتيجتك النهائية";
  answersBox.innerHTML = "";

  const result = document.createElement("div");
  result.className = "era-fact";
  result.style.fontSize = "23px";
  result.style.textAlign = "center";
  result.textContent = `${totalScore} / ${questions.length}`;

  const message = document.createElement("p");
  message.style.textAlign = "center";
  message.style.marginTop = "15px";
  message.style.color = "#f0d49b";

  if (totalScore === 5) {
    message.textContent = "ممتاز! أجبت عن جميع الأسئلة بشكل صحيح.";
  } else if (totalScore >= 3) {
    message.textContent = "عمل جيد! لقد تعلمت معلومات مهمة عن القدس.";
  } else {
    message.textContent = "راجع المراحل التاريخية وحاول مرة أخرى.";
  }

  answersBox.append(result, message);
  feedback.textContent = "";
  nextButton.textContent = "إعادة الاختبار";
  nextButton.disabled = false;

  nextButton.onclick = () => {
    questionIndex = 0;
    totalScore = 0;
    nextButton.onclick = null;
    loadQuestion();
  };
}

nextButton.addEventListener("click", () => {
  if (!hasAnswered) return;

  if (questionIndex < questions.length - 1) {
    questionIndex++;
    loadQuestion();
  } else {
    showFinalResult();
  }
});

loadQuestion();
