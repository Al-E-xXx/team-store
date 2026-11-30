# Team Store

## **SPA** - магазин компьютерных комплектующих.

## Команда

**Участники:**
[Al-E-xXx](https://github.com/Al-E-xXx)
[ugorphpgo](https://github.com/ugorphpgo)

## Ссылки

- Репозиторий: https://github.com/Al-E-xXx/team-store
- Опубликованное приложение: https://al-e-xxx.github.io/team-store/
- Доска задач: https://github.com/users/Al-E-xXx/projects/1
- Видео-интервью: на постпродакшене, подождите до обеда, пожалуйста.

## Вклад Al-E-xXx

Каркас и инфраструктура:

- Scaffold Vite + TypeScript + Vitest, `.gitignore`, `ARCHITECTURE.md` (слои models / shared / views / controllers, конвенции команды), CI: build + tests на каждый push/PR
  (первые мержи до #14)
- Хэш-роутер: чистая `parseRoute` + контроллер `startRouter`,
  DOM-хелпер `el()`, счётчик корзины + 5 юнит-тестов (issue #5, PR #14)

Страницы и логика:

- Страница «О нас» с карточками команды (issue #6, PR #21)
- Страница 404 для неизвестных маршрутов (issue #7, PR #23)
- Модель корзины: `addToCart`, `setQuantity`, `removeItem`, `calculateTotal`, промокод SALE10 (−10%, повтор не накапливается) + 9 юнит-тестов (issue #9, PR #24)
- Подключение логики корзины к UI: контроллер `createCartPage`, +/−, удаление, промо-цикл с блокировкой поля и отменой, «Купить» в каталоге (issue #12, PR #30)

Публикация:

- GitHub Pages: `base: '/team-store/'`, deploy-job в CI на каждый push в main (issue #31, PR #32)

Ревью: ревью и мерж PR напарника (#26–#29, #33);

## Вклад ugorphpgo

- Дизайн-система и токены, шрифты и иконки (PR #16–#20);
- Данные 12 товаров с фото (PR #26);
- Базовый шаблон страницы и хедера
- Модели и форматтеры каталога (PR #27); вёрстка страниц каталога и корзины (PR #28), адаптив (PR #29);
- Логика страницы каталога: фильтры, поиск и сортировка каталога + тесты (PR #33).
- Code-Review моих PR

