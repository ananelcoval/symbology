/* Symbology — Footer */

const items = [
    {
        label: 'Журнал предмета',
        icon: 0xe967,
        url: null
    },
    {
        label: 'Связаться с преподавателем',
        icon: 0xe965,
        url: null
    },
    {
        label: 'Кафедра практической магии',
        image: new URL(
            '../../images/icons/practical-magic.svg',
            import.meta.url
        ).href,
        url: 'https://dhog.org/chairs/1'
    },
    {
        label: 'Отправить домашнее задание',
        icon: 0xe960,
        url: null
    },
    {
        label: 'Учебное крыло',
        icon: 0xe905,
        url: 'https://dhog.org/subjects'
    }
];

export function initFooter() {
    const footer = document.querySelector('.site-footer');

    if (!footer) return;

    const nav = document.createElement('nav');
    nav.className = 'footer-nav';
    nav.setAttribute('aria-label', 'Учебная навигация');

    items.forEach(item => {
        const element = document.createElement(
            item.url ? 'a' : 'span'
        );

        element.className = 'footer-link';

        if (item.url) {
            element.href = item.url;
        } else {
            element.setAttribute('aria-disabled', 'true');
        }

        if (item.image) {
            element.classList.add('footer-chair');
            element.setAttribute('aria-label', item.label);
            element.title = item.label;

            const image = document.createElement('img');
            image.className = 'footer-chair__image';
            image.src = item.image;
            image.alt = '';

            element.appendChild(image);
        } else {
            const icon = document.createElement('span');
            icon.className = 'footer-icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.textContent = String.fromCodePoint(item.icon);

            const label = document.createElement('span');
            label.className = 'footer-label';
            label.textContent = item.label;

            element.append(icon, label);
        }

        nav.appendChild(element);
    });

    footer.replaceChildren(nav);
}
