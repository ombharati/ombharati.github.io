/**
 * Om Bharati - Digital Résumé
 * Clipboard copy helper for the email row.
 */

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn-copy-email');
    if (!btn) return;

    const label = document.getElementById('copy-status-text');
    const feedback = document.getElementById('copy-feedback');
    const email = 'i.ombharati@gmail.com';
    let timer = null;

    btn.addEventListener('click', async () => {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(email);
            } else {
                const ta = document.createElement('textarea');
                ta.value = email;
                ta.setAttribute('readonly', '');
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            btn.classList.add('copied');
            if (label) label.textContent = 'Copied';
            if (feedback) feedback.textContent = 'i.ombharati@gmail.com copied to clipboard.';
            clearTimeout(timer);
            timer = setTimeout(() => {
                btn.classList.remove('copied');
                if (label) label.textContent = 'Copy';
                if (feedback) feedback.textContent = '';
            }, 2200);
        } catch (err) {
            console.error('Failed to copy email:', err);
            if (feedback) feedback.textContent = 'Copy i.ombharati@gmail.com manually.';
        }
    });
});
