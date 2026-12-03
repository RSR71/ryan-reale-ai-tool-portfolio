// Return button for every demo: goes back to the portfolio page the visitor came from.
// Came from the homepage -> "Back to projects"; from a case study -> "Back to case study".
// Opened directly (no portfolio referrer) -> the link keeps its fallback href to the case study.
(function () {
  var a = document.getElementById('back-to-portfolio');
  if (!a) return;
  var startLen = history.length;
  var ref = document.referrer;
  var root = new URL('../../', location.href).href;
  if (!ref || ref.indexOf(root) !== 0 || ref.indexOf(root + 'demos/') === 0) {
    a.innerHTML = '&larr; Case study';
    return;
  }
  var refPath = ref.split('#')[0].split('?')[0];
  a.innerHTML = refPath.indexOf(root + 'projects/') === 0 ? '&larr; Back to case study' : '&larr; Back to projects';
  a.href = ref;
  a.addEventListener('click', function (e) {
    // history.back() restores the visitor's scroll position, but only if the demo
    // has not added history entries of its own; otherwise load the page directly.
    if (history.length === startLen) { e.preventDefault(); history.back(); }
  });
})();
