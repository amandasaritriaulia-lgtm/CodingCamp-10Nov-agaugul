/* script.js - fitur:
   - tambah tugas (enter + tombol)
   - toggle selesai
   - edit tugas sederhana
   - hapus tugas
   - aksesibilitas dasar
*/

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('taskForm');
  const input = document.getElementById('taskInput');
  const list = document.getElementById('taskList');

  // tambah tugas lewat form (enter / button)
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    addTaskFromInput();
  });

  function addTaskFromInput(){
    const text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }
    const item = createTaskItem(text);
    list.prepend(item); // tampilkan paling atas
    input.value = '';
    input.focus();
  }

  // buat elemen task
  function createTaskItem(text){
    const li = document.createElement('li');
    li.className = 'task-item';

    // left: checkbox-like + text
    const left = document.createElement('div');
    left.className = 'task-left';

    const check = document.createElement('button');
    check.className = 'check';
    check.setAttribute('aria-label', 'tandai selesai');
    check.innerHTML = ''; // bisa diganti icon

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = text;
    span.title = text;

    left.appendChild(check);
    left.appendChild(span);

    // actions: edit + delete
    const actions = document.createElement('div');
    actions.className = 'actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-edit';
    editBtn.type = 'button';
    editBtn.textContent = 'edit';

    const delBtn = document.createElement('button');
    delBtn.className = 'btn btn-delete';
    delBtn.type = 'button';
    delBtn.textContent = 'hapus';

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(left);
    li.appendChild(actions);

    // event: toggle done
    check.addEventListener('click', () => {
      li.classList.toggle('done');
      // accessibility announce
      const done = li.classList.contains('done') ? 'selesai' : 'belum selesai';
      li.setAttribute('aria-label', `${text} — ${done}`);
    });

    // event: delete
    delBtn.addEventListener('click', () => {
      li.remove();
    });

    // event: edit (inline simple)
    editBtn.addEventListener('click', () => {
      startEdit(li, span);
    });

    // double click text juga toggle done (opsional)
    span.addEventListener('dblclick', () => {
      li.classList.toggle('done');
    });

    return li;
  }

  // fungsi edit inline sederhana
  function startEdit(li, span){
    const original = span.textContent;
    const inputEdit = document.createElement('input');
    inputEdit.type = 'text';
    inputEdit.value = original;
    inputEdit.className = 'task-text';
    inputEdit.style.padding = '6px';
    inputEdit.style.borderRadius = '6px';

    // ganti span dengan input
    span.replaceWith(inputEdit);
    inputEdit.focus();
    // pilih semua teks
    inputEdit.setSelectionRange(0, inputEdit.value.length);

    function finish(save){
      if (save) {
        const val = inputEdit.value.trim();
        if (val) {
          span.textContent = val;
          span.title = val;
        }
      }
      inputEdit.replaceWith(span);
    }

    // simpan saat enter, batalkan esc, simpan blur
    inputEdit.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { finish(true); }
      else if (e.key === 'Escape') { finish(false); }
    });

    inputEdit.addEventListener('blur', () => finish(true));
  }

  // contoh: tambahkan beberapa tugas demo (opsional)
  // ['belajar js', 'mengerjakan tugas', 'belanja bahan'].forEach(t => list.appendChild(createTaskItem(t)));
});