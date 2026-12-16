// Loads public repos of the configured GitHub user from the GitHub API.
(function () {
  var USER = 'apachecom40net';
  var list = document.getElementById('repo-list');
  var status = document.getElementById('status');

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  fetch('https://api.github.com/users/' + USER + '/repos?type=owner&sort=updated&per_page=100')
    .then(function (r) {
      if (!r.ok) throw new Error('GitHub API returned ' + r.status);
      return r.json();
    })
    .then(function (repos) {
      var publicRepos = repos.filter(function (r) { return !r.private; });
      status.textContent = publicRepos.length + ' public repositories';
      publicRepos.forEach(function (repo) {
        var li = el('li', 'repo-item');
        var a = el('a', null, repo.name);
        a.href = repo.html_url;
        a.target = '_blank';
        a.rel = 'noopener';
        li.appendChild(a);
        var created = el('p', 'repo-date',
          'Created: ' + new Date(repo.created_at).toLocaleDateString('en-CA'));
        li.appendChild(created);
        if (repo.description) li.appendChild(el('p', 'repo-desc', repo.description));
        list.appendChild(li);
      });
    })
    .catch(function (err) {
      status.textContent = 'Could not load repositories: ' + err.message;
    });
})();
