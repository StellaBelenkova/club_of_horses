# -*- coding: utf-8 -*-
"""Конвертер всіх MD файлів в HTML"""

import os
import re
from pathlib import Path

def markdown_to_html(md_content):
    """Конвертує Markdown в HTML"""
    
    html = md_content
    
    # Заголовки
    html = re.sub(r'^# (.+)$', r'<h1>\1</h1>', html, flags=re.MULTILINE)
    html = re.sub(r'^## (.+)$', r'<h2>\1</h2>', html, flags=re.MULTILINE)
    html = re.sub(r'^### (.+)$', r'<h3>\1</h3>', html, flags=re.MULTILINE)
    html = re.sub(r'^#### (.+)$', r'<h4>\1</h4>', html, flags=re.MULTILINE)
    html = re.sub(r'^##### (.+)$', r'<h5>\1</h5>', html, flags=re.MULTILINE)
    html = re.sub(r'^###### (.+)$', r'<h6>\1</h6>', html, flags=re.MULTILINE)
    
    # Жирний текст
    html = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', html)
    html = re.sub(r'__(.+?)__', r'<strong>\1</strong>', html)
    
    # Курсив
    html = re.sub(r'\*(.+?)\*', r'<em>\1</em>', html)
    html = re.sub(r'_(.+?)_', r'<em>\1</em>', html)
    
    # Код (inline)
    html = re.sub(r'`([^`]+)`', r'<code>\1</code>', html)
    
    # Код блоки
    html = re.sub(r'```(\w+)?\n(.*?)```', r'<pre><code>\2</code></pre>', html, flags=re.DOTALL)
    
    # Посилання
    html = re.sub(r'\[([^\]]+)\]\(([^\)]+)\)', r'<a href="\2">\1</a>', html)
    
    # Зображення
    html = re.sub(r'!\[([^\]]*)\]\(([^\)]+)\)', r'<img src="\2" alt="\1">', html)
    
    # Списки (unordered)
    lines = html.split('\n')
    in_list = False
    result_lines = []
    
    for line in lines:
        # Unordered list
        if re.match(r'^[\*\-\+] (.+)$', line):
            if not in_list:
                result_lines.append('<ul>')
                in_list = True
            content = re.sub(r'^[\*\-\+] (.+)$', r'\1', line)
            result_lines.append(f'<li>{content}</li>')
        # Ordered list
        elif re.match(r'^\d+\. (.+)$', line):
            if not in_list:
                result_lines.append('<ol>')
                in_list = True
            content = re.sub(r'^\d+\. (.+)$', r'\1', line)
            result_lines.append(f'<li>{content}</li>')
        else:
            if in_list:
                result_lines.append('</ul>' if '<ul>' in result_lines[-2] else '</ol>')
                in_list = False
            
            # Порожні рядки
            if line.strip() == '':
                result_lines.append('<br>')
            # Параграфи (якщо не заголовок і не список)
            elif not line.startswith('<'):
                result_lines.append(f'<p>{line}</p>')
            else:
                result_lines.append(line)
    
    if in_list:
        result_lines.append('</ul>')
    
    html = '\n'.join(result_lines)
    
    # Горизонтальна лінія
    html = re.sub(r'^---$', r'<hr>', html, flags=re.MULTILINE)
    html = re.sub(r'^\*\*\*$', r'<hr>', html, flags=re.MULTILINE)
    
    return html

def create_html_wrapper(content, title):
    """Створює HTML обгортку"""
    return f'''<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <style>
        * {{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }}
        body {{
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            background: #f5f5f5;
            padding: 20px;
        }}
        .container {{
            max-width: 900px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }}
        h1 {{
            color: #2c3e50;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 3px solid #3498db;
        }}
        h2 {{
            color: #34495e;
            margin-top: 30px;
            margin-bottom: 15px;
            padding-bottom: 5px;
            border-bottom: 2px solid #ecf0f1;
        }}
        h3 {{
            color: #34495e;
            margin-top: 25px;
            margin-bottom: 12px;
        }}
        h4, h5, h6 {{
            color: #555;
            margin-top: 20px;
            margin-bottom: 10px;
        }}
        p {{
            margin-bottom: 15px;
            text-align: justify;
        }}
        ul, ol {{
            margin-left: 30px;
            margin-bottom: 15px;
        }}
        li {{
            margin-bottom: 8px;
        }}
        code {{
            background: #f4f4f4;
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
            font-size: 0.9em;
            color: #e74c3c;
        }}
        pre {{
            background: #2c3e50;
            color: #ecf0f1;
            padding: 15px;
            border-radius: 5px;
            overflow-x: auto;
            margin-bottom: 20px;
        }}
        pre code {{
            background: none;
            color: inherit;
            padding: 0;
        }}
        a {{
            color: #3498db;
            text-decoration: none;
        }}
        a:hover {{
            text-decoration: underline;
        }}
        img {{
            max-width: 100%;
            height: auto;
            border-radius: 5px;
            margin: 20px 0;
        }}
        hr {{
            border: none;
            border-top: 2px solid #ecf0f1;
            margin: 30px 0;
        }}
        strong {{
            color: #2c3e50;
            font-weight: 600;
        }}
        .back-link {{
            display: inline-block;
            margin-bottom: 20px;
            color: #3498db;
            text-decoration: none;
        }}
        .back-link:hover {{
            text-decoration: underline;
        }}
    </style>
</head>
<body>
    <div class="container">
        <a href="index.html" class="back-link">← Назад до додатку</a>
        {content}
    </div>
</body>
</html>'''

def convert_md_file(md_path):
    """Конвертує один MD файл в HTML"""
    try:
        # Читаємо MD файл
        with open(md_path, 'r', encoding='utf-8') as f:
            md_content = f.read()
        
        # Конвертуємо в HTML
        html_content = markdown_to_html(md_content)
        
        # Створюємо назву HTML файлу
        html_path = md_path.with_suffix('.html')
        
        # Отримуємо назву для title
        title = md_path.stem.replace('_', ' ').replace('-', ' ').title()
        
        # Створюємо повний HTML
        full_html = create_html_wrapper(html_content, title)
        
        # Зберігаємо HTML файл
        with open(html_path, 'w', encoding='utf-8') as f:
            f.write(full_html)
        
        return True, html_path
    except Exception as e:
        return False, str(e)

def main():
    """Головна функція"""
    print("="*60)
    print("  КОНВЕРТЕР MD → HTML")
    print("="*60)
    print()
    
    # Знаходимо всі MD файли в корені проєкту (не в node_modules)
    project_root = Path('.')
    md_files = []
    
    for md_file in project_root.glob('*.md'):
        # Пропускаємо файли в node_modules
        if 'node_modules' not in str(md_file):
            md_files.append(md_file)
    
    # Також перевіряємо файли з кирилицею
    for md_file in project_root.glob('*.md'):
        if 'node_modules' not in str(md_file) and md_file not in md_files:
            md_files.append(md_file)
    
    if not md_files:
        print("❌ MD файли не знайдено")
        return
    
    print(f"Знайдено {len(md_files)} MD файлів:")
    print()
    
    converted = 0
    failed = 0
    
    for md_file in sorted(md_files):
        print(f"Конвертація: {md_file.name}...", end=' ')
        success, result = convert_md_file(md_file)
        
        if success:
            print(f"✅ → {result.name}")
            converted += 1
        else:
            print(f"❌ Помилка: {result}")
            failed += 1
    
    print()
    print("="*60)
    print(f"✅ Конвертовано: {converted}")
    if failed > 0:
        print(f"❌ Помилок: {failed}")
    print("="*60)

if __name__ == '__main__':
    main()

