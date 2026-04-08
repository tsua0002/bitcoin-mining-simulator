# Modèle financier — Ferme de mining Bitcoin
## Période 3,125 BTC/block (post-halving 2024)

---

## 1. PRODUCTION RÉSEAU (base fixe : 52 500 blocs)

```
blocks_par_periode = 210000 / 4 = 52500
reward_par_block = 3.125
btc_produit_par_periode = 3.125 * 52500 = 164 062.5

# Parts géographiques
part_us = 0.38
btc_us = 164062.5 * 0.38 = 62 343.75
blocks_us = 52500 * 0.38 = 19 950

# Validation croisée
reward_pour_blocks_us = 19950 * 3.125 = 62 343.75 = btc_us ✓
```

---

## 2. VALORISATION RÉSEAU

```
equivalent_dollar(prix) = 164062.5 * prix

equivalent_dollar(60000)  = 9 843 750 000
equivalent_dollar(62575)  = 10 267 968 750
equivalent_dollar(80000)  = 13 125 000 000
equivalent_dollar(100000) = 16 406 250 000

# Au coût de production
equivalent_dollar(cout_prod) = 164062.5 * cout_prod
cout_prod = 40000 → 6 562 500 000
cout_prod = 47000 → 7 710 937 500
```

---

## 3. BÉNÉFICE RÉSEAU

```
benefice_par_btc = prix - cout_production
equivalent_dollar_benefice(benefice) = 164062.5 * benefice

benefice = 20000 → 3 281 250 000
benefice = 40000 → 6 562 500 000
benefice = 60000 → 9 843 750 000
```

---

## 4. PART DE LA FERME

```
nombre_machines = N
hashrate_machine = H  (TH/s)
hashrate_ferme = N * H
hashrate_reseau = R  (TH/s)

part_reseau = hashrate_ferme / hashrate_reseau

# Note : la difficulté n'affecte PAS la production de BTC (toujours 3.125/bloc)
# Elle affecte QUI obtient les blocs, donc la part relative de la ferme
# Si le réseau grossit et que la ferme reste fixe, part_reseau diminue

btc_ferme_par_periode = part_reseau * 164062.5
blocks_gagnes_par_periode = part_reseau * 52500
```

**Exemple : 100 machines à 216 TH/s, réseau 900 EH/s**
```
hashrate_ferme = 100 * 216 = 21600 TH/s
hashrate_reseau = 900 * 1000000 = 900 000 000 TH/s
part_reseau = 21600 / 900000000 = 0.000024 = 0.0024%
btc_ferme = 0.000024 * 164062.5 = 3.9375
blocks_gagnes = 0.000024 * 52500 ≈ 1.26
```

---

## 5. REVENU BRUT FERME

```
revenu_brut = btc_ferme_par_periode * prix

# Avec transaction fees (variable omise du widget)
fees_moyen_par_bloc = F  (0.05 à 0.5 BTC, très variable)
revenu_fees = blocks_gagnes * fees_moyen_par_bloc
revenu_total = revenu_brut + (revenu_fees * prix)

# Pool fees
taux_pool = 0.02
cout_pool = revenu_total * taux_pool
revenu_net_pool = revenu_total * (1 - taux_pool)
```

---

## 6. STRUCTURE DES COÛTS

### 6a. Électricité des machines
```
watts_machine = W
kwh_par_jour_ferme = N * W * 24 / 1000
cout_elec_par_jour = kwh_par_jour_ferme * prix_kwh
cout_elec_par_periode = cout_elec_par_jour * (52500 * 10 / 60 / 24)
  # 52500 blocs * 10 min/bloc = 364.58 jours
jours_par_periode = 52500 * 10 / 1440 = 364.58
cout_elec_par_periode = kwh_par_jour_ferme * prix_kwh * 364.58
```

### 6b. Refroidissement
```
facteur_refroidissement = 0.15 à 0.25  (15-25% de l'élec machines)
cout_refroidissement = cout_elec_par_periode * facteur_refroidissement
```

### 6c. Infrastructure / conteneurs / location
```
cout_conteneur_par_machine_par_mois = C_infra  (≈ 30-80 $/machine/mois)
mois_par_periode = 364.58 / 30.44 = 11.98
cout_infra_par_periode = N * C_infra * mois_par_periode
```

