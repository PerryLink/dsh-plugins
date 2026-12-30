<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugins-hero-zh-dark.webp">
  <img src="docs/assets/dsh-plugins-hero-zh-light.webp" width="100%" alt="dsh-plugins 横幅：PerryLink DSH 插件家族的索引 —— README.md 索引表 27 个插件行 + 2 个 suite、6 个业务族，packages.json 27 包 + 2 suite 与 family.json 322 行（311 active）、taxonomy.v1.json 276 items 同仓提交，右侧是各业务族行数与版本示例">
</picture>

# PerryLink DSH 领域插件

**PerryLink DSH 插件家族的索引：27 个领域包 + 2 个一键 suite，按 6 个业务族排列，全部裸 npm 名 `dsh-*`。**

*README.md 的索引表是入口，`packages.json` 与 `family.json` 是数据源，`market/index.json` 供 DSH Desktop 的 Discover 读取；本仓只列公开合成演示，没有客户数据，也没有生产可用声明。*

[English](README.en.md) · [简体中文](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-c71d23?logo=gitee)](https://gitee.com/perrylink/dsh-plugins)

</div>

> **Status: alpha / public-synthetic / partial / not counted / not GA.** 全量家族分组见 [FAMILY.md](https://github.com/PerryLink/PerryLink/blob/main/FAMILY.md)；分类：四轴模型见 [TAXONOMY.md](TAXONOMY.md)；322 行（311 active）可筛选视图见 [taxonomy.html](docs/taxonomy.html)。 本索引只列公开合成演示；没有客户证据、客户数据或生产可用声明。SKU-11/14 永久 DROP。

27 个 DSH 插件，全部使用**裸 npm 名**（`dsh-*`），按 6 个业务族组织。

## 安装

![dsh-plugins 真实终端运行：node scripts/f1-retrieval.mjs 用 16 条日常任务问句检索 market/index.json，每条问句的 Top-3 结果都能找到对口的 dsh-* 插件，命中率 16/16](docs/assets/dsh-plugins-demo.gif)

*动图是仓库自带只读检索实验 `node scripts/f1-retrieval.mjs` 的真实 stdout（2026-11-21 复跑）：16 条问句检索 `market/index.json` 的 136 个插件，命中率 16/16（100.0%）。不联网、不调模型。*

```sh
dsh plugin --profile <profile> add dsh-ghg
```

要求 DSH `>=0.3.0-rc.4 <0.5.0-0`（含 `0.4.0-rc.1` 与 `0.4.1-alpha.1` PTC 默认模式）、Node `^24.22.3 || >=26.13.1`。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugins-flow-v5-dark.svg">
  <img src="docs/assets/dsh-plugins-flow-v5-light.svg" width="100%" alt="dsh-plugins 结构图：README 索引表与 packages.json、family.json、taxonomy.v1.json 一起生成 docs/ 包页与 market/index.json，再由 check-taxonomy.mjs、check-docs.mjs、f1-retrieval.mjs 三道只读门禁把关；边界是 public/synthetic、partial、不计入统计、无 GA">
</picture>

*结构：索引表 → 数据源 JSON → docs/ 与 market/index.json → 只读门禁。图内只出现真实的文件名与脚本名，五语共用同一张图。*

## 索引

### 财务运营 Finance Ops

| 包 | 用途 | 版本 | 安装 |
|---|---|---:|---|
| [`dsh-einvoice`](https://github.com/PerryLink/dsh-einvoice) | 文件级中国电子发票（OFD/XML）入库、解析、去重与本地归档。 | `0.2.0` | `dsh plugin --profile <profile> add dsh-einvoice` |
| [`dsh-bankrec`](https://github.com/PerryLink/dsh-bankrec) | 银行流水/GL/CAMT.053/MT940 入库、对账与三表底稿。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-bankrec` |
| [`dsh-ap-three-way`](https://github.com/PerryLink/dsh-ap-three-way) | 发票/PO/GRN 三单匹配、容差与例外底稿。 | `0.2.15` | `dsh plugin --profile <profile> add dsh-ap-three-way` |
| [`dsh-travel-recon`](https://github.com/PerryLink/dsh-travel-recon) | 差旅订单/发票/卡流水对账、去重与只读政策检查。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-travel-recon` |

### 法务运营 Legal Ops

| 包 | 用途 | 版本 | 安装 |
|---|---|---:|---|
| [`dsh-legal-intake`](https://github.com/PerryLink/dsh-legal-intake) | 法务需求 EML 收件、线程去重与台账导出。 | `0.2.15` | `dsh plugin --profile <profile> add dsh-legal-intake` |
| [`dsh-legal-clause`](https://github.com/PerryLink/dsh-legal-clause) | 合同条款树、playbook 映射与未解决报告。 | `0.3.0` | `dsh plugin --profile <profile> add dsh-legal-clause` |

### 可持续与质量 ESG & Quality

| 包 | 用途 | 版本 | 安装 |
|---|---|---:|---|
| [`dsh-ghg`](https://github.com/PerryLink/dsh-ghg) | 用电活动入库、GHG 计算、逐行复算、底稿与部分 ESRS 包。 | `0.2.13` | `dsh plugin --profile <profile> add dsh-ghg` |
| [`dsh-qms-capa`](https://github.com/PerryLink/dsh-qms-capa) | QMS NCR 入库、批次别名、影响评估、CAPA 与 8D。 | `0.2.13` | `dsh plugin --profile <profile> add dsh-qms-capa` |

### 关务与物流 Trade & Logistics

| 包 | 用途 | 版本 | 安装 |
|---|---|---:|---|
| [`dsh-hs-candidate`](https://github.com/PerryLink/dsh-hs-candidate) | HS Top3 候选、12 要素完整性、RVC 与税则版本门。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-hs-candidate` |
| [`dsh-freight-audit`](https://github.com/PerryLink/dsh-freight-audit) | 运费 ratecard 版本、账单审计、recovery 汇总与差异导出。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-freight-audit` |

### 文档与模型 Docs & Models

| 包 | 用途 | 版本 | 安装 |
|---|---|---:|---|
| [`dsh-docx-redline`](https://github.com/PerryLink/dsh-docx-redline) | DOCX 结构检查、逐字节 roundtrip 与单 run 文本替换。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-docx-redline` |
| [`dsh-ifc-qto`](https://github.com/PerryLink/dsh-ifc-qto) | IFC 构件/工程量清单与 CSV 导出。 | `0.2.13` | `dsh plugin --profile <profile> add dsh-ifc-qto` |

### 校验工具 Verify Utilities

| 包 | 用途 | 版本 | 安装 |
|---|---|---:|---|
| [`dsh-policy-ledger`](https://github.com/PerryLink/dsh-policy-ledger) | 只读安装诊断：能力快照、tarball 断言与安装日志分类。 | `0.3.13` | `dsh plugin --profile <profile> add dsh-policy-ledger` |
| [`dsh-pim-lint`](https://github.com/PerryLink/dsh-pim-lint) | PIM 目录 lint：必填、重复 SKU、GTIN 校验位与价格。 | `0.2.15` | `dsh plugin --profile <profile> add dsh-pim-lint` |
| [`dsh-eval-pack`](https://github.com/PerryLink/dsh-eval-pack) | 公开/合成 eval-pack lint 与确定性 JSON 评分。 | `0.2.15` | `dsh plugin --profile <profile> add dsh-eval-pack` |
| [`dsh-provider-params`](https://github.com/PerryLink/dsh-provider-params) | 厂商参数转换与确定性 JSON 修复。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-provider-params` |
| [`dsh-store-replenish`](https://github.com/PerryLink/dsh-store-replenish) | 门店补货建议：按销量、库存与在途计算建议补货量，标出缺货风险与滞销。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-store-replenish` |
| [`dsh-attendance-check`](https://github.com/PerryLink/dsh-attendance-check) | 考勤加班核对：导入打卡明细，按标准工时与加班上限核对超时、缺卡与休息不足。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-attendance-check` |
| [`dsh-settlement-docs`](https://github.com/PerryLink/dsh-settlement-docs) | 竣工结算资料齐套：按工程类型生成结算资料清单，核对缺件、份数、签字盖章与齐套率。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-settlement-docs` |
| [`dsh-ar-collection`](https://github.com/PerryLink/dsh-ar-collection) | 应收催收：按账龄阶梯生成催收计划与中文催收函草稿，并导出催收清单。 | `0.2.15` | `dsh plugin --profile <profile> add dsh-ar-collection` |
| [`dsh-import-customs-check`](https://github.com/PerryLink/dsh-import-customs-check) | 进口单证核对：核对发票、箱单、提单与报关单的九个字段，并检查报关单 12 项要素是否齐全。 | `0.2.15` | `dsh plugin --profile <profile> add dsh-import-customs-check` |
| [`dsh-ar-aging`](https://github.com/PerryLink/dsh-ar-aging) | 应收账龄：导入应收明细，按账龄分桶汇总逾期与 Top 客户并导出账龄表。 | `0.2.15` | `dsh plugin --profile <profile> add dsh-ar-aging` |
| [`dsh-progress-payment`](https://github.com/PerryLink/dsh-progress-payment) | 进度款审核：按合同量与单价审核本期进度款申报，标出超量、单价不符与重复清单项。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-progress-payment` |
| [`dsh-labor-contract`](https://github.com/PerryLink/dsh-labor-contract) | 劳动合同体检：核对劳动合同必备条款、试用期上限与工资比例，并批量标出问题合同。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-labor-contract` |
| [`dsh-rfq-compare`](https://github.com/PerryLink/dsh-rfq-compare) | 询价比价：导入多家报价，按物料比价并标出低于成本、超预算与已过期的报价。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-rfq-compare` |
| [`dsh-contract-renewal`](https://github.com/PerryLink/dsh-contract-renewal) | 合同到期续签：登记合同起止与续签窗口，列出即将到期与已过期合同并导出 CSV。 | `0.2.14` | `dsh plugin --profile <profile> add dsh-contract-renewal` |
| [`dsh-pdf-table`](https://github.com/PerryLink/dsh-pdf-table) | PDF 文本层表格提取为 CSV（扫描件需先 OCR）。 | `0.2.15` | `dsh plugin --profile <profile> add dsh-pdf-table` |

两个 suite 也有 Gitee / GitCode 镜像：[dsh-finops-suite](https://gitee.com/perrylink/dsh-finops-suite) / [dsh-contract-suite](https://gitee.com/perrylink/dsh-contract-suite)。

## 场景文章

- [从票据到差旅：一条可复核的财务运营链怎么跑](https://perrylink.github.io/dsh-plugins/articles/finops-suite.html)

## 一键安装 suite

| Suite | 包含 | 版本 | 安装 |
|---|---|---:|---|
| [`dsh-finops-suite`](https://github.com/PerryLink/dsh-finops-suite) | `dsh-einvoice` + `dsh-bankrec` + `dsh-ap-three-way` + `dsh-travel-recon` | `0.2.9` | `dsh plugin --profile <profile> add dsh-finops-suite` |
| [`dsh-contract-suite`](https://github.com/PerryLink/dsh-contract-suite) | `dsh-legal-intake` + `dsh-legal-clause` | `0.1.15` | `dsh plugin --profile <profile> add dsh-contract-suite` |

## 平台

| 平台 | 地址 | 说明 |
|---|---|---|
| GitHub | https://github.com/PerryLink/dsh-plugins | 本索引 + 各包仓 |
| npm | https://www.npmjs.com/~perrylink | 27 个裸名 `dsh-*` 包 |
| Gitee | https://gitee.com/perrylink/dsh-plugins | 中文索引 + 5 个旗舰镜像 |
| GitCode | https://gitcode.com/PerryLink/dsh-plugins | 中文索引 + 3 个旗舰镜像 |
| 文档 | https://perrylink.github.io/dsh-plugins/ | 27 个包页 + 索引 |

## 命名说明

- 所有包使用裸名，不再使用 `@perrylink/` scope。
- 原 `dsh-eval-harness` 裸名由其他发布者占用，项目已改名为 **`dsh-eval-pack`**；旧 scoped 包 `@perrylink/dsh-eval-harness` 已弃用并指向新包。
- 原 scoped 包已发布最终 redirect README 并 `npm deprecate`，指向对应裸名包。

## 边界

- 全部 public/synthetic、partial、`counted=false`、无 GA。
- 不接受客户数据进入仓库、测试或 fixtures；只接受 MIT/Apache 公开样例。
- 不把 alpha 描述为 production-ready、customer-validated 或准确率已证明。

Apache-2.0。详见 [PUBLIC-ONLY-BOUNDARY.md](PUBLIC-ONLY-BOUNDARY.md)。
