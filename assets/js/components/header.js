/* Symbology — Header */

const pages = [
    { title: 'Главная', path: '' },
    { title: 'Правила', path: 'rules.html' },
    { title: 'Лекции', path: 'lectures.html' },
    { title: 'Дополнительные материалы', path: 'materials.html' }
];

const baseURL = new URL('../../../', import.meta.url);

export function initHeader() {
    const header = document.querySelector('[data-header]');

    if (!header) return;

    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Основная навигация');

    const currentPath = location.pathname.replace(/index\.html$/, '');

    pages.forEach(page => {
        const link = document.createElement('a');
        const url = new URL(page.path, baseURL);

        link.href = url.href;
        link.textContent = page.title;

        if (currentPath === url.pathname) {
            link.setAttribute('aria-current', 'page');
        }

        nav.appendChild(link);
    });

    header.replaceChildren(nav);
}