### 6d. Maintenance
```
cout_maintenance_par_machine_par_mois = C_maint  (≈ 10-25 $/machine/mois)
cout_maintenance_par_periode = N * C_maint * mois_par_periode
```

### 6e. Amortissement hardware (machines)
```
prix_machine = P_machine
investissement_hw = N * P_machine
duree_amortissement = T_amort  (mois)
amort_par_mois = investissement_hw / T_amort
amort_par_periode = amort_par_mois * mois_par_periode
```

### 6f. Assurance / divers / sécurité
```
cout_divers_par_machine_par_mois = C_div  (≈ 5-15 $/machine/mois)
cout_divers_par_periode = N * C_div * mois_par_periode
```

### 6g. Pool fees (déjà calculé en §5)
```
cout_pool_par_periode = revenu_total * taux_pool
```

### 6h. TOTAL
```
cout_operationnel_par_periode =
    cout_elec_par_periode
  + cout_refroidissement
  + cout_infra_par_periode
  + cout_maintenance_par_periode
  + amort_par_periode
  + cout_divers_par_periode
  + cout_pool_par_periode
```

---

## 7. COÛT DE PRODUCTION PAR BTC

```
cout_production_par_btc = cout_operationnel_par_periode / btc_ferme_par_periode
cout_elec_seul_par_btc = cout_elec_par_periode / btc_ferme_par_periode
break_even_prix_btc = cout_production_par_btc
marge_par_btc = prix - cout_production_par_btc
```

---

## 8. BÉNÉFICE NET FERME

```
benefice_net_par_periode = revenu_net_pool - cout_operationnel_par_periode + cout_pool_par_periode
  # (cout_pool déjà déduit du revenu_net_pool, pas le double-compter)
  # Simplifié :
benefice_net = (btc_ferme * prix) + (revenu_fees * prix) - cout_operationnel_par_periode

marge_nette = benefice_net / revenu_total
benefice_par_mois = benefice_net / mois_par_periode
```

---

## 9. VARIABLES CACHÉES / AJUSTEMENTS

### 9a. Évolution du hashrate réseau (affecte part_reseau, pas la production BTC)
```
taux_croissance_hashrate = G  (≈ 3-5% par ajustement bi-hebdo, ~35-50%/an)
hashrate_reseau(t) = hashrate_reseau_initial * (1 + G_annuel)^(t / 364.58)
part_reseau(t) = hashrate_ferme / hashrate_reseau(t)
btc_ferme_ajuste = sum( part_reseau(t) * (3.125 * blocs_par_jour) pour t=1..364.58 jours )

# Approximation simplifiée
facteur_dilution = 1 / (1 + G_annuel/2)  # moyenne géométrique approx
btc_ferme_ajuste ≈ btc_ferme_statique * facteur_dilution
# G_annuel=0.40 → facteur_dilution ≈ 0.83 → perte ~17%
```

### 9b. Downtime / disponibilité
```
uptime = U  (0.95 à 0.98)
btc_ferme_reel = btc_ferme_ajuste * uptime
# Les coûts fixes (infra, amort, assurance) courent pendant le downtime
cout_perdu_downtime = (cout_infra + amort + cout_divers) * (1 - uptime) / uptime
```

### 9c. Obsolescence accélérée
```
duree_vie_competitive = 18 à 24 mois
valeur_residuelle(t) = P_machine * max(0, 1 - t/duree_vie_competitive)
cout_remplacement_par_cycle = N * prix_nouvelle_gen
frequence_upgrade = 1 cycle tous les 18-24 mois
```

### 9d. Coût du capital
```
investissement_total = investissement_hw + capex_infra + depot_elec
taux_interet = I  (8-15% si dette, ou coût d'opportunité)
cout_capital_par_periode = investissement_total * taux_interet * (364.58/365)
```

