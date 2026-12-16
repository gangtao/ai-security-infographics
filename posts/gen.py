"""Generate seven 1080x1350 social posts (one per AI security framework) as HTML, in the Timeplus post style."""
import json, math, html, collections, sys
import os
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data') + '/'
def load(f, p):
    s = open(S + f).read(); return json.loads(s[len(p):s.rindex(';')])
ATL = load('atlas.js', 'window.ATLAS='); MAE = load('maestro.js', 'window.MAESTRO='); RMF = load('rmf.js', 'window.RMF='); GAI = load('genai.js', 'window.GENAI='); SAI = load('saif.js', 'window.SAIF=')
e = html.escape
OUT = os.path.dirname(os.path.abspath(__file__)) + '/'

CSS = """
@font-face{font-family:Inter;src:url(../animations/frameworks/iso-42001/fonts/Inter.ttf);font-weight:100 900}
*{font-optical-sizing:none}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;background:#f7f6f6;color:#19171d;font-family:Inter,sans-serif}
.post{position:relative;width:1080px;height:1350px;padding:56px 60px 0;display:flex;flex-direction:column}
.eye{font-size:21px;letter-spacing:.12em;color:#6b6870;font-weight:600;text-transform:uppercase}
h1{font-size:54px;line-height:1.08;font-weight:800;letter-spacing:-.025em;margin-top:14px}
h1 em{font-style:normal;color:#d53f8c}
main{flex:1;margin-top:34px;position:relative;min-height:0}
.band{background:#231f2b;color:#fff;border-radius:6px;padding:26px 36px;margin-top:22px}
.band b{display:block;font-size:33px;font-weight:700;letter-spacing:-.01em;line-height:1.2}
.band b em{font-style:normal;color:#f472b6}
.band span{display:block;font-size:22px;color:#c9c6cf;margin-top:6px}
footer{height:96px;display:flex;align-items:center;justify-content:space-between;font-size:17px;color:#6b6870;gap:20px}
footer img{height:36px}
.cap{font-size:17px;letter-spacing:.1em;font-weight:700;text-transform:uppercase;color:#6b6870}
.cap.p{color:#d53f8c}
.box{background:#ededed;border:2px solid #cfcdd0;border-radius:6px}
.box.p{background:#fff;border:3px solid #d53f8c}
.row{background:#fff;border:2px solid #dedcdf;border-radius:5px}
"""
def page(name, eye, t1, t2, body, take, sub, src, css=''):
    doc = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}{css}</style></head><body><div class="post">
<p class="eye">{eye}</p><h1>{t1}<br><em>{t2}</em></h1><main>{body}</main>
<div class="band"><b>{take}</b><span>{sub}</span></div>
<footer><span>{src}</span><img src="logo.png" alt="timeplus"></footer></div></body></html>"""
    open(OUT + name + '.html', 'w').write(doc)

# ---------- OWASP ----------
LLM = [('LLM01','Prompt Injection',0),('LLM02','Sensitive Info Disclosure',0),('LLM03','Excessive Agency',3),('LLM04','Supply Chain',-1),('LLM05','Data & Model Poisoning',-1),
       ('LLM06','Unbounded Consumption',4),('LLM07','Misinformation',2),('LLM08','Hidden Context Exposure','new name'),('LLM09','Vector & Embedding Weaknesses',-1),('LLM10','Improper Output Handling',-5)]
ASI = [('ASI01','Agent Goal Hijack'),('ASI02','Tool Misuse & Exploitation'),('ASI03','Identity & Privilege Abuse'),('ASI04','Agentic Supply Chain'),('ASI05','Unexpected Code Execution'),
       ('ASI06','Memory & Context Poisoning'),('ASI07','Insecure Inter-Agent Comms'),('ASI08','Cascading Failures'),('ASI09','Human-Agent Trust Exploitation'),('ASI10','Rogue Agents')]
REL = {'LLM01':['ASI01','ASI02','ASI05','ASI06','ASI07','ASI09'],'LLM02':['ASI03','ASI07'],'LLM03':['ASI02','ASI03','ASI10'],'LLM04':['ASI04'],'LLM05':['ASI04','ASI06','ASI10'],
       'LLM06':['ASI02','ASI08'],'LLM07':['ASI08','ASI09'],'LLM08':['ASI01','ASI03'],'LLM09':['ASI06'],'LLM10':['ASI05']}
def owasp():
    top, rh, gap = 96, 66, 8       # first row y, row height, gap
    lx, lw, rx, rw = 0, 400, 560, 400
    def y(i): return top + i * (rh + gap)
    def chg(c):
        if isinstance(c, str): return f'<i class="c">{c}</i>'
        if c > 0: return f'<i class="c up">▲ {c}</i>'
        if c < 0: return f'<i class="c">▼ {-c}</i>'
        return '<i class="c">=</i>'
    rows = ''.join(f'<div class="row r" style="left:{lx}px;top:{y(i)}px;width:{lw}px"><b>{a}</b><span>{e(n)}</span>{chg(c)}</div>' for i, (a, n, c) in enumerate(LLM))
    rows += ''.join(f'<div class="row r a" style="left:{rx}px;top:{y(i)}px;width:{rw}px"><b>{a}</b><span>{e(n)}</span></div>' for i, (a, n) in enumerate(ASI))
    idx = {a: i for i, (a, *_ ) in enumerate(ASI)}
    paths = ''
    for i, (a, *_ ) in enumerate(LLM):
        for b in REL[a]:
            y1, y2 = y(i) + rh / 2, y(idx[b]) + rh / 2; x1, x2 = lw + 2, rx - 2; m = (x1 + x2) / 2
            strong = a in ('LLM01', 'LLM03')
            paths += f'<path d="M{x1},{y1} C{m},{y1} {m},{y2} {x2},{y2}" stroke="{"#d53f8c" if strong else "#b9b6bc"}" stroke-width="{2.4 if strong else 1.6}" fill="none" opacity="{1 if strong else .8}"/>'
    body = f"""<div class="hd" style="left:0"><p class="cap">The model in an app</p><p class="t">LLM Applications 2026</p><p class="s">▲▼ rank change vs 2025</p></div>
