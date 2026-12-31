"""활동지 부품: 화면에서 바로 적는 표, 확인 목록, 계산기, 예시 서비스, 도구 모형.
적은 내용은 그 기기의 브라우저에만 저장한다(서버로 보내지 않음)."""
import re

from lessonkit import E, app_window, gbtn, mk, step

B = None  # 학생이 적는 칸


def ex(*cells):
    """예시 행"""
    return ("ex",) + cells


def _weight(h, cells):
    """열 너비: 고정 글은 글 길이만큼, 적는 칸은 넉넉하게, 짧은 답 칸은 좁게"""
    fixed = max((len(re.sub("<[^>]+>", "", c)) for c in cells if c is not None), default=0)
    if None not in cells:
        return min(max(fixed, len(h), 5), 30)
    if any(k in h for k in ("합계", "완료", "몇 명", "점수", "접속", "약속 (", "비율", "건수", "시간", "했나", "썼나", "나온다")) or (h.endswith(("나", "인가")) and not h.startswith("어떤")):
        return max(11, min(len(h), 15))
    return max(22, min(fixed, 30))


def ws(wid, title, headers, rows, note=""):
    """화면에서 적는 표. 셀이 None이면 입력 칸, 글이면 그대로(HTML 허용). rows에 숫자를 주면 번호만 있는 빈 행."""
    if isinstance(rows, int):
        rows = [[str(i + 1)] + [B] * (len(headers) - 1) for i in range(rows)]
    head = "".join(f"<th>{E(h)}</th>" for h in headers)
    wt = [_weight(h, [(r[1:] if r[0] == "ex" and isinstance(r, tuple) else r)[c] for r in rows]) for c, h in enumerate(headers)]
    cols = "".join(f'<col style="width:{w * 100 / sum(wt):.1f}%">' for w in wt)
    out = []
    for r, row in enumerate(rows):
        is_ex = row and row[0] == "ex" and isinstance(row, tuple)
        cells = row[1:] if is_ex else row
        assert len(cells) == len(headers), (wid, r, len(cells), len(headers))
        tds = []
        for c, v in enumerate(cells):
            lab = f'{headers[c]}, {r + 1}번째 줄'
            inner = (f'<textarea rows="1" data-k="{wid}.{r}.{c}" aria-label="{E(lab)}"></textarea>' if v is None else v)
            tds.append(f'<td data-l="{E(headers[c])}" class="{"in" if v is None else ""}">{inner}</td>')
        out.append(f'<tr class="{"exr" if is_ex else ""}">{"".join(tds)}</tr>')
    nt = f'<p class="ws-note">{note}</p>' if note else ""
    return (f'<div class="ws" data-ws="{wid}" data-t="{E(title)}"><div class="ws-t">✏️ {E(title)}</div>{nt}'
            f'<table class="wst"><colgroup>{cols}</colgroup><thead><tr>{head}</tr></thead><tbody>{"".join(out)}</tbody></table></div>')


def checks(wid, title, items):
    lis = "".join(f'<label><input type="checkbox" data-k="{wid}.{i}"><span>{t}</span></label>' for i, t in enumerate(items))
    return f'<div class="ws ck" data-ws="{wid}" data-t="{E(title)}"><div class="ws-t">☑️ {E(title)}</div>{lis}</div>'


def act(no, title, goal, todo, sheet="", **kw):
    """단계 카드 + 아래쪽에 넓은 활동지 자리"""
    # 그림이 있는 단계의 긴 부탁문은 그림 옆이 아니라 아래에 넓게 놓는다
    if kw.get("figure") and kw.get("extra"):
        sheet = kw.pop("extra") + sheet
    html = step(no, title, goal, todo, **kw)
    if not sheet:
        return html
    end = "</section>"
    assert html.endswith(end)
    return html[:-len(end)] + f'<div class="ws-area">{sheet}</div>{end}'


def brk(text="쉬는 시간 10분"):
    return f'<div class="brk">☕ {text}</div>'


