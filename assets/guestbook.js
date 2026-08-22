(function () {
  'use strict';
  const giscusConfig = {
    repo: 'bottlemagic/bladekeep-nwn',
    repoId: 'R_kgDOUA2Yag',
    discussionNumber: '1'
  };
  const mount = document.querySelector('#giscusMount');
  if (!mount || !giscusConfig.repoId || !giscusConfig.discussionNumber) return;
  mount.replaceChildren();
  const script = document.createElement('script');
  script.src = 'https://giscus.app/client.js';
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.setAttribute('data-repo', giscusConfig.repo);
  script.setAttribute('data-repo-id', giscusConfig.repoId);
  script.setAttribute('data-mapping', 'number');
  script.setAttribute('data-term', giscusConfig.discussionNumber);
  script.setAttribute('data-reactions-enabled', '1');
  script.setAttribute('data-emit-metadata', '0');
  script.setAttribute('data-input-position', 'top');
  script.setAttribute('data-theme', 'dark');
  script.setAttribute('data-lang', 'en');
  script.setAttribute('data-loading', 'lazy');
  mount.appendChild(script);
  const light = document.querySelector('.giscus-light');
  if (light) light.textContent = 'CARRIER ONLINE';
}());
