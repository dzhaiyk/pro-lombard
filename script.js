let currentLang = 'ru';
let texts = {};
let rates = {};

async function loadData() {
    try {
        const [ru, kz, loadedRates] = await Promise.all([
            fetch('data/ru.json').then(res => res.json()),
            fetch('data/kz.json').then(res => res.json()),
            fetch('data/rates.json').then(res => res.json())
        ]);

        texts = { ru, kz };
        rates = loadedRates;
        switchLang(currentLang);
        document.body.classList.add('is-ready');
    } catch (error) {
        console.error('Unable to load site data:', error);
        document.body.classList.add('has-load-error');
    }
}

function getLocalizedText(key) {
    return texts[currentLang]?.[key] || texts.ru?.[key] || '';
}

function updateLanguageSwitch() {
    document.querySelectorAll('[data-lang]').forEach(button => {
        const isActive = button.dataset.lang === currentLang;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    document.documentElement.lang = currentLang === 'kz' ? 'kk' : 'ru';
}

function createIcon(className) {
    const icon = document.createElement('i');
    icon.className = className;
    icon.setAttribute('aria-hidden', 'true');
    return icon;
}

function renderBranches(branches) {
    const branchesList = document.getElementById('branches-list');
    branchesList.replaceChildren();
    branchesList.classList.toggle('is-empty', branches.length === 0);
    branchesList.setAttribute('aria-busy', 'false');

    branches.forEach(branch => {
        const item = document.createElement('li');
        item.className = 'branch-card';

        const icon = createIcon('fas fa-map-marker-alt branch-card__icon');
        const details = document.createElement('div');
        details.className = 'branch-card__details';

        const address = document.createElement('span');
        address.className = 'branch-card__address';
        address.textContent = branch.address;

        const hours = document.createElement('span');
        hours.className = 'branch-card__hours';
        hours.textContent = branch.hours;

        const mapLink = document.createElement('a');
        mapLink.className = 'branch-card__map-link';
        mapLink.href = branch.gis_link;
        mapLink.textContent = '2GIS';

        details.append(address, hours);
        item.append(icon, details, mapLink);
        branchesList.appendChild(item);
    });
}

function renderDocuments(documents) {
    const docsList = document.getElementById('documents');
    docsList.replaceChildren();
    docsList.classList.toggle('is-empty', documents.length === 0);
    docsList.setAttribute('aria-busy', 'false');

    documents.forEach(doc => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'document-link';
        link.href = `/uploads/${doc.file}`;

        const icon = createIcon('far fa-file-lines');
        const name = document.createElement('span');
        name.textContent = doc.name;
        const arrow = createIcon('fas fa-arrow-up-right-from-square');

        link.append(icon, name, arrow);
        item.appendChild(link);
        docsList.appendChild(item);
    });
}

function switchLang(lang) {
    if (!texts.ru) return;

    currentLang = texts[lang] ? lang : 'ru';
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        element.innerHTML = getLocalizedText(key);
    });

    renderBranches(texts[currentLang].branches || []);
    renderDocuments(texts[currentLang].documents || []);
    updateLanguageSwitch();
}

function setCalculatorResult(message, state) {
    const result = document.getElementById('result');
    result.textContent = message;
    result.dataset.state = state;
}

function calculateLoan() {
    const proba = document.getElementById('proba').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const days = parseInt(document.getElementById('days').value, 10);

    if (isNaN(weight) || isNaN(days)) {
        setCalculatorResult(getLocalizedText('error') || 'Ошибка ввода.', 'error');
        return;
    }

    const rate = rates[proba] || 0;
    const percent = rates.percent || 0.3;
    const summa = rate * weight;
    const komissiya = summa * (percent / 100) * days;
    const vozvrat = summa + komissiya;
    const loanLabel = getLocalizedText('loan_sum') || 'Сумма займа';
    const returnLabel = getLocalizedText('return_sum') || 'К возврату';

    setCalculatorResult(`${loanLabel}: ${summa} тг. ${returnLabel}: ${vozvrat} тг.`, 'success');
}

window.onload = loadData;
