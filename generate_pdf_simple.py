"""
Простий скрипт для генерації PDF через браузер
Найпростіший спосіб без додаткових залежностей
"""

import webbrowser
from pathlib import Path
import os

def main():
    html_file = Path('documentation.html')
    
    if not html_file.exists():
        print("❌ Помилка: Не знайдено файл documentation.html")
        print("📝 Переконайтеся, що файл знаходиться в поточній папці")
        return
    
    html_path = html_file.absolute()
    
    print("="*70)
    print("  ГЕНЕРАЦІЯ PDF ДОКУМЕНТАЦІЇ")
    print("="*70)
    print(f"\n📄 Відкриваю файл: {html_file.name}")
    print("\n🌐 Файл відкриється у вашому браузері...")
    
    # Відкриваємо у браузері
    webbrowser.open(f'file:///{html_path}')
    
    print("\n" + "="*70)
    print("  ІНСТРУКЦІЯ ДЛЯ ЗБЕРЕЖЕННЯ PDF:")
    print("="*70)
    print("\n1️⃣  У браузері натисніть: Ctrl + P")
    print("    (або меню → Друк)")
    print("\n2️⃣  У вікні друку:")
    print("    • Принтер: виберіть 'Зберегти як PDF' або 'Microsoft Print to PDF'")
    print("    • Формат: A4")
    print("    • Поля: Мінімальні")
    print("    • Масштаб: 100%")
    print("    • Колонтитули: ВИМКНЕНО")
    print("\n3️⃣  Натисніть 'Зберегти'")
    print("\n4️⃣  Вкажіть назву файлу: Курсова_робота_документація.pdf")
    print("\n✅ Готово! PDF буде згенеровано.")
    print("="*70)
    print("\n💡 Порада: Цей метод працює на всіх системах без додаткових встановлень!")
    print("="*70)

if __name__ == '__main__':
    main()

