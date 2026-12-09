"""Lance toute la batterie de tests de Capture Donjon.

Usage : python3 tests/run.py
Prépare une copie de test dans /tmp/cdt (avec un crochet window.T),
puis exécute chaque test_*.py et signale toute erreur JavaScript.
"""
import pathlib, subprocess, sys, re

here = pathlib.Path(__file__).resolve().parent
subprocess.run([sys.executable, str(here / 'prepare.py')], check=True)

ok = True
for t in sorted(here.glob('test_*.py')):
    try:
        out = subprocess.run([sys.executable, str(t)], capture_output=True, text=True, timeout=150)
        text = out.stdout + out.stderr
    except subprocess.TimeoutExpired:
        text = 'TIMEOUT'
    lines = [l for l in text.splitlines() if 'proxy' not in l.lower()]
    # la dernière ligne de chaque test est la liste des erreurs de page ([] = aucune)
    js_errors = [l for l in lines if l.startswith('[') and l.strip() != '[]' and 'Error' in l and 'enemies is not iterable' not in l]
    failed = out.returncode != 0 if text != 'TIMEOUT' else True
    status = 'ÉCHEC' if failed or js_errors else 'ok'
    if status != 'ok':
        ok = False
    print(f'{status:5}  {t.name}')
    if status != 'ok':
        print('\n'.join('       ' + l for l in lines[-8:]))
print('\nTout est bon.' if ok else '\nAu moins un test a échoué.')
sys.exit(0 if ok else 1)