### 9e. CAPEX initial (non-récurrent, distinct de l'amort machines)
```
capex_electrique = 5000 à 20000 par MW installé
capex_conteneur = 15000 à 50000 par conteneur 40ft
capex_site = terrassement + cloture + securite_physique + permis
capex_juridique = frais_avocat + licences + conformite
capex_total = capex_electrique + capex_conteneur + capex_site + capex_juridique
amort_capex_par_mois = capex_total / duree_amortissement_infra
amort_capex_par_periode = amort_capex_par_mois * mois_par_periode
```

### 9f. Inflation électricité
```
inflation_elec = E_inf  (3-8%/an)
cout_elec_reel(t) = cout_elec_initial * (1 + E_inf)^(t/364.58)
cout_elec_moyen_periode = cout_elec_initial * ((1+E_inf) - 1) / E_inf  # approx intégrale
```

### 9g. Conversion BTC → fiat
```
spread_exchange = S  (0.1% à 1%)
frais_retrait = F_ret  (10-50$ par virement)
nombre_conversions = K par période
cout_conversion = (btc_vendus * prix * spread_exchange) + (K * frais_retrait)
```

### 9h. Fiscalité
```
taux_imposition = T_imp  (15-30% selon juridiction)
benefice_imposable = benefice_net  # après amortissements
impot = benefice_imposable * taux_imposition
benefice_apres_impot = benefice_net - impot = benefice_net * (1 - T_imp)
```

### 9i. Réserve de trésorerie
```
reserve_necessaire = cout_operationnel_par_periode / mois_par_periode * mois_reserve
mois_reserve = 3 à 6
seuil_arret = prix_btc < cout_production_par_btc
jours_survie = tresorerie / (cout_operationnel_par_jour - revenu_par_jour)
  # quand prix < cout_prod
```

---

## 10. FORMULE CONSOLIDÉE — BÉNÉFICE RÉEL

```
btc_ferme_final =
    btc_ferme_statique
  * facteur_dilution        # §9a : croissance hashrate
  * uptime                  # §9b : disponibilité

revenu_final =
    (btc_ferme_final * prix)
  + (blocks_gagnes * facteur_dilution * uptime * fees_moyen * prix)

cout_total_reel =
    cout_elec_par_periode * (1 + facteur_refroidissement) * (1 + E_inf/2)   # §6a+6b+9f
  + cout_infra_par_periode                                                   # §6c
  + cout_maintenance_par_periode                                             # §6d
  + amort_par_periode                                                        # §6e
  + cout_divers_par_periode                                                  # §6f
  + revenu_final * taux_pool                                                 # §6g
  + amort_capex_par_periode                                                  # §9e
  + cout_capital_par_periode                                                 # §9d
  + cout_conversion                                                          # §9g

benefice_avant_impot = revenu_final * (1 - taux_pool) - cout_total_reel
benefice_apres_impot = benefice_avant_impot * (1 - T_imp)

cout_production_reel_par_btc = cout_total_reel / btc_ferme_final
marge_nette_reelle = benefice_apres_impot / revenu_final
roi_mois = investissement_total / max(1, benefice_apres_impot / mois_par_periode)
```

---

## 11. DONNÉES DE RÉFÉRENCE MARCHÉ (2025-2026)

```
prix_kwh_industriel_us = 0.05 à 0.08
prix_kwh_commercial_us = 0.136  (EIA déc 2025)
prix_kwh_break_even_top_hardware = 0.07
prix_asic_par_th = 16  (vs 80 en 2022)
efficacite_asic_top = 12 à 18 J/TH
consommation_reseau_par_jour = 384 GWh (ajusté overhead)
cout_median_elec_par_btc = 27000 à 80000
cout_moyen_allin_industriel_par_btc = 47000 à 65000
part_elec_dans_couts = 0.60 à 0.80
hashrate_reseau_2026 = ~900 EH/s
```

---

## 12. NOTE SUR LA BASE TEMPORELLE

```
# La période de référence N'EST PAS 1 an calendaire
# C'est 52500 blocs = 210000/4
# Durée théorique = 52500 * 10 min = 525000 min = 364.58 jours
# Toute conversion en mois/jours utilise cette base
# La difficulté ajuste le temps réel entre blocs mais ne change
# pas le nombre de BTC produits : toujours 3.125 * 52500 = 164062.5 BTC
```