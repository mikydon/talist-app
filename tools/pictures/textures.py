"""Flat pictures used inside the scenes: newspapers, notes, screens, the map."""
import os, math, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
HERE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'work',''); OUT=HERE+'tex/'; os.makedirs(OUT,exist_ok=True)
def F(n,s): return ImageFont.truetype(HERE+'fonts/'+n+'.ttf',s)
def lines(d,x0,y0,x1,y1,step,c,w,rnd):
    y=y0
    while y<y1: d.line((x0,y,x0+(x1-x0)*(1 if rnd.random()>.18 else rnd.uniform(.4,.8)),y),fill=c,width=w); y+=step
def news(day,wide=False):
    p=OUT+f'news{day}{int(wide)}.png'; W,H=(1400,1000) if wide else (700,460); im=Image.new('RGB',(W,H),'#ece5d2'); d=ImageDraw.Draw(im); r=random.Random(day); ink='#2b2a28'
    def page(x,w,h,first):
        if first:
            d.text((x+w/2,h*.10),day,font=F('book',int(w*.27)),fill='#141414',anchor='mm'); d.line((x+20,h*.2,x+w-20,h*.2),fill=ink,width=4); y=h*.24
            d.rectangle((x+30,y,x+w-30,y+h*.05),fill=ink); d.rectangle((x+30,y+h*.07,x+w*.6,y+h*.11),fill=ink); y+=h*.15
        else: y=h*.05; d.rectangle((x+30,y,x+w*.75,y+h*.045),fill=ink); y+=h*.08
        c=(w-60)/3; d.rectangle((x+30,y,x+30+c*2-12,y+h*.27),fill='#8d958f'); d.polygon([(x+30,y+h*.27),(x+30+c*.7,y+h*.1),(x+30+c*1.2,y+h*.2),(x+30+c*1.6,y+h*.13),(x+30+c*2-12,y+h*.27)],fill='#59635d')
        lines(d,x+30+c*2,y,x+w-30,h-30,13,'#77736a',4,r); lines(d,x+30,y+h*.3,x+30+c-12,h-30,13,'#77736a',4,r); lines(d,x+30+c,y+h*.3,x+30+c*2-12,h-30,13,'#77736a',4,r)
    if wide: page(0,700,1000,False); page(700,700,1000,True); d.line((700,0,700,1000),fill='#c4bca6',width=5)
    else:
        d.text((W/2,105),day,font=F('ui',170),fill='#141414',anchor='mm'); d.line((24,205,W-24,205),fill=ink,width=6); d.rectangle((30,228,W-30,262),fill=ink); d.rectangle((30,282,330,440),fill='#8d958f'); lines(d,355,285,W-30,445,18,'#77736a',6,r)
    im.save(p); return p
def screen(kind,t,W=600,H=320):
    p=OUT+f'{kind}.png'; im=Image.new('RGB',(W,H),'#0c0f0e'); d=ImageDraw.Draw(im)
    if kind=='phone':
        for y in range(H): d.line((0,y,W,y),fill=(int(24+y*.10),int(70+y*.09),int(66+y*.06)))
        d.polygon([(0,H),(0,H*.7),(W*.3,H*.5),(W*.55,H*.72),(W*.8,H*.45),(W,H*.62),(W,H)],fill='#123d35'); d.text((W/2,H*.27),t,font=F('ui',int(W*.34)),fill='#ffffff',anchor='mm')
    im.save(p); return p

def rot_text(d,im,xy,s,f,c,a=0,sw=0): 
    b=Image.new('RGBA',(int(f.getlength(s))+80,int(f.size*2.4)),(0,0,0,0)); ImageDraw.Draw(b).text((40,f.size*.6),s,font=f,fill=c,stroke_width=sw,stroke_fill=c); b=b.rotate(a,expand=True,resample=Image.BICUBIC); im.paste(b,(int(xy[0]-40),int(xy[1]-f.size*.6)),b)
