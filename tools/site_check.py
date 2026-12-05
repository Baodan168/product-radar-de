#!/usr/bin/env python3
"""DE 本地化自检 —— 防 AU/UK 残留复发（2026-12-05 同步 AU 工具体系）。

用法:
    python3 tools/site_check.py            # 退出码 0=干净 1=有残留
    python3 tools/site_check.py --json     # 机器可读输出

范围说明：DE 站是「DE 主扫 + UK 补充通道」双市场架构，sources/amazon_uk.py、
platform.js 的 amazon.co.uk 白名单、dual-market 链接均为合法设计，因此
**UK 残留不做机械检查**（无法区分合法双市场与复制残留），只查 AU 残留
（DE 与 AU 无任何共享通道，出现即残留）+ config.json 口径断言。
行级豁免标记：site-check: allow
"""
import json
import re
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent

SCAN_DIRS = ['.', 'sources', 'oa', 'templates', 'tools', 'scripts', 'assets']
EXCLUDE_PARTS = {'archive', 'output', 'data', '.git', '__pycache__', '.github', 'logs', 'tests'}
EXCLUDE_FILES = {'tools/site_check.py'}
ALLOW_MARK = 'site-check: allow'
SCAN_EXT = {'.py', '.js', '.sh', '.html', '.css'}

# DE 与 AU 无共享通道 —— 以下模式出现即 AU 复制残留
PATTERNS = [
    ("AU 域名", r'amazon\.com\.au', "AU 站点 URL/引用，DE 应为 amazon.de"),
    ("Ozbargain 标签", r'[Oo]zbargain', "AU 折扣社区，DE 对应 dealabs"),
    ("澳元符号", r'A\$', "AUD 符号，DE 应为 €"),
    ("旧汇率键名", r'exchange_rate_cny_aud', "AU 版汇率键名，DE 应读 exchange_rate_cny_eur"),
    ("AU Reddit 版", r'r/(AskAnAustralian|AusFrugal|AustralianSkincare)', "AU subreddit，DE 应为 de 版"),
    ("geo=AU", r'"geo"\s*:\s*"AU"|geo=AU', "Google Trends 地区应为 DE"),
]


def iter_files():
    seen = set()
    for d in SCAN_DIRS:
        root = BASE / d
        if not root.exists():
            continue
        for p in root.rglob('*'):
            if not p.is_file() or p.suffix not in SCAN_EXT:
                continue
            if any(part in EXCLUDE_PARTS for part in p.relative_to(BASE).parts):
                continue
            rp = str(p.relative_to(BASE))
            if rp in seen:
                continue
            seen.add(rp)
            yield p, rp


def run_checks(base=BASE):
    findings = []
    for p, rp in iter_files():
        if rp.replace('\\', '/') in EXCLUDE_FILES:
            continue
        try:
            text = p.read_text(encoding='utf-8')
        except (UnicodeDecodeError, OSError):
            continue
        lines = text.splitlines()
        for name, pattern, hint in PATTERNS:
            for m in re.finditer(pattern, text):
                line_no = text.count('\n', 0, m.start()) + 1
                line = lines[line_no - 1]
                if ALLOW_MARK in line:
                    continue
                findings.append({"file": rp, "line": line_no, "rule": name, "match": m.group(0),
                                 "context": line.strip()[:100], "hint": hint})
    try:
        cfg = json.loads((base / 'config.json').read_text(encoding='utf-8'))
        if cfg.get('currency') != 'EUR':
            findings.append({"file": "config.json", "line": 0, "rule": "货币口径", "match": str(cfg.get('currency')),
                             "context": "", "hint": "DE 必须 currency=EUR"})
        rate = cfg.get('exchange_rate_cny_eur')
        if rate is None:
            findings.append({"file": "config.json", "line": 0, "rule": "汇率缺失", "match": "exchange_rate_cny_eur",
                             "context": "", "hint": "必须存在（CNY→EUR，唯一来源）"})
        elif not (6.5 <= rate <= 9.5):
            findings.append({"file": "config.json", "line": 0, "rule": "汇率越界", "match": str(rate),
                             "context": "", "hint": "CNY→EUR 合理区间 6.5-9.5，超出可能是 AU/UK 残留值"})
    except (OSError, json.JSONDecodeError):
        findings.append({"file": "config.json", "line": 0, "rule": "config 不可读", "match": "", "context": "", "hint": ""})
    return findings


def main():
    findings = run_checks()
    if '--json' in sys.argv:
        print(json.dumps(findings, ensure_ascii=False, indent=1))
    elif findings:
        for f in findings:
            print(f"❌ {f['file']}:{f['line']} [{f['rule']}] {f['match']} — {f['hint']}")
            if f['context']:
                print(f"   | {f['context']}")
        print(f"\n共 {len(findings)} 处残留。确属合理引用的在行尾加  {ALLOW_MARK}")
        return 1
    else:
        print("✅ DE 站点自检干净（AU 残留 0，config 口径正常）")
    return 0


if __name__ == '__main__':
    sys.exit(main())
