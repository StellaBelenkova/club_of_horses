"""
Альтернативний скрипт для генерації PDF через браузер
Не потребує системних бібліотек
"""

import os
import subprocess
import sys
import webbrowser
from pathlib import Path

def generate_pdf_via_browser():
    """Генерує PDF через браузер (Print to PDF)"""
    
    html_file = Path('documentation.html')
    
    if not html_file.exists():
        print("❌ Помилка: Не знайдено файл documentation.html")
        return False
    
    # Відкриваємо HTML у браузері
    html_path = html_file.absolute()
    print(f"📄 Відкриваю {html_path} у браузері...")
    
    # Відкриваємо у браузері
    webbrowser.open(f'file:///{html_path}')
    
    print("\n" + "="*60)
    print("ІНСТРУКЦІЯ ДЛЯ ГЕНЕРАЦІЇ PDF:")
    print("="*60)
    print("\n1. У браузері натисніть Ctrl+P (або Cmd+P на Mac)")
    print("2. Виберіть 'Зберегти як PDF' або 'Microsoft Print to PDF'")
    print("3. Налаштуйте параметри:")
    print("   - Формат: A4")
    print("   - Поля: Мінімальні або Користувацькі (2.5cm зверху, 2cm з інших сторін)")
    print("   - Масштаб: 100%")
    print("   - Включити колонтитули: ВИМКНЕНО")
    print("4. Натисніть 'Зберегти'")
    print("\n✅ PDF буде згенеровано без додаткових встановлень!")
    print("="*60)
    
    return True

def generate_pdf_via_reportlab():
    """Альтернативний метод через reportlab (якщо встановлено)"""
    try:
        from reportlab.lib.pagesizes import A4
        from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
        from reportlab.lib.units import cm
        from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
        from reportlab.pdfbase import pdfmetrics
        from reportlab.pdfbase.ttfonts import TTFont
        from html.parser import HTMLParser
        import re
        
        print("📄 Генерую PDF через ReportLab...")
        
        # Читаємо HTML
        with open('documentation.html', 'r', encoding='utf-8') as f:
            html_content = f.read()
        
        # Створюємо PDF
        output_file = 'Курсова_робота_документація.pdf'
        doc = SimpleDocTemplate(output_file, pagesize=A4,
                              rightMargin=2*cm, leftMargin=2*cm,
                              topMargin=2.5*cm, bottomMargin=2*cm)
        
        # Стилі
        styles = getSampleStyleSheet()
        normal_style = ParagraphStyle(
            'CustomNormal',
            parent=styles['Normal'],
            fontSize=14,
            leading=21,
            fontName='Times-Roman',
            firstLineIndent=1.25*cm
        )
        
        title_style = ParagraphStyle(
            'CustomTitle',
            parent=styles['Heading1'],
            fontSize=16,
            leading=24,
            fontName='Times-Bold',
            alignment=1,  # Center
            spaceAfter=20
        )
        
        # Парсимо HTML (спрощений варіант)
        story = []
        
        # Видаляємо HTML теги та екстрагуємо текст
        text = re.sub(r'<[^>]+>', '', html_content)
        text = text.replace('&nbsp;', ' ')
        
        # Розбиваємо на параграфи
        paragraphs = [p.strip() for p in text.split('\n') if p.strip()]
        
        for para in paragraphs:
            if len(para) > 100:  # Звичайний параграф
                story.append(Paragraph(para, normal_style))
                story.append(Spacer(1, 0.5*cm))
            elif para.isupper() or len(para) < 50:  # Заголовок
                story.append(Paragraph(para, title_style))
                story.append(Spacer(1, 0.3*cm))
        
        # Генеруємо PDF
        doc.build(story)
        
        print(f"✅ PDF згенеровано: {output_file}")
        return True
        
    except ImportError:
        print("⚠️  ReportLab не встановлено. Використовую метод через браузер...")
        return generate_pdf_via_browser()
    except Exception as e:
        print(f"❌ Помилка при генерації через ReportLab: {e}")
        print("Переходжу до методу через браузер...")
        return generate_pdf_via_browser()

if __name__ == '__main__':
    print("🚀 Генератор PDF документації")
    print("="*60)
    
    # Спробуємо reportlab, якщо не вийде - браузер
    if not generate_pdf_via_reportlab():
        generate_pdf_via_browser()

