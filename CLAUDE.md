# product-radar-de（DE/EU 站）

德国站独立仓库（2026-10-23 DE 化）。德法意西欧洲集合的落地站点，
主扫 amazon.de（FR 版为 UK 主扫+FR 补充的反转），节日数据源 de_festivals_data.js，
EUR 计价，detail_verifier 含德语/法语单位解析。

## ⚠️ 三站同步纪律（2026-12-05 全站审查后新增，最高优先级）

本仓库是三站同源仓库之一（UK=product-radar / AU=product-radar-au / DE=product-radar-de）。
历史上"只改一个站"曾积累 12 处缺口，2026-12-05 才全量补齐。规则：

1. **改任何共享文件必须三站同步**。清单：`~/.hermes/scripts/three_site_sync/shared-files.txt`
   （oa/health.py、oa/render.py、oa/field.py、oa/safe_write.py、oa/desensitize.py、
   market_intelligence.py、desensitize_analysis.py、analyze_rejected.py、platform_search.py、oa/__init__.py）
   改完跑 `python3 ~/.hermes/scripts/three_site_sync/sync_apply.py <文件> --yes` 分发到另两站。
2. **站点适配文件禁止一键分发**（keyword_scanner/season_engine/config.json/generate_*/cron_scan.sh/
   assets/*.js/bestseller_snapshot 等）：域名、货币、汇率、locale、数据源、利润口径三站本来就不同。
   改这些文件时要人工判断哪些段落是通用修复（如防崩溃守卫），逐站手工移植。
3. **每周六 12:15 哨兵自动复核**（cron 146d41df5f36，漂移才推送）。红灯必须当天清零。
