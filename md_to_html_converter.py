# -*- coding: utf-8 -*-
"""Конвертер MD в HTML - покращена версія"""

import os
import re
import sys

# Налаштування кодування
if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

def md_to_html(text):
    """Конвертує Markdown в HTML"""
    html = text
    
    # Код блоки (спочатку, щоб не конфліктували з іншими правилами)
    html = re.sub(r'```(\w+)?\n(.*?)```', lambda m: f'<pre><code>{m.group(2)}</code></pre>', html, flags=re.DOTALL)
    
    # Заголовки
    html = re.sub(r'^# (.+)$', r'<h1>\1</h1>', html, flags=re.MULTILINE)
    html = re.sub(r'^## (.+)$', r'<h2>\1</h2>', html, flags=re.MULTILINE)
    html = re.sub(r'^### (.+)$', r'<h3>\1</h3>', html, flags=re.MULTILINE)
    html = re.sub(r'^#### (.+)$', r'<h4>\1</h4>', html, flags=re.MULTILINE)
    
    # Жирний
    html = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', html)
    
    # Курсив
    html = re.sub(r'(?<!\*)\*([^*]+?)\*(?!\*)', r'<em>\1</em>', html)
    
    # Inline код
    html = re.sub(r'`([^`]+)`', r'<code>\1</code>', html)
    
    # Посилання
    html = re.sub(r'\[([^\]]+)\]\(([^\)]+)\)', r'<a href="\2">\1</a>', html)
    
    # Зображення
    html = re.sub(r'!\[([^\]]*)\]\(([^\)]+)\)', r'<img src="\2" alt="\1">', html)
    
    # Списки
    lines = html.split('\n')
    result = []
    in_ul = False
    in_ol = False
    
    for line in lines:
        stripped = line.strip()
        
        # Unordered list
        if re.match(r'^[\*\-\+] ', stripped):
            if not in_ul and not in_ol:
                result.append('<ul>')
                in_ul = True
            content = re.sub(r'^[\*\-\+] (.+)$', r'\1', stripped)
            result.append(f'  <li>{content}</li>')
        # Ordered list
        elif re.match(r'^\d+\. ', stripped):
            if in_ul:
                result.append('</ul>')
                in_ul = False
            if not in_ol:
                result.append('<ol>')
                in_ol = True
            content = re.sub(r'^\d+\. (.+)$', r'\1', stripped)
            result.append(f'  <li>{content}</li>')
        else:
            if in_ul:
                result.append('</ul>')
                in_ul = False
            if in_ol:
                result.append('</ol>')
                in_ol = False
            
            if stripped == '':
                result.append('<br>')
            elif not stripped.startswith('<'):
                result.append(f'<p>{stripped}</p>')
            else:
                result.append(stripped)
    
    if in_ul:
        result.append('</ul>')
    if in_ol:
        result.append('</ol>')
    
    html = '\n'.join(result)
    
    # HR
    html = re.sub(r'^---$', r'<hr>', html, flags=re.MULTILINE)
    
    return html

def create_html_page(content, title):
    """Створює HTML сторінку"""
    return f'''<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <style>
        * {{ margin: 0; padding: 0; box-sizing: border-box; }}
        body {{
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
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
        h1 {{ color: #2c3e50; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 3px solid #3498db; }}
        h2 {{ color: #34495e; margin-top: 30px; margin-bottom: 15px; padding-bottom: 5px; border-bottom: 2px solid #ecf0f1; }}
        h3 {{ color: #34495e; margin-top: 25px; margin-bottom: 12px; }}
        p {{ margin-bottom: 15px; text-align: justify; }}
        ul, ol {{ margin-left: 30px; margin-bottom: 15px; }}
        li {{ margin-bottom: 8px; }}
        code {{ background: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: monospace; color: #e74c3c; }}
        pre {{ background: #2c3e50; color: #ecf0f1; padding: 15px; border-radius: 5px; overflow-x: auto; margin-bottom: 20px; }}
        pre code {{ background: none; color: inherit; padding: 0; }}
        a {{ color: #3498db; text-decoration: none; }}
        a:hover {{ text-decoration: underline; }}
        img {{ max-width: 100%; height: auto; border-radius: 5px; margin: 20px 0; }}
        hr {{ border: none; border-top: 2px solid #ecf0f1; margin: 30px 0; }}
        strong {{ color: #2c3e50; font-weight: 600; }}
        .back-link {{ display: inline-block; margin-bottom: 20px; color: #3498db; }}
    </style>
</head>
<body>
    <div class="container">
        <a href="index.html" class="back-link">← Назад до додатку</a>
        {content}
    </div>
</body>
</html>'''

def convert_file(md_file):
    """Конвертує один файл"""
    try:
        with open(md_file, 'r', encoding='utf-8') as f:
            md_text = f.read()
        
        html_content = md_to_html(md_text)
        html_file = md_file.replace('.md', '.html')
        title = os.path.basename(md_file).replace('.md', '').replace('_', ' ').replace('-', ' ')
        
        full_html = create_html_page(html_content, title)
        
        with open(html_file, 'w', encoding='utf-8') as f:
            f.write(full_html)
        
        return True, html_file
    except Exception as e:
        return False, str(e)

def main():
    print("="*60)
    print("  КОНВЕРТЕР MD → HTML")
    print("="*60)
    print()
    
    # Знаходимо всі MD файли в поточній директорії
    md_files = [f for f in os.listdir('.') if f.endswith('.md') and os.path.isfile(f) and 'node_modules' not in os.path.abspath(f)]
    
    if not md_files:
        print("❌ MD файли не знайдено")
        return
    
    print(f"Знайдено {len(md_files)} MD файлів")
    print()
    
    converted = 0
    failed = 0
    
    for md_file in sorted(md_files):
        print(f"Конвертація: {md_file}...", end=' ')
        success, result = convert_file(md_file)
        
        if success:
            print(f"✅ → {os.path.basename(result)}")
            converted += 1
        else:
            print(f"❌ {result}")
            failed += 1
    
    print()
    print("="*60)
    print(f"✅ Конвертовано: {converted}")
    if failed > 0:
        print(f"❌ Помилок: {failed}")
    print("="*60)

if __name__ == '__main__':
    main()
