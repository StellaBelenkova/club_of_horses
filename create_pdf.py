# -*- coding: utf-8 -*-
"""Генератор PDF документації - простий варіант"""

from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY
from datetime import datetime

def main():
    output_file = 'Курсова_робота_документація.pdf'
    doc = SimpleDocTemplate(output_file, pagesize=A4,
                          rightMargin=2*cm, leftMargin=2*cm,
                          topMargin=2.5*cm, bottomMargin=2*cm)
    
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle('Title', fontSize=18, leading=24,
                                fontName='Times-Bold', alignment=TA_CENTER, spaceAfter=30)
    section_style = ParagraphStyle('Section', fontSize=16, leading=22,
                                  fontName='Times-Bold', spaceAfter=15, spaceBefore=20)
    subsection_style = ParagraphStyle('Subsection', fontSize=14, leading=20,
                                     fontName='Times-Bold', spaceAfter=10, spaceBefore=15)
    normal_style = ParagraphStyle('Normal', fontSize=14, leading=21,
                                fontName='Times-Roman', alignment=TA_JUSTIFY,
                                firstLineIndent=1.25*cm, spaceAfter=10)
    no_indent = ParagraphStyle('NoIndent', parent=normal_style, firstLineIndent=0)
    
    story = []
    
    # Титульна
    story.append(Spacer(1, 8*cm))
    story.append(Paragraph('КУРСОВА РОБОТА', title_style))
    story.append(Spacer(1, 1*cm))
    story.append(Paragraph('на тему:', no_indent))
    story.append(Spacer(1, 0.5*cm))
    story.append(Paragraph('<b>Веб-додаток для управління клубом коней</b>', no_indent))
    story.append(Spacer(1, 4*cm))
    story.append(Paragraph('Виконав(ла): [ПІБ студента]', no_indent))
    story.append(Paragraph('Група: [Номер групи]', no_indent))
    story.append(Paragraph('Керівник: [ПІБ керівника]', no_indent))
    story.append(Paragraph(f'[Місто, {datetime.now().year}]', no_indent))
    story.append(PageBreak())
    
    # Зміст
    story.append(Paragraph('ЗМІСТ', section_style))
    story.append(Spacer(1, 0.5*cm))
    for item in ['ВСТУП', '1. АНАЛІЗ ПРЕДМЕТНОЇ ОБЛАСТІ', '2. ОПИС СИСТЕМИ',
                 '3. ТЕХНІЧНА РЕАЛІЗАЦІЯ', '4. ІНСТРУКЦІЯ З ВИКОРИСТАННЯ',
                 'ВИСНОВКИ', 'СПИСОК ВИКОРИСТАНИХ ДЖЕРЕЛ', 'ДОДАТКИ']:
        story.append(Paragraph(item, no_indent))
        story.append(Spacer(1, 0.3*cm))
    story.append(PageBreak())
    
    # Вступ
    story.append(Paragraph('ВСТУП', section_style))
    story.append(Paragraph('Актуальність теми курсової роботи обумовлена необхідністю автоматизації процесів управління клубом коней, що дозволяє покращити ефективність роботи закладу та забезпечити зручність для клієнтів та персоналу.', normal_style))
    story.append(Paragraph('Метою роботи є розробка веб-додатку для управління клубом коней з повним функціоналом для ведення обліку коней, бронювань, клієнтів та послуг.', normal_style))
    story.append(Paragraph('Завдання роботи:', no_indent))
    for task in ['провести аналіз предметної області', 'розробити архітектуру системи',
                 'реалізувати веб-додаток з використанням сучасних технологій',
                 'забезпечити повний функціонал CRUD операцій', 'створити REST API для взаємодії з даними']:
        story.append(Paragraph('• ' + task, normal_style))
    story.append(PageBreak())
    
    # Розділ 1
    story.append(Paragraph('1. АНАЛІЗ ПРЕДМЕТНОЇ ОБЛАСТІ', section_style))
    story.append(Paragraph('1.1. Опис предметної області', subsection_style))
    story.append(Paragraph('Клуб коней – це заклад, який надає послуги з верхової їзди, навчання догляду за кіньми та організації занять. Для ефективного управління таким закладом необхідно вести облік коней, бронювань, клієнтів та послуг.', normal_style))
    story.append(Paragraph('1.2. Вимоги до системи', subsection_style))
    story.append(Paragraph('Система повинна забезпечувати зручний інтерфейс для управління даними, швидкий пошук та фільтрацію інформації, створення, редагування та видалення записів, збереження даних та адаптивний дизайн для різних пристроїв.', normal_style))
    story.append(PageBreak())
    
    # Розділ 2
    story.append(Paragraph('2. ОПИС СИСТЕМИ', section_style))
    story.append(Paragraph('2.1. Архітектура системи', subsection_style))
    story.append(Paragraph('Система побудована за архітектурою клієнт-сервер з можливістю роботи в автономному режимі. Основні компоненти: Frontend (HTML5, CSS3, JavaScript), Backend API (Express.js або Mock API), зберігання даних (JSON файл або localStorage).', normal_style))
    story.append(Paragraph('2.2. Функціональність системи', subsection_style))
    story.append(Paragraph('Система надає функціонал для управління кіньми (CRUD операції, пошук), управління бронюваннями (створення, редагування, видалення, фільтрація), управління послугами та Dashboard зі статистикою.', normal_style))
    story.append(PageBreak())
    
    # Розділ 3
    story.append(Paragraph('3. ТЕХНІЧНА РЕАЛІЗАЦІЯ', section_style))
    story.append(Paragraph('3.1. Технології розробки', subsection_style))
    story.append(Paragraph('Для розробки використано HTML5 для структури інтерфейсу, CSS3 для стилізації та анімацій, JavaScript (ES6+) для клієнтської логіки, Node.js як серверну платформу та Express.js для REST API сервера.', normal_style))
    story.append(Paragraph('3.2. Реалізація API', subsection_style))
    story.append(Paragraph('Система підтримує два режими роботи з API: Mock API (localStorage) для роботи без сервера та Express API Server для продакшн використання з файловим зберіганням даних.', normal_style))
    story.append(PageBreak())
    
    # Розділ 4
    story.append(Paragraph('4. ІНСТРУКЦІЯ З ВИКОРИСТАННЯ', section_style))
    story.append(Paragraph('4.1. Встановлення та запуск', subsection_style))
    story.append(Paragraph('Варіант 1 (без сервера): Просто відкрити файл index.html у браузері. Варіант 2 (з сервером): Встановити Node.js, виконати npm install express cors, запустити node server.js.', normal_style))
    story.append(Paragraph('4.2. Робота з системою', subsection_style))
    story.append(Paragraph('Для додавання коня: перейти до розділу "Horses", натиснути "Add Horse", заповнити форму. Для створення бронювання: перейти до "Bookings", натиснути "New Booking", вибрати параметри.', normal_style))
    story.append(PageBreak())
    
    # Висновки
    story.append(Paragraph('ВИСНОВКИ', section_style))
    story.append(Paragraph('У ході виконання курсової роботи було розроблено повнофункціональний веб-додаток для управління клубом коней, який забезпечує зручний інтерфейс для управління даними про коней, бронювання та послуги, повний функціонал CRUD операцій для всіх сутностей, можливість роботи як з сервером, так і без нього, сучасний дизайн у стилі desktop-додатку та REST API для інтеграції з іншими системами.', normal_style))
    story.append(PageBreak())
    
    # Джерела
    story.append(Paragraph('СПИСОК ВИКОРИСТАНИХ ДЖЕРЕЛ', section_style))
    refs = ['MDN Web Docs. HTML, CSS, JavaScript документація. URL: https://developer.mozilla.org/',
            'Express.js офіційна документація. URL: https://expressjs.com/',
            'Node.js офіційна документація. URL: https://nodejs.org/docs/',
            'W3C HTML5 специфікація. URL: https://www.w3.org/TR/html5/',
            'CSS3 специфікація. URL: https://www.w3.org/Style/CSS/',
            'ECMAScript 2020 специфікація. URL: https://www.ecma-international.org/',
            'REST API Best Practices. URL: https://restfulapi.net/']
    for i, ref in enumerate(refs, 1):
        story.append(Paragraph(f'{i}. {ref}', normal_style))
    
    doc.build(story)
    print(f'✅ PDF створено: {output_file}')

if __name__ == '__main__':
    try:
        main()
    except Exception as e:
        print(f'❌ Помилка: {e}')
        import traceback
        traceback.print_exc()

