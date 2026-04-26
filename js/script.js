document.addEventListener("DOMContentLoaded", () => {
  const currentLang = (document.body.dataset.lang || document.documentElement.lang || "ar").toLowerCase();
  const isEnglish = currentLang.startsWith("en");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  const langSwitch = document.querySelector("[data-lang-switch]");

  const closeNav = () => {
    if (!nav || !navToggle) {
      return;
    }

    nav.classList.remove("is-open");
    navToggle.classList.remove("is-active");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (langSwitch) {
    langSwitch.addEventListener("click", () => {
      const nextLang = langSwitch.dataset.langSwitch;

      if (nextLang) {
        window.localStorage.setItem("kader-language", nextLang);
      }
    });
  }

  if (nav && navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.classList.toggle("is-active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !navToggle.contains(event.target)) {
        closeNav();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeNav();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080) {
        closeNav();
      }
    });
  }

  const currentPage = document.body.dataset.page;
  document.querySelectorAll("[data-page-link]").forEach((link) => {
    if (link.dataset.pageLink === currentPage) {
      link.classList.add("is-active");
    }
  });

  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
      }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const newsTabs = document.querySelectorAll("[data-news-target]");
  const newsPanels = document.querySelectorAll("[data-news-panel]");

  if (newsTabs.length && newsPanels.length) {
    newsTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.newsTarget;

        newsTabs.forEach((button) => {
          const isActive = button === tab;
          button.classList.toggle("is-active", isActive);
          button.setAttribute("aria-selected", String(isActive));
        });

        newsPanels.forEach((panel) => {
          panel.classList.toggle("is-active", panel.dataset.newsPanel === target);
        });
      });
    });
  }

  const form = document.querySelector("[data-contact-form]");

  if (form) {
    const feedback = form.querySelector("[data-form-feedback]");
    const feedbackMessage = isEnglish
      ? "Thank you. Your message has been received, and the KADER team will contact you soon."
      : "شكرًا لك. تم استلام رسالتك، وسيتواصل فريق كادر معك قريبًا.";

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (feedback) {
        feedback.textContent = feedbackMessage;
        feedback.classList.add("is-visible");
      }

      form.reset();
    });
  }

  const heroBoard = document.querySelector("[data-hero-board]");

  if (heroBoard) {
    const heroSurface = heroBoard.querySelector("[data-hero-surface]");
    const heroControls = heroBoard.querySelectorAll("[data-hero-target]");
    const heroKicker = heroBoard.querySelector("[data-hero-kicker]");
    const heroTitle = heroBoard.querySelector("[data-hero-title]");
    const heroDescription = heroBoard.querySelector("[data-hero-description]");
    const heroMetric = heroBoard.querySelector("[data-hero-metric]");
    const heroMeta = heroBoard.querySelector("[data-hero-meta]");
    const floatingOne = heroBoard.querySelector(".hero-floating--one");
    const floatingTwo = heroBoard.querySelector(".hero-floating--two");

    const heroTranslations = {
      ar: {
        identity: {
          kicker: "غرفة إنتاج رقمية",
          title: "نحو إعلام عربي أكثر أناقة ووضوحًا.",
          description: "نطوّر قصصًا مرئية، أخبارًا مركزة، وهويات محتوى تستحق أن تُشاهَد وتُتَابع.",
          metric: "04",
          meta: "اختر أحد المسارات أو حرّك المؤشر فوق المشهد لاستكشاف طابع KADER.",
        },
        gaming: {
          kicker: "مسار الألعاب",
          title: "محتوى سريع يلتقط نبض اللاعبين.",
          description: "نحوّل أخبار الألعاب والانطباعات السريعة إلى بطاقات حديثة قابلة للنشر والمشاركة فورًا.",
          metric: "24",
          meta: "مسار مناسب للتغطيات السريعة، الريلز، والانطباعات المختصرة ذات الإيقاع العالي.",
        },
        cinema: {
          kicker: "مسار السينما",
          title: "قراءة بصرية تتجاوز الخبر إلى اللغة.",
          description: "نقدّم أفلامًا ومشاهد ومهرجانات من زاوية تهتم بالصورة والإخراج والأسلوب لا بالعناوين فقط.",
          metric: "12",
          meta: "مساحة للترشيحات، المراجعات الخفيفة، والتحليلات التي تحمل ذائقة KADER.",
        },
        tech: {
          kicker: "مسار التقنية",
          title: "تقنية تهم المبدعين وصنّاع المحتوى.",
          description: "نرصد الأدوات والمنصات والتحديثات التي تصنع فرقًا عمليًا في التصوير والتحرير والنشر.",
          metric: "16",
          meta: "منهجنا هنا يوازن بين فائدة الخبر وسرعة الوصول إليه داخل واجهة مرئية واضحة.",
        },
        scenes: {
          kicker: "خلف الكواليس",
          title: "الرحلة الداخلية من الفكرة إلى النشر.",
          description: "نفتح الستار على مراحل إنتاج المحتوى داخل KADER بأسلوب أقرب، أنظف، وأكثر إنسانية.",
          metric: "09",
          meta: "هذا المسار مصمم للكشف عن الإيقاع الحقيقي للفريق والعمليات التي تبني كل إصدار.",
        },
        future: {
          kicker: "زخم بصري",
          title: "أفكار قابلة للتحول إلى سلاسل أصلية.",
          description: "المشهد هنا يلمّح إلى ملفات ومشاريع يمكن أن تكبر إلى خطوط محتوى كاملة داخل المنصة.",
          metric: "120+",
          meta: "كل فكرة داخل KADER يمكن تحويلها إلى مشروع مستقل إذا امتلكت السرد المناسب والهوية الصحيحة.",
        },
        rhythm: {
          kicker: "إيقاع كادر",
          title: "واجهة تتحرك بنعومة وتبقى واضحة.",
          description: "نجمع بين الحركة الهادئة والوضوح البصري حتى يشعر المستخدم أن المنصة حيّة دون أن تكون مشتتة.",
          metric: "08",
          meta: "هذا الإيقاع هو ما يربط التصميم بالمحتوى ويجعل التنقل داخل KADER أكثر سلاسة وأناقة.",
        },
      },
      en: {
        identity: {
          kicker: "Digital Production Room",
          title: "Toward a more elegant and clearer Arab media experience.",
          description: "We develop visual stories, focused updates, and content identities that deserve to be seen and followed.",
          metric: "04",
          meta: "Choose a track or move the pointer across the scene to explore KADER's tone.",
        },
        gaming: {
          kicker: "Gaming Track",
          title: "Fast content that captures the pulse of players.",
          description: "We turn gaming news and rapid impressions into modern cards ready for publishing and sharing.",
          metric: "24",
          meta: "Ideal for quick coverage, reels, and short-form updates with a sharper rhythm.",
        },
        cinema: {
          kicker: "Cinema Track",
          title: "A visual reading that goes beyond the headline.",
          description: "We approach films, scenes, and festivals through image, direction, and style instead of surface-level coverage.",
          metric: "12",
          meta: "A space for curated picks, light reviews, and analysis shaped by the KADER taste.",
        },
        tech: {
          kicker: "Tech Track",
          title: "Technology that matters to creators and media teams.",
          description: "We follow the tools, platforms, and updates that create a practical difference in production and publishing.",
          metric: "16",
          meta: "This track balances usefulness with speed inside a clean and focused interface.",
        },
        scenes: {
          kicker: "Behind the Scenes",
          title: "The internal journey from idea to release.",
          description: "We pull back the curtain on how KADER builds its stories, workflows, and visual decisions.",
          metric: "09",
          meta: "This path reveals the team's real rhythm and the operations behind every release.",
        },
        future: {
          kicker: "Visual Momentum",
          title: "Ideas ready to grow into original content series.",
          description: "This scene hints at concepts and files that can expand into fully independent content lines.",
          metric: "120+",
          meta: "Every idea inside KADER can become its own project when the identity and storytelling are right.",
        },
        rhythm: {
          kicker: "KADER Rhythm",
          title: "An interface that moves softly and stays clear.",
          description: "We combine calm motion and visual clarity so the platform feels alive without becoming distracting.",
          metric: "08",
          meta: "This rhythm is what ties design to content and makes navigation feel smoother and more premium.",
        },
      },
    };

    const heroContent = heroTranslations[isEnglish ? "en" : "ar"];

    const setHeroState = (key) => {
      const nextKey = heroContent[key] ? key : "identity";
      const state = heroContent[nextKey];

      heroBoard.dataset.heroState = nextKey;

      if (heroKicker) {
        heroKicker.textContent = state.kicker;
      }

      if (heroTitle) {
        heroTitle.textContent = state.title;
      }

      if (heroDescription) {
        heroDescription.textContent = state.description;
      }

      if (heroMetric) {
        heroMetric.textContent = state.metric;
      }

      if (heroMeta) {
        heroMeta.textContent = state.meta;
      }

      heroControls.forEach((control) => {
        const isActive = control.dataset.heroTarget === nextKey;
        control.classList.toggle("is-active", isActive);
        control.setAttribute("aria-pressed", String(isActive));
      });
    };

    const resetHeroMotion = () => {
      heroBoard.style.setProperty("--pointer-x", "50%");
      heroBoard.style.setProperty("--pointer-y", "50%");
      heroBoard.style.setProperty("--tilt-x", "0deg");
      heroBoard.style.setProperty("--tilt-y", "0deg");
      heroBoard.classList.remove("is-engaged");

      if (floatingOne) {
        floatingOne.style.setProperty("--float-shift-x", "0px");
        floatingOne.style.setProperty("--float-shift-y", "0px");
      }

      if (floatingTwo) {
        floatingTwo.style.setProperty("--float-shift-x", "0px");
        floatingTwo.style.setProperty("--float-shift-y", "0px");
      }
    };

    heroControls.forEach((control) => {
      control.addEventListener("click", () => {
        setHeroState(control.dataset.heroTarget);
      });

      control.addEventListener("focus", () => {
        setHeroState(control.dataset.heroTarget);
      });
    });

    if (heroSurface && window.matchMedia("(pointer: fine)").matches) {
      heroBoard.addEventListener("pointermove", (event) => {
        const rect = heroBoard.getBoundingClientRect();
        const px = ((event.clientX - rect.left) / rect.width) * 100;
        const py = ((event.clientY - rect.top) / rect.height) * 100;
        const tiltY = ((px - 50) / 14).toFixed(2);
        const tiltX = ((50 - py) / 16).toFixed(2);

        heroBoard.style.setProperty("--pointer-x", `${px}%`);
        heroBoard.style.setProperty("--pointer-y", `${py}%`);
        heroBoard.style.setProperty("--tilt-x", `${tiltX}deg`);
        heroBoard.style.setProperty("--tilt-y", `${tiltY}deg`);
        heroBoard.classList.add("is-engaged");

        if (floatingOne) {
          floatingOne.style.setProperty("--float-shift-x", `${((50 - px) / 7).toFixed(2)}px`);
          floatingOne.style.setProperty("--float-shift-y", `${((50 - py) / 9).toFixed(2)}px`);
        }

        if (floatingTwo) {
          floatingTwo.style.setProperty("--float-shift-x", `${((px - 50) / 7).toFixed(2)}px`);
          floatingTwo.style.setProperty("--float-shift-y", `${((py - 50) / 9).toFixed(2)}px`);
        }
      });

      heroBoard.addEventListener("pointerleave", resetHeroMotion);
    }

    setHeroState(heroBoard.dataset.heroState || "identity");
    resetHeroMotion();
  }
});
