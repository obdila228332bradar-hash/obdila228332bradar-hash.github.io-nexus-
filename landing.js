function get(id) { return document.getElementById(id); }

get('mBtn').onclick = function() {
  get('mBtn').classList.add('active');
  get('yBtn').classList.remove('active');
  document.querySelectorAll('.pval').forEach(function(el) {
    el.textContent = '$' + el.getAttribute('data-m');
  });
};

get('yBtn').onclick = function() {
  get('yBtn').classList.add('active');
  get('mBtn').classList.remove('active');
  document.querySelectorAll('.pval').forEach(function(el) {
    el.textContent = '$' + el.getAttribute('data-y');
  });
};

function openM() {
  get('doneMsg').style.display = 'none';
  get('modal').classList.add('show');
}

get('openBtn').onclick = openM;
get('heroCta').onclick = openM;
document.querySelectorAll('.plan-btn').forEach(function(b) { b.onclick = openM; });
get('closeBtn').onclick = function() { get('modal').classList.remove('show'); };

get('sendBtn').onclick = function() {
  if (get('email').value.indexOf('@') === -1) return;
  get('doneMsg').style.display = 'block';
  setTimeout(function() { get('modal').classList.remove('show'); }, 1500);
};
