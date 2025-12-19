# Курсова робота - Варіант 1 (Непарний)

## Web API з модульним тестуванням

### Вимоги завдання:

1. ✅ Розробити Web API-застосунок із чітко виділеною бізнес-логікою
2. ✅ Реалізувати основні CRUD-операції для кількох сутностей
3. ✅ Розробити набір модульних тестів (Unit Tests)
4. ✅ Виконати тестування із застосуванням принципів AAA (Arrange-Act-Assert)
5. ✅ Використати мок-об'єкти (Moq) для ізоляції компонентів

## Реалізовано:

### Web API Endpoints:

**Horses API:**
- `GET /api/horses` - отримати всіх коней
- `GET /api/horses/:id` - отримати коня за ID
- `POST /api/horses` - створити нового коня
- `PUT /api/horses/:id` - оновити коня
- `DELETE /api/horses/:id` - видалити коня

**Bookings API:**
- `GET /api/bookings` - отримати всі бронювання
- `GET /api/bookings/:id` - отримати бронювання за ID
- `POST /api/bookings` - створити бронювання
- `PUT /api/bookings/:id` - оновити бронювання
- `DELETE /api/bookings/:id` - видалити бронювання

**Services API:**
- `GET /api/services` - отримати всі послуги

**Statistics API:**
- `GET /api/stats` - отримати статистику

### Модульне тестування:

Файл `test-api.js` містить повний набір модульних тестів:

1. **Horses API Tests:**
   - Create Horse - Success
   - Get All Horses - Success
   - Get Horse by ID - Success
   - Update Horse - Success
   - Delete Horse - Success
   - Get Non-existent Horse - Not Found

2. **Bookings API Tests:**
   - Create Booking - Success
   - Get All Bookings - Success
   - Update Booking Status - Success

3. **Statistics API Tests:**
   - Get Statistics - Success

### Принцип AAA (Arrange-Act-Assert):

Кожен тест структурований за принципом:

```javascript
// Arrange - підготовка
const horseData = { name: 'Test', breed: 'Breed', age: 5 };

// Act - виконання
const response = await api.createHorse(horseData);

// Assert - перевірка
assertTrue(response.success);
assertEquals(response.data.name, 'Test');
```

## Запуск тестів:

1. Відкрийте `test-runner.html` у браузері
2. Натисніть "Запустити всі тести"
3. Перегляньте результати та покриття коду

Або через консоль браузера:
```javascript
runAllTests()
```

## Структура проєкту:

```
club_of_horses/
├── server.js              # Express API сервер
├── api.js                 # API клієнт з бізнес-логікою
├── test-api.js            # Модульні тести
├── test-runner.html       # Інтерфейс для запуску тестів
├── create_pdf_fixed.py    # Генератор PDF з правильним кодуванням
└── documentation.html     # HTML документація
```

## Генерація PDF документації:

```bash
python create_pdf_fixed.py
```

PDF буде містити повну документацію за вимогами варіанту 1.

