# Financial Model — Bitcoin Mining Farm
## Period 3,125 BTC/block (post-halving 2024)

---

## 1. NETWORK PRODUCTION (fixed base: 52,500 blocks)

```
blocks_per_period = 210000 / 4 = 52500
reward_per_block = 3.125
btc_produced_per_period = 3.125 * 52500 = 164,062.5

# Geographic shares
part_us = 0.38
btc_us = 164062.5 * 0.38 = 62,343.75
blocks_us = 52500 * 0.38 = 19,950

# Cross-validation
reward_for_blocks_us = 19950 * 3.125 = 62,343.75 = btc_us ✓
```

---

## 2. NETWORK VALUATION

```
equivalent_dollar(price) = 164062.5 * price

equivalent_dollar(60000)  = 9,843,750,000
equivalent_dollar(62575)  = 10,267,968,750
equivalent_dollar(80000)  = 13,125,000,000
equivalent_dollar(100000) = 16,406,250,000

# At production cost
equivalent_dollar(cost_prod) = 164062.5 * cost_prod
cost_prod = 40000 → 6,562,500,000
cost_prod = 47000 → 7,710,937,500
```

---

## 3. NETWORK PROFIT

```
profit_per_btc = price - production_cost
equivalent_dollar_profit(profit) = 164062.5 * profit

profit = 20000 → 3,281,250,000
profit = 40000 → 6,562,500,000
profit = 60000 → 9,843,750,000
```

---

## 4. FARM SHARE

```
number_machines = N
hashrate_machine = H  (TH/s)
hashrate_farm = N * H
hashrate_network = R  (TH/s)

network_share = hashrate_farm / hashrate_network

# Note: difficulty does NOT affect BTC production (always 3.125/block)
# It affects WHO gets the blocks, so the relative farm share
# If the network grows and the farm stays fixed, network_share decreases

btc_farm_per_period = network_share * 164062.5
blocks_won_per_period = network_share * 52500
```

**Example: 100 machines at 216 TH/s, network 900 EH/s**
```
hashrate_farm = 100 * 216 = 21600 TH/s
hashrate_network = 900 * 1000000 = 900,000,000 TH/s
network_share = 21600 / 900000000 = 0.000024 = 0.0024%
btc_farm = 0.000024 * 164062.5 = 3.9375
blocks_won = 0.000024 * 52500 ≈ 1.26
```

---

## 5. GROSS REVENUE FARM

```
gross_revenue = btc_farm_per_period * price

# With transaction fees (variable omitted from widget)
avg_fees_per_block = F  (0.05 to 0.5 BTC, highly variable)
revenue_fees = blocks_won * avg_fees_per_block
total_revenue = gross_revenue + (revenue_fees * price)

# Pool fees
pool_rate = 0.02
pool_cost = total_revenue * pool_rate
net_revenue_pool = total_revenue * (1 - pool_rate)
```

---

## 6. COST STRUCTURE

### 6a. Machine Electricity
```
watts_machine = W
kwh_per_day_farm = N * W * 24 / 1000
cost_elec_per_day = kwh_per_day_farm * price_kwh
cost_elec_per_period = cost_elec_per_day * (52500 * 10 / 60 / 24)
  # 52500 blocks * 10 min/block = 364.58 days
days_per_period = 52500 * 10 / 1440 = 364.58
cost_elec_per_period = kwh_per_day_farm * price_kwh * 364.58
```

### 6b. Cooling
```
cooling_factor = 0.15 to 0.25  (15-25% of machine electricity)
cost_cooling = cost_elec_per_period * cooling_factor
```

### 6c. Infrastructure / Containers / Location
```
cost_container_per_machine_per_month = C_infra  (≈ 30-80 $/machine/month)
months_per_period = 364.58 / 30.44 = 11.98
cost_infra_per_period = N * C_infra * months_per_period
```

### 6d. Maintenance
```
cost_maintenance_per_machine_per_month = C_maint  (≈ 10-25 $/machine/month)
cost_maintenance_per_period = N * C_maint * months_per_period
```

### 6e. Hardware Depreciation (machines)
```
price_machine = P_machine
investment_hw = N * P_machine
depreciation_period = T_amort  (months)
depreciation_per_month = investment_hw / T_amort
depreciation_per_period = depreciation_per_month * months_per_period
```

### 6f. Insurance / Miscellaneous / Security
```
cost_misc_per_machine_per_month = C_div  (≈ 5-15 $/machine/month)
cost_misc_per_period = N * C_div * months_per_period
```

### 6g. Pool Fees (already calculated in §5)
```
cost_pool_per_period = total_revenue * pool_rate
```

### 6h. TOTAL
```
operational_cost_per_period =
    cost_elec_per_period
  + cost_cooling
  + cost_infra_per_period
  + cost_maintenance_per_period
  + depreciation_per_period
  + cost_misc_per_period
  + cost_pool_per_period
```

---

## 7. PRODUCTION COST PER BTC

```
cost_production_per_btc = operational_cost_per_period / btc_farm_per_period
cost_elec_only_per_btc = cost_elec_per_period / btc_farm_per_period
break_even_price_btc = cost_production_per_btc
margin_per_btc = price - cost_production_per_btc
```

---

## 8. NET PROFIT FARM

```
net_profit_per_period = net_revenue_pool - operational_cost_per_period + cost_pool_per_period
  # (cost_pool already deducted from net_revenue_pool, don't double-count)
  # Simplified:
net_profit = (btc_farm * price) + (revenue_fees * price) - operational_cost_per_period

net_margin = net_profit / total_revenue
profit_per_month = net_profit / months_per_period
```

---

## 9. HIDDEN VARIABLES / ADJUSTMENTS

### 9a. Network Hashrate Evolution (affects network_share, not BTC production)
```
hashrate_growth_rate = G  (≈ 3-5% per bi-weekly adjustment, ~35-50%/year)
hashrate_network(t) = hashrate_network_initial * (1 + G_annual)^(t / 364.58)
network_share(t) = hashrate_farm / hashrate_network(t)
btc_farm_adjusted = sum( network_share(t) * (3.125 * blocks_per_day) for t=1..364.58 days )

# Simplified approximation
dilution_factor = 1 / (1 + G_annual/2)  # approximate geometric mean
btc_farm_adjusted ≈ btc_farm_static * dilution_factor
# G_annual=0.40 → dilution_factor ≈ 0.83 → loss ~17%
```

### 9b. Downtime / Availability
```
uptime = U  (0.95 to 0.98)
btc_farm_real = btc_farm_adjusted * uptime
# Fixed costs (infra, depreciation, insurance) run during downtime
downtime_lost_cost = (cost_infra + depreciation + cost_misc) * (1 - uptime) / uptime
```

### 9c. Accelerated Obsolescence
```
competitive_lifespan = 18 to 24 months
residual_value(t) = P_machine * max(0, 1 - t/competitive_lifespan)
replacement_cost_per_cycle = N * new_gen_price
upgrade_frequency = 1 cycle every 18-24 months
```

### 9d. Cost of Capital
```
total_investment = investment_hw + capex_infra + electricity_deposit
interest_rate = I  (8-15% if debt, or opportunity cost)
cost_of_capital_per_period = total_investment * interest_rate * (364.58/365)
```

### 9e. Initial CAPEX (non-recurring, distinct from machine depreciation)
```
capex_electrical = 5000 to 20000 per MW installed
capex_container = 15000 to 50000 per 40ft container
capex_site = earthwork + fencing + physical_security + permits
capex_legal = legal_fees + licenses + compliance
capex_total = capex_electrical + capex_container + capex_site + capex_legal
depreciation_capex_per_month = capex_total / depreciation_period_infra
depreciation_capex_per_period = depreciation_capex_per_month * months_per_period
```

### 9f. Electricity Inflation
```
inflation_elec = E_inf  (3-8%/year)
cost_elec_real(t) = cost_elec_initial * (1 + E_inf)^(t/364.58)
cost_elec_avg_period = cost_elec_initial * ((1+E_inf) - 1) / E_inf  # approximate integral
```

### 9g. BTC → Fiat Conversion
```
spread_exchange = S  (0.1% to 1%)
withdrawal_fees = F_ret  (10-50$ per wire transfer)
number_conversions = K per period
cost_conversion = (btc_sold * price * spread_exchange) + (K * withdrawal_fees)
```

### 9h. Taxation
```
tax_rate = T_tax  (15-30% depending on jurisdiction)
taxable_profit = net_profit  # after depreciation
tax = taxable_profit * tax_rate
profit_after_tax = net_profit - tax = net_profit * (1 - T_tax)
```

### 9i. Cash Reserve
```
necessary_reserve = operational_cost_per_period / months_per_period * months_reserve
months_reserve = 3 to 6
stop_threshold = price_btc < cost_production_per_btc
days_to_survive = cash_reserve / (operational_cost_per_day - revenue_per_day)
  # when price < cost_prod
```

---

## 10. CONSOLIDATED FORMULA — REAL PROFIT

```
btc_farm_final =
    btc_farm_static
  * dilution_factor        # §9a: hashrate growth
  * uptime                 # §9b: availability

final_revenue =
    (btc_farm_final * price)
  + (blocks_won * dilution_factor * uptime * avg_fees * price)

real_total_cost =
    cost_elec_per_period * (1 + cooling_factor) * (1 + E_inf/2)   # §6a+6b+9f
  + cost_infra_per_period                                          # §6c
  + cost_maintenance_per_period                                    # §6d
  + depreciation_per_period                                        # §6e
  + cost_misc_per_period                                           # §6f
  + final_revenue * pool_rate                                      # §6g
  + depreciation_capex_per_period                                  # §9e
  + cost_of_capital_per_period                                     # §9d
  + cost_conversion                                                # §9g

profit_before_tax = final_revenue * (1 - pool_rate) - real_total_cost
profit_after_tax = profit_before_tax * (1 - T_tax)

real_production_cost_per_btc = real_total_cost / btc_farm_final
real_net_margin = profit_after_tax / final_revenue
roi_months = total_investment / max(1, profit_after_tax / months_per_period)
```

---

## 11. MARKET REFERENCE DATA (2025-2026)

```
price_kwh_industrial_us = 0.05 to 0.08
price_kwh_commercial_us = 0.136  (EIA Dec 2025)
price_kwh_break_even_top_hardware = 0.07
price_asic_per_th = 16  (vs 80 in 2022)
efficiency_asic_top = 12 to 18 J/TH
network_consumption_per_day = 384 GWh (adjusted overhead)
median_cost_elec_per_btc = 27000 to 80000
avg_cost_allin_industrial_per_btc = 47000 to 65000
part_elec_in_costs = 0.60 to 0.80
hashrate_network_2026 = ~900 EH/s
```

---

## 12. NOTE ON TIME BASIS

```
# The reference period is NOT 1 calendar year
# It is 52500 blocks = 210000/4
# Theoretical duration = 52500 * 10 min = 525000 min = 364.58 days
# All conversions to months/days use this base
# Difficulty adjusts the real time between blocks but does not change
# the number of BTC produced: always 3.125 * 52500 = 164,062.5 BTC
```