NOTES=[["Monday, reading room","","Chapter 4: how people","remember a face. We do","not store a photograph,","we keep a few features","and rebuild the rest."],["","Questions","1. What did I see?","2. What did I add","   afterwards?","3. Who was there?","   What do they say?"]]
def notebook():
    """An open notebook. The ink is pulled a little to the right, the way a hand that follows the pen would pull it."""
    import numpy as np
    p=OUT+'notebook.png'; W,H=2100,1485; r=random.Random(6); pg=Image.new('RGB',(W,H),'#f3ecda'); d=ImageDraw.Draw(pg)
    for y in range(150,H-40,86): d.line((40,y,W-40,y),fill='#b9cbd2',width=4)
    ink=Image.new('L',(W,H),0); f=F('nothingyoucoulddo',74)
    for k,x0 in enumerate((110,1130)):
        for i,s in enumerate(NOTES[k]):
            b=Image.new('L',(W,H),0); ImageDraw.Draw(b).text((x0+r.randint(-8,10),150+(i+1)*172-158),s,font=f,fill=255); b=b.rotate(r.uniform(-.35,.55),center=(x0,150+i*172),resample=Image.BICUBIC); ink=Image.fromarray(np.maximum(np.array(ink),np.array(b)))
    ink=ink.filter(ImageFilter.MaxFilter(5)); a=np.array(ink).astype(float)/255; sm=np.zeros_like(a); acc=np.zeros(H)
    for x in range(W): acc=np.maximum(acc*.983,a[:,x]); sm[:,x]=acc
    sm=np.array(Image.fromarray((sm*255).astype('uint8')).filter(ImageFilter.GaussianBlur(5))).astype(float)/255
    rng=np.random.RandomState(3); m=np.array(Image.fromarray((rng.rand(9,7)*255).astype('uint8')).resize((W,H),Image.BICUBIC)).astype(float)/255; m=np.clip((m-.30)*1.9,0,1); m[:, W//2-20:W//2+20]=0
    st=np.array(Image.fromarray((rng.rand(H//5,3)*255).astype('uint8')).resize((W,H),Image.BICUBIC)).astype(float)/255
    al=np.clip(a*.93+sm*m*(.36+.34*st),0,1)[...,None]; c=np.array(pg).astype(float); o=c*(1-al)+np.array([28,44,92])*al
    sh=np.ones(W); 
    for x in range(W): q=abs(x-W/2)/90; sh[x]=1-.28*max(0,1-q)**2
    Image.fromarray((o*sh[None,:,None]).astype('uint8')).save(p); return p

def note():
    p=OUT+'note.png'; W,H=1410,990; r=random.Random(2); im=Image.new('RGB',(W,H),'#f7f1de'); d=ImageDraw.Draw(im)
    for y in range(170,H-60,128): d.line((0,y,W,y),fill='#c4d3da',width=4)
    d.line((120,0,120,H),fill='#dfa8a0',width=4); f=F('homemadeapple',78)
    for i,s in enumerate(["Meet me at the theater","on 11/13.","Bring the gray folder."]): rot_text(d,im,(165+r.randint(-6,10),205+i*256),s,f,(16,24,54,255),r.uniform(-.7,1.1),2)
    im.save(p); return p
def label(s):
    p=OUT+'label.png'; im=Image.new('RGB',(480,205),'#f7f1de'); ImageDraw.Draw(im).text((240,100),s,font=F('ui',66),fill='#1d2725',anchor='mm'); im.save(p); return p
def cctv(src,cap,t):
    p=OUT+f'cctv{t[3:]}.png'; im=Image.open(src).convert('RGB').resize((1000,700),Image.LANCZOS); d=ImageDraw.Draw(im,'RGBA'); d.rectangle((0,0,1000,104),fill=(8,14,13,190)); d.text((30,52),cap,font=F('ui',50),fill='#eaf3ee',anchor='lm'); d.text((970,52),t,font=F('ui',84),fill='#ffd36b',anchor='rm'); im.save(p); return p
def city_map():
    """An invented piece of Prague-like map: north is up, the terrace is south of the tower."""
    p=OUT+'map.png'; W=1500; r=random.Random(8); im=Image.new('RGB',(W,W),'#e9e2cd'); d=ImageDraw.Draw(im); import math
    for i in range(-2,14):
        for j in range(-2,14):
            x,y=i*128+j*14,j*128-i*12
            if r.random()<.9: a,b=r.randint(88,112),r.randint(86,110); q=[(x,y),(x+a,y-8),(x+a+10,y+b),(x+8,y+b+8)]; d.polygon(q,fill=r.choice(['#d9ceb2','#d3c7a9','#ded4bb']))
    d.polygon([(1010,330),(1290,300),(1330,560),(1050,600)],fill='#b9cf9f'); riv=[(150+90*math.sin(y/260),y) for y in range(-60,W+100,60)]; d.line(riv,fill='#93bccb',width=210,joint='curve')
    for y in(420,930): d.line((-20,y+30,420,y-20),fill='#f7f2e4',width=34)
    for a in([(330,-20),(420,560),(400,1520)],[(760,-20),(740,700),(820,1520)],[(330,650),(900,600),(1520,680)],[(330,1130),(860,1080),(1520,1160)],[(1140,-20),(1180,700),(1130,1520)]): d.line(a,fill='#fbf7ea',width=40,joint='curve')
    tx,ty,cx,cy=700,1165,770,395
    for y in range(ty-70,cy+90,-46): x=tx+(cx-tx)*(ty-y)/(ty-cy); d.line((x,y,x+2.4,y-24),fill='#b9402f',width=12)
    d.ellipse((tx-46,ty-46,tx+46,ty+46),fill='#b9402f'); d.ellipse((tx-17,ty-17,tx+17,ty+17),fill='#fbf7ea'); d.polygon([(cx-34,cy+56),(cx+34,cy+56),(cx+34,cy-16),(cx,cy-92),(cx-34,cy-16)],fill='#1f5b48'); d.rectangle((cx-9,cy+16,cx+9,cy+56),fill='#e9e2cd')
    f=F('ui',86); 
    for s,x,y in(('Terrace',tx+80,ty),('Tower',cx+64,cy-8)): w=f.getlength(s); d.rounded_rectangle((x-14,y-54,x+w+14,y+54),20,fill='#fbf7ea'); d.text((x,y),s,font=f,fill='#1d2a25',anchor='lm')
    d.ellipse((1240,60,1450,270),fill='#fbf7ea',outline='#1d2a25',width=8); d.polygon([(1345,84),(1385,190),(1345,166),(1305,190)],fill='#b9402f'); d.text((1345,222),'N',font=F('ui',70),fill='#1d2a25',anchor='mm'); d.rectangle((0,0,W-1,W-1),outline='#fbf7ea',width=26); im.save(p); return p

def log():
    p=OUT+'log.png'; W,H=1500,1000; im=Image.new('RGB',(W,H),'#10231d'); d=ImageDraw.Draw(im); d.rectangle((0,0,W,150),fill='#1f5b48'); d.text((60,76),'DOOR LOG',font=F('ui',82),fill='#f4f0e2',anchor='lm')
    for i,(a,b,c) in enumerate((('FRI','18:02','CLOSED'),('MON','7:55','OPENED'))):
        y=330+i*400; d.rounded_rectangle((40,y-140,W-40,y+140),26,fill='#1a372e'); d.text((90,y),a,font=F('ui',130),fill='#a9c6b8',anchor='lm'); d.text((760,y),b,font=F('ui',165),fill='#ffd36b',anchor='rm'); d.text((W-90,y),c,font=F('ui',122),fill='#f4f0e2',anchor='rm')
    im.save(p); return p
def plain(s):
    p=OUT+'plain.png'; im=Image.new('RGB',(640,160),'#16262a'); ImageDraw.Draw(im).text((320,78),s,font=F('ui',110),fill='#d9f2c4',anchor='mm'); im.save(p); return p
_fp=None
def fingerprint(n=520):
    """Ridge pattern of a loop: noise is filtered again and again along a flow with one core and one delta (Sherlock and Monro's model)."""
    global _fp
    if _fp is not None: return _fp
    import numpy as np
    y,x=np.mgrid[0:n,0:n].astype(float); core=(n*.47,n*.40); delta=(n*.86,n*.88)
    th=.5*(np.arctan2(-(y-core[1]),x-core[0])-np.arctan2(-(y-delta[1]),x-delta[0]))
    lam=n/34; K=16; fx=np.fft.fftfreq(n)[None,:]; fy=np.fft.fftfreq(n)[:,None]; f0=1/lam; s=.17*f0*1.5; rng=np.random.RandomState(5); a=rng.randn(n,n); ker=[]
    for k in range(K):
        t=np.pi*k/K; nx,ny=np.sin(t),np.cos(t); ker.append(sum(np.exp(-(((fx-q*f0*nx)**2+(fy-q*f0*ny)**2)/(2*s*s))) for q in(-1,1)))
    ix=np.round((th%np.pi)/np.pi*K).astype(int)%K
    for _ in range(14):
        F_=np.fft.fft2(a); o=np.zeros_like(a)
        for k in range(K): g=np.real(np.fft.ifft2(F_*ker[k])); o[ix==k]=g[ix==k]
        a=np.tanh(o/o.std()*1.6)
    _fp=a; return a
def _print(size,partial):
    import numpy as np
    a=fingerprint(); n=a.shape[0]; y,x=np.mgrid[0:n,0:n]/n; m=np.clip((1-(((x-.5)/.40)**2+((y-.5)/.49)**2))*7,0,1); rng=np.random.RandomState(9)
    b=np.array(Image.fromarray((rng.rand(7,7)*255).astype('uint8')).resize((n,n),Image.BICUBIC))/255.
    if partial: m=m*np.clip((.62-(x*.75+y*.35-.12)+(b-.5)*.5)*6,0,1) # the lower right part is missing
    m=m*np.clip(.62+b*.6,0,1); ink=np.clip(a*2.2+.25,0,1)*m; return Image.fromarray((ink*255).astype('uint8')).resize((size,size),Image.LANCZOS)
def print_card():
    p=OUT+'card.png'; W,H=1960,1310; im=Image.new('RGB',(W,H),'#f3eddc'); d=ImageDraw.Draw(im); d.rectangle((40,40,W-40,H-40),outline='#8b9a92',width=6); d.rectangle((40,40,W-40,190),fill='#1f5b48'); d.text((90,116),'TRACE',font=F('ui',96),fill='#f4f0e2',anchor='lm'); r=random.Random(1)
    for i in range(6): d.line((110,330+i*120,560,330+i*120),fill='#b5b9ab',width=5)
    k=_print(360,True); im.paste(Image.new('RGB',(360,360),'#1d2a33'),(1311-180,500-180),k); im.save(p); return p
def print_big():
    p=OUT+'big.png'; k=_print(1500,True); im=Image.new('RGB',(1200,1200),'#f8f3e4'); im.paste(Image.new('RGB',(1500,1500),'#1b2832'),(-60,-150),k); im.save(p); return p

def stamp(k): # a postage stamp with its perforated edge, eight designs
    p=OUT+f'stamp{k}.png'; W,H=300,360; c=['#b8473a','#2f6f9a','#3f7d52','#c98a2b','#6d4a86','#1f5b48','#a4553f','#38618c'][k%8]; im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im); d.rectangle((8,8,W-9,H-9),fill='#f6f0de')
    for i in range(11): x=15+i*27; [d.ellipse((x-8,y-8,x+8,y+8),fill=(0,0,0,0)) for y in(8,H-9)]
    for i in range(13): y=18+i*27; [d.ellipse((x-8,y-8,x+8,y+8),fill=(0,0,0,0)) for x in(8,W-9)]
    d.rectangle((38,38,W-39,H-39),fill=c); w='#f6f0de'; q=k%4
    if q==0: d.ellipse((95,105,205,215),fill=w); d.polygon([(38,250),(120,170),(180,225),(215,190),(261,240),(261,321),(38,321)],fill='#00000055' if 0 else '#7c2d24' if k%8==0 else '#402a52')
    if q==1: d.polygon([(150,80),(150,215),(75,215)],fill=w); d.polygon([(160,110),(160,215),(225,215)],fill='#dfe9ef'); d.polygon([(65,230),(235,230),(205,265),(95,265)],fill=w)
    if q==2: d.polygon([(150,75),(215,175),(180,175),(225,245),(75,245),(120,175),(85,175)],fill=w); d.rectangle((138,245,162,275),fill=w)
    if q==3: d.ellipse((90,120,170,200),fill=w); d.polygon([(130,170),(240,120),(180,215)],fill=w); d.polygon([(95,150),(62,160),(95,172)],fill='#f0b04a'); d.ellipse((112,142,122,152),fill=c)
    d.text((W-56,H-50),str((k*7)%9+1),font=F('ui',64),fill=w,anchor='rs'); im.save(p); return p
