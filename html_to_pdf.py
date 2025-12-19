# -*- coding: utf-8 -*-
"""Швидка конвертація HTML в PDF"""

import sys
import os

# Налаштування кодування
if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

def convert_with_weasyprint(html_file, pdf_file):
    """Конвертація через WeasyPrint"""
    try:
        from weasyprint import HTML
        print(f"Конвертація {html_file} → {pdf_file}...")
        HTML(html_file).write_pdf(pdf_file)
        return True
    except ImportError:
        print("❌ WeasyPrint не встановлено")
        return False
    except Exception as e:
        print(f"❌ Помилка WeasyPrint: {e}")
        return False

def convert_with_pdfkit(html_file, pdf_file):
    """Конвертація через pdfkit (wkhtmltopdf)"""
    try:
        import pdfkit
        print(f"Конвертація {html_file} → {pdf_file}...")
        pdfkit.from_file(html_file, pdf_file)
        return True
    except ImportError:
        print("❌ pdfkit не встановлено")
        return False
    except Exception as e:
        print(f"❌ Помилка pdfkit: {e}")
        return False

def convert_with_playwright(html_file, pdf_file):
    """Конвертація через Playwright (найнадійніший)"""
    try:
        from playwright.sync_api import sync_playwright
        print(f"Конвертація {html_file} → {pdf_file}...")
        
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page()
            
            # Відкриваємо HTML файл
            file_path = os.path.abspath(html_file)
            page.goto(f'file:///{file_path.replace(os.sep, "/")}')
            
            # Генеруємо PDF
            page.pdf(
                path=pdf_file,
                format='A4',
                margin={
                    'top': '2.5cm',
                    'right': '2cm',
                    'bottom': '2cm',
                    'left': '2cm'
                },
                print_background=True
            )
            
            browser.close()
        return True
    except ImportError:
        print("❌ Playwright не встановлено")
        return False
    except Exception as e:
        print(f"❌ Помилка Playwright: {e}")
        return False

def convert_with_reportlab_html(html_file, pdf_file):
    """Конвертація через reportlab (обмежена підтримка HTML)"""
    try:
        from reportlab.lib.pagesizes import A4
        from reportlab.platypus import SimpleDocTemplate
        from xhtml2pdf import pisa
        
        print(f"Конвертація {html_file} → {pdf_file}...")
        
        with open(html_file, 'r', encoding='utf-8') as html:
            with open(pdf_file, 'wb') as pdf:
                pisa.CreatePDF(html.read(), dest=pdf)
        return True
    except ImportError:
        print("❌ xhtml2pdf не встановлено")
        return False
    except Exception as e:
        print(f"❌ Помилка xhtml2pdf: {e}")
        return False

def main():
    """Головна функція"""
    print("="*60)
    print("  КОНВЕРТАЦІЯ HTML → PDF")
    print("="*60)
    print()
    
    html_file = 'Курсова_робота_записка.html'
    pdf_file = 'Курсова_робота_документація.pdf'
    
    if not os.path.exists(html_file):
        print(f"❌ Файл {html_file} не знайдено!")
        return
    
    print(f"📄 Вхідний файл: {html_file}")
    print(f"📄 Вихідний файл: {pdf_file}")
    print()
    
    # Список методів у порядку пріоритету
    methods = [
        ("Playwright", convert_with_playwright),
        ("WeasyPrint", convert_with_weasyprint),
        ("pdfkit", convert_with_pdfkit),
        ("xhtml2pdf", convert_with_reportlab_html),
    ]
    
    success = False
    for method_name, method_func in methods:
        print(f"Спробую метод: {method_name}...")
        if method_func(html_file, pdf_file):
            print(f"✅ Успішно конвертовано через {method_name}!")
            success = True
            break
        print()
    
    if not success:
        print("="*60)
        print("❌ Не вдалося конвертувати автоматично")
        print()
        print("💡 ВАРІАНТИ РІШЕННЯ:")
        print()
        print("1. ВСТАНОВИТИ Playwright (рекомендовано):")
        print("   pip install playwright")
        print("   playwright install chromium")
        print()
        print("2. ВСТАНОВИТИ WeasyPrint:")
        print("   pip install weasyprint")
        print()
        print("3. ВИКОРИСТАТИ БРАУЗЕР (найпростіше):")
        print("   - Відкрийте Курсова_робота_записка.html")
        print("   - Натисніть Ctrl + P")
        print("   - Виберіть 'Зберегти як PDF'")
        print("="*60)
    else:
        print()
        print("="*60)
        print(f"✅ PDF створено: {pdf_file}")
        print("="*60)

if __name__ == '__main__':
    main()

