$(document).ready(function() {
    console.log("🚀 Система ініціалізована. Пошук воїнів у матросках...");
    // винесення логіки в окрему функцію
    function swapCharacterImage(element, targetType) {
        try {
            const $img = $(element);
            const hoverSrc = $img.data('hover');
            const originalSrc = $img.data('initial');
            //обробка виключної ситуації якщо немає даних для заміни
            if (!hoverSrc) {
                throw new Error("Атрибут data-hover не знайдено для елемента: " + $img.attr('alt'));
            }
            // Визначення, яку картинку ставити
            const newSrc = (targetType === 'hover') ? hoverSrc : originalSrc;
            console.log(`📸 Зміна стану на [${targetType}]. Файл: ${newSrc}`);
            // Анімація заміни
            $img.stop().animate({ opacity: 0.3 }, 200, function() {
                $img.attr('src', newSrc);
                $img.animate({ opacity: 1 }, 200);
            });
        } catch (error) {
            // Виведення помилки в консоль
            console.error("❌ Помилка трансформації: ", error.message);
        }
    }
    // Основний цикл ініціалізації
    $('.character-img').each(function() {
        const $this = $(this); 
        // Зберігання початкового шляху один раз при завантаженні
        const initialSrc = $this.attr('src');
        $this.data('initial', initialSrc);
        console.log(`✅ Знайдено персонажа: ${$this.attr('alt')}. Початковий файл: ${initialSrc}`);
        // Викликання функції під час подій
        $this.on('mouseenter', function() {
            swapCharacterImage(this, 'hover');
        });
        $this.on('mouseleave', function() {
            swapCharacterImage(this, 'initial');
        });
    });
});