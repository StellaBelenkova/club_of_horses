# -*- coding: utf-8 -*-
"""Виправлення кодування файлів на UTF-8"""

import os
import sys
import codecs
from pathlib import Path

# Налаштування кодування для виводу
if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

def detect_encoding(file_path):
    """Визначає кодування файлу"""
    encodings = ['utf-8', 'utf-8-sig', 'cp1251', 'latin-1', 'iso-8859-1']
    
    for encoding in encodings:
        try:
            with open(file_path, 'r', encoding=encoding) as f:
                f.read()
            return encoding
        except (UnicodeDecodeError, UnicodeError):
            continue
    
    return None

def convert_to_utf8(file_path, source_encoding=None):
    """Конвертує файл в UTF-8"""
    try:
        # Визначаємо кодування
        if source_encoding is None:
            source_encoding = detect_encoding(file_path)
        
        if source_encoding is None:
            print(f"⚠️  Не вдалося визначити кодування: {file_path}")
            return False
        
        # Читаємо файл
        with open(file_path, 'r', encoding=source_encoding) as f:
            content = f.read()
        
        # Якщо вже UTF-8, перевіряємо чи правильно
        if source_encoding == 'utf-8' or source_encoding == 'utf-8-sig':
            # Перевіряємо чи є проблеми з українськими символами
            try:
                content.encode('utf-8')
                # Файл вже в правильному кодуванні
                return True
            except:
                pass
        
        # Зберігаємо в UTF-8 без BOM
        with open(file_path, 'w', encoding='utf-8', newline='') as f:
            f.write(content)
        
        return True
    except Exception as e:
        print(f"❌ Помилка при конвертації {file_path}: {e}")
        return False

def fix_html_encoding(file_path):
    """Додає/перевіряє правильне кодування в HTML файлах"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Перевіряємо чи є правильний meta charset
        if '<meta charset="UTF-8">' not in content and '<meta charset=\'UTF-8\'>' not in content:
            # Додаємо meta charset після <head>
            if '<head>' in content:
                content = content.replace('<head>', '<head>\n    <meta charset="UTF-8">', 1)
            elif '<head ' in content:
                # Якщо head має атрибути
                import re
                content = re.sub(r'(<head[^>]*>)', r'\1\n    <meta charset="UTF-8">', content, count=1)
        
        # Перевіряємо lang атрибут
        if 'lang="uk"' not in content and 'lang="en"' in content and 'українськ' in content.lower():
            content = content.replace('lang="en"', 'lang="uk"', 1)
        
        # Зберігаємо
        with open(file_path, 'w', encoding='utf-8', newline='') as f:
            f.write(content)
        
        return True
    except Exception as e:
        print(f"❌ Помилка при виправленні HTML {file_path}: {e}")
        return False

def main():
    """Головна функція"""
    print("="*60)
    print("  ВИПРАВЛЕННЯ КОДУВАННЯ ФАЙЛІВ (UTF-8)")
    print("="*60)
    print()
    
    # Файли для обробки
    extensions = ['.html', '.js', '.css', '.py', '.md', '.txt']
    
    # Знаходимо всі файли
    files_to_fix = []
    project_root = Path('.')
    
    for ext in extensions:
        for file_path in project_root.rglob(f'*{ext}'):
            # Пропускаємо node_modules та інші служебні папки
            if 'node_modules' in str(file_path) or '.git' in str(file_path):
                continue
            files_to_fix.append(file_path)
    
    print(f"Знайдено {len(files_to_fix)} файлів для перевірки")
    print()
    
    fixed = 0
    html_fixed = 0
    
    for file_path in files_to_fix:
        rel_path = file_path.relative_to(project_root)
        print(f"Обробка: {rel_path}...", end=' ')
        
        # Конвертуємо в UTF-8
        if convert_to_utf8(file_path):
            fixed += 1
            print("✅", end='')
        else:
            print("⚠️", end='')
        
        # Додаткова обробка для HTML
        if file_path.suffix == '.html':
            if fix_html_encoding(file_path):
                html_fixed += 1
                print(" [HTML виправлено]", end='')
        
        print()
    
    print()
    print("="*60)
    print(f"✅ Конвертовано в UTF-8: {fixed} файлів")
    print(f"✅ HTML файлів виправлено: {html_fixed}")
    print("="*60)
    print()
    print("💡 Порада: Перезавантажте файли в браузері/редакторі")
    print("   для перевірки відображення українських символів")

if __name__ == '__main__':
    main()

