// =====================================================
// Portfolio Interactions
// =====================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Loader ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 400);
  });
  // fallback in case load event already fired
  setTimeout(() => loader.classList.add('hidden'), 1800);

  /* ---------- Custom cursor ---------- */
  const cursorDot = document.getElementById('cursorDot');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .project-card, .skill-bar-item').forEach(el => {
      el.addEventListener('mouseenter', () => cursorDot.classList.add('grow'));
      el.addEventListener('mouseleave', () => cursorDot.classList.remove('grow'));
    });
  }

  /* ---------- Navbar scroll state + active link ---------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);

    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active-link', link.getAttribute('href') === '#' + current);
    });
  });

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinksWrap = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksWrap.classList.toggle('mobile-open');
  });
  navLinksWrap.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinksWrap.classList.remove('mobile-open');
    });
  });

  /* ---------- Hero terminal typing effect ---------- */
  const line1 = document.getElementById('typeLine1');
  const line2 = document.getElementById('typeLine2');
  const text1 = 'Raunak Pandey — Data Analyst';
  const text2 = JSON.stringify(
    { tools: ['Power BI', 'SQL', 'Excel'], python: ['Pandas', 'NumPy', 'Matplotlib'] },
    null, 2
  );

  function typeText(el, text, speed, callback) {
    let i = 0;
    (function tick() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i++;
        setTimeout(tick, speed);
      } else if (callback) {
        callback();
      }
    })();
  }

  setTimeout(() => {
    typeText(line1, text1, 40, () => {
      setTimeout(() => typeText(line2, text2, 8), 300);
    });
  }, 1000);

  /* ---------- Animated stat counters ---------- */
  const statNums = document.querySelectorAll('.stat-num');
  let statsAnimated = false;
  function animateStats() {
    if (statsAnimated) return;
    statsAnimated = true;
    statNums.forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      let cur = 0;
      const step = Math.max(1, Math.round(target / 50));
      const iv = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(iv); }
        el.textContent = cur;
      }, 30);
    });
  }
  setTimeout(animateStats, 1200);

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Skill bar fill on scroll ---------- */
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  skillBars.forEach(bar => skillObserver.observe(bar));

  /* ---------- Project filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('hidden-card', !match);
      });
    });
  });

  /* ---------- Testimonial slider (only runs if section exists) ---------- */
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('sliderDots');
  if (track && dotsWrap) {
    const cards = track.children;
    let sIndex = 0;

    for (let i = 0; i < cards.length; i++) {
      const dot = document.createElement('button');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsWrap.appendChild(dot);
    }
    const dots = dotsWrap.children;

    function goToSlide(i) {
      sIndex = i;
      track.style.transform = `translateX(-${i * 100}%)`;
      [...dots].forEach((d, idx) => d.classList.toggle('active', idx === i));
    }

    let autoSlide = setInterval(() => {
      goToSlide((sIndex + 1) % cards.length);
    }, 5000);

    track.addEventListener('mouseenter', () => clearInterval(autoSlide));
    track.addEventListener('mouseleave', () => {
      autoSlide = setInterval(() => goToSlide((sIndex + 1) % cards.length), 5000);
    });
  }

  /* ---------- Contact form with EmailJS ---------- */
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    note.textContent = "Sending...";

    emailjs.sendForm(
        "service_o7hcst6",
        "template_1ka4ohn",
        this
    ).then(function () {

        note.style.color = "#00ff99";
        note.textContent = "✓ Message sent successfully!";
        form.reset();

    }).catch(function (error) {

        note.style.color = "red";
        note.textContent = "❌ Failed to send message.";
        console.log(error);

    });
});
  /* ---------- Back to top / footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Project card tilt on hover (desktop) ---------- */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    projectCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y / rect.height) - 0.5) * -8;
        const rotateY = ((x / rect.width) - 0.5) * 8;
        card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

});