def today(items, title="오늘 꺼내 놓을 것"):
    return f'<div class="today"><b>🎒 {E(title)}</b><ul>{"".join(f"<li>{i}</li>" for i in items)}</ul></div>'


def tools(name):
    """탭 맨 아래: 적은 내용 복사, 파일 저장, 불러오기, 인쇄, 지우기"""
    return (f'<div class="wtools" data-name="{E(name)}"><div class="wt-h">💾 적은 내용 챙기기</div>'
            '<p>적은 내용은 <b>지금 쓰는 기기의 브라우저</b>에만 저장됩니다. 다른 기기에서는 보이지 않으니 수업이 끝나면 꼭 복사하거나 파일로 받아 두세요. '
            '함께 쓰는 컴퓨터라면 파일을 받은 뒤 지웁니다.</p><div class="wt-b">'
            '<button type="button" data-act="copy">📋 이 탭 기록 복사</button>'
            '<button type="button" data-act="save">📥 전체 기록 파일로 받기</button>'
            '<button type="button" data-act="load">📤 받은 파일 불러오기</button>'
            '<button type="button" data-act="print">🖨 이 탭만 인쇄</button>'
            '<button type="button" data-act="clear" class="del-b">🗑 이 탭 기록 지우기</button></div>'
            '<div class="wt-msg" role="status"></div></div>')


def _num(k, label, unit, ph):
    return (f'<label class="cf"><span>{E(label)}</span><span class="cfi"><input inputmode="decimal" data-k="{k}" data-ex="{ph}" placeholder="예: {ph}">'
            f'<i>{E(unit)}</i></span></label>')


MARKET = [("all", "이 문제를 겪는 고객 전체", "곳·명", "2,000"), ("meet", "첫해에 만날 고객 수", "곳·명", "50"),
          ("rate", "만난 고객 중 돈을 낼 비율", "%", "20"), ("times", "1년에 돈을 내는 횟수", "번", "12"), ("price", "한 번에 내는 금액", "원", "10,000")]
COST = [("mprice", "한 달에 고객이 내는 금액", "원", "10,000"), ("ai", "AI 사용료 (쓰지 않으면 0)", "원", "1,000"),
        ("msg", "이용할 때마다 드는 비용", "원", "1,500"), ("fee", "결제 수수료", "원", "300"),
        ("server", "서버 등 매달 나가는 비용", "원", "30,000"), ("ad", "한 달 홍보비", "원", "60,000"),
        ("newc", "한 달에 새로 얻을 고객", "곳·명", "1")]


def calc(cid, kind, title, examples=None, copy_from=None):
    """kind: market(시장 크기) / cost(남는 금액). 값은 활동지처럼 저장된다."""
    fs = MARKET if kind == "market" else COST
    examples = examples or {}
    inp = "".join(_num(f"{cid}.{k}", l, u, examples.get(k, p)) for k, l, u, p in fs)
    cp = f'<button type="button" data-calc-copy="{copy_from}">2회에 적은 값 가져오기</button>' if copy_from else ""
    return (f'<div class="calc" data-calc="{kind}" data-cid="{cid}" data-t="{E(title)}"><div class="ws-t">🧮 {E(title)}</div>'
            f'<div class="cg">{inp}</div><div class="cb-row"><button type="button" data-calc-ex>예시 숫자 넣어 보기</button>{cp}'
            f'<button type="button" data-calc-clear>비우기</button></div><div class="cout" aria-live="polite"></div></div>')


