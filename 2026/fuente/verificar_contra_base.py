# -*- coding: utf-8 -*-
"""Compara las series cargadas a mano en datos.py con la base oficial de CAMMESA
(datos/base_cammesa.json, generada por extraer_datos.py desde monitor_mem.sqlite).
Uso: python3 fuente/verificar_contra_base.py     (sale con error si hay diferencias)"""
import json, os, sys
R = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(R)
B = json.load(open(os.path.join(RAIZ, 'datos', 'base_cammesa.json'), encoding='utf-8'))
D = json.load(open(os.path.join(RAIZ, 'datos', 'datos2026.json'), encoding='utf-8'))
M, S = B['meses'], B['s']
# clave en datos2026.json -> clave en la base
MAPA = {'spot': 'spot', 'asig': 'asig', 'mat': 'mat', 'cmo': 'cmo', 'pest': 'pest_mono', 'tc': 'tc', 'brent': 'brent', 'p_gas': 'p_gas',
        'p_gas_imp': 'p_gas_imp', 'p_go': 'p_go', 'gasto': 'g_tot', 'c_gas': 'c_gas', 'c_gas_imp': 'c_gas_imp', 'c_go': 'c_go', 'c_fo': 'c_fo',
        'dem': 'dem', 'potmax': 'potmax', 'g_ter': 'g_ter', 'g_nuc': 'g_nuc', 'g_hid': 'g_hid', 'g_hr': 'g_ren', 'g_imp': 'g_imp',
        'g_eo': 'g_eo', 'g_fv': 'g_fv', 'oferta': 'oferta', 'm_asig': 'm_asig', 'm_mat': 'm_mat', 'm_spot': 'm_spot', 'g_ley': 'g_ley', 'c_gas_nac': 'c_gas_nac'}
n = dif = 0
def cmp(nombre, mio, base, tol=0.051):
    global n, dif
    for i, (a, b) in enumerate(zip(mio, base)):
        if a is None or b is None: continue
        n += 1
        if abs(a - b) > tol: dif += 1; print(f'  DIFERENCIA {nombre}[{i}]: página {a} · base {b}')
i0 = M.index('2026-01'); ult = M.index(M[-1]); k = min(ult - i0 + 1, len(D['meses']))
for mio, base in MAPA.items():
    cmp(mio, D['s'][mio][:k], S[base][i0:i0 + k], 0.11 if mio in ('g_ley', 'c_gas_nac') else 0.051)
j0 = M.index('2025-01'); Y = D['y25']
cmp('2025 spot', Y['spot'], S['spot'][j0:j0 + 12]); cmp('2025 dem', Y['dem'], S['dem'][j0:j0 + 12]); cmp('2025 gasto', Y['gasto'], S['g_tot'][j0:j0 + 12])
for a, b in (('asig_nov_dic', 'asig'), ('mat_nov_dic', 'mat'), ('m_asig_nov_dic', 'm_asig'), ('m_mat_nov_dic', 'm_mat'), ('m_spot_nov_dic', 'm_spot')):
    cmp('2025 ' + a, Y[a], S[b][j0 + 10:j0 + 12])
print(f'{n} valores comparados con la base de CAMMESA ({M[i0]} a {M[i0 + k - 1]} y 2025) · diferencias: {dif}')
sys.exit(1 if dif else 0)
