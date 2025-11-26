document.addEventListener("DOMContentLoaded", () => {
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
  gsap.registerPlugin(ScrollTrigger);
  const stickySection = document.querySelector(".sticky");
  const totalStickyHeight = window.innerHeight * 4;
  // Split text into spans
  const introParagraph = document.querySelectorAll(".intro-col p");
  introParagraph.forEach((paragraph) => {
    const text = paragraph.textContent;
    paragraph.innerHTML = text
      .split(/(\s+)/)
      .map((part) => {
        if (part.trim() === "") return part;
        return part
          .split("")
          .map(
            (char) =>
              `<span style="opacity: 0; display: inline-block;">${char}</span>`
          )
          .join("");
      })
      .join("");
  });

  // // Flicker animation for intro text
  function flickerAnimation(targets, toOpacity) {
    gsap.to(targets, {
      opacity: toOpacity,
      duration: 0.05,
      stagger: {
        amount: 0.3,
        from: "random",
      },
    });
  }
  // // Flicker ScrollTrigger
  ScrollTrigger.create({
    trigger: stickySection,
    start: "top top",
    end: () => `${window.innerHeight * 3}`,
    onEnter: () => flickerAnimation(".intro-col p span", 1),
    onLeave: () => flickerAnimation(".intro-col p span", 0),
    onEnterBack: () => flickerAnimation(".intro-col p span", 1),
    onLeaveBack: () => flickerAnimation(".intro-col p span", 0),
  });
  // // Main timeline for pinned section
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: stickySection,
      start: "top top",
      end: () => `+=${totalStickyHeight}`,
      scrub: true,
      pin: true,
      // markers: true
    },
  });

  tl.to(".img-1 img", { scale: 1.125, ease: "none" }, 0);
  tl.to(
    ".img-2",
    {
      clipPath: "polygon(0% 0%,100% 0%,100% 100%,0% 100%)",
      ease: "none",
      onUpdate: function () {
        const progress = this.progress();
        gsap.set(".img-2", {
          clipPath: `polygon(
            ${gsap.utils.interpolate(
              40,
              0,
              progress
            )}% ${gsap.utils.interpolate(25, 0, progress)}%,
            ${gsap.utils.interpolate(
              60,
              100,
              progress
            )}% ${gsap.utils.interpolate(25, 0, progress)}%,
            ${gsap.utils.interpolate(
              60,
              100,
              progress
            )}% ${gsap.utils.interpolate(75, 100, progress)}%,
            ${gsap.utils.interpolate(
              40,
              0,
              progress
            )}% ${gsap.utils.interpolate(75, 100, progress)}%
        )`,
        });
      },
    },
    1
  );
  // // scale img-2
  tl.to(".img-2 img", { scale: 1.125, ease: "none" }, 1);
  tl.to(
    ".img-3",
    {
      clipPath: "polygon(0% 0%,100% 0%,100% 100%,0% 100%)",
      ease: "none",
      onUpdate: function () {
        const progress = this.progress();
        gsap.set(".img-3", {
          clipPath: `polygon(
            ${gsap.utils.interpolate(
              50,
              0,
              progress
            )}% ${gsap.utils.interpolate(50, 0, progress)}%,
            ${gsap.utils.interpolate(
              50,
              100,
              progress
            )}% ${gsap.utils.interpolate(50, 0, progress)}%,
            ${gsap.utils.interpolate(
              50,
              100,
              progress
            )}% ${gsap.utils.interpolate(50, 100, progress)}%,
            ${gsap.utils.interpolate(
              50,
              0,
              progress
            )}% ${gsap.utils.interpolate(50, 100, progress)}%
          )`,
        });
      },
    },
    2
  );
  tl.to(".img-3 img", { scale: 1.125, ease: "none" }, 2);
  tl.to(
    ".img-2 img",
    {
      scale: 1.25,
      ease: "none",
    },
    3
  );
  let tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: stickySection,
      start: () => `${window.innerHeight * 4.5}`,
      end: () => `${window.innerHeight * 5.5}`,
      scrub: true,
      toggleActions: "play reverse play reverse",
      // markers: true
    },
  });

  tl2.to(".copy", {
    delay: 1,
    rotationY: 0,
    scale: 1,
    opacity: 1,
    duration: 1,
    ease: "power2.out",
  });
});