def demo(did, full=True):
    """작동하는 예시 서비스(문장 틀 방식). full=True면 입력 5칸, False면 3칸."""
    f = [("d", "날짜", "12월 5일"), ("t", "시간", "저녁 7시"), ("n", "인원", "4명")]
    if full:
        f += [("w", "손님 별명", "하늘"), ("m", "메뉴", "세트 메뉴")]
    inp = "".join(f'<label>{l}<input data-f="{k}" placeholder="예: {p}"></label>' for k, l, p in f)
    return (f'<div class="demo" data-demo="{did}"><div class="dm-h">📱 직접 써 보는 예시 · 입력 {len(f)}칸</div><div class="dm-b">'
            f'<h5>예약 확인 메시지 만들기</h5>{inp}<button type="button" class="dm-go">메시지 만들기</button>'
            f'<div class="dm-r" aria-live="polite" hidden></div><button type="button" class="dm-c" hidden>복사하기</button>'
            f'<small>수업용 연습 서비스입니다. 결과가 틀릴 수 있으니 확인하고 쓰세요. 실제 이름과 전화번호는 넣지 마세요.</small></div></div>')


# ── 도구 모형 ──
def phone(title, fields, btn, n_btn=None, n_in=None, result="", n_res=None, note=""):
    fh = "".join(f'<div class="pf"><small>{E(l)}</small><span>{E(v)}</span></div>' for l, v in fields)
    if n_in:
        fh = mk(fh, n_in, block=True)
    b = f'<div class="pb">{E(btn)}</div>' if btn else ""
    b = mk(b, n_btn, block=True) if n_btn and btn else b
    r = f'<div class="pr">{E(result)}</div>' if result else ""
    r = mk(r, n_res, block=True) if n_res and result else r
    nt = f'<div class="pn">{E(note)}</div>' if note else ""
    return f'<div class="ph"><div class="ph-t">{E(title)}</div>{fh}{b}{r}{nt}</div>'


def builder(user, ai, phone_html, n_in=None, n_send=None, n_prev=None, n_save=None, n_pub=None, error=""):
    """AI 제작 도구 공통 모형: 왼쪽 요청, 오른쪽 미리보기. 실제 단추 이름은 도구마다 다르다."""
    m = lambda h, n: mk(h, n) if n else h
    mb = lambda h, n: mk(h, n, block=True) if n else h
    er = f'<div class="be">⚠ {E(error)}</div>' if error else ""
    body = (f'<div class="bd"><div class="bl">{mb(f"<div class=bu>{E(user)}</div>", n_in)}<div class="ba">{E(ai)}</div>'
            f'<div class="bi"><span>고칠 내용을 적으세요</span>{m("<b>↑</b>", n_send)}</div></div>'
            f'<div class="br"><div class="bt2"><span>미리보기</span><span>{m(gbtn("저장"), n_save)} {m(gbtn("공개", True), n_pub)}</span></div>{er}{mb(phone_html, n_prev)}</div></div>')
    return app_window("AI 제작 도구 (예시 화면)", body, icon_color="#6a55e8")


def gform(title, desc, questions, marks=None):
    marks = marks or {}
    q = "".join((lambda h: mk(h, marks[i], block=True) if i in marks else h)(
        f'<div class="gq"><b>{E(t)}</b><span>{E(a)}</span></div>') for i, (t, a) in enumerate(questions))
    return app_window("Google 설문지", f'<div class="gf"><div class="gfh"><h4>{E(title)}</h4><p>{E(desc)}</p></div>{q}</div>', icon_color="#673ab7")


