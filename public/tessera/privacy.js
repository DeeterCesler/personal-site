document.getElementById('no').addEventListener('click', async () => {
  const said = document.getElementById('said');
  try {
    const r = await fetch('./stop', { method: 'POST' });
    if (!r.ok) throw new Error('refused');
    try { localStorage.setItem('tessera-ga', 'no'); } catch { /* storage is blocked, and the server has already said yes */ }
    said.textContent = 'Done. We will not count you in this browser.';
  } catch {
    said.textContent = 'That did not work. Please try again in a minute.';
  }
});
