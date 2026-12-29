/* ==========================================
   SACRED INTEGRATION WITH RUTHIE
   Booking Page Functionality
   Direct Acuity Booking Integration
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ==========================================
     1. CATEGORY DROPDOWNS
     ========================================== */

  document.querySelectorAll(".booking-category")
    .forEach((category, index) => {

      const header = category.querySelector(".category-header");
      const body = category.querySelector(".category-body");

      if (!header || !body) return;

      const bodyId = `category-body-${index + 1}`;

      body.id = bodyId;

      header.setAttribute("role", "button");
      header.setAttribute("tabindex", "0");
      header.setAttribute("aria-controls", bodyId);

      header.setAttribute(
        "aria-expanded",
        String(category.classList.contains("open"))
      );

      function toggleCategory() {

        const isOpen = category.classList.toggle("open");

        header.setAttribute("aria-expanded", String(isOpen));

      }

      header.addEventListener("click", toggleCategory);

      header.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

          event.preventDefault();
          toggleCategory();

        }

      });

    });


  /* ==========================================
     2. ACUITY BOOKING LINKS
     ========================================== */

  const bookingURL =
    "https://app.acuityscheduling.com/schedule.php?owner=38371407";

  function appointmentURL(appointmentType) {

    return `${bookingURL}&appointmentType=${appointmentType}`;

  }


  /* ==========================================
     3. SESSION DATA
     ========================================== */

  const sessions = {

    /* ==========================================
       PSYCHISM
       ========================================== */

    "psychism-general": {

      title: "General Psychic Reading",

      meta: "45 minutes • $85",

      description:
        "A spacious, intuitive reading where we tune into the energetic threads moving through your life right now. This session offers an opportunity for reflection, personal insight and intuitive guidance as you navigate your current circumstances.",

      url: appointmentURL(89067194)

    },

    "psychism-pet": {

      title: "Pet Psychic Reading",

      meta: "45 minutes • $85",

      description:
        "A heart-centered intuitive exploration of your connection with your animal companion, offering space to reflect on their emotional world, energy and relationship with you. This service does not replace veterinary care.",

      url: appointmentURL(89067423)

    },

    "psychism-one-topic": {

      title: "One Topic Psychic Reading",

      meta: "45 minutes • $70",

      description:
        "A focused intuitive reading centered around one specific area of your life. Together, we explore the circumstances, patterns and perspectives surrounding your chosen topic to encourage greater clarity and self-awareness.",

      url: appointmentURL(89067463)

    },

    "psychism-guide": {

      title: "Guide Reading",

      meta: "35 minutes • $99",

      description:
        "An intuitive, spiritually focused session exploring your relationship with your spiritual team, with space for guidance, reflection and connection.",

      url: appointmentURL(89067481)

    },

    "psychism-2027-outlook-reading": {

      title: "2027 Outlook Reading",

      meta: "55 minutes • $111",

      description:
        "Explore the year ahead through a combination of your 2027 astrology chart, personal numerology year and an in-depth intuitive psychic reading.\n\nThis session is designed to help you reflect on potential themes, opportunities and areas of growth as you move into 2027 with greater awareness and intention.",

      url: appointmentURL(101066499)

    },


    /* ==========================================
       MEDIUMSHIP
       ========================================== */

    "mediumship-direct": {

      title: "Direct Mediumship",

      meta: "60 minutes • $90",

      description:
        "A focused mediumship session centered around the intention of connecting with a specific loved one in Spirit. I approach this work with compassion, respect and care, while recognizing that a particular connection or message cannot be guaranteed.",

      url: appointmentURL(89067498)

    },

    "mediumship-spirit-led": {

      title: "Spirit-Led Mediumship",

      meta: "90 minutes • $120",

      description:
        "An open mediumship session in which we allow the experience to unfold naturally, without directing the reading toward one specific loved one. This creates space for unexpected impressions and meaningful spiritual reflection.",

      url: appointmentURL(89067532)

    },

    "mediumship-pet": {

      title: "Pet Mediumship",

      meta: "45 minutes • $70",

      description:
        "A compassionate mediumship session honoring your relationship with an animal companion who has passed. This session offers space for remembrance, reflection and spiritual connection without guaranteeing specific messages.",

      url: appointmentURL(89067575)

    },


    /* ==========================================
       PAST LIFE READINGS
       ========================================== */

    "past-life-reading": {

      title: "Past Life Reading",

      meta: "45 minutes • $85",

      description:
        "An intuitive exploration of possible past-life themes, emotional patterns and spiritual symbolism. This session invites reflection on the ways these themes may relate to your present experiences and personal growth.",

      url: appointmentURL(93304668)

    },


    /* ==========================================
       REIKI
       ========================================== */

    "reiki-quick": {

      title: "Quick Boost Reiki",

      meta: "30 minutes • $70",

      description:
        "A shorter Reiki session offering intentional space for relaxation, grounding and reconnection with yourself. Ideal for those seeking a moment of stillness within the demands of everyday life.",

      url: appointmentURL(89067600)

    },

    "reiki-deep": {

      title: "Deep Healing Reiki",

      meta: "60 minutes • $90",

      description:
        "An extended Reiki experience designed to create space for rest, reflection and spiritual restoration. This session encourages you to slow down and reconnect with yourself through an intentional energy-based practice.",

      url: appointmentURL(89067620)

    },


    /* ==========================================
       ASTROLOGY
       ========================================== */

    "astro-birth": {

      title: "Birth Chart Reading",

      meta: "45 minutes • $90",

      description:
        "An exploration of your natal chart, including the placements, patterns and astrological themes that may offer insight into your personality, strengths, challenges and personal development.",

      url: appointmentURL(89067651)

    },

    "astro-transit": {

      title: "Transit Chart Reading",

      meta: "30 minutes • $70",

      description:
        "Explore current planetary movements in relationship to your birth chart and reflect on the astrological themes surrounding your present experiences, decisions and opportunities for growth.",

      url: appointmentURL(89067665)

    },

    "astro-progressed": {

      title: "Progressed Chart Reading",

      meta: "30 minutes • $70",

      description:
        "An exploration of your progressed birth chart, focusing on personal evolution, internal shifts and the symbolic astrological season you are currently navigating.",

      url: appointmentURL(89067679)

    },

    "astro-all-three": {

      title: "Birth, Transit & Progressed Chart Reading",

      meta: "90 minutes • $125",

      description:
        "A comprehensive astrological exploration combining your natal chart, current transits and progressed chart.\n\nTogether, these perspectives offer space to reflect on your foundational patterns, present circumstances and ongoing personal evolution.",

      url: appointmentURL(89067699)

    },


    /* ==========================================
       MENTORSHIP
       ========================================== */

    "mentorship-consultation": {

      title: "Free Mentorship Consultation",

      meta: "15 minutes • Free",

      description:
        "A complimentary 15-minute conversation to explore where you are in your spiritual or intuitive journey, what you hope to develop, and whether mentorship is the right fit for you.\n\nThere is no obligation to enroll. This is simply an opportunity to connect, ask questions and discover which mentorship may align with your individual needs.",

      url: appointmentURL(92392405)

    },

    "mentorship-meditation": {

      title: "Meditation Mentorship",

      meta: "8 weeks • $300",

      description:
        "An eight-week mentorship exploring meditation, grounding, presence and inner stillness.\n\nTogether, we develop a meaningful and sustainable personal meditation practice that supports self-awareness, reflection and your individual spiritual journey.",

      url: appointmentURL(89067741)

    },

    "mentorship-reiki": {

      title: "Reiki Mentorship",

      meta: "6 weeks • $333",

      description:
        "A six-week mentorship exploring Reiki practice, intuitive awareness, energetic ethics and responsible spiritual development.\n\nDesigned to support a grounded and intentional relationship with energy-based practices.",

      url: appointmentURL(89129315)

    },

    "mentorship-tarot": {

      title: "Tarot Mentorship",

      meta: "8 weeks • $300",

      description:
        "An eight-week mentorship designed to help you develop a confident, personal relationship with Tarot.\n\nExplore symbolism, interpretation, intuitive awareness, discernment and ethical reading practices while learning to trust your own understanding of the cards.",

      url: appointmentURL(89129322)

    },

    "mentorship-spiritual-beginner": {

      title: "Spiritual Mentorship",

      meta: "4 weeks • $300",

      description:
        "A four-week mentorship providing a grounded introduction to spirituality, intuition, energetic awareness and personal discernment.\n\nTogether, we explore practices that support your individual spiritual journey, whether you wish to develop your abilities professionally or cultivate spirituality as a personal practice.",

      url: appointmentURL(89129301)

    },

    "mentorship-empath": {

      title: "Empath 101",

      meta: "8 weeks • $300",

      description:
        "An eight-week mentorship for individuals who identify as highly sensitive or empathic.\n\nExplore emotional awareness, personal boundaries, discernment, grounding and the importance of distinguishing your own experiences from your interpretations of others.",

      url: appointmentURL(89067852)

    },

    "mentorship-angelology": {

      title: "Angelology Mentorship",

      meta: "8 weeks • $300",

      description:
        "An eight-week spiritual mentorship exploring angelic traditions, symbolism, devotional practices and personal spiritual connection.\n\nCreate space to develop your own understanding and relationship with angelic spirituality through intentional learning and reflection.",

      url: appointmentURL(89067868)

    },

    "mentorship-shadow": {

      title: "Shadow Work Mentorship",

      meta: "8 weeks • $300",

      description:
        "An eight-week mentorship offering a compassionate space to explore personal patterns, beliefs and aspects of yourself that may have been overlooked or suppressed.\n\nThrough reflective exercises and intentional discussions, we explore self-awareness, authenticity and integration. This mentorship is educational and spiritual in nature and is not psychotherapy.",

      url: appointmentURL(89067873)

    },

    "mentorship-inner-child": {

      title: "Inner Child Mentorship",

      meta: "8 weeks • $300",

      description:
        "An eight-week reflective mentorship exploring your relationship with your younger self, personal experiences, self-compassion and emotional awareness.\n\nActivities are approached gently and at your own pace. This mentorship supports spiritual self-reflection and is not a replacement for professional mental health care.",

      url: appointmentURL(89067886)

    },


    /* ==========================================
       WORKSHOPS
       ========================================== */

    "workshop-spiritual-foundations": {

      title: "Spiritual Foundations Workshop",

      meta: "3-Day Intensive • $180",

      description:
        "An experiential three-day intensive exploring seven areas of spiritual development: awareness, discernment, regulation, boundaries, connection, meaning-making and practice.\n\nDesigned to help you cultivate a grounded, authentic and sustainable relationship with your intuition and spirituality.",

      /* Replace with direct link when available. */

      url: bookingURL

    },


    /* ==========================================
       PRACTICE CIRCLES
       ========================================== */

    "circle-spiritual-dev": {

      title: "The Sacred Development Circle",

      meta: "First Monday monthly • 7:30–10 PM Eastern • 2.5 hours • $25",

      description:
        "A monthly immersive experience for personal and professional spiritual development. Each gathering combines educational discussion, guided exercises, psychic and mediumistic practice, constructive feedback and community connection.\n\nEach month introduces a different focus to develop awareness, discernment, ethical practice and confidence. All experience levels are welcome.\n\nFirst gathering: Monday, January 4, 2027, 7:30–10 PM EST via Zoom. January focus: Intuition, Imagination & Discernment.",

      url: appointmentURL(102199216)

    }

  };


  /* ==========================================
     4. MODAL ELEMENTS
     ========================================== */

  const modal =
    document.getElementById("sessionModal");

  const modalTitle =
    document.getElementById("modalTitle");

  const modalMeta =
    document.getElementById("modalMeta");

  const modalDescription =
    document.getElementById("modalDescription");

  const modalBookBtn =
    document.getElementById("modalBookBtn");

  const modalClose =
    modal ? modal.querySelector(".modal-close") : null;


  if (
    !modal ||
    !modalTitle ||
    !modalMeta ||
    !modalDescription ||
    !modalBookBtn ||
    !modalClose
  ) {

    console.error("Booking modal elements are missing.");

    return;

  }


  /* ==========================================
     5. MODAL STATE
     ========================================== */

  let currentBookingURL = bookingURL;

  let previouslyFocusedElement = null;

  let previousOverflow = "";

  modal.setAttribute("aria-hidden", "true");


  /* ==========================================
     6. OPEN SESSION MODAL
     ========================================== */

  function openSession(sessionKey, trigger) {

    const session = sessions[sessionKey];

    if (!session) {

      console.error(
        "Session information not found:",
        sessionKey
      );

      return;

    }

    previouslyFocusedElement = trigger;

    modalTitle.textContent = session.title;

    modalMeta.textContent = session.meta;

    modalDescription.textContent = session.description;

    currentBookingURL = session.url || bookingURL;

    modalBookBtn.textContent =
      sessionKey === "workshop-spiritual-foundations"
      && currentBookingURL === bookingURL
        ? "View Scheduling Options"
        : "Book Now";

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    modalClose.focus();

  }


  /* ==========================================
     7. INDIVIDUAL SESSION BUTTONS
     ========================================== */

  document.querySelectorAll(".session-card .session-btn")
    .forEach(button => {

      const card = button.closest(".session-card");

      if (!card) return;

      const sessionKey = card.dataset.session;

      if (!sessions[sessionKey]) {

        console.error(
          "Missing session data:",
          sessionKey
        );

        return;

      }

      button.setAttribute(
        "aria-label",
        `View ${sessions[sessionKey].title}`
      );

      button.addEventListener("click", event => {

        event.stopPropagation();

        openSession(sessionKey, button);

      });

    });


  /* ==========================================
     8. DIRECT BOOK NOW BUTTON
     ========================================== */

  modalBookBtn.addEventListener("click", event => {

    event.stopPropagation();

    window.open(
      currentBookingURL,
      "_blank",
      "noopener,noreferrer"
    );

  });


  /* ==========================================
     9. CLOSE SESSION MODAL
     ========================================== */

  function closeModal() {

    if (!modal.classList.contains("active")) return;

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = previousOverflow;

    if (previouslyFocusedElement) {

      previouslyFocusedElement.focus();

    }

    previouslyFocusedElement = null;

  }

  modalClose.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {

    if (event.target === modal) {

      closeModal();

    }

  });


  /* ==========================================
     10. KEYBOARD ACCESSIBILITY
     ========================================== */

  document.addEventListener("keydown", event => {

    if (!modal.classList.contains("active")) return;

    if (event.key === "Escape") {

      closeModal();

      return;

    }

    if (event.key === "Tab") {

      const firstElement = modalClose;

      const lastElement = modalBookBtn;

      if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {

        event.preventDefault();

        lastElement.focus();

      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {

        event.preventDefault();

        firstElement.focus();

      }

    }

  });


  /* ==========================================
     11. DIRECT MENTORSHIP SECTION LINKS
     ========================================== */

  if (window.location.hash === "#mentorship") {

    const mentorship =
      document.getElementById("mentorship");

    if (mentorship) {

      mentorship.classList.add("open");

      const mentorshipHeader =
        mentorship.querySelector(".category-header");

      if (mentorshipHeader) {

        mentorshipHeader.setAttribute(
          "aria-expanded",
          "true"
        );

      }

    }

  }

});

/* END OF BOOKING JAVASCRIPT */
