// Simple JS for interactive boxes (vanilla JS)
// Click a box to expand/collapse. Inside, clicking color/size logs the selection (can be extended).

document.addEventListener('DOMContentLoaded', function() {
  const boxes = document.querySelectorAll('.box');

  boxes.forEach(box => {
    const content = box.querySelector('.box-content');
    box.addEventListener('click', function(e) {
      // Prevent clicks on inner buttons from toggling twice
      if (e.target.closest('button')) return;

      const isExpanded = box.classList.contains('expanded');

      // Collapse any other open boxes (optional — matches many UI examples)
      boxes.forEach(b => {
        if (b !== box) {
          b.classList.remove('expanded');
          b.querySelector('.box-content').setAttribute('aria-hidden', 'true');
        }
      });

      if (!isExpanded) {
        box.classList.add('expanded');
        content.setAttribute('aria-hidden', 'false');
      } else {
        box.classList.remove('expanded');
        content.setAttribute('aria-hidden', 'true');
      }
    });

    // Color and Size button handlers
    const colorButtons = box.querySelectorAll('.color');
    colorButtons.forEach(btn => {
      btn.addEventListener('click', function(ev) {
        ev.stopPropagation(); // prevent box toggle
        const color = btn.getAttribute('data-color');
        // For demo we briefly show selection by adding a simple outline & log to console
        colorButtons.forEach(b => b.style.outline = 'none');
        btn.style.outline = '3px solid rgba(37,99,235,0.12)';
        console.log('Selected color:', color);
      });
    });

    const sizeButtons = box.querySelectorAll('.size');
    sizeButtons.forEach(sb => {
      sb.addEventListener('click', function(ev) {
        ev.stopPropagation();
        const size = sb.getAttribute('data-size');
        // Visual feedback
        sizeButtons.forEach(s => s.classList.remove('selected'));
        sb.classList.add('selected');
        console.log('Selected size:', size);
      });
    });
  });

  // Accessibility: allow toggling with Enter/Space when focused
  document.querySelectorAll('.box').forEach(b => {
    b.setAttribute('tabindex', '0');
    b.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        b.click();
      }
    });
  });
});
