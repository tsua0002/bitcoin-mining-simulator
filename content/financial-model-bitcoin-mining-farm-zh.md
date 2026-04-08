# 财务模型 — 比特币矿场
## 时期 3,125 BTC/块 (2024年减半后)

---

## 1. 网络产量 (固定基数: 52,500 个块)

```
块/周期 = 210000 / 4 = 52500
每块奖励 = 3.125
周期产量 = 3.125 * 52500 = 164,062.5 BTC

# 地理分布
美国份额 = 0.38
美国BTC = 164062.5 * 0.38 = 62,343.75
美国块数 = 52500 * 0.38 = 19,950

# 交叉验证
美国块奖励 = 19950 * 3.125 = 62,343.75 = 美国BTC ✓
```

---

## 2. 网络估值

```
等价美元(价格) = 164062.5 * 价格

等价美元(60000)  = 9,843,750,000
等价美元(62575)  = 10,267,968,750
等价美元(80000)  = 13,125,000,000
等价美元(100000) = 16,406,250,000

# 按生产成本
等价美元(成本生产) = 164062.5 * 成本生产
成本生产 = 40000 → 6,562,500,000
成本生产 = 47000 → 7,710,937,500
```

---

## 3. 网络利润

```
每BTC利润 = 价格 - 生产成本
等价美元(利润) = 164062.5 * 利润

利润 = 20000 → 3,281,250,000
利润 = 40000 → 6,562,500,000
利润 = 60000 → 9,843,750,000
```

---

## 4. 矿场份额

```
矿机数量 = N
每台算力 = H (TH/s)
矿场算力 = N * H
网络算力 = R (TH/s)

网络份额 = 矿场算力 / 网络算力

# 注意：难度不影响BTC产量(始终 3.125/块)
# 它影响谁获得块，所以是相对矿场份额
# 如果网络增长而矿场保持不变，网络份额下降

矿场BTC/周期 = 网络份额 * 164062.5
赢得块数/周期 = 网络份额 * 52500
```

**例子: 100台机器，216 TH/s，网络900 EH/s**
```
矿场算力 = 100 * 216 = 21600 TH/s
网络算力 = 900 * 1000000 = 900,000,000 TH/s
网络份额 = 21600 / 900000000 = 0.000024 = 0.0024%
矿场BTC = 0.000024 * 164062.5 = 3.9375
赢得块数 = 0.000024 * 52500 ≈ 1.26
```

---

## 5. 矿场总收入

```
总收入 = 矿场BTC/周期 * 价格

# 包括交易费用(小部件中省略的变量)
平均费用/块 = F (0.05 到 0.5 BTC，高度可变)
费用收入 = 赢得块数 * 平均费用/块
总收入 = 总收入 + (费用收入 * 价格)

# 矿池费用
矿池费率 = 0.02
矿池成本 = 总收入 * 矿池费率
矿池净收入 = 总收入 * (1 - 矿池费率)
```

---

## 6. 运营成本

```
# 电力成本(主要成本)
功率/矿场 = N * 瓦数/台 (单位:瓦)
消耗/月 = 功率/矿场 * 小时/月 (kWh)
消耗/年 = 消耗/月 * 12

电价 = P ($/kWh)
电费/月 = 消耗/月 * 电价
电费/年 = 消耗/年 * 电价
电费/周期 = 电费/年 * (周期天数 / 365)

# 冷却(电力的%)
冷却成本 = 电费 * 冷却百分比

# 基础设施(固定+变量)
基础设施/台/月 = I ($/月)
基础设施总成本 = N * I * 周期月数

# 维护/台/月
维护成本 = N * M * 周期月数

# 杂项成本
杂项成本 = N * D * 周期月数

# 总运营成本
总运营 = 电费 + 冷却 + 基础设施 + 维护 + 杂项
```

---

## 7. 财务变量 & 调整

### 7.1 算力稀释(关键!)

```
G = 年增长率
dilution = G / ((1 + G) * ln(1 + G))   # 调整公式

share_avg = share_static * dilution

# 解释: 随时间推移，网络算力增长
# 如果我们的算力固定，我们的份额随时间下降
# 这个因子量化了平均效果
# 如果 G=0%，dilution=1(无稀释)
# 如果 G=40%，dilution≈0.778(约22%的减少)
```

**三年例子, 40% 年增长:**
```
G = 0.40
dilution = 0.40 / (1.40 * ln(1.40))
         = 0.40 / (1.40 * 0.3365)
         = 0.40 / 0.4711
         ≈ 0.849

avg_share_3年 = initial_share * 0.849
```

