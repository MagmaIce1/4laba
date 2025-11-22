const merchPrices = {
    't-shirt': 1500,
    'hoodie': 3000,
    'cap': 800,
    'poster': 300,
    'cd': 500
};

const itemNames = {
    't-shirt': 'Футболка',
    'hoodie': 'Толстовка',
    'cap': 'Кепка',
    'poster': 'Постер группы',
    'cd': 'CD-альбом'
};

document.addEventListener('DOMContentLoaded', function () {
    // Инициализация калькулятора
    initCalculator();
});

function initCalculator() {
    const calculateBtn = document.getElementById('cost-button');
    calculateBtn.addEventListener('click', calculateOrder);
}

function calculateOrder() {
    const itemType = document.getElementById('item-type').value;
    const quantity = parseInt(document.getElementById('quantity').value);
    const size = document.getElementById('size').value;

    if (!itemType) {
        showError('Выберите тип товара');
        return;
    }

    // Базовая стоимость
    let basePrice = merchPrices[itemType];
    let total = basePrice * quantity;

    // Показываем результат с анимацией
    showResult(itemType, quantity, size, total);
}

function showResult(itemType, quantity, size, total) {
    const itemName = document.getElementById('item-name');
    const itemQuantity = document.getElementById('item-quantity');
    const itemSize = document.getElementById('item-size');
    const totalCost = document.getElementById('total-cost');

    // Заполняем данные
    itemName.textContent = itemNames[itemType];
    itemQuantity.textContent = quantity;
    itemSize.textContent = size;

    // Анимация цифры
    animateValue(totalCost, 0, total, 1000);
}

function animateValue(element, start, end, duration) {
    const startValue = start;
    const range = end - start;
    const startTime = Date.now();

    const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(startValue + range * progress);

        element.textContent = value.toLocaleString('ru-RU');

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    };

    requestAnimationFrame(animate);
}

function showError(message) {
    alert(message);
}