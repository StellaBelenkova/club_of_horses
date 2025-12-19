# Встановлення та використання генератора PDF документації

## Встановлення залежностей

### Windows:
```powershell
pip install weasyprint
```

### Linux/Mac:
```bash
pip3 install weasyprint
```

**Примітка:** WeasyPrint потребує системних бібліотек. Якщо виникають проблеми:

### Windows:
Встановіть GTK+ runtime: https://github.com/tschoonj/GTK-for-Windows-Runtime-Environment-Installer

### Ubuntu/Debian:
```bash
sudo apt-get install python3-cffi python3-brotli libpango-1.0-0 libpangoft2-1.0-0
```

### Mac:
```bash
brew install pango
```

## Генерація PDF

Після встановлення залежностей:

```bash
python generate_documentation.py
```

Або:

```bash
python3 generate_documentation.py
```

Результат: файл `Курсова_робота_документація.pdf`

## Редагування документації

Відредагуйте файл `documentation.html` для зміни змісту документації, потім знову запустіть скрипт генерації.

## Альтернативний метод (без Python)

Якщо не вдається встановити WeasyPrint, можна використати онлайн-конвертери:
1. Відкрийте `documentation.html` у браузері
2. Натисніть Ctrl+P (Print)
3. Виберіть "Save as PDF"
4. Налаштуйте параметри сторінки (A4, поля 2.5cm)

