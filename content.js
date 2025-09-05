function injectCopyButton() {
  if (
    !document.body.classList.contains('controller-issues') ||
    !document.body.classList.contains('action-show')
  )
    return;

  const outer = document.querySelector('#content .subject > div');
  if (!outer) return;
  const h3 = document.querySelector('#content .subject h3');
  if (!h3 || h3.dataset.copyBtnAttached) return; 

  outer.className = 'outer-copy-btn';

  const btn = document.createElement('button');
  btn.textContent = '📋 Copy';
  btn.className = 'copy-btn';

  btn.addEventListener('click', async () => {
    await navigator.clipboard.writeText(h3.textContent.trim());
    btn.textContent = '✅ Copied';
    setTimeout(() => (btn.textContent = '📋 Copy'), 1200);
  });

  h3.after(btn);
  h3.dataset.copyBtnAttached = '1';
}

// chạy lúc tải + khi DOM thay đổi (Redmine đôi khi dùng PJAX/Turbolinks)
injectCopyButton();
const mo = new MutationObserver(() => injectCopyButton());
mo.observe(document.documentElement, { childList: true, subtree: true });