<div class="hd" style="left:{rx}px"><p class="cap p">The agent that acts</p><p class="t">Agentic Applications 2026</p><p class="s">first edition</p></div>
<svg width="960" height="900" style="position:absolute;left:0;top:0">{paths}</svg>{rows}
<p class="note" style="top:{y(10) + 4}px">Lines: shared root cause (our mapping). <b>Pink</b>: prompt injection and excessive agency, which feed most agent risks.</p>"""
    css = """.hd{position:absolute;top:0;width:400px}.hd .t{font-size:25px;font-weight:700;margin-top:2px}.hd .s{font-size:16px;color:#6b6870}
.r{position:absolute;height:66px;display:flex;align-items:center;gap:12px;padding:0 14px}.r b{font-size:16px;color:#6b6870;width:54px;flex:none}
.r span{font-size:21px;font-weight:600;flex:1;line-height:1.15}.r .c{font-style:normal;font-size:16px;font-weight:700;color:#8a878c;flex:none}.r .c.up{color:#d53f8c}
.r.a{border:2px solid #f0bcd6;background:#fff}.r.a b{color:#d53f8c}
.note{position:absolute;left:0;font-size:17px;color:#6b6870}.note b{color:#d53f8c}"""
    page('1-owasp', 'AI security frameworks · OWASP · Dec 2026', 'OWASP Top 10s for 2026:', 'the model list and the agent list.', body,
         'Agents turn <em>a bad answer</em> into a bad action.', 'Each agentic risk starts as an LLM risk, then gains tools, memory and reach.',
         'Source: OWASP GenAI Security Project, LLM Top 10 2026 (Aug 2026), Agentic Top 10 2026.', css)

# ---------- NIST AI RMF ----------
CATN = {'GV-1':'Policies, processes, procedures','GV-2':'Accountability structures','GV-3':'Workforce diversity and inclusion','GV-4':'Culture of risk awareness','GV-5':'Engagement with AI actors','GV-6':'Third-party and supply chain',
 'MP-1':'Context is established','MP-2':'System is categorised','MP-3':'Capabilities, benefits, costs','MP-4':'Risks of third-party parts','MP-5':'Impacts on people and society',
 'MS-1':'Methods and metrics','MS-2':'Trustworthiness evaluated','MS-3':'Risks tracked over time','MS-4':'Feedback on measurement',
 'MG-1':'Risks prioritised and treated','MG-2':'Benefits up, impacts down','MG-3':'Third-party risks managed','MG-4':'Respond, recover, communicate'}
FN = [('GV','Govern','#8934d9','#eadcf8'),('MP','Map','#045aff','#dbe6ff'),('MS','Measure','#0b8a9c','#d3eff2'),('MG','Manage','#d53f8c','#fbdcec')]
def rmf():
    subs = RMF['subcategories']; cnt = collections.Counter(s['cat'] for s in subs)
    R, cx, cy = 230, 240, 270
    gap, per = .05, (2 * math.pi - .2) / len(subs)
    P = lambda r, t: (cx + r * math.cos(t), cy + r * math.sin(t))
    def arc(r0, r1, t0, t1):
        L = 1 if t1 - t0 > math.pi else 0
        (a, b), (c, d), (ee, f), (g, h) = P(r1, t0), P(r1, t1), P(r0, t1), P(r0, t0)
        return f'M{a:.1f},{b:.1f}A{r1},{r1} 0 {L} 1 {c:.1f},{d:.1f}L{ee:.1f},{f:.1f}A{r0},{r0} 0 {L} 0 {g:.1f},{h:.1f}Z'
    def lab(r, t0, t1, txt, size, col, weight=700, radial=True):
        t = (t0 + t1) / 2; x, yy = P(r, t); deg = math.degrees(t)
        if radial:
            if math.cos(t) < 0: deg += 180
        else:
            deg += 90
            if math.sin(t) > 0: deg += 180
        return f'<text x="{x:.1f}" y="{yy:.1f}" font-size="{size}" font-weight="{weight}" fill="{col}" text-anchor="middle" dominant-baseline="central" transform="rotate({deg:.1f} {x:.1f} {yy:.1f})">{txt}</text>'
    a = -math.pi / 2; svg = ''
    for f, n, c, soft in FN:
        fs = a
        for cat in [k for k in CATN if k.startswith(f)]:
            cs = a
            for _ in range(cnt[cat]):
                svg += f'<path d="{arc(178, R, a, a + per)}" fill="{soft}" stroke="#f7f6f6" stroke-width="1.6"/>'; a += per
            svg += f'<path d="{arc(108, 176, cs, a)}" fill="{soft}" stroke="#f7f6f6" stroke-width="2.4"/>' + lab(142, cs, a, cat.replace('-', ' '), 14, c)
        svg += f'<path d="{arc(56, 106, fs, a)}" fill="{c}" stroke="#f7f6f6" stroke-width="3"/>' + lab(81, fs, a, n, 17, '#fff', 700, False)
        a += gap
    svg += f'<circle cx="{cx}" cy="{cy}" r="54" fill="#fff"/><text x="{cx}" y="{cy - 6}" text-anchor="middle" font-size="19" font-weight="800">AI RMF</text><text x="{cx}" y="{cy + 16}" text-anchor="middle" font-size="14" fill="#6b6870">core 1.0</text>'
    lists = ''
    for f, n, c, soft in FN:
        cats = [k for k in CATN if k.startswith(f)]
        lists += f'<div class="fg"><p class="fn" style="color:{c}">{n} <span>{sum(cnt[k] for k in cats)} outcomes</span></p>' + ''.join(
            f'<p class="ct"><b style="color:{c}">{k[3:]}</b>{e(CATN[k])}<i>{"●" * cnt[k]}</i></p>' for k in cats) + '</div>'
    body = f"""<svg width="480" height="560" style="position:absolute;left:-12px;top:0">{svg}</svg>
<p style="position:absolute;left:0;top:575px;width:450px;font-size:18px;line-height:1.4;color:#6b6870">Outer ring: one segment per outcome (subcategory). Dots on the right count them. Govern runs across the whole lifecycle.</p>
<div class="ls">{lists}</div>
<div class="draft"><b>Draft 2.0</b> released 9 Dec 2026 as the "Super Intelligence RMF": same 4 functions and 72 IDs, most wording rewritten, comments to 8 Feb 2027.</div>"""
    css = """.ls{position:absolute;left:490px;top:0;width:470px}.fg{margin-bottom:12px}.fn{font-size:22px;font-weight:800;margin-bottom:4px}.fn span{font-size:16px;color:#6b6870;font-weight:600;margin-left:6px}
.ct{font-size:17px;line-height:1.25;display:flex;gap:10px;align-items:baseline;padding:3px 0;border-bottom:1px solid #e2e0e3}.ct b{width:16px;flex:none;font-size:16px}.ct i{margin-left:auto;font-style:normal;font-size:10px;letter-spacing:1px;color:#b9b6bc;white-space:nowrap}
.draft{position:absolute;left:0;bottom:0;width:960px;font-size:18px;line-height:1.4;padding:14px 18px;border:2px solid #d53f8c;border-radius:6px;background:#fff}.draft b{color:#d53f8c}"""
    page('2-nist-ai-rmf', 'AI security frameworks · NIST AI 100-1 · Dec 2026', 'NIST AI RMF: 4 functions,', '19 categories, 72 outcomes.', body,
         'Govern once. <em>Map, measure, manage</em> on repeat.', 'A voluntary, outcome-based framework. Version 1.0 (Jan 2023) is the one in force.',
         'Source: NIST AI 100-1 (Jan 2023); NIST SP 2400-101 initial public draft (Dec 2026).', css)

# ---------- NIST AI 600-1 ----------
GSHORT = {'information-integrity':('Information integrity','Fakes and misleading content are easier to make and spread'),
 'human-ai-configuration':('Human-AI configuration','Over-reliance, automation bias, anthropomorphising'),
 'harmful-bias-and-homogenization':('Harmful bias and homogenisation','Amplified bias; everyone gets the same output'),
 'information-security':('Information security','Easier cyberattacks; attacks on the GAI system itself'),
 'value-chain-and-component-integration':('Value chain and components','Untraceable third-party data, models and parts'),
 'cbrn-information-or-capabilities':('CBRN information','Easier access to weapons knowledge'),
 'dangerous-violent-or-hateful-content':('Violent or hateful content','Inciting, radicalising or threatening content'),
 'data-privacy':('Data privacy','Leaks and inference of personal data'),
 'intellectual-property':('Intellectual property','Reproducing copyrighted or licensed content'),
 'confabulation':('Confabulation','Confident, false answers ("hallucinations")'),
 'obscene-degrading-and-or-abusive-content':('Obscene or abusive content','Including synthetic sexual imagery'),
 'environmental-impacts':('Environmental impacts','Compute, energy and water use')}
def genai():
    c = collections.Counter(r for a in GAI['actions'] for r in a['risks']); mx = max(c.values())
    fcnt = collections.Counter(a['id'][:2] for a in GAI['actions'])
    rows = ''.join(f'<div class="g{" top" if i == 0 else ""}"><div class="gl"><b>{e(GSHORT[k][0])}</b><span>{e(GSHORT[k][1])}</span></div><div class="gb"><i style="width:{n / mx * 100:.1f}%"></i></div><em>{n}</em></div>'
                   for i, (k, n) in enumerate(c.most_common()))
    fn = ''.join(f'<div class="f"><i style="height:{fcnt[f] / 72 * 150:.0f}px;background:{col}"></i><b>{fcnt[f]}</b><span>{n}</span></div>' for f, n, col, _ in FN)
    body = f"""<p class="cap" style="margin-bottom:10px">12 risks · actions tagged to each</p><div class="gs">{rows}</div>
<div class="side"><p class="cap p">212 actions</p><p class="sl">filed under the AI RMF functions</p><div class="fs">{fn}</div>
<p class="cap" style="margin-top:26px">4 primary considerations</p><ul><li>Governance</li><li>Content provenance</li><li>Pre-deployment testing</li><li>Incident disclosure</li></ul></div>"""
    css = """.gs{width:640px}.g{display:grid;grid-template-columns:300px 1fr 44px;align-items:center;gap:12px;padding:6px 0;border-bottom:1px solid #e2e0e3}
.gl b{display:block;font-size:19px;font-weight:700;line-height:1.15}.gl span{display:block;font-size:14px;color:#6b6870;line-height:1.25}
.gb{height:18px;background:#ececec;border-radius:3px}.gb i{display:block;height:100%;background:#b9b6bc;border-radius:3px}.g.top .gb i{background:#d53f8c}
.g em{font-style:normal;font-size:21px;font-weight:800;text-align:right}.g.top em,.g.top b{color:#d53f8c}
.side{position:absolute;right:0;top:0;width:290px;padding:22px;background:#fff;border:3px solid #d53f8c;border-radius:6px}.sl{font-size:16px;color:#6b6870}
.fs{display:flex;align-items:flex-end;gap:12px;height:220px;margin-top:10px}.f{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}.f i{width:100%;border-radius:3px 3px 0 0}
.f b{font-size:22px;font-weight:800;margin-top:6px}.f span{font-size:14px;color:#6b6870}
.side ul{list-style:none;margin-top:8px}.side li{font-size:18px;font-weight:600;padding:8px 10px;border:2px solid #dedcdf;border-radius:5px;margin-top:6px;background:#f7f6f6}"""
    page('3-nist-ai-600-1', 'AI security frameworks · NIST AI 600-1 · Dec 2026', 'NIST AI 600-1: 12 risks', 'generative AI adds or worsens.', body,
         'Generative AI risk is mostly <em>an information problem</em>.', 'Information integrity is tagged on 73 of the 212 suggested actions, more than any other risk.',
         'Source: NIST AI 600-1, Generative AI Profile (Jul 2024). Counts from its action tables.', css)

# ---------- ISO/IEC 42001 ----------
CL = [('Plan',[('4','Context'),('5','Leadership'),('6','Planning'),('7','Support')]),('Do',[('8','Operation')]),('Check',[('9','Performance evaluation')]),('Act',[('10','Improvement')])]
AX = [('A.2','Policies related to AI',['AI policy','Alignment with other policies','Review of the AI policy']),
 ('A.3','Internal organization',['AI roles and responsibilities','Reporting of concerns']),
 ('A.4','Resources for AI systems',['Resource documentation','Data resources','Tooling resources','System and computing resources','Human resources']),
 ('A.5','Assessing impacts',['Impact assessment process','Documenting impact assessments','Impact on individuals or groups','Societal impacts']),
 ('A.6','AI system life cycle',['Objectives for responsible development','Responsible design and development','Requirements and specification','Design and development records','Verification and validation','Deployment','Operation and monitoring','Technical documentation','Event logs']),
 ('A.7','Data for AI systems',['Data for development and enhancement','Acquisition of data','Quality of data','Data provenance','Data preparation']),
 ('A.8','Information for interested parties',['Documentation for users','External reporting','Communication of incidents','Information for interested parties']),
 ('A.9','Use of AI systems',['Processes for responsible use','Objectives for responsible use','Intended use']),
 ('A.10','Third parties and customers',['Allocating responsibilities','Suppliers','Customers'])]
def iso():
    ph = ''.join(f'<div class="ph{" pl" if p == "Plan" else ""}"><p class="cap{" p" if p != "Plan" else ""}">{p}</p><div class="cls">' + ''.join(f'<div class="cl"><b>{n}</b>{e(t)}</div>' for n, t in cs) + '</div></div>' for p, cs in CL)
    ax = ''.join(f'<div class="ax"><p class="an"><b>{i}</b>{e(n)}<span>{len(cs)}</span></p>' + ''.join(f'<p class="ac">{e(c)}</p>' for c in cs) + '</div>' for i, n, cs in AX)
    body = f"""<p class="cap">Clauses 4–10 · the management system you must run</p>
<div class="pdca">{ph}</div><div class="loop"><span>continual improvement loops back to Plan</span></div>
<div class="link"><span>6.1.3 AI risk treatment picks controls</span><i>▼</i><span>Statement of Applicability</span></div>
<p class="cap p" style="margin-top:6px">Annex A · 38 controls in 9 objectives</p><div class="axg">{ax}</div>"""
    css = """.pdca{display:grid;grid-template-columns:4fr 1fr 1.25fr 1.1fr;gap:10px;margin-top:10px}.ph{padding:10px;border-radius:6px;background:#fff;border:3px solid #d53f8c}.ph.pl{background:#ededed;border:2px solid #cfcdd0}
.cls{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;margin-top:6px}.cl{font-size:17px;font-weight:700;line-height:1.15;background:#fff;border:2px solid #dedcdf;border-radius:5px;padding:8px 10px;min-height:64px}
.cl b{display:block;font-size:24px;font-weight:800;color:#d53f8c}.ph.pl .cl b{color:#19171d}
.loop{height:16px;margin:0 60px 0 100px;border:2.5px solid #d53f8c;border-top:0;border-radius:0 0 12px 12px;position:relative}.loop span{position:absolute;left:50%;transform:translateX(-50%);bottom:-11px;background:#f7f6f6;padding:0 10px;font-size:15px;color:#d53f8c;font-weight:600;white-space:nowrap}
.link{display:flex;justify-content:center;gap:14px;align-items:center;margin:26px 0 10px;font-size:16px;font-weight:600;color:#6b6870}.link i{font-style:normal;color:#d53f8c}
.axg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px}.ax{background:#fff;border:2px solid #dedcdf;border-radius:5px;padding:10px 12px}
.an{font-size:18px;font-weight:700;display:flex;gap:6px;align-items:baseline;margin-bottom:3px;line-height:1.2}.an b{color:#d53f8c;flex:none}.an span{margin-left:auto;color:#8a878c;font-size:14px}
.ac{font-size:15px;line-height:1.3;color:#3d3a42;padding-left:10px;position:relative}.ac:before{content:'';position:absolute;left:0;top:7px;width:4px;height:4px;border-radius:50%;background:#b9b6bc}"""
    page('4-iso-42001', 'AI security frameworks · ISO/IEC 42001 · Dec 2026', 'ISO/IEC 42001: run the system,', 'then pick from 38 AI controls.', body,
         'The only AI framework <em>you can certify</em> against.', 'Same Plan-Do-Check-Act structure as ISO 27001, so it plugs into an existing ISMS.',
         'Source: ISO/IEC 42001:2023, edition 1 (no amendment as of Dec 2026). Control titles shortened.', css)

# ---------- MITRE ATLAS ----------
def atlas():
    top = [t for t in ATL['techniques'] if not t['parent']]
    col = {'Realized':'#d53f8c','Demonstrated':'#8934d9','Feasible':'#045aff'}
    blocks = ''
    for i, c in enumerate(ATL['tactics']):
        ts = [t for t in top if c['id'] in t['tactics']]
        blocks += f'<div class="tc"><p class="th"><b>{i + 1}</b>{e(c["name"])}<span>{len(ts)}</span></p>' + ''.join(f'<p class="tq"><i style="background:{col.get(t["maturity"], "#999")}"></i>{e(t["name"])}</p>' for t in ts) + '</div>'
    mat = collections.Counter(t['maturity'] for t in top)
    leg = ''.join(f'<span><i style="background:{col[m]}"></i>{m} {mat[m]}</span>' for m in col)
    body = f"""<div class="lg"><p class="cap">16 tactics in attack order · every technique</p><div class="ld">{leg}</div></div><div class="cols">{blocks}</div>"""
    css = """.lg{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.ld{display:flex;gap:16px;font-size:15px;font-weight:600;color:#6b6870}.ld i,.tq i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;flex:none}
.cols{column-count:4;column-gap:10px}.tc{break-inside:avoid;background:#fff;border:2px solid #dedcdf;border-radius:5px;padding:6px 8px 5px;margin-bottom:6px}
.th{font-size:15px;font-weight:800;display:flex;align-items:baseline;gap:6px;margin-bottom:3px;line-height:1.15}.th b{color:#d53f8c}.th span{margin-left:auto;color:#8a878c;font-size:13px}
.tq{font-size:11px;line-height:1.15;display:flex;align-items:baseline;color:#2c2930}.tq i{width:6px;height:6px;margin-right:5px;transform:translateY(-1px)}"""
    page('5-mitre-atlas', 'AI security frameworks · MITRE ATLAS · Dec 2026', 'MITRE ATLAS: 137 techniques', 'attackers use against AI.', body,
         'Most of the playbook is <em>already used</em> in the wild.', f'{mat["Realized"]} of {len(top)} techniques are rated Realized: seen in real attacks.',
         f'Source: MITRE ATLAS data release {ATL["version"]} (atlas.mitre.org).', css)

# ---------- CSA MAESTRO ----------
def maestro():
    L = {l['n']: l for l in MAE['layers']}
    chip = lambda t: f'<span class="ch">{e(t["n"])}</span>'
    rows = ''.join(f'<div class="ly"><div class="lh"><b>L{n}</b>{e(L[n]["name"])}<i>{len(L[n]["threats"])}</i></div><div class="cs">{"".join(chip(t) for t in L[n]["threats"])}</div></div>' for n in (7, 5, 4, 3, 2, 1))
    v = L[6]
    body = f"""<div class="pr">{''.join(f'<span><b>{i + 1}</b>{e(p)}</span>' for i, p in enumerate(MAE['process']))}</div>
<div class="st"><div class="ls">{rows}</div><div class="v"><div class="lh"><b>L6</b>{e(v['name'])}<i>{len(v['threats'])}</i></div><p class="vs">vertical: cuts across every layer</p><div class="cs col">{''.join(chip(t) for t in v['threats'])}</div></div></div>
<div class="x"><p class="cap p">Cross-layer threats</p><div class="cs">{''.join(chip(t) for t in MAE['cross'])}</div></div>"""
    css = """.pr{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:14px}.pr span{font-size:14px;font-weight:600;line-height:1.2;background:#ededed;border-radius:5px;padding:7px 9px}.pr b{display:block;color:#d53f8c;font-size:14px}
.st{display:grid;grid-template-columns:1fr 230px;gap:8px}.ls{display:grid;gap:7px}
.ly{background:#fff;border:2px solid #dedcdf;border-radius:5px;padding:8px 10px}
.lh{font-size:18px;font-weight:800;display:flex;align-items:baseline;gap:8px;margin-bottom:6px;line-height:1.15}.lh b{color:#d53f8c}.lh i{margin-left:auto;font-style:normal;font-size:14px;color:#8a878c;font-weight:600}
.cs{display:flex;flex-wrap:wrap;gap:4px}.cs.col{flex-direction:column}
.ch{font-size:13px;font-weight:500;line-height:1.2;padding:4px 8px;border-radius:4px;background:#f3f2f3;border:1px solid #e2e0e3}
.v{background:#fff;border:3px solid #d53f8c;border-radius:6px;padding:10px}.vs{font-size:13px;color:#6b6870;margin:-2px 0 8px}
.x{margin-top:8px;background:#fff;border:3px solid #d53f8c;border-radius:6px;padding:9px 10px}.x .cs{margin-top:6px}.x .ch{background:#fbe3ef;border-color:#f0bcd6;font-weight:600}"""
    page('6-csa-maestro', 'AI security frameworks · CSA MAESTRO · Dec 2026', 'CSA MAESTRO: threat-model agents', 'in seven layers.', body,
         'Agent attacks <em>cross layers</em>; your threat model must too.', 'A poisoned record (L2) steers the agent (L3) into an action in the ecosystem (L7).',
         'Source: Cloud Security Alliance, MAESTRO (Feb 2025); v2 expected Jan 2027.', css)

# ---------- Google SAIF ----------
def saif():
    ctl = lambda rid: [c for g in SAI['controls'] for c in g['items'] if isinstance(c['risks'], list) and rid in c['risks']]
    WR = '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
    PR = '<svg viewBox="0 0 24 24"><rect x="2" y="2.5" width="15" height="11" rx="1.5"/><path d="M2 6h15"/><circle cx="15.5" cy="13.5" r="3.2"/><path d="M9.5 22.5a6 6 0 0 1 12 0"/></svg>'
    cr = f'<i class="oi cr">{WR}</i>'; co = f'<i class="oi co">{PR}</i>'
    def who(w):
        c, u = 'Creators' in w, 'Consumers' in w
        return f'<span class="own">{cr if c else ""}{co if u else ""}<em>{"Both" if c and u else "Creators" if c else "Consumers"}</em></span>'
    ICON = {'data': '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="9" rx="13" ry="5"/><path d="M7 9v22c0 3 6 5 13 5s13-2 13-5V9M7 20c0 3 6 5 13 5s13-2 13-5"/></svg>',
            'infra': '<svg viewBox="0 0 40 40"><rect x="7" y="5" width="26" height="9" rx="2"/><rect x="7" y="16" width="26" height="9" rx="2"/><rect x="7" y="27" width="26" height="9" rx="2"/><circle cx="12" cy="9.5" r="1.3"/><circle cx="12" cy="20.5" r="1.3"/><circle cx="12" cy="31.5" r="1.3"/></svg>',
            'model': '<svg viewBox="0 0 40 40"><path d="M20 3 35 11.5v17L20 37 5 28.5v-17Z"/><circle cx="13" cy="15" r="2.4"/><circle cx="13" cy="25" r="2.4"/><circle cx="27" cy="20" r="2.4"/><path d="M15 15.5 25 19.5M15 24.5 25 20.5"/></svg>',
            'app': '<svg viewBox="0 0 40 40"><rect x="5" y="6" width="22" height="18" rx="3"/><path d="M10 24v6l6-6"/><path d="M27 34V26l5-6 4 3M32 20l-2-5"/><circle cx="27" cy="34" r="2"/></svg>'}
    rows = ''; num = 0; one = 0
    for k, a in enumerate(SAI['areas']):
        order = [c['id'] for c in a['comps']]; rs = sorted([r for r in SAI['risks'] if r['area'] == a['id']], key=lambda r: order.index(r['at']))
        def tag(r, side):
            nonlocal num, one
            num = SAI['risks'].index(r) + 1; n = len(ctl(r['id'])); one += n == 1
            blocks = ''.join('<b></b>' for _ in range(n))
            return f'<div class="tg {side}" data-at="{r["at"]}"><p class="tn"><span class="tri">{num}</span>{e(r["name"])}</p><p class="tm">{who(r["who"])}<span class="bl">{blocks}</span>{n} control{"s" if n != 1 else ""}</p></div>'
        half = (len(rs) + 1) // 2
        L = ''.join(tag(r, 'l') for r in rs[:half]); R = ''.join(tag(r, 'r') for r in rs[half:])
        comps = ' · '.join(e(c['name']) for c in a['comps'])
        cps = ''.join('<p class="cp" data-c="%s"><i></i>%s</p>' % (c['id'], e(c['name'])) for c in a['comps'])
        rows += f'<div class="st"><div class="sl">{L}</div><div class="cl"><p class="sg"><i class="ic">{ICON[a["id"]]}</i><b>{e(a["name"])}</b></p>{cps}</div><div class="sr">{R}</div></div>'
    body = f"""<div class="lg"><p class="cap">Where each risk gets in</p><div class="ld"><span><i class="oi cr">{WR}</i>Model creators</span><span><i class="oi co">{PR}</i>Model consumers</span><span><b class="bk"></b>= 1 control</span></div></div>
<div class="flow">{rows}<svg class="wires"></svg></div>
<script>addEventListener('load',()=>{{const F=document.querySelector('.flow'),S=F.querySelector('svg.wires'),fb=F.getBoundingClientRect();let h='';
F.querySelectorAll('.tg').forEach(t=>{{const c=t.closest('.st').querySelector('.cp[data-c="'+t.dataset.at+'"] i');if(!c)return;const a=t.getBoundingClientRect(),d=c.getBoundingClientRect(),L=t.classList.contains('l');
const x1=(L?a.right:a.left)-fb.left,y1=a.top+a.height/2-fb.top,cp=c.parentElement.getBoundingClientRect(),x2=(L?cp.left:cp.right)-fb.left,y2=d.top+d.height/2-fb.top,mx=(x1+x2)/2;
h+=`<path d="M${{x1}} ${{y1}} C${{mx}} ${{y1}} ${{mx}} ${{y2}} ${{x2}} ${{y2}}"/><circle cx="${{x2}}" cy="${{y2}}" r="3.5"/>`}});S.innerHTML=h}})</script>
<div class="slab"><b>+ 8 assurance &amp; governance controls under every risk</b><span>red teaming · vulnerability management · threat detection · incident response · policies · product and risk governance</span></div>"""
    css = """.lg{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}.ld{display:flex;gap:16px;font-size:14px;font-weight:600;color:#6b6870;align-items:center}.ld span{display:flex;align-items:center;gap:6px}
.wc,.wu{display:inline-block;width:10px;height:10px;border-radius:50%;background:#d53f8c}.wu{background:#19171d}.bk{display:inline-block;width:9px;height:14px;border-radius:2px;background:#d53f8c}
.flow{position:relative;display:grid;gap:8px}
.flow:before{content:'';position:absolute;left:50%;top:6px;bottom:-26px;width:8px;margin-left:-4px;background:#d53f8c;border-radius:4px}
.st{display:grid;grid-template-columns:1fr 262px 1fr;gap:0 24px;align-items:center;position:relative}
.cl{position:relative;z-index:1;display:grid;gap:3px;justify-items:center}
.sg{display:flex;align-items:center;gap:8px;background:#d53f8c;color:#fff;border-radius:22px;padding:3px 14px 3px 4px;margin-bottom:1px}.sg .ic{width:30px;height:30px;border-radius:50%;background:#fff;display:grid;place-items:center}
.sg svg{width:22px;height:22px;fill:none;stroke:#d53f8c;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.sg b{font-size:21px;font-weight:800}
.cp{display:flex;align-items:center;gap:7px;background:#fff;border:2px solid #f0bfd8;border-radius:16px;padding:2px 10px 2px 4px;font-size:13.5px;font-weight:700;color:#19171d;line-height:1.15;max-width:262px;white-space:nowrap;text-align:left}
.cp i{flex:none;width:14px;height:14px;border-radius:50%;background:#fff;border:3.5px solid #d53f8c}
svg.wires{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0;overflow:visible}svg.wires path{fill:none;stroke:#d53f8c;stroke-width:2;opacity:.7}svg.wires circle{fill:#d53f8c}
.tg:after{display:none}
.sl,.sr{display:grid;gap:6px}
.tg{position:relative;background:#fff;border:2px solid #dedcdf;border-radius:8px;padding:6px 11px 7px}
.tg:after{content:'';position:absolute;top:50%;width:28px;border-top:2px dashed #c9c6cf}.tg.l:after{left:100%}.tg.r:after{right:100%}
.tn{font-size:17px;font-weight:700;line-height:1.2;display:flex;gap:8px;align-items:center}
.tri{flex:none;width:26px;height:23px;display:grid;place-items:end center;padding-bottom:1px;font-size:12px;font-weight:800;color:#fff;background:#d53f8c;clip-path:polygon(50% 0,100% 100%,0 100%)}
.tm{display:flex;align-items:center;gap:8px;font-size:14px;color:#6b6870;margin-top:3px;font-weight:600}.tm .w{display:inline-flex;gap:3px}.tm .w i{width:9px;height:9px}
.bl{display:inline-flex;gap:3px}.bl b{width:9px;height:14px;border-radius:2px;background:#d53f8c}
.ow{display:inline-block;font-size:13.5px;font-weight:800;line-height:1;padding:4px 7px;border-radius:4px;color:#fff;background:#d53f8c;white-space:nowrap}.ow.co{background:#19171d}.ow.bo{background:linear-gradient(90deg,#d53f8c 50%,#19171d 50%)}
.ld{gap:8px!important;font-size:14px!important}.ld span.ow{font-size:12.5px}
.own{display:inline-flex;align-items:center;gap:3px;margin-right:2px}.own em{font-style:normal;font-size:14px;font-weight:800;color:#19171d;margin-left:3px}
.oi{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:7px;background:#d53f8c}.oi.co{background:#19171d}.oi svg{width:19px;height:19px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ld .oi{width:26px;height:26px}.ld .oi svg{width:17px;height:17px}
.slab{position:relative;z-index:1;margin-top:16px;background:repeating-linear-gradient(135deg,#ededed 0 10px,#e4e2e5 10px 20px);border:2px solid #cfcdd0;border-radius:8px;padding:11px 16px;text-align:center}
.slab b{display:block;font-size:19px;font-weight:800}.slab span{display:block;font-size:13.5px;color:#6b6870;margin-top:2px}"""
    page('7-google-saif', 'AI security frameworks · Google SAIF · Dec 2026', 'Google SAIF: where each AI risk', 'gets in, and who closes it.', body,
         'Every risk has a <em>place</em> and an <em>owner</em>.', f'Creators fix 4, consumers 5, and 6 need both.<br>{one} risks rest on one control: check those first.',
         "Source: Google, SAIF risk map (saif.google), checked 16 Dec 2026. Names are Google's.", css)

# ---------- Cover (for the PDF carousel) ----------
def cover():
    F = [('ISO/IEC 42001','2023','The AI management system you can certify'),
         ('NIST AI RMF','AI 100-1, v1.0','How an organisation governs AI risk'),
         ('NIST AI 600-1','Generative AI Profile','The 12 risks generative AI adds'),
         ('Google SAIF','risk map with agents','Where each risk gets in, and who fixes it'),
         ('OWASP Top 10s','LLM and Agentic, 2026','The risks a builder must design against'),
         ('CSA MAESTRO','agentic threat modeling','How to threat-model an agent system'),
         ('MITRE ATLAS','release 2026.11','What attackers actually do to AI')]
    rows = ''.join(f'<div class="cv"><b>{i + 1}</b><div><p class="n">{e(a)} <span>{e(b)}</span></p><p class="q">{e(c)}</p></div></div>' for i, (a, b, c) in enumerate(F))
    body = f'<div class="cvs">{rows}</div>'
    css = """.ax{display:flex;align-items:center;gap:12px;font-size:16px;font-weight:700;color:#6b6870;letter-spacing:.08em;text-transform:uppercase;margin-top:18px}.ax i{flex:1;height:3px;background:#19171d}
.cvs{display:grid;gap:12px;position:relative}.cv{display:flex;gap:20px;align-items:center;background:#fff;border:2px solid #dedcdf;border-radius:6px;padding:22px 24px}
.cv:nth-child(6),.cv:nth-child(7){border:3px solid #d53f8c}.cv>b{font-size:44px;font-weight:800;color:#d53f8c;width:40px}
.cv .n{font-size:28px;font-weight:800;line-height:1.15}.cv .n span{font-size:18px;font-weight:600;color:#6b6870;margin-left:6px}.cv .q{font-size:20px;color:#3d3a42;margin-top:2px}"""
    page('0-cover', 'AI security frameworks · Dec 2026', 'Seven AI security frameworks,', 'one diagram each.', body,
         'They answer <em>different questions</em>. Use them together.', 'From governance (1) to attacks (7). Swipe for one framework per page.',
         'Versions checked 12–16 Dec 2026. Sources on each page.', css)

for f in (cover, owasp, rmf, genai, iso, saif, atlas, maestro): f()
