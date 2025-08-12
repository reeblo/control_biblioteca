//incluir la barra de navegacion y footer
fetch('navbar.html').then(r => r.text()).then(t => document.getElementById('navbar-include').innerHTML = t);
fetch('footer.html').then(r => r.text()).then(t => document.getElementById('footer-include').innerHTML = t);
