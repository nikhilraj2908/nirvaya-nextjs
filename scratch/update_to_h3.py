with open('scratch/format_articles_v2.py', 'r', encoding='utf-8') as f:
    code = f.read()

# Replace make_question_card h2 with h3
code = code.replace(
    '<h2 id="{s}" class="text-xl sm:text-2xl font-heading font-extrabold text-[#0A1E3F] leading-snug">',
    '<h3 id="{s}" class="text-base sm:text-lg md:text-xl font-heading font-bold text-[#0A1E3F] leading-snug m-0 p-0 border-none">'
)
code = code.replace('      {question}\n    </h2>', '      {question}\n    </h3>')

# Replace p-5 sm:p-6 with p-4 sm:p-5 in make_question_card
code = code.replace('p-5 sm:p-6 border-b', 'p-4 sm:p-5 border-b')
code = code.replace('px-5 sm:px-6 pt-4 pb-2', 'px-4 sm:px-5 pt-3 pb-1.5')
code = code.replace('p-5 sm:p-6 pt-2', 'p-4 sm:p-5 pt-2')

# Replace any other <h2> with <h3>
code = code.replace('<h2>', '<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">')
code = code.replace('</h2>', '</h3>')

with open('scratch/format_articles_v2.py', 'w', encoding='utf-8') as f:
    f.write(code)

print('Updated format_articles_v2.py to use h3 everywhere!')
