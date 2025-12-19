"""
Скрипт для генерації PDF документації курсової роботи
Відповідає вимогам ДСТУ
"""

import os
from datetime import datetime
from weasyprint import HTML, CSS
from weasyprint.text.fonts import FontConfiguration

def generate_documentation():
    """Генерує PDF документацію з HTML шаблону"""
    
    # Читаємо HTML шаблон
    with open('documentation.html', 'r', encoding='utf-8') as f:
        html_content = f.read()
    
    # CSS стилі для PDF
    css_content = """
    @page {
        size: A4;
        margin: 2.5cm 2cm 2cm 2cm;
        @top-center {
            content: "Курсова робота";
            font-size: 10pt;
            font-family: 'Times New Roman', serif;
        }
        @bottom-center {
            content: counter(page);
            font-size: 10pt;
            font-family: 'Times New Roman', serif;
        }
    }
    
    body {
        font-family: 'Times New Roman', serif;
        font-size: 14pt;
        line-height: 1.5;
        text-align: justify;
    }
    
    h1 {
        font-size: 16pt;
        font-weight: bold;
        text-align: center;
        margin-top: 20pt;
        margin-bottom: 20pt;
        page-break-after: avoid;
    }
    
    h2 {
        font-size: 14pt;
        font-weight: bold;
        margin-top: 15pt;
        margin-bottom: 10pt;
        page-break-after: avoid;
    }
    
    h3 {
        font-size: 13pt;
        font-weight: bold;
        margin-top: 12pt;
        margin-bottom: 8pt;
        page-break-after: avoid;
    }
    
    p {
        margin-bottom: 10pt;
        text-indent: 1.25cm;
    }
    
    .no-indent {
        text-indent: 0;
    }
    
    .center {
        text-align: center;
    }
    
    ul, ol {
        margin-left: 1.5cm;
        margin-bottom: 10pt;
    }
    
    li {
        margin-bottom: 5pt;
    }
    
    code {
        font-family: 'Courier New', monospace;
        font-size: 12pt;
        background-color: #f5f5f5;
        padding: 2pt 4pt;
    }
    
    pre {
        font-family: 'Courier New', monospace;
        font-size: 11pt;
        background-color: #f5f5f5;
        padding: 10pt;
        border: 1pt solid #ddd;
        margin: 10pt 0;
        page-break-inside: avoid;
    }
    
    table {
        width: 100%;
        border-collapse: collapse;
        margin: 15pt 0;
        page-break-inside: avoid;
    }
    
    th, td {
        border: 1pt solid #000;
        padding: 5pt;
        text-align: left;
    }
    
    th {
        font-weight: bold;
        background-color: #f0f0f0;
    }
    
    .title-page {
        page-break-after: always;
        text-align: center;
    }
    
    .title-page h1 {
        font-size: 18pt;
        margin-top: 8cm;
    }
    
    .title-page .subtitle {
        font-size: 14pt;
        margin-top: 2cm;
    }
    
    .title-page .info {
        font-size: 12pt;
        margin-top: 4cm;
        text-align: right;
    }
    
    .contents {
        page-break-after: always;
    }
    
    .contents h1 {
        margin-bottom: 20pt;
    }
    
    .contents ul {
        list-style: none;
        margin-left: 0;
    }
    
    .contents li {
        margin-bottom: 8pt;
    }
    
    .contents a {
        text-decoration: none;
        color: #000;
    }
    """
    
    # Генеруємо PDF
    font_config = FontConfiguration()
    html = HTML(string=html_content)
    css = CSS(string=css_content)
    
    output_file = 'Курсова_робота_документація.pdf'
    html.write_pdf(output_file, stylesheets=[css], font_config=font_config)
    
    print(f"✅ Документація успішно згенерована: {output_file}")
    print(f"📄 Розмір файлу: {os.path.getsize(output_file) / 1024:.2f} KB")

if __name__ == '__main__':
    try:
        generate_documentation()
    except ImportError:
        print("❌ Помилка: Не встановлено бібліотеку weasyprint")
        print("📦 Встановіть: pip install weasyprint")
        print("\n💡 Альтернатива: Використайте generate_pdf_simple.py")
        print("   python generate_pdf_simple.py")
    except OSError as e:
        if "libgobject" in str(e) or "GTK" in str(e):
            print("❌ Помилка: WeasyPrint потребує GTK+ бібліотеки на Windows")
            print("\n🔧 Рішення 1: Встановіть GTK+ Runtime")
            print("   Завантажте: https://github.com/tschoonj/GTK-for-Windows-Runtime-Environment-Installer")
            print("\n💡 Рішення 2: Використайте простий метод через браузер")
            print("   python generate_pdf_simple.py")
            print("\n   Або просто відкрийте documentation.html у браузері")
            print("   та натисніть Ctrl+P → Зберегти як PDF")
        else:
            print(f"❌ Помилка: {e}")
    except FileNotFoundError:
        print("❌ Помилка: Не знайдено файл documentation.html")
        print("📝 Створіть файл documentation.html з шаблоном документації")
    except Exception as e:
        print(f"❌ Помилка: {e}")
        print("\n💡 Спробуйте альтернативний метод:")
        print("   python generate_pdf_simple.py")