CSS = """
.ws-area{padding:0 20px 20px}
.ws[data-ws]{margin:14px 0 6px;border:1.5px solid var(--bd);border-radius:16px;background:#fff;overflow:hidden}
.ws-t{font-weight:800;font-size:14.5px;padding:11px 16px;background:var(--al);color:var(--a2)}
.ws-note{font-size:13.5px;color:var(--tx2);padding:9px 16px 0}
.wst{width:100%;border-collapse:collapse;font-size:14px;table-layout:fixed}
.wst th{font-size:12.5px;text-align:left;padding:9px 12px;color:var(--tx2);border-bottom:1px solid var(--bd);font-weight:700;vertical-align:bottom}
.wst td{border-bottom:1px solid var(--bd2);border-right:1px solid var(--bd2);padding:9px 12px;vertical-align:top;line-height:1.55}
.wst td:last-child{border-right:none}.wst tr:last-child td{border-bottom:none}
.wst td.in{padding:4px}
.wst tr.exr td{background:#f8f7fc;color:#5b5f78;font-size:13.5px}
.wst textarea{display:block;width:100%;min-height:42px;border:1px solid transparent;border-radius:8px;background:#fffdf5;padding:9px 10px;font:inherit;line-height:1.5;color:var(--ink);resize:vertical;overflow:hidden;field-sizing:content}
.wst textarea:hover{border-color:#e2d9b8}.wst textarea:focus,.calc input:focus,.demo input:focus{outline:3px solid rgba(91,79,224,.35);background:#fff}
.ck label{display:flex;gap:10px;align-items:flex-start;padding:9px 16px;font-size:14.5px;border-top:1px solid var(--bd2);cursor:pointer}
.ck input{width:20px;height:20px;margin-top:2px;flex-shrink:0;accent-color:#5b4fe0}
.ck input:checked+span{color:#7a8090}
.brk{text-align:center;margin:22px 0;padding:12px;border-radius:14px;border:1.5px dashed #cfc9ea;color:#5a5f78;font-weight:700;font-size:14px;background:#fff}
.today{border-radius:18px;background:#fff;border:1px solid var(--bd2);padding:15px 20px;margin:18px 0;box-shadow:var(--sh)}
.today ul{margin:6px 0 0 20px;font-size:14.5px}
.sentence{border-left:5px solid var(--mk);background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;font-size:15.5px;font-weight:700;color:var(--ink)}
.wtools{margin:26px 0 8px;padding:18px 20px;border-radius:20px;background:#fff;border:1.5px solid var(--bd)}
.wt-h{font-weight:800;font-size:15.5px}.wtools p{font-size:14px;color:var(--tx2);margin:4px 0 12px}
.wt-b,.cb-row{display:flex;flex-wrap:wrap;gap:8px}
.wt-b button,.cb-row button{font:inherit;font-weight:700;font-size:13.5px;min-height:42px;padding:8px 14px;border-radius:12px;border:1px solid var(--bd);background:#f8f7fc;color:var(--ink);cursor:pointer}
.wt-b button:hover,.cb-row button:hover{border-color:var(--a)}
.wt-b .del-b{color:var(--r2)}
.wt-msg{font-size:13.5px;font-weight:700;color:var(--g2);min-height:22px;margin-top:8px}
.calc{border:1.5px solid var(--a);border-radius:16px;overflow:hidden;background:#fff;margin:14px 0 6px}
.cg{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:12px;padding:14px 16px}
.cf{font-size:13px;font-weight:700;color:var(--tx2);display:flex;flex-direction:column;justify-content:space-between}.cfi{display:flex;align-items:center;gap:6px;margin-top:4px}
.cf input{flex:1;min-width:0;font:inherit;font-size:16px;font-weight:700;padding:9px 11px;border:1px solid #d9d5ea;border-radius:10px;background:#fffdf5;color:var(--ink);text-align:right}
.cf input::placeholder{color:#a5a8b5;font-weight:500}.cf i{font-style:normal;width:36px;font-size:12.5px}
.cb-row{padding:0 16px 12px}
.cout{padding:12px 16px 14px;background:#f8f7fc;border-top:1px solid var(--bd2);font-size:14.5px}
.cout table{width:100%;border-collapse:collapse}.cout td{padding:7px 4px;border-bottom:1px solid var(--bd);vertical-align:top}.cout td:last-child{text-align:right;font-weight:800;color:var(--ink)}
.cout tr:last-child td{border-bottom:none}.cout small{display:block;font-weight:500;color:var(--tx2)}
.cout .v{margin-top:9px;padding:9px 13px;border-radius:10px;font-weight:700}.cout .y{background:var(--gl);color:#124e5a}.cout .n{background:var(--yl);color:#6b4510}
.demo{max-width:380px;margin:14px auto;border-radius:30px;border:9px solid #23253a;background:#fff;overflow:hidden}
.dm-h{background:#23253a;color:#fff;font-size:12.5px;font-weight:700;text-align:center;padding:3px 8px 9px}
.dm-b{padding:16px}.demo h5{font-size:18px;font-weight:800;margin-bottom:10px}
.demo label{display:block;font-size:13.5px;font-weight:700;margin-bottom:9px}.demo input{display:block;width:100%;font:inherit;font-size:16px;padding:9px 12px;border:1px solid #cfd3db;border-radius:10px;margin-top:3px}
.demo button{font:inherit;font-weight:800;width:100%;min-height:46px;border:0;border-radius:12px;background:#4b4fc4;color:#fff;cursor:pointer;margin-top:4px}
.demo .dm-c{background:#e9eafb;color:#33369a;margin-top:8px}.demo small{display:block;font-size:12px;color:var(--tx2);margin-top:12px;line-height:1.5}
.dm-r{margin-top:12px;padding:13px;border-radius:12px;background:#eef7f8;font-size:15px;line-height:1.6}.dm-r.bad{background:#fdf4e3;color:#6b4510}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.bd{display:grid;grid-template-columns:225px 1fr;margin:-10px;min-height:300px}
.bl{border-right:1px solid #e0e3ea;padding:12px;background:#fafafd;display:flex;flex-direction:column;gap:9px}
.bu{background:#e9eafb;border-radius:10px;padding:9px;font-size:12px;line-height:1.5}.ba{font-size:12px;line-height:1.5;color:#444;padding:2px 4px}
.bi{margin-top:auto;border:1px solid #cfd3db;border-radius:10px;padding:8px 9px;font-size:11.5px;color:#777;display:flex;justify-content:space-between;align-items:center;background:#fff}.bi b{background:#4b4fc4;color:#fff;border-radius:50%;width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center}
.br{padding:10px 14px;background:#eef0f6}.bt2{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;margin-bottom:10px}
.be{background:#fbecef;color:#8e2235;border-radius:8px;font-size:11.5px;padding:7px 9px;margin-bottom:8px}
.ph{width:236px;margin:0 auto;background:#fff;border:5px solid #23253a;border-radius:20px;padding:11px;font-size:12px}
.bt2 .mk>*{padding-right:22px!important}.demo input{font-weight:500}.ws-area>p{margin:10px 2px}
.ph .mk .pf{padding-right:18px}.ph-t{font-weight:800;font-size:13.5px;margin-bottom:7px}.pf{border:1px solid #d5d8e2;border-radius:7px;padding:3px 8px;margin-bottom:5px;display:flex;justify-content:space-between;gap:6px}.pf small{color:#777;font-size:11px}
.pb{background:#4b4fc4;color:#fff;font-weight:800;text-align:center;border-radius:8px;padding:7px}.pr{white-space:pre-line;background:#eef7f8;border-radius:8px;padding:8px;margin-top:7px;line-height:1.5}.pn{font-size:10.5px;color:#777;margin-top:6px;line-height:1.4}
.gf{background:#f0ebf8;margin:-10px;padding:14px}.gfh{background:#fff;border-top:7px solid #673ab7;border-radius:8px;padding:11px 14px;margin-bottom:9px}.gfh h4{font-size:16px}.gfh p{font-size:12px;color:#555}
.gq{background:#fff;border-radius:8px;padding:9px 14px;margin-bottom:8px;font-size:12.5px}.gq b{display:block}.gq span{color:#888;font-size:12px}
@media(max-width:860px){
 .ws-area{padding:0 12px 16px}.two{grid-template-columns:minmax(0,1fr)}
 .wst thead,.wst colgroup{display:none}.wst,.wst tbody,.wst tr,.wst td{display:block;width:100%}
 .wst tr{border-bottom:6px solid #f0eff6;padding:6px 0}.wst tr:last-child{border-bottom:none}
 .wst td,.wst td.in{border:none;padding:5px 13px;min-width:0}
 .wst td::before{content:attr(data-l);display:block;font-size:12px;font-weight:700;color:var(--a2);margin-bottom:2px}
 .wst textarea{border-color:#e9e2c6;font-size:16px}
 .wt-b button{flex:1 1 100%}
}
@media print{.wt-b,.wtools p,.cb-row,.demo{display:none!important}.wst textarea{background:#fff;border:none;overflow:visible}.ws[data-ws],.calc{break-inside:avoid}
 body.print-one .page:not(.show){display:none!important}}
"""

