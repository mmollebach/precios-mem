# -*- coding: utf-8 -*-
"""Arma datos2026.json para el Resumen del mercado eléctrico 2026 (MEB Ingeniería).

Fuente de las series: CAMMESA, "Variables Relevantes del MEM".
  - ene-2025 a oct-2026: base oficial (BASE DE DATOS - Variables Relevantes del MEM 2026-10),
    leída desde monitor_mem.sqlite (tabla im_var) el 22-12-2026.
  - nov-2026: resumen "Variables Relevantes del MEM - Noviembre 2026" (PDF de CAMMESA, publicado
    también por AGEERA). Lo que el PDF no trae en valores queda en None.
Uso: python3 datos.py salida.json
"""
import json, sys

M26 = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov"]
N = None
d = {
    # --- precios monómicos, USD/MWh ---
    "spot":   [64.6, 64.6, 64.5, 72.8, 139.8, 189.1, 168.6, 157.9, 90.1, 64.5, 60.3],
    "asig":   [75.3, 82.9, 81.9, 84.0, 98.1, 111.8, 93.9, 95.1, 75.3, 64.8, 65.6],
    "mat":    [80.6, 80.6, 79.5, 78.6, 83.8, 88.2, 91.9, 89.9, 79.4, 78.0, 73.5],
    "cmo":    [55.1, 52.5, 63.0, 86.2, 188.3, 202.5, 154.5, 141.2, 62.2, 35.6, 33.8],
    "pest":   [48.2, 55.7, 60.3, 62.9, 70.2, 68.9, 70.7, 72.4, 72.8, 70.1, N],
    "tc":     [1447.7, 1409.0, 1382.8, 1381.1, 1410.3, 1483.0, 1488.5, 1509.5, 1517.5, 1537.3, 1608.5],
    # --- combustibles: precios ---
    "brent":  [66.6, 70.9, 103.1, 117.3, 107.1, 85.4, 83.8, 91.1, 114.2, 123.9, 95.7],   # USD/bbl (EIA)
    "p_gas":  [3.1, 3.3, 3.4, 3.7, 8.2, 13.7, 11.3, 11.9, 6.5, 3.5, N],                    # USD/MMBtu, medio en centrales
    "p_gas_imp": [12.1, 14.4, 16.8, 20.1, 18.8, 26.0, 22.5, 26.2, 24.0, 23.5, N],          # USD/MMBtu, importado
    "p_go":   [683.9, 763.2, 843.6, 1224.4, 1081.6, 1104.6, 973.2, 1167.7, 1310.3, 1415.7, 1324],  # USD/m3
    # --- combustibles: gasto y consumo ---
    "gasto":  [201.3, 202.7, 218.6, 202.7, 542.6, 840.5, 696.4, 553.2, 227.4, 116.4, 117],  # MM USD
    "c_gas":  [53.6, 56.6, 50.9, 41.9, 34.7, 41.3, 38.4, 34.2, 29.6, 27.4, 32.7],           # MMm3/d, total
    "c_gas_imp": [0.2, 0.3, 0.6, 1.0, 4.7, 14.7, 12.0, 8.5, 1.9, 0.2, 0.0],                 # MMm3/d, importado
    "c_go":   [5.4, 5.5, 25.1, 17.8, 160.1, 146.9, 158.7, 47.5, 4.2, 2.8, 2.0],             # miles de m3
    "c_fo":   [0.0, 0.0, 2.0, 0.6, 26.1, 34.0, 32.6, 16.5, 1.7, 0.7, 0.04],                 # miles de t
    # --- demanda y oferta, GWh ---
    "dem":    [13145.4, 11780.6, 11945.0, 10579.3, 12151.5, 12641.2, 13063.2, 12432.0, 11209.5, 10918.2, 11331],
    "potmax": [26716, 28000, 26480, 23251, 24345, 25785, 27189, 24956, 22897, 22038, N],   # MW, potencia máxima bruta
    "g_ter":  [7764.8, 7470.4, 7539.3, 6135.8, 6103.0, 6849.7, 6627.5, 5302.7, 4159.4, 3977.0, 4570],
    "g_nuc":  [932.7, 829.6, 589.5, 431.7, 778.4, 888.4, 971.9, 971.6, 942.3, 538.7, 549],
    "g_hid":  [2349.6, 1580.5, 1891.5, 2121.8, 2910.4, 2446.4, 3238.1, 3421.7, 3508.5, 4283.5, 3834],   # hidráulica > 50 MW
    "g_hr":   [4826.2, 3831.1, 4328.5, 4287.1, 4972.9, 4509.2, 5029.5, 5701.2, 6050.6, 6652.0, 6583],   # hidráulica + renovable
    "g_imp":  [151.4, 131.4, 72.1, 165.2, 763.5, 841.3, 898.4, 910.3, 468.9, 294.7, 159],
    "g_eo":   [1598.6, 1446.2, 1629.5, 1478.6, 1446.8, 1515.4, 1210.6, 1528.1, 1643.2, 1483.2, N],
    "g_fv":   [627.4, 570.3, 543.8, 426.5, 425.5, 352.4, 365.1, 492.5, 601.9, 580.7, N],
    "oferta": [13671.7, 12262.6, 12529.3, 11019.8, 12617.7, 13088.6, 13527.3, 12885.9, 11621.2, 11462.3, 11861],
    # --- tres mercados de la Res. SE 400/2025, GWh ---
    "m_asig": [6583.8, 5520.2, 5806.3, 5395.3, 6942.0, 6847.6, 7311.3, 7687.2, 7098.0, 7061.1, 6743],
    "m_mat":  [1448.4, 1306.6, 1560.6, 1555.4, 1735.8, 1614.1, 1567.9, 1673.2, 1732.3, 1669.0, 1903],
    "m_spot": [5639.5, 5435.8, 5162.4, 4069.1, 3939.8, 4626.9, 4648.0, 3525.5, 2790.8, 2732.2, 3215],
}
# renovable Ley 26.190/27.191 = (hidráulica + renovable) - hidráulica > 50 MW
d["g_ley"] = [round(a - b, 1) for a, b in zip(d["g_hr"], d["g_hid"])]
d["c_gas_nac"] = [round(a - b, 1) for a, b in zip(d["c_gas"], d["c_gas_imp"])]

