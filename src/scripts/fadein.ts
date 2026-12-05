if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("fade-in");
      observer.unobserve(target);
    }
  });

  document.querySelectorAll("[data-fade-in]").forEach((element) => observer.observe(element));
}
