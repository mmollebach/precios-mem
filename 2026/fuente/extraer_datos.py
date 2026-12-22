# -*- coding: utf-8 -*-
"""Extrae las series mensuales del resumen anual desde monitor_mem.sqlite (bases oficiales de CAMMESA) y la serie
de precios energizados del DTE. Uso: python3 extraer_datos.py <monitor_mem.sqlite> <precios_serie.csv> <salida.json>"""
import sqlite3, json, sys, csv
DB, PREC, OUT = sys.argv[1:4]
c = sqlite3.connect(f"file:{DB}?mode=ro", uri=True)
V = {  # clave: (hoja, col)
 "tc": ("eco",4), "tcq": ("eco",3), "wti": ("eco",5), "brent": ("eco",6),
 "spot_e": ("eco",8), "spot_p": ("eco",9), "spot_s": ("eco",10), "spot_t": ("eco",11), "spot": ("eco",12),
 "asig": ("eco",18), "mat": ("eco",24), "cmo_ars": ("eco",26), "cmo": ("eco",27),
 "pest_res_sub": ("eco",29), "pest_res_sin": ("eco",31), "pest_res": ("eco",33), "pest_nores": ("eco",34), "pest_est": ("eco",35),
 "pest_gudi": ("eco",36), "pest_mono_ars": ("eco",37), "pest_mono": ("eco",38),
 "costo_nores": ("eco",40), "costo_est": ("eco",41), "cob_est": ("eco",43), "cob_pest": ("eco",45),
 "p_gas": ("eco",47), "p_gas_nac": ("eco",48), "p_gas_imp": ("eco",49), "p_fo": ("eco",50), "p_go": ("eco",51), "p_cm": ("eco",52), "p_eq": ("eco",53),
 "g_gas": ("eco",55), "g_alt": ("eco",56), "g_tot": ("eco",57),
 "temp": ("fis",3), "temp_hist": ("fis",6),
 "d_res": ("fis",8), "d_nores": ("fis",9), "d_est": ("fis",10), "d_gudi": ("fis",11), "d_gume": ("fis",12), "d_guma": ("fis",13), "d_mate": ("fis",14),
 "d_noest": ("fis",15), "dem": ("fis",16), "expo": ("fis",17), "potmax": ("fis",28),
 "g_ter": ("fis",30), "g_nuc": ("fis",31), "g_ren": ("fis",32), "g_imp": ("fis",33), "g_total": ("fis",34),
 "g_hid": ("fis",36), "g_hid50": ("fis",37), "g_eo": ("fis",38), "g_fv": ("fis",39), "g_bm": ("fis",40), "g_bg": ("fis",41), "g_ley": ("fis",42), "ren_pct": ("fis",43),
 "res_cub": ("fis",25), "nores_cub": ("fis",26),
 "m_asig": ("fis",53), "m_mat": ("fis",57), "m_spot": ("fis",63), "m_autog": ("fis",62), "oferta": ("fis",65),
 "a_ybin": ("fis",45), "a_sg": ("fis",46), "a_hnac": ("fis",47), "a_hcon": ("fis",48), "a_nuc": ("fis",49), "a_ren": ("fis",50), "a_ter": ("fis",51), "a_imp": ("fis",52),
 "mt_ren": ("fis",54), "mt_hid": ("fis",55), "mt_ter": ("fis",56), "s_hprov": ("fis",58), "s_ter": ("fis",59), "s_fon": ("fis",60), "s_ren": ("fis",61),
 "c_gas": ("fis",67), "c_gas_nac": ("fis",68), "c_gas_imp": ("fis",69), "c_fo": ("fis",70), "c_go": ("fis",71), "c_cm": ("fis",72), "c_eq": ("fis",73),
 "imp_tot": ("fis",96), "exp_tot": ("fis",89)}
meses = [f"{a}-{m:02d}" for a in (2022,2023,2024,2025,2026) for m in range(1,13)]
meses = [m for m in meses if m <= "2026-10"]
S = {}
for k,(h,col) in V.items():
    d = dict(c.execute("select mes,valor from im_var where hoja=? and col=?", (h,col)).fetchall())
    S[k] = [ (round(d[m],4) if d.get(m) is not None else None) for m in meses ]
# potencia instalada por año
pot = c.execute("select anio,tipo,mw from im_potencia where anio>=2022 order by anio,tipo").fetchall()
# pico de potencia mensual con fecha (parte semanal de demanda)
pico = c.execute("select mes,pico_mw,pico_fecha,energia_mwh from psm_mes where mes>='2025-01' order by mes").fetchall()
# CMO diario 2026 (post operativo): media diaria y máximo horario
cmod = c.execute("select fecha, avg(cmo), max(cmo) from po_precios_hora where fecha>='2025-01-01' group by fecha order by fecha").fetchall()
# serie DTE
dte = [dict(r) for r in csv.DictReader(open(PREC, encoding="utf-8"))]
json.dump({"meses": meses, "s": S, "potencia": pot, "pico": pico, "cmo_dia": [[f, round(a,1), round(x,1)] for f,a,x in cmod], "dte": dte},
          open(OUT, "w", encoding="utf-8"), ensure_ascii=False)
i25 = meses.index("2025-01"); 
def fila(k, dec=1): print(k.ljust(12), " ".join(("-" if v is None else f"{v:.{dec}f}").rjust(8) for v in S[k][i25:]))
print("meses       ", " ".join(m[2:].rjust(8) for m in meses[i25:]))
for k in ["spot","asig","mat","cmo","pest_mono","brent","p_gas","p_gas_imp","p_go","p_eq","c_gas","c_gas_imp","c_go","c_fo","g_tot","dem","potmax","g_ter","g_nuc","g_ren","g_hid","g_eo","g_fv","g_imp","oferta","m_asig","m_mat","m_spot","m_autog","cob_est","tc","temp","d_res","d_guma","d_gudi","d_mate","ren_pct","expo"]: fila(k)
print("pico", pico[-12:]); print("potencia", pot[-14:]); print("cmo dias", len(cmod), cmod[-1])