### 7.2 停机时间调整

```
uptime = U (%)
U_factor = U / 100

btc_adjusted = btc_diluted * U_factor
```

### 7.3 CAPEX折旧

```
capex_total = CAPEX($)
amort_months = 折旧月数
capex_monthly = capex_total / amort_months
capex_period = capex_monthly * 周期月数
```

### 7.4 资本成本

```
capital_rate = r (%)
invested = (capex_total / 2) + (电费总和 / 2)
capital_cost_period = invested * r * (周期天数 / 365)
```

### 7.5 法币转换点差

```
spread = S (%)
revenue_net_conversion = revenue * (1 - S)
spread_cost = revenue * S
```

### 7.6 税收

```
taxable_income = 毛收入 - 所有成本
tax_rate = T (%)
tax_due = taxable_income * T
net_profit = taxable_income - tax_due
```

---

## 8. 最终利润计算

```
# 收入
btc_mined_final = btc_adjusted
revenue_btc = btc_mined_final * price_btc
revenue_fees = fees_btc (交易费用部分)
gross_revenue = revenue_btc + revenue_fees
pool_fees = gross_revenue * 0.02
net_revenue_pool = gross_revenue - pool_fees

# 成本
cost_electricity = ...
cost_cooling = ...
cost_infra = ...
cost_maintenance = ...
cost_misc = ...
cost_capex = ...
cost_capital = ...
cost_conversion = ...
total_operating_cost = sum(所有成本)

# 财务
profit_before_tax = net_revenue_pool - total_operating_cost
tax = profit_before_tax * tax_rate
profit_after_tax = profit_before_tax - tax

# 指标
net_margin = profit_after_tax / net_revenue_pool
cost_per_btc = total_operating_cost / btc_mined_final
margin_per_btc = (profit_after_tax / btc_mined_final)
roi_months = (capex_total / monthly_net_profit) 如果 monthly_net_profit > 0
```

---

## 9. 泊松分布 - 离散块赢得概率

当我们计算"平均"BTC产量时，我们忽略了一个关键细节：块是离散的。

```
λ = 预期块数 = share * 52500

P(k块) = (e^-λ * λ^k) / k!
```

**对于小矿场:**
```
λ = 0.5 块/周期
P(0块) ≈ 61%  (无收入这个周期!)
P(1块) ≈ 30%  (3.125 BTC)
P(2块+) ≈ 9%  (6.25+ BTC)
```

**对于中等矿场:**
```
λ = 10 块/周期
P(0块) ≈ 0.00%
P(4-6块) ≈ 20%  (分布的中心)
收敛到平均值很快
```

---

## 10. 关键公式总结

| 指标 | 公式 |
|------|------|
| 网络份额 | hashrate_farm / hashrate_network |
| BTC产量(静态) | share_static * 164062.5 |
| BTC产量(稀释) | btc_static * dilution * uptime |
| 总收入 | btc_final * price + fees |
| 运营成本 | elec + cooling + infra + maint + misc |
| 资本支出/月 | capex_total / amort_months |
| 税前利润 | 总收入 - 所有成本 |
| 税后利润 | 税前利润 * (1 - tax_rate) |
| 净利率 | 税后利润 / 总收入 |
| 成本/BTC | 总成本 / BTC |
| 投资回报期 | capex_total / 月利润 |

---

## 11. 现实检查 - 2024-2026

**电力成本在全球矿场:**
- 工业级(低成本地区): $0.03-0.06/kWh
- 商业(中等成本): $0.08-0.15/kWh
- 国内(高成本): $0.15-0.30/kWh

**矿机硬件成本:**
- Antminer S21 Pro: $2,500-4,000
- Antminer S21 XP Hydro: $8,000-12,000
- 散热器成本: $1,000-2,000/台

**成本分解 - 典型矿场:**
- 电力: 60-75% 运营成本
- 设备折旧: 15-25%
- 基础设施/维护: 5-15%

**损益平衡点:**
- 低成本矿场(电 $0.04): ~$38,000/BTC
- 中等矿场(电 $0.08): ~$48,000/BTC
- 高成本矿场(电 $0.15): ~$60,000/BTC

---

## 注意

此模型假设:
1. 块奖励保持在3.125 BTC(下一次减半前)
2. 交易费用已建模但非常可变
3. 网络算力随时间线性增长
4. 没有重大硬件故障或自然灾害
5. 所有成本和收入以美元计算

对于真实计划，考虑:
- 当地税务和监管
- 风险(硬件故障、停机时间)
- 法律成本和合规
- 套期保值策略(如果需要)
