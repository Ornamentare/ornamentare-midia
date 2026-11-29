import json, base64, pathlib, io
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright
ART = pathlib.Path('/mnt/user-data/uploads/Downloads/Ornamentare E-commerce/_claude_tmp/stories-metais-29')
OUT = pathlib.Path(__file__).parent
P = json.load(open(ART / 'info.json'))
def b64b(b, mime): return f'data:{mime};base64,' + base64.b64encode(b).decode()
def trim(path):
    im = Image.open(path).convert('RGB')
    bg = Image.new('RGB', im.size, (255, 255, 255))
    box = ImageChops.difference(im, bg).point(lambda v: 255 if v > 14 else 0).getbbox()
    if box: im = im.crop(box)
    buf = io.BytesIO(); im.save(buf, 'PNG'); return b64b(buf.getvalue(), 'image/png')
MONO = b64b(open(ART / 'logo-O-vetor-preto-transparente.svg', 'rb').read(), 'image/svg+xml')
DECA = b64b(open(ART / 'deca.png', 'rb').read(), 'image/png')
def brl(v): return f'{v:,.2f}'.replace(',', 'X').replace('.', ',').replace('X', '.')
INFO = {
 '42863': ('Acabamento Polo para registro de pressão', 'RED GOLD'),
 '51169': ('Torneira de lavatório bica alta Polo', 'CROMADO'),
 '51177': ('Ducha higiênica com derivação Red', 'BLACK MATTE'),
 '48686': ('Torneira de lavatório bica alta Polo', 'BLACK MATTE'),
 '43867': ('Torneira de lavatório bica alta Polo', 'GOLD'),
 '50866': ('Chuveiro de parede Select Eco 16 cm', 'CROMADO'),
 '49005': ('Bica de lavatório redonda Deca You', 'INOX'),
 '46832': ('Torneira de mesa Colore', 'CROMADO E FENDI'),
 '10307': ('Torneira de lavatório bica alta Unic', 'CROMADO'),
}
CSS = """
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Montserrat;color:#1d1c1a;-webkit-font-smoothing:antialiased}
.c{position:relative;overflow:hidden;width:1080px;height:1920px;background:#fff}
.band{position:absolute;left:0;right:0;top:0;height:560px;background:linear-gradient(180deg,#e3dfd9 0%,#efece8 70%,#fff 100%)}
.foot{position:absolute;left:0;right:0;top:1290px;bottom:0;background:linear-gradient(180deg,#fff 0%,#efece8 12%,#ddd8d1 100%)}
.bf{font-weight:500;letter-spacing:.42em;text-align:center}
.dt{font-weight:400;letter-spacing:.3em;color:#6f6b66;text-align:center}
.red{color:#a3222b}
s{text-decoration:line-through;color:#7a766f}
"""
def story(i):
    nome, acab = INFO[i]; p = P[i]
    de = float(p['price']); cartao = float(p['promo']); pix = round(cartao * 0.95, 2); off = round(100 * (1 - cartao / de))
    return f"""<html><head><style>{CSS}</style></head><body><div class=c><div class=band></div><div class=foot></div>
<img src="{MONO}" style="position:absolute;left:469px;top:150px;width:142px">
<div class=bf style="position:absolute;top:300px;width:100%;font-size:40px">BLACK FRIDAY</div>
<div class=dt style="position:absolute;top:363px;width:100%;font-size:22px">METAIS DECA · ATÉ 15/12</div>
<div style="position:absolute;left:150px;top:560px;width:780px;height:700px;display:flex;align-items:center;justify-content:center">
<img src="{trim(ART / f'img_{i}.jpg')}" style="max-width:780px;max-height:700px"></div>
<div style="position:absolute;left:84px;top:1340px;width:520px">
 <div style="font-size:33px;font-weight:400;line-height:1.15">{nome}</div>
 <div style="font-size:19px;letter-spacing:.28em;color:#6f6b66;margin-top:8px">{acab}</div>
 <div style="margin-top:14px"><span class=red style="font-size:66px;font-weight:700;letter-spacing:-.02em">{off}%</span> <span class=red style="font-size:36px;font-weight:400">OFF</span></div>
</div>
<div style="position:absolute;right:84px;top:1362px;text-align:right">
 <div style="font-size:30px">de <s>R$ {brl(de)}</s> por</div>
 <div style="font-size:62px;font-weight:300;margin-top:4px">R$ <b style="font-weight:700">{brl(pix)}</b></div>
 <div style="font-size:17px;letter-spacing:.2em;color:#6f6b66;margin-top:8px">NO PIX · OU R$ {brl(cartao)} EM ATÉ 10X</div>
</div>
<div style="position:absolute;top:1622px;width:100%;text-align:center;font-size:32px;font-weight:500;letter-spacing:.42em">LOJA.ORNAMENTARE.COM.BR</div>
<div style="position:absolute;left:510px;top:1800px;width:60px;height:2px;background:#1d1c1a"></div>
<div class=bf style="position:absolute;top:1828px;width:100%;font-size:30px">COMPRE AGORA</div>
</div></body></html>""", pix
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page(device_scale_factor=1); pg.set_viewport_size({'width': 1080, 'height': 1920})
    for i in INFO:
        html, pix = story(i); pg.set_content(html); pg.wait_for_timeout(200)
        pg.screenshot(path=str(OUT / f'story-{i}.jpg'), type='jpeg', quality=92); print(i, pix)
    b.close()
