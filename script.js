/* READY PH - small, accessible page interactions */

// Mobile navigation: show or hide the page links.
const menuButton = document.querySelector('.menu-toggle');
const siteNavigation = document.querySelector('.site-nav');

if (menuButton && siteNavigation) {
  menuButton.addEventListener('click', function () {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    siteNavigation.classList.toggle('is-open');
    menuButton.textContent = isOpen ? 'Menu' : 'Close menu';
  });

  // Close the mobile menu after a visitor chooses a page.
  siteNavigation.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menuButton.setAttribute('aria-expanded', 'false');
      siteNavigation.classList.remove('is-open');
      menuButton.textContent = 'Menu';
    });
  });
}

// Go-bag checklist: remember checked items in this browser only.
const checklist = document.querySelector('.checkgrid');

if (checklist) {
  const items = Array.from(checklist.querySelectorAll('input[type="checkbox"]'));
  const progress = document.querySelector('#checklist-progress');
  const storageKey = 'readyPhGoBagChecklist';

  function updateProgress() {
    const completed = items.filter(function (item) { return item.checked; }).length;
    if (progress) {
      progress.textContent = completed + ' of ' + items.length + ' items checked';
    }
  }

  try {
    const savedItems = JSON.parse(localStorage.getItem(storageKey) || '[]');
    items.forEach(function (item, index) {
      item.checked = savedItems[index] === true;
    });
  } catch (error) {
    // The checklist still works if browser storage is unavailable.
  }

  items.forEach(function (item) {
    item.addEventListener('change', function () {
      try {
        localStorage.setItem(storageKey, JSON.stringify(items.map(function (box) {
          return box.checked;
        })));
      } catch (error) {
        // Saving is optional; checking items remains available.
      }
      updateProgress();
    });
  });

  const markAllButton = document.querySelector('#mark-all');
  const clearButton = document.querySelector('#clear-checklist');
  const printButton = document.querySelector('#print-checklist');

  if (markAllButton) {
    markAllButton.addEventListener('click', function () {
      items.forEach(function (item) { item.checked = true; });
      checklist.dispatchEvent(new Event('change', { bubbles: true }));
      try { localStorage.setItem(storageKey, JSON.stringify(items.map(function () { return true; }))); } catch (error) {}
      updateProgress();
    });
  }

  if (clearButton) {
    clearButton.addEventListener('click', function () {
      items.forEach(function (item) { item.checked = false; });
      try { localStorage.removeItem(storageKey); } catch (error) {}
      updateProgress();
    });
  }

  if (printButton) {
    printButton.addEventListener('click', function () { window.print(); });
  }

  updateProgress();
}

// Family plan worksheet: print a paper copy for household use.
const printPlanButton = document.querySelector('#print-family-plan');
if (printPlanButton) {
  printPlanButton.addEventListener('click', function () { window.print(); });
}
