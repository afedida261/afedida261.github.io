(function () {
  var projects = Array.prototype.slice.call(document.querySelectorAll('[data-project]'));

  function closeProject(project) {
    var trigger = project.querySelector('.project-trigger');
    var panel = project.querySelector('.project-panel');
    var toggle = project.querySelector('.project-toggle');

    trigger.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    toggle.textContent = '+';
  }

  projects.forEach(function (project) {
    var trigger = project.querySelector('.project-trigger');
    var panel = project.querySelector('.project-panel');
    var toggle = project.querySelector('.project-toggle');

    trigger.addEventListener('click', function () {
      var willOpen = trigger.getAttribute('aria-expanded') !== 'true';

      projects.forEach(closeProject);

      if (willOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        toggle.textContent = '-';
      }
    });
  });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    document.body.classList.add('motion-ready');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('[data-reveal]').forEach(function (element) {
      observer.observe(element);
    });
  }
}());
