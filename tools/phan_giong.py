"""Phân giọng cho robot VieNeu (CVCEC 13-12-2026): ghi giong-ai/giong.tsv.

Nhóm "Phản hồi" và "Lời dẫn của Trâu Con" là lời Trâu Con (xem am-thanh/KICH-BAN-THU-AM.md) → Hải Đăng.
Chữ cái, phụ âm ghép, thanh điệu, số đếm → Ngọc Huyền.
"""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
TRAU_CON = {'Phản hồi', 'Lời dẫn của Trâu Con'}
dong = (ROOT / 'giong-ai/can-doc.tsv').read_text(encoding='utf-8').splitlines()[1:]
ra = ['tep\tgiong\tly_do']
for l in dong:
    f = (l.split('\t') + [''] * 4)[:4]
    if not f[0]:
        continue
    if f[2] in TRAU_CON:
        ra.append(f'{f[0]}\thai-dang\tnhóm {f[2]}')
    else:
        ra.append(f'{f[0]}\tngoc-huyen\tnhóm {f[2]}')
(ROOT / 'giong-ai/giong.tsv').write_text('\n'.join(ra) + '\n', encoding='utf-8')
print('giong.tsv:', sum(1 for x in ra if '\thai-dang\t' in x), 'Hải Đăng ·', sum(1 for x in ra if '\tngoc-huyen\t' in x), 'Ngọc Huyền')
