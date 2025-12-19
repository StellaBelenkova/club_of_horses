# -*- coding: utf-8 -*-
"""Швидкий конвертер MD в HTML"""

import re
import os

def md_to_html_simple(md_text):
    """Проста конвертація MD в HTML"""
    html = md_text
    
    # Код блоки (спочатку, щоб не конфліктували)
    html = re.sub(r'```(\w+)?\n(.*?)```', lambda m: f'<pre><code class="language-{m.group(1) or ""}">{m.group(2)}</code></pre>', html, flags=re.DOTALL)
    
    # Заголовки
    html = re.sub(r'^#### (.*?)$', r'<h4>\1</h4>', html, flags=re.MULTILINE)
    html = re.sub(r'^### (.*?)$', r'<h3>\1</h3>', html, flags=re.MULTILINE)
    html = re.sub(r'^## (.*?)$', r'<h2>\1</h2>', html, flags=re.MULTILINE)
    html = re.sub(r'^# (.*?)$', r'<h1>\1</h1>', html, flags=re.MULTILINE)
    
    # Жирний
    html = re.sub(r'\*\*(.*?)\*\*', r'<strong>\1</strong>', html)
    html = re.sub(r'__(.*?)__', r'<strong>\1</strong>', html)
    
    # Курсив
    html = re.sub(r'(?<!\*)\*([^*]+?)\*(?!\*)', r'<em>\1</em>', html)
    
    # Inline код
    html = re.sub(r'`([^`]+)`', r'<code>\1</code>', html)
    
    # Посилання
    html = re.sub(r'\[([^\]]+)\]\(([^\)]+)\)', r'<a href="\2">\1</a>', html)
    
    # Горизонтальна лінія
    html = re.sub(r'^---$', r'<hr>', html, flags=re.MULTILINE)
    
    # Списки
    lines = html.split('\n')
    result = []
    in_ul = False
    in_ol = False
    
    for line in lines:
        stripped = line.strip()
        
        # Маркований список
        if re.match(r'^[-*+] ', stripped):
            if not in_ul:
                if in_ol:
                    result.append('</ol>')
                    in_ol = False
                result.append('<ul>')
                in_ul = True
            content = re.sub(r'^[-*+] ', '', stripped)
            result.append(f'<li>{content}</li>')
        # Нумерований список
        elif re.match(r'^\d+\. ', stripped):
            if not in_ol:
                if in_ul:
                    result.append('</ul>')
                    in_ul = False
                result.append('<ol>')
                in_ol = True
            content = re.sub(r'^\d+\. ', '', stripped)
            result.append(f'<li>{content}</li>')
        else:
            if in_ul:
                result.append('</ul>')
                in_ul = False
            if in_ol:
                result.append('</ol>')
                in_ol = False
            
            if stripped:
                # Перевірка чи це не заголовок чи код
                if not stripped.startswith('<h') and not stripped.startswith('<pre') and not stripped.startswith('<hr'):
                    result.append(f'<p>{stripped}</p>')
                else:
                    result.append(stripped)
            else:
                result.append('')
    
    if in_ul:
        result.append('</ul>')
    if in_ol:
        result.append('</ol>')
    
    return '\n'.join(result)

def create_html_page(content, title):
    """Створює повну HTML сторінку"""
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
            border-radius: 12px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }}
        h1 {{ color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; margin-bottom: 30px; font-size: 2.5em; }}
        h2 {{ color: #34495e; margin-top: 40px; margin-bottom: 20px; font-size: 2em; border-left: 4px solid #3498db; padding-left: 15px; }}
        h3 {{ color: #555; margin-top: 30px; margin-bottom: 15px; font-size: 1.5em; }}
        h4 {{ color: #666; margin-top: 20px; margin-bottom: 10px; font-size: 1.2em; }}
        p {{ margin-bottom: 15px; text-align: justify; }}
        ul, ol {{ margin-left: 30px; margin-bottom: 20px; }}
        li {{ margin-bottom: 8px; }}
        code {{ background: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; font-size: 0.9em; color: #e74c3c; }}
        pre {{ background: #2c3e50; color: #ecf0f1; padding: 20px; border-radius: 8px; overflow-x: auto; margin: 20px 0; }}
        pre code {{ background: transparent; color: inherit; padding: 0; }}
        a {{ color: #3498db; text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 0.3s; }}
        a:hover {{ border-bottom-color: #3498db; }}
        strong {{ color: #2c3e50; font-weight: 600; }}
        em {{ color: #7f8c8d; font-style: italic; }}
        hr {{ margin: 30px 0; border: none; border-top: 2px solid #ddd; }}
        .back-link {{
            display: inline-block;
            margin-top: 40px;
            padding: 10px 20px;
            background: #3498db;
            color: white;
            text-decoration: none;
            border-radius: 5px;
            transition: background 0.3s;
        }}
        .back-link:hover {{ background: #2980b9; }}
        @media (max-width: 768px) {{
            .container {{ padding: 20px; }}
            h1 {{ font-size: 2em; }}
            h2 {{ font-size: 1.5em; }}
        }}
    </style>
</head>
<body>
    <div class="container">
        {content}
        <a href="index.html" class="back-link">← Повернутися до додатку</a>
    </div>
</body>
</html>'''

# Список файлів для конвертації (без node_modules)
md_files = [
    'README.md',
    'README_VARIANT1.md',
    'ІНСТРУКЦІЯ_ВАРІАНТ1.md',
    'API_README.md',
    'README_UKRAINIAN.md',
    'QUICK_START.md',
    'HOW_TO_GENERATE_PDF.md',
    'INSTALL_PDF_GENERATOR.md',
    'PDF_README.md',
    'QUICK_PDF_GENERATE.md',
    'INSTALL_REPORTLAB.md'
]

for md_file in md_files:
    try:
        if os.path.exists(md_file):
            with open(md_file, 'r', encoding='utf-8') as f:
                md_content = f.read()
            
            html_content = md_to_html_simple(md_content)
            html_file = md_file.replace('.md', '.html')
            
            with open(html_file, 'w', encoding='utf-8') as f:
                f.write(create_html_page(html_content, os.path.splitext(md_file)[0]))
            
            print(f'✅ {md_file} → {html_file}')
    except Exception as e:
        print(f'❌ Помилка {md_file}: {e}')

print('\n✅ Готово!')