# 2025 (misma base). Solo las series que se usan para comparar.
y25 = {
    "spot": [66.2, 69.2, 69.6, 67.4, 77.7, 94.7, 96.8, 91.5, 77.0, 68.0, 55.5, 58.3],
    "dem":  [13605.5, 12908.1, 11653.2, 9822.8, 10944.6, 12685.1, 12901.6, 11718.8, 10631.5, 10591.3, 10711.3, 13077.0],
    "gasto": [238.1, 237.2, 208.8, 139.3, 276.9, 500.0, 492.3, 342.5, 195.2, 118.0, 127.6, 192.1],   # MM USD
    "gasto_may_ago": [276.9, 500.0, 492.3, 342.5],
    "asig_nov_dic": [73.7, 73.0], "mat_nov_dic": [79.9, 80.0],
    "m_asig_nov_dic": [6058.7, 6755.9], "m_mat_nov_dic": [1245.2, 1349.9], "m_spot_nov_dic": [3825.0, 5513.5],
}

# ------------------------------------------------------------------ controles
ok = True
def chk(name, cond, detail=""):
    global ok
    ok = ok and bool(cond)
    print(("  OK   " if cond else "  FALLA ") + name + (" · " + detail if detail else ""))

print("Controles de consistencia")
for k, v in d.items():
    chk(f"largo {k}", len(v) == 11)
for i, m in enumerate(M26):
    s_mk = d["m_asig"][i] + d["m_mat"][i] + d["m_spot"][i]
    s_gen = d["g_ter"][i] + d["g_nuc"][i] + d["g_hr"][i] + d["g_imp"][i]
    chk(f"{m}: asignado+MAT+spot = oferta", abs(s_mk - d["oferta"][i]) < 0.6, f"{s_mk:.1f} vs {d['oferta'][i]}")
    chk(f"{m}: térmica+nuclear+hidro+renov+import = oferta", abs(s_gen - d["oferta"][i]) < 4.0, f"{s_gen:.1f} vs {d['oferta'][i]} (dif {s_gen - d['oferta'][i]:+.1f})")
# promedios 12 meses dic-25 -> nov-26 que publica CAMMESA en el resumen de noviembre (lámina 5): 99,6 / 83,5 / 82,0
p_spot = (y25["spot"][11] + sum(d["spot"])) / 12
p_asig = (y25["asig_nov_dic"][1] + sum(d["asig"])) / 12
p_mat = (y25["mat_nov_dic"][1] + sum(d["mat"])) / 12
chk("promedio 12 m spot = 99,6 (CAMMESA)", round(p_spot, 1) == 99.6, f"{p_spot:.2f}")
chk("promedio 12 m asignado = 83,5 (CAMMESA)", round(p_asig, 1) == 83.5, f"{p_asig:.2f}")
chk("promedio 12 m MAT = 82,0 (CAMMESA)", round(p_mat, 1) == 82.0, f"{p_mat:.2f}")
chk("nov-26 demanda +5,8 % i.a. (CAMMESA)", round((d["dem"][10] / y25["dem"][10] - 1) * 100, 1) == 5.8)
chk("may-26 demanda +11 % i.a. (prensa: 11,1 %)", abs((d["dem"][4] / y25["dem"][4] - 1) * 100 - 11.1) < 0.2, f"{(d['dem'][4] / y25['dem'][4] - 1) * 100:.2f}")
chk("nov-26 hidro 3.834 + renov 2.749 = 6.583", d["g_ley"][10] == 2749)