JS = r"""
(function(){
const KEY='aish-lesson:'+document.body.querySelector('[data-course]').dataset.course;
let store={},ok=true;
try{store=JSON.parse(localStorage.getItem(KEY)||'{}')||{};localStorage.setItem(KEY+':t','1');localStorage.removeItem(KEY+':t')}catch(e){ok=false}
const put=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){ok=false}};
const fields=[...document.querySelectorAll('[data-k]')];
const grow=t=>{if(CSS.supports('field-sizing','content')||t.tagName!=='TEXTAREA')return;t.style.height='auto';if(t.scrollHeight)t.style.height=t.scrollHeight+2+'px'};
function fill(){fields.forEach(f=>{const v=store[f.dataset.k];if(f.type==='checkbox')f.checked=!!v;else f.value=v||'';grow(f)});document.querySelectorAll('.calc').forEach(run)}
function keep(f){const v=f.type==='checkbox'?f.checked:f.value;if(v)store[f.dataset.k]=v;else delete store[f.dataset.k];put()}
fields.forEach(f=>f.addEventListener(f.type==='checkbox'?'change':'input',()=>{keep(f);grow(f);const c=f.closest('.calc');if(c)run(c)}));
document.addEventListener('click',e=>{if(e.target.closest('.tab,.pnbtn,[data-go]'))setTimeout(()=>document.querySelectorAll('.page.show textarea').forEach(grow),50)});

/* 계산기 */
const n=s=>{const v=parseFloat(String(s).replace(/[,\s원%번명곳]/g,''));return isFinite(v)?v:null};
const up=x=>Math.ceil(x-1e-9);
const won=x=>{x=Math.round(x);if(Math.abs(x)<10000)return x.toLocaleString()+'원';const s=x<0?'-':'';x=Math.abs(x);const a=Math.floor(x/1e8),b=Math.floor(x%1e8/1e4),c=x%1e4;return s+[a?a.toLocaleString()+'억':'',b?b.toLocaleString()+'만':'',c?c.toLocaleString():''].filter(Boolean).join(' ')+' 원'};
const cnt=x=>(Math.round(x*10)/10).toLocaleString();
const vals=c=>{const o={};c.querySelectorAll('input[data-k]').forEach(i=>o[i.dataset.k.split('.').pop()]=n(i.value));return o};
const row=(a,s,v)=>`<tr><td>${a}<small>${s}</small></td><td>${v}</td></tr>`;
function run(c){const o=vals(c),out=c.querySelector('.cout');let h='',v='';const has=(...k)=>k.every(x=>o[x]!==null);
 if(c.dataset.calc==='market'){
  if(has('all','times','price'))h+=row('고객 전체의 1년 금액','고객 전체 × 횟수 × 금액',won(o.all*o.times*o.price));
  if(has('meet','rate'))h+=row('첫해에 돈을 낼 고객','만날 고객 × 낼 비율','약 '+cnt(o.meet*o.rate/100));
  if(has('meet','rate','times','price'))h+=row('첫해 1년 금액','돈을 낼 고객 × 횟수 × 금액',won(o.meet*o.rate/100*o.times*o.price));
  if(o.rate!==null&&(o.rate<0||o.rate>100))v='<div class="v n">낼 비율은 0부터 100 사이로 적습니다.</div>';
 }else{
  const m=has('mprice','ai','msg','fee')?o.mprice-o.ai-o.msg-o.fee:null,fix=has('server','ad')?o.server+o.ad:null;
  if(m!==null)h+=row('고객 1명당 한 달에 남는 금액','내는 금액 - AI - 이용 비용 - 수수료',won(m));
  if(fix!==null)h+=row('매달 나가는 돈','서버 등 + 홍보비',won(fix));
  if(m!==null&&m<=0)v='<div class="v n">남는 금액이 0원 이하입니다. 고객이 늘수록 손해입니다. 가격이나 비용을 먼저 바꿉니다.</div>';
  else if(m!==null&&fix!==null){const need=up(fix/m);h+=row('손해를 보지 않는 고객 수','매달 나가는 돈 ÷ 남는 금액, 올림',need.toLocaleString());
   const mk=document.querySelector('.calc[data-cid="'+c.dataset.cid.replace('cost','market')+'"]'),q=mk?vals(mk):{};
   if(q.rate>0&&q.rate<=100)h+=row('그만큼 얻으려면 만나야 할 고객','필요한 고객 ÷ 낼 비율, 올림',up(need/(q.rate/100)).toLocaleString());
   if(q.rate>0&&q.rate<=100&&q.meet!==null&&q.meet!==undefined){const pay=q.meet*q.rate/100;v=need<=pay+1e-9?`<div class="v y">✅ 필요한 고객 ${need.toLocaleString()} ≤ 첫해에 낼 고객 ${cnt(pay)}. 통과입니다.</div>`:`<div class="v n">필요한 고객 ${need.toLocaleString()} > 첫해에 낼 고객 ${cnt(pay)}. 가격, 비용, 만날 고객 중 하나를 바꿉니다.</div>`}
   if(o.newc>0){const g=o.ad/o.newc;h+=row('고객 1명을 얻는 비용','한 달 홍보비 ÷ 새로 얻을 고객',won(g));h+=row('그 비용을 되찾는 시간','얻는 비용 ÷ 남는 금액, 올림',up(g/m).toLocaleString()+'달')}}
 }
 out.innerHTML=h?'<table>'+h+'</table>'+v:'숫자를 넣으면 여기에 결과가 나옵니다.'+v;
 if(c.dataset.calc==='market')document.querySelectorAll('.calc[data-cid="'+c.dataset.cid.replace('market','cost')+'"]').forEach(run)}
document.querySelectorAll('.calc').forEach(c=>{const ins=[...c.querySelectorAll('input[data-k]')];const done=()=>{ins.forEach(keep);run(c)};
 const guard=()=>!ins.some(i=>i.value)||confirm('적어 둔 숫자를 바꿀까요?');
 c.querySelector('[data-calc-ex]').onclick=()=>{if(!guard())return;ins.forEach(i=>i.value=i.dataset.ex);done()};
 c.querySelector('[data-calc-clear]').onclick=()=>{if(!guard())return;ins.forEach(i=>i.value='');done()};
 const cp=c.querySelector('[data-calc-copy]');if(cp)cp.onclick=()=>{if(!guard())return;ins.forEach(i=>i.value=store[cp.dataset.calcCopy+'.'+i.dataset.k.split('.').pop()]||'');done()}});

/* 기록 챙기기 */
const clean=s=>(s||'').replace(/\s+/g,' ').trim();
function textOf(pg){let t='';pg.querySelectorAll('.ws[data-ws],.calc').forEach(w=>{const L=[];
  if(w.classList.contains('ck'))w.querySelectorAll('label').forEach(l=>L.push((l.querySelector('input').checked?'[v] ':'[ ] ')+clean(l.textContent)));
  else if(w.classList.contains('calc')){w.querySelectorAll('.cf').forEach(f=>{const i=f.querySelector('input');if(i.value)L.push(clean(f.querySelector('span').textContent)+': '+i.value+' '+f.querySelector('i').textContent)});if(L.length)w.querySelectorAll('.cout tr').forEach(r=>L.push('→ '+clean(r.cells[0].firstChild.textContent)+': '+clean(r.cells[1].textContent)))}
  else w.querySelectorAll('tbody tr:not(.exr)').forEach(r=>{const ta=[...r.querySelectorAll('textarea')];if(!ta.some(x=>x.value.trim()))return;L.push('- '+[...r.cells].map(c=>{const a=c.querySelector('textarea');return c.dataset.l+': '+(a?a.value.trim():clean(c.textContent))}).join(' / '))});
  if(L.length)t+='■ '+w.dataset.t+'\n'+L.join('\n')+'\n\n'});return t.trim()}
document.querySelectorAll('.wtools').forEach(w=>{const pg=w.closest('.page'),msg=w.querySelector('.wt-msg'),say=s=>{msg.textContent=s};
 if(!ok)say('이 창에서는 자동 저장이 되지 않습니다. 창을 닫기 전에 복사해 두세요.');
 w.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.act;
  if(a==='copy'){const t=textOf(pg);if(!t)return say('아직 적은 내용이 없습니다.');await copyText('['+w.dataset.name+']\n\n'+t,b);say('복사했습니다. 구글 문서에 붙여 넣으세요.')}
  if(a==='save'){if(!Object.keys(store).length)return say('아직 적은 내용이 없습니다.');const x=document.createElement('a');x.href=URL.createObjectURL(new Blob([JSON.stringify({course:KEY,data:store},null,1)],{type:'application/json'}));x.download='내_활동지_기록.json';document.body.append(x);x.click();setTimeout(()=>{URL.revokeObjectURL(x.href);x.remove()},500);say('파일로 받았습니다. 다른 기기에서 [받은 파일 불러오기]로 이어 쓸 수 있습니다.')}
  if(a==='load'){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const j=JSON.parse(await i.files[0].text());if(j.course!==KEY||!j.data||typeof j.data!=='object')throw 0;if(Object.keys(store).length&&!confirm('지금 적힌 내용을 파일 내용으로 바꿀까요?'))return;store={};for(const k in j.data)if(typeof j.data[k]==='string'||j.data[k]===true)store[k]=j.data[k];put();fill();say('불러왔습니다.')}catch(_){say('이 교안에서 받은 기록 파일이 아닙니다.')}};i.click()}
  if(a==='print'){document.body.classList.add('print-one');window.print();setTimeout(()=>document.body.classList.remove('print-one'),500)}
  if(a==='clear'){if(!confirm('이 탭에 적은 내용을 모두 지울까요? 되돌릴 수 없습니다.'))return;pg.querySelectorAll('[data-k]').forEach(f=>delete store[f.dataset.k]);put();fill();say('지웠습니다.')}
 })});

/* 예시 서비스 */
document.querySelectorAll('.demo').forEach(d=>{const g=k=>{const i=d.querySelector('[data-f="'+k+'"]');return i?i.value.trim():''},r=d.querySelector('.dm-r'),c=d.querySelector('.dm-c');
 d.querySelector('.dm-go').onclick=()=>{const miss=[...d.querySelectorAll('input')].filter(i=>!i.value.trim()).map(i=>i.parentElement.firstChild.textContent);r.hidden=false;r.classList.toggle('bad',!!miss.length);c.hidden=!!miss.length;
  if(miss.length){r.textContent=miss.join(', ')+' 칸을 채워 주세요.';return}
  r.textContent=(g('w')?g('w')+' 님, ':'')+g('d')+' '+g('t')+', '+g('n')+(g('m')?', '+g('m'):'')+' 예약을 확인드립니다. 오시기 어려우면 미리 알려 주세요.'};
 c.onclick=()=>copyText(r.textContent,c)});
fill();
})();
"""


def script(course):
    """footer에 넣는다. copyText는 lessonkit 런타임 함수라 페이지를 다 읽은 뒤 실행한다."""
    return f'<span data-course="{course}" hidden></span><script>addEventListener("DOMContentLoaded",()=>{{{JS}}})</script>'
