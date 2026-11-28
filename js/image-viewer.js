(() => {
    'use strict';
    const viewer = document.getElementById('image-viewer');
    if (!viewer || typeof viewer.showModal !== 'function') return;
    const image = viewer.querySelector('[data-viewer-image]');
    const title = viewer.querySelector('[data-viewer-title]');
    const original = viewer.querySelector('[data-viewer-original]');
    let opener;

    document.querySelectorAll('a[data-image-viewer]').forEach((link) => {
        link.addEventListener('click', (event) => {
            if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            opener = link;
            const thumbnail = link.querySelector('img');
            image.src = link.href;
            image.alt = thumbnail ? thumbnail.alt : link.dataset.imageTitle;
            title.textContent = link.dataset.imageTitle || 'Image preview';
            original.href = link.href;
            viewer.showModal();
            document.body.classList.add('image-viewer-open');
        });
    });
    viewer.querySelector('[data-viewer-close]').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (event) => {
        const bounds = viewer.getBoundingClientRect();
        if (event.target === viewer && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) viewer.close();
    });
    viewer.addEventListener('close', () => {
        document.body.classList.remove('image-viewer-open');
        image.removeAttribute('src');
        if (opener) opener.focus({ preventScroll: true });
    });
})();