# ------------------------------------------------------------------ agregados
def avg(v): return sum(v) / len(v)
A = {}
A["spot_prom"] = round(avg(d["spot"]), 1)
A["spot_prom_25"] = round(avg(y25["spot"][:11]), 1)
A["spot_var"] = round((avg(d["spot"]) / avg(y25["spot"][:11]) - 1) * 100, 1)
A["asig_prom"] = round(avg(d["asig"]), 1)
A["mat_prom"] = round(avg(d["mat"]), 1)
A["cmo_prom"] = round(avg(d["cmo"]), 1)
A["spot_max"] = max(d["spot"]); A["spot_max_mes"] = M26[d["spot"].index(max(d["spot"]))]
A["spot_min"] = min(d["spot"]); A["spot_min_mes"] = M26[d["spot"].index(min(d["spot"]))]
A["spot_caida"] = round((d["spot"][10] / max(d["spot"]) - 1) * 100, 1)
A["meses_spot_menor_mat"] = sum(1 for a, b in zip(d["spot"], d["mat"]) if a < b)
A["dem"] = round(sum(d["dem"]), 0); A["dem_25"] = round(sum(y25["dem"][:11]), 0)
A["dem_var"] = round((sum(d["dem"]) / sum(y25["dem"][:11]) - 1) * 100, 1)
A["gasto"] = round(sum(d["gasto"]), 0)
A["gasto_25"] = round(sum(y25["gasto"][:11]), 0)
A["gasto_var"] = round((sum(d["gasto"]) / sum(y25["gasto"][:11]) - 1) * 100, 1)
A["gasto_inv"] = round(sum(d["gasto"][4:8]), 0); A["gasto_inv_25"] = round(sum(y25["gasto_may_ago"]), 0)
A["gasto_inv_var"] = round((sum(d["gasto"][4:8]) / sum(y25["gasto_may_ago"]) - 1) * 100, 1)
A["gasto_inv_pct"] = round(sum(d["gasto"][4:8]) / sum(d["gasto"]) * 100, 0)
A["oferta"] = round(sum(d["oferta"]), 0)
for k in ("g_ter", "g_nuc", "g_hid", "g_ley", "g_imp"):
    A[k] = round(sum(d[k]), 0); A[k + "_pct"] = round(sum(d[k]) / sum(d["oferta"]) * 100, 1)
A["ter_pct_max"] = round(max(a / b for a, b in zip(d["g_ter"], d["oferta"])) * 100, 1)
A["ter_pct_min"] = round(min(a / b for a, b in zip(d["g_ter"], d["oferta"])) * 100, 1)
A["ter_pct_min_mes"] = M26[min(range(11), key=lambda i: d["g_ter"][i] / d["oferta"][i])]
A["ter_pct_max_mes"] = M26[max(range(11), key=lambda i: d["g_ter"][i] / d["oferta"][i])]
A["mat_nov25"] = y25["m_mat_nov_dic"][0]; A["mat_nov26"] = d["m_mat"][10]
A["mat_var"] = round((d["m_mat"][10] / y25["m_mat_nov_dic"][0] - 1) * 100, 0)
A["spot_share_ene"] = round(d["m_spot"][0] / d["oferta"][0] * 100, 0)
A["spot_share_oct"] = round(d["m_spot"][9] / d["oferta"][9] * 100, 0)
A["mat_share_nov"] = round(d["m_mat"][10] / d["oferta"][10] * 100, 1)
A["brent_max"] = max(d["brent"]); A["brent_max_mes"] = M26[d["brent"].index(max(d["brent"]))]
A["gasimp_jun"] = d["c_gas_imp"][5]
print("\nAgregados ene-nov 2026:")
for k, v in A.items(): print(f"  {k}: {v}")

out = {"meses": M26, "s": d, "y25": y25, "agg": A,
       "generado": "22-12-2026", "ultimo": "noviembre de 2026"}
json.dump(out, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("\nTODO OK" if ok else "\nHAY FALLAS")
sys.exit(0 if ok else 1)
