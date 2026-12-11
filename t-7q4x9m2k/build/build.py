"""Builds the course pages from one source each (build/<course>.html):
   - the student page  <page>/index.html            : no Teacher Mode / Expert Mode (teacher-only parts removed)
   - the teacher page  t-7q4x9m2k/<page>/index.html : everything, with the password
   Pages: the three course pages and the Bossé Grapher, TVM Solver and Calculus Solver.
   Marks in the source: <!--T-->...<!--/T--> and /*T*/.../*/T*/ are teacher only; /*S*/.../*/S*/ is student only.
   Edit build/<course>.html, then run:  python3 t-7q4x9m2k/build/build.py  (from the repository folder)."""
import os, re

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
TDIR = os.path.basename(os.path.dirname(HERE))
COURSES = ['mhf4u', 'mcv4u', 'map4c', 'grapher', 'tvm', 'calculus']

def cut(s, o, c):
    return re.sub(re.escape(o) + r'.*?' + re.escape(c), '', s, flags=re.S)

def keep(s, o, c):
    return s.replace(o, '').replace(c, '')

def student(s):
    s = cut(s, '<!--T-->', '<!--/T-->'); s = cut(s, '/*T*/', '/*/T*/')
    return keep(keep(s, '/*S*/', '/*/S*/'), '<!--S-->', '<!--/S-->')

def teacher(s, course):
    s = cut(s, '/*S*/', '/*/S*/'); s = cut(s, '<!--S-->', '<!--/S-->')
    s = keep(keep(s, '<!--T-->', '<!--/T-->'), '/*T*/', '/*/T*/')
    # files of the course page are one folder up and over; shared files two folders up
    s = re.sub(r'(src|href)="(?!\.\./|https?:|#|data:)([^"]+\.(?:js|css|png|webmanifest)(?:\?[^"]*)?)"', lambda m: f'{m.group(1)}="../../{course}/{m.group(2)}"', s)
    s = re.sub(r'(src|href)="\.\./([\w-]+/)', r'\1="../../\2', s)
    s = re.sub(r'(<a class="crumb" href="\.\./">)← Math Hub', r'\1← Teacher pages', s)
    return s

for c in COURSES:
    src = open(os.path.join(HERE, c + '.html'), encoding='utf-8').read()
    open(os.path.join(REPO, c, 'index.html'), 'w', encoding='utf-8').write(student(src))
    os.makedirs(os.path.join(REPO, TDIR, c), exist_ok=True)
    open(os.path.join(REPO, TDIR, c, 'index.html'), 'w', encoding='utf-8').write(teacher(src, c))
    print('built', c)
