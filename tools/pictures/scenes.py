"""The twenty scenes. Each function builds one picture and may return an exposure. A picture shows what the case text says and never the answer."""
from kit import *
import textures as X
from houses import cityhouse, Batch, plaster, rows
from mathutils import noise as mnoise
from people import frame3
SKIN='#d9a27e'; WOOD='#8a6243'; DARKW='#5b3f2c'; CREAM='#e9e0cb'; EM='#1f5b48'; DEEP='#17352d'; AMB='#e0a23c'; RED='#b9402f'; GREY='#8d9995'; ASPH='#4b5557'
def segs(s,x,y,z,h,m,off,rot=90,rz=0): # seven-segment digits like a real alarm clock; slanted slightly
    on={'0':'abcdef','1':'bc','2':'abged','3':'abgcd','4':'fgbc','5':'afgcd','6':'afgedc','7':'abc','8':'abcdefg','9':'abcdfg'}; t=h*.12; w=h*.5; objs=[]
    def bar(cx,cz,l,vert,mm):
        a=l/2-t*.12; q=[(-a,0),(-a+t/2,t/2),(a-t/2,t/2),(a,0),(a-t/2,-t/2),(-a+t/2,-t/2)]
        if vert: q=[(-b,a_) for a_,b in q]
        objs.append(raw([(cx+u+(cz+v)*.09,0,cz+v) for u,v in q],[tuple(range(6))],mm))
    cx=0
    for ch in s:
        if ch==':':
            for zz in(h*.3,h*.7): objs.append(raw([(cx+zz*.09-t/2,0,zz-t/2),(cx+zz*.09+t/2,0,zz-t/2),(cx+zz*.09+t/2,0,zz+t/2),(cx+zz*.09-t/2,0,zz+t/2)],[(0,1,2,3)],m))
            cx+=h*.24; continue
        c0=cx+w/2
        for k,(dx,z0,vv) in {'a':(0,h,0),'b':(w/2,h*.75,1),'c':(w/2,h*.25,1),'d':(0,0,0),'e':(-w/2,h*.25,1),'f':(-w/2,h*.75,1),'g':(0,h/2,0)}.items(): bar(c0+dx,z0,h/2 if vv else w,vv,m if k in on.get(ch,'') else off)
        cx+=w+h*.24
    g=group(objs,(x,y,z),rz); 
    for o in objs: o.location.x-=(cx-h*.24)/2
    return g
def bricks(x0,x1,z0,z1,y,holes=(),c=('#a5705c','#99634f','#b07d69','#8f5d4b'),bw=.3,bh=.1,thick=.06,seed=2):
    r=random.Random(seed); vs=[[] for _ in c]; fs=[[] for _ in c]; z=z0; row=0
    def add(a,b,z,zz):
        k=r.randrange(len(c)); d=y-thick*r.uniform(.6,1); n=len(vs[k]); g=.006
        vs[k]+=[(a+g,y,z+g),(b-g,y,z+g),(b-g,y,zz-g),(a+g,y,zz-g),(a+g,d,z+g),(b-g,d,z+g),(b-g,d,zz-g),(a+g,d,zz-g)]; fs[k]+=[tuple(n+i for i in q) for q in((4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7))]
    while z<z1-.01:
        x=x0-(bw/2 if row%2 else 0); zz=min(z+bh,z1)
        while x<x1:
            a,b=max(x,x0),min(x+bw,x1); cut=[(a,b)]
            for hx0,hx1,hz0,hz1 in holes:
                if z<hz1-.01 and zz>hz0+.01: cut=[q for p,e in cut for q in((p,min(e,hx0)),(max(p,hx1),e)) if q[1]-q[0]>.02]
            for p,e in cut: add(p,e,z,zz)
            x+=bw
        z=zz; row+=1
    for v,f,k in zip(vs,fs,c): 
        if v: raw(v,f,k)
def wall(x0,x1,z0,z1,y,d,m,holes=()): # wall in the xz plane with rectangular holes, thickness d towards +y
    xs=sorted({x0,x1,*[h[i] for h in holes for i in(0,1)]}); zs=sorted({z0,z1,*[h[i] for h in holes for i in(2,3)]})
    for a,b in zip(xs,xs[1:]):
        for c,e in zip(zs,zs[1:]):
            mx,mz=(a+b)/2,(c+e)/2
            if not any(h[0]<mx<h[1] and h[2]<mz<h[3] for h in holes): box(mx,y+d/2,c,b-a,d,e-c,m)
def shelf(x,y,w,h,zs,mid=False,c='#b98d5f',back='#a87e52',d=.32): # open shelf; zs: the height of each board
    [box(x+s*(w/2-.02),y,0,.04,d,h-.04,c,.005) for s in(-1,1)]; box(x,y,h-.04,w,d+.02,.04,c,.005); box(x,y+d/2-.01,0,w-.08,.02,h-.04,back); [box(x,y-.01,z-.03,w-.08,d-.02,.03,c) for z in zs]
    if mid: box(x,y-.012,0,.03,d-.03,h-.045,c)
def frame(x0,x1,z0,z1,y,m,t=.07,d=.1):
    w=x1-x0
    for a in((x0+t/2,z0,t,z1-z0),(x1-t/2,z0,t,z1-z0),((x0+x1)/2,z0,w-2*t,t),((x0+x1)/2,z1-t,w-2*t,t)): box(a[0],y,a[1],a[2],d,a[3],m,.008)
def rear(o,kind,lamp='#b3241c'):
    """What the bought cars leave out at the back, as on real ones: door or boot seams, bumper, number-plate handle, high brake light; on a van also windows and tall narrow lamps. The car faces +y."""
    from mathutils.bvhtree import BVHTree
    if kind=='Van': # its wide lamps go, the tall ones below replace them
        for c in o.children_recursive:
            if c.type!='MESH': continue
            b=bmesh.new(); b.from_mesh(c.data); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5); L=[f for f in b.faces if 'rear lights' in c.data.materials[f.material_index].name]; E=[e for e in {e for f in L for e in f.edges} if any(g not in L for g in e.link_faces)]
            old=set(b.faces)-set(L); bmesh.ops.delete(b,geom=L,context='FACES_KEEP_BOUNDARY'); E=[e for e in E if e.is_valid]; k=next((e.link_faces[0].material_index for e in E if e.link_faces),0); bmesh.ops.holes_fill(b,edges=E,sides=0)
            for f in b.faces:
                if f not in old: f.material_index=k
            b.to_mesh(c.data); b.free()
    bpy.context.view_layer.update(); V=[]; F=[]
    for c in o.children_recursive:
        if c.type=='MESH' and 'wheel' not in c.name: n=len(V); V+=[c.matrix_world@v.co for v in c.data.vertices]; F+=[tuple(i+n for i in p.vertices) for p in c.data.polygons]
    B=BVHTree.FromPolygons(V,F); cx=(min(v.x for v in V)+max(v.x for v in V))/2; y0=min(v.y for v in V)-1
    def on(x,z,d): h=B.ray_cast(Vector((cx+x,y0,z)),Vector((0,1,0))); return (cx+x,h[0].y-d,z) if h[0] else None
    def patch(x0,x1,z0,z1,m,d=.006,n=5):
        g=[[on(x0+(x1-x0)*i/n,z0+(z1-z0)*j/n,d) for i in range(n+1)] for j in range(n+1)]
        for j in range(n):
            for i in range(n):
                q=[g[j][i],g[j][i+1],g[j+1][i+1],g[j+1][i]]
                if all(q) and max(p[1] for p in q)-min(p[1] for p in q)<.25: raw(q,[(0,1,2,3)],m)
    dark,win=mat('#1c2224',.6),mat('#2a363c',.12,spec=.8) if isinstance(lamp,str) else mat('#141b20',.6,spec=.15); red=mat(lamp[0],emit=lamp[1]) if isinstance(lamp,tuple) else mat(lamp,.25,spec=.7)
    if kind=='Van':
        patch(-.86,.86,.40,.52,dark,.012,8); patch(-.007,.007,.56,2.12,dark); [patch(s*.775-.006,s*.775+.006,.56,2.12,dark) for s in(-1,1)]; patch(-.77,.77,.555,.567,dark)
        for s in(-1,1): patch(*sorted((s*.09,s*.68)),1.42,1.98,win,.007); patch(*sorted((s*.795,s*.885)),.86,1.34,red,.012); patch(*sorted((s*.03,s*.075)),.98,1.16,dark,.012)
        patch(-.17,.17,2.16,2.19,red,.010)
    else:
        w,z0,z1={'Hatchback':(.60,.55,.96),'Sedan':(.66,.56,1.05),'SUV':(.70,.58,1.26)}[kind]
        [patch(s*w-.006,s*w+.006,z0,z1,dark) for s in(-1,1)]; patch(-w,w,z0,z0+.012,dark); patch(-.80,.80,.335,.40,dark,.010,8); patch(-.10,.10,z1-.16,z1-.135,dark,.010); return
def dry_rectangle():
    world('#c3d2d4',.75,'#8fa9b4'); sun(38,215,2.3,'#ffe6c0',4)
    wet=[mat(c,.16,spec=.6) for c in('#2b3438','#2f393d','#283135')]; ground(-14,14,-8,11,1.3,wet,jit=.28)
    r=random.Random(5); pts=[]
    for (x0,y0,x1,y1) in((-.95,-2.25,.95,-2.25),(.95,-2.25,.95,2.25),(.95,2.25,-.95,2.25),(-.95,2.25,-.95,-2.25)):
        for i in range(6): t=i/6; pts.append((x0+(x1-x0)*t+r.uniform(-.05,.05),y0+(y1-y0)*t+r.uniform(-.05,.05)))
    poly(pts,.004,mat('#a9aca4',1,spec=.05),(0,0,.002))
    for x in(-6.75,-4.05,-1.35,1.35,4.05,6.75): box(x,0,.001,.11,5.2,.006,mat('#dfe4dd',.4))
    box(0,3.05,0,28,.22,.14,'#9aa39f',.02); 
    for i in range(3): hedge(-9+i*9,4.1,.05,8.6,1.1,1.0,i+1)
    rear(model('veh','Hatchback',-2.7,.1,0,180,l=4.1,col={'body dark yellow':'#c98a2b'}),'Hatchback'); rear(model('veh','Sedan',2.75,.15,0,180,l=4.6,col={'body grey':'#7f97a3'}),'Sedan'); rear(model('veh','SUV',-5.45,.15,0,180,l=4.6,col={'body dark purple':'#7d2f2b'}),'SUV'); rear(model('veh','Van',5.5,.1,0,180,l=5.0,col={'body dark blue':'#e4e5de','rear lights':'#e4e5de'}),'Van')
    for x,y,h,s in((-10,8,3.6,1),(-6.2,9,4.2,2),(-1.6,8.6,3.4,3),(3.4,9.2,4.4,4),(8,8.2,3.8,5),(11.5,9,4,6),(0,16,4.6,7),(-8,17,5,8),(7,18,5,9)): tree(x,y,0,h,s)
    for x,y,a in((-3.4,-3.9,1.1),(2.9,-4.3,1.5),(.2,-4.9,.8),(5.6,-3.7,.9)): poly([(a*math.cos(i*math.pi/5)*(1+.2*math.sin(i*2.3)),a*.45*math.sin(i*math.pi/5)*(1+.2*math.cos(i*3.1))) for i in range(10)],.003,mat('#9db4bc',.03,spec=1),(x,y,.003))
    ground(-22,22,3.2,30,1.6,['#7ba65e','#6f9a55','#86ae68'],lambda x,y:.03,seed=2); cam((1.9,-11.4,6.0),(0,.95,.35),40)
# How a right hand holds a phone: it lies across the fingers, they come round the far edge, the thumb is on the near one.
# Found by moving the phone and the joints until skin and glass touch without going into each other (less than 1 mm).
GRIP=dict(at=(.1245,-.0325,-.0302),axes=((-.996,.02,-.091),(.09,-.009,-.996),(-.021,-1,.008)),curl={2:(5,21,20),3:(8,44,20),4:(14,10,20),5:(28,40,8)},thumb=(-12,50,59))
def phone(q):
    w,a,b,c=[Vector(q[k+'.R']) for k in('wrist','finger3-1','finger2-1','finger5-1')]; H=frame3(a-w,(c-w).cross(b-w))
    with grab() as G: box(0,0,-.0045,.071,.148,.0085,mat('#15191b',.3),.003); box(0,0,.0041,.065,.141,.0006,mat('#0c0f10',.08,spec=.9)); box(0,0,.0047,.060,.134,.0002,mat('#5fae95',.3,emit=.55)); box(0,.030,.0049,.034,.012,.0002,mat('#eef7f2',.3,emit=.9))
    g=group(G.objs); g.matrix_world=Matrix.Translation(w+H@Vector(GRIP['at']))@(H@Matrix(GRIP['axes'])).to_4x4(); return g
def pale_band():
    world('#dbe9ea',.9); sun(35,60,3.0,'#ffe9c4',2)
    # window side of a compartment: he sits in the direction of travel, the window is beside him
    wall(-1.9,1.9,0,2.3,1.0,.12,'#d5d3c8',[(-.62,.92,.95,1.80)]); frame(-.66,.96,.91,1.84,.97,mat('#59676a',.5),.06,.1); pane(.15,1.03,.95,1.54,.85); box(.15,.955,.87,1.7,.10,.045,'#59676a',.012)
    box(0,.985,.30,3.8,.03,.02,'#8f9795'); box(1.31,-.2,0,.06,2.4,2.3,'#c4c8bd'); box(1.27,-.2,.0,.03,2.4,.95,'#9fb0a6')
    # seat: cushion, back, side wings of the headrest, armrest
    sc=mat('#2f6d5a',.95); sd=mat('#285d4d',.95)
    box(.70,.62,.36,.56,.52,.14,sc,.045); box(1.05,.62,.42,.16,.52,.78,sc,.05,(0,9,0)); box(1.135,.62,1.12,.13,.46,.26,sd,.05,(0,9,0)); [box(1.05,.62+s*.235,1.13,.20,.055,.24,sd,.02,(0,9,0)) for s in(-1,1)]; box(1.115,.62,1.17,.012,.34,.17,CREAM,0,(0,9,0)).location.x-=.085
    box(.72,.33,.62,.46,.055,.045,'#3a4548',.015); box(.92,.33,.36,.06,.05,.27,'#3a4548',.01); box(.70,.62,.05,.5,.46,.31,'#59676a')
    ground(-1.9,1.9,-1.5,1.0,.6,['#5d6664','#59615f'],jit=0)
    gr=['#7fa65a','#8fb362','#729a52','#a3b765']; ground(-30,30,3,60,2.2,gr,lambda x,y:-.6+1.2*math.sin(x*.16+y*.1),seed=8)
    for i,(x,y,h) in enumerate(((5.2,17,3.6),(8.2,22,4.4),(2.0,19,3.4),(11.5,26,4.6),(4.2,29,4.4),(14.5,29,5),(-3,26,4))): (tree if i%2 else pine)(x,y,-.2,h,i+3)
    for i in range(7): ico(-36+i*12,70,-2,9+3*(i%3),['#6d96a0','#7ea5ab','#638c97'][i%3],(1.3,.5,1),1,.12,i)
    P={**SEAT,'lowerleg01.L':('aim',(-.1,-.30,-1)),'lowerleg01.R':('aim',(.05,-.18,-1)),'spine03':('rot',(-3,0,0)),'head':('rot',(5,0,-30)),'neck02':('rot',(2,0,-16))}
    # left hand on the thigh, phone in the right hand, resting on the other one
    _,q=person('male',pose=P,reach={'L':((.545,.475,.695),(.35,-.55,-1)),'R':((.60,.77,.775),(.5,.7,-1))},hands={'L':((-1,.10,-.10),(.02,-.16,1)),'R':((-.63,-.74,-.20),(-.22,.40,-.89))},curl={'L':.75,'R':GRIP['curl']},thumb={'L':(4,8,10),'R':GRIP['thumb']},at=(.86,.62,0),turn=-90,sit=.545,skin='#a06b48',band='#c9a07c',clothes='male_casualsuit04',palette=('#3a4650','#d9d3c4'),hair='short02',haircol='#33241b')
    phone(q)
    area((-.7,-1.1,2.2),(.4,.5,.7),1.2,30); cam((-.40,-.52,1.33),(.555,.60,.94),31)
def curtain(x0,x1,z0,z1,y,c,n=9,d=.05):
    vs=[];fs=[]
    for i in range(n+1): x=x0+(x1-x0)*i/n; q=y+(d if i%2 else -d)*.8; vs+=[(x,q,z0),(x+(random.random()-.5)*.01,y+(q-y)*.6,z1)]
    raw(vs,[(2*i,2*i+2,2*i+3,2*i+1) for i in range(n)],c)
def flashing_clock():
    world('#cfe0e2',.55); sun(24,58,4.6,'#ffd9a0',2)
    wall(-2.2,2.2,0,2.7,.9,.15,'#cfd6c4',[(-.25,.95,1.15,2.25)]); frame(-.31,1.01,1.09,2.31,.9,'#f1ead9',.07,.12); box(.35,.93,1.15,.05,.05,1.1,'#f1ead9'); box(.35,.93,1.68,1.2,.046,.05,'#f1ead9'); box(.35,.82,1.04,1.5,.2,.05,'#f1ead9',.01)
    wall(-2.2,2.2,0,.12,.86,.05,'#f1ead9'); ground(-2.2,2.2,-2,.9,.5,['#8a6243','#7e5839','#946a49'],jit=0)
    curtain(-.62,-.12,.86,2.42,.80,'#3f8a72'); curtain(.86,1.42,.86,2.42,.80,'#3f8a72'); tube([(-.8,.80,2.44),(1.6,.80,2.44)],.014,'#c9a052')
    t=mat('#9b6d47',.6); box(0,.42,.08,.62,.46,.5,t,.015); box(0,.42,.58,.70,.53,.035,mat('#ab7b52',.55),.01)
    for z in(.12,.35): box(0,.185,z,.54,.012,.20,mat('#8a5f3d',.6),.006); ico(0,.165,z+.10,.018,'#d8b160')
    for sx in(-1,1):
        for y in(.24,.6): box(sx*.26,y,0,.05,.05,.09,t)
    # digital alarm clock: a wedge-shaped case with a dark window
    k=mat('#22292b',.4); raw([(-.13,-.05,0),(.13,-.05,0),(.13,.06,0),(-.13,.06,0),(-.125,-.03,.105),(.125,-.03,.105),(.12,.05,.105),(-.12,.05,.105)],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],k,(-.1,.36,.615),(0,0,6))
    with grab() as G: box(0,0,-.036,.215,.006,.072,mat('#0b0d0d',.15,spec=.8)); segs('2:40',0,-.0045,-.026,.052,mat('#ff4a32',emit=5),mat('#26100d',.5))
    group(G.objs,(-.103,.3135,.6675),6,1,-10.8); box(-.1,.375,.72,.09,.03,.008,'#3a4446',.003,(0,0,6))
    with grab() as G: box(0,0,0,.078,.009,.155,mat('#14191a',.3),.004); picture(X.screen('phone','9:10',300,620),.071,.147,(0,-.0051,.0775),(90,0,0),1.1)
    group(G.objs,(.155,.30,.617),-9,1,-16); box(.157,.335,.615,.06,.05,.05,'#c9a052',.006,(0,0,-9))
    # the clock runs on mains power: its cable goes over the edge of the table to the socket in the wall
    w='#f4f1e6'; box(-.47,.892,.735,.085,.014,.085,w,.004); cyl(-.47,.882,.7575,.030,.012,mat('#e4e0d2',.5),16,rot=(90,0,0)); cyl(-.47,.862,.7575,.0225,.040,mat('#1b2022',.5),12,.018,rot=(90,0,0))
    tube([(-.13,.420,.635),(-.16,.47,.622),(-.22,.56,.620),(-.29,.63,.621),(-.335,.665,.618),(-.365,.69,.585),(-.40,.72,.555),(-.435,.75,.565),(-.458,.78,.610),(-.468,.805,.680),(-.470,.822,.735),(-.470,.845,.777)],.0042,mat('#1b2022',.6),8)
    with grab() as G: lathe([(.055,0),(.05,.02),(.018,.035),(.045,.09),(.05,.14),(.015,.2),(.012,.25)],'#3f7d6c',n=9); lathe([(.12,.23),(.07,.38)],mat('#f2dfb5',.9,emit=.25),n=9)
    group(G.objs,(.27,.52,.615),0,.8)
    model('house','Bed_Single',-1.15,-.35,0,0,h=1.0,col={'DarkRed':'#255a4b','Red':'#2f6f5c','White':'#efe9db','Grey':'#dcd6c6','Wood':'#8a5f3d'})
    area((-.6,-1.9,1.7),(0,.4,.7),1.0,14,'#dff0ee'); ground(-30,30,3,60,3.5,['#7fa65a','#8fb362','#729a52'],lambda x,y:-.8+1.0*math.sin(x*.16+y*.1),seed=8); [pine(x,y,-.6,h,i) for i,(x,y,h) in enumerate(((-1.4,9,4),(.4,12,5),(2.6,10,4.4),(4.6,14,5)))]; cam((-.26,-.86,1.13),(.08,.45,.845),33); return .45
def pieces(hole,centre,r): # the glass that is missing: cut the hole itself into splinters, so there is never more of it on the ground than in the hole
    n=len(hole); cut=sorted(r.sample(range(n),12)); C=Vector(centre); H=[Vector(q) for q in hole]; out=[]
    for a,b in zip(cut,cut[1:]+[cut[0]+n]):
        arc=[H[k%n] for k in range(a,b+1)]; f=[0,r.uniform(.30,.42),r.uniform(.62,.76),1]
        for u,v in zip(f,f[1:]): q=[C+(p-C)*v for p in arc]+([C+(p-C)*u for p in(arc[-1],arc[0])] if u else [C]); out.append(q)
    area=lambda q:abs(sum(a.x*b.y-a.y*b.x for a,b in zip(q,q[1:]+q[:1])))/2
    for _ in range(26): # the biggest ones break again when they land
        out.sort(key=area); q=out.pop(); k=len(q); L=[(q[t]-q[(t+1)%k]).length for t in range(k)]; t=L.index(max(L)); w=r.uniform(.35,.65); m=q[t]*(1-w)+q[(t+1)%k]*w; o=(t+1+k//2)%k; o=o if o not in(t,(t+1)%k) else (t+2)%k; ring=[q[(t+1+z)%k] for z in range(k)]; e=ring.index(q[o]); out+=[[m]+ring[:e+1],[m]+ring[e:]]
    return out,area
def broken_window():
    world('#cfe0e4',.7,'#7fa8bb'); sun(42,205,3.4,'#ffe6bd',2)
    W=(-.75,.75,.95,2.15); bricks(-4,4,.12,3.3,0,[W,(1.78,2.66,.12,2.2)]); wall(-4,4,0,3.3,0,.22,'#cdbfa8',[W,(1.78,2.66,0,2.2)]); box(0,-.04,0,8,.12,.14,'#8b8f88')
    frame(*W,.03,mat('#f1ead9',.6),.075,.12); box(0,-.09,.88,1.75,.22,.07,'#d9d2c0',.01); box(0,-.02,2.15,1.8,.1,.16,'#d9d2c0',.01)
    g=mat('#a9d8d4',.05,spec=1,alpha=.42); x0,x1,z0,z1=-.675,.675,1.025,2.075; r=random.Random(12)
    # as real panes break: a ragged hole where it was hit, cracks from there to the frame, and most of the glass still in place
    clear=mat('#c4e4e0',.04,spec=.6,alpha=.18); cx,cz=.10,1.46; n=30; A=[2*math.pi*(k+r.uniform(-.3,.3))/n for k in range(n)]; ed=mat('#e6f4f0',.2,spec=1,emit=.12)
    def rim(a): u,v=math.cos(a),math.sin(a); return min(((x1 if u>0 else x0)-cx)/u if abs(u)>1e-6 else 9,((z1 if v>0 else z0)-cz)/v if abs(v)>1e-6 else 9)
    H=[min(rim(a)*.93,(.27+.10*math.sin(a*2+.6)+.07*math.sin(a*3))*(1.22 if k%2 else .80)*r.uniform(.88,1.14)) for k,a in enumerate(A)]; at=lambda a,d,y=.03:(cx+d*math.cos(a),y,cz+d*math.sin(a)); corner=[math.atan2(z-cz,x-cx)%(2*math.pi) for x in(x0,x1) for z in(z0,z1)]
    cut=sorted(r.sample(range(n),11)); gone=cut[r.randrange(11)]
    for q,k in enumerate(cut):
        ks=[(k+m)%n for m in range((cut[(q+1)%11]-k)%n+1)]; a0,a1=A[ks[0]],A[ks[-1]]; a1+=2*math.pi*(a1<a0); cs=sorted(c+2*math.pi*w for c in corner for w in(0,1) if a0<c+2*math.pi*w<a1); y=.03+r.uniform(-.004,.004)
        out=[at(a0+.004,rim(a0+.004),y)]+[at(c,rim(c),y) for c in cs]+[at(a1-.004,rim(a1-.004),y)]; inn=[at(A[m]+(.006 if m==ks[0] else -.006 if m==ks[-1] else 0),H[m],y) for m in ks]
        glass(raw(out+inn[::-1],[tuple(range(len(out)+len(inn)))],clear)); glass(tube([(p[0],p[1]-.002,p[2]) for p in inn],.0028,ed)); glass(tube([(p[0],p[1]-.002,p[2]) for p in(inn[0],at(a0,(H[ks[0]]+rim(a0))/2+0,y),out[0])],.0017,ed))
        if len(ks)>2: m=ks[len(ks)//2]; e=r.uniform(.35,.8); glass(tube([at(A[m],H[m],y-.002),at(A[m]+r.uniform(-.06,.06),H[m]+(rim(A[m])-H[m])*e,y-.002)],.0014,ed))
    # room
    box(0,2.4,0,5,4.4,.02,'#a88c68'); wall(-2.5,2.5,0,3,3.6,.1,'#a9bfae'); box(-2.5,1.9,0,.1,3.6,3,'#5d8172'); box(2.5,1.9,0,.1,3.6,3,'#5d8172'); box(0,1.9,3,5,3.8,.05,'#e5ddcb')
    box(-.1,1.35,.74,1.5,.7,.04,WOOD,.01); [box(-.1+sx*.68,1.35+sy*.28,0,.06,.06,.74,DARKW) for sx in(-1,1) for sy in(-1,1)]
    tube([(.1,1.35,.785),(.2,1.25,.785),(.35,1.3,.785),(.45,1.15,.785),(.5,1.05,.6)],.006,'#15191a'); model('house','Light_Desk',-.6,1.45,.78,30,h=.42); model('house','Bookshelf',1.35,3.3,0,0,h=2.0,col={'White':'#d9cdb2'})
    point((0,1.6,2.5),150,'#ffe2b0',.3); curtain(-.78,-.52,.75,2.3,.34,'#d8c79c',6,.04); curtain(.52,.78,.75,2.3,.34,'#d8c79c',6,.04)
    # door, patio, garden
    model('house','Door_5',2.22,.06,.12,0,h=2.1,col={'Wood':'#22604d','Metal':'#d8b160'}); 
    cs=['#b9b2a1','#aea695','#c3bcab']; rr=random.Random(3)
    for i in range(9):
        for j in range(4): box(-3.6+i*.9,-.55-j*.8,0,.875,.775,.05,cs[rr.randrange(3)],.01)
    ground(-9,9,-9,-3.2,.8,['#6f9a55','#7ba65e','#658f4e'],seed=2); ground(-12,-4.0,-3.2,3,.9,['#6f9a55','#7ba65e','#658f4e'],seed=4); ground(4.0,12,-3.2,3,.9,['#6f9a55','#7ba65e','#658f4e'],seed=5)
    s=mat('#b9e2de',.05,spec=1,alpha=.72); P,area=pieces([(cx+d*math.cos(a),cz+d*math.sin(a)) for a,d in zip(A,H)],(cx,cz),r); P.sort(key=area); inside=P[1:4]; sill=P[4:6]; lie=[]
    print('glass: hole %.3f m2, on the ground %.3f m2 in %d pieces'%(sum(map(area,P)),sum(map(area,P))-sum(map(area,inside+sill)),len(P)-5))
    def lay(q,x,y,z): c=sum(q,Vector((0,0)))/len(q); w=Matrix.Rotation(r.uniform(0,6.28),2); poly([tuple(w@(p-c)) for p in q],.004,s,(x,y,z),(r.uniform(-5,5),r.uniform(-5,5),0))
    for q in inside: lay(q,r.uniform(-.2,.4),r.uniform(.5,.9),.03)
    for q in sill: lay(q,cx+r.uniform(-.3,.3),-.13,.957)
    for q in P[:1]+P[6:]: # pushed out from the room: most of it falls close to the wall, a little flies further
        R=math.sqrt(area(q)); 
        for _ in range(60):
            x=cx+r.gauss(0,.40); y=-.24-min(1.6,r.gammavariate(2.2,.21))
            if all(math.hypot(x-a,y-b)>.62*(R+c) for a,b,c in lie): break
        lie.append((x,y,R)); lay(q,x,y,.056+r.uniform(0,.004))
    model('house','Houseplant_4',-1.75,-.45,.05,0,h=.95,col={'Black':'#a4553f','Plant_Green':'#3f7d52'}); model('house','Chair_1',-2.7,-1.4,.05,-35,h=.95,col={'Wood':'#9b6d47'})
    cam((.75,-4.4,2.55),(.12,-.25,.98),36)
def newspaper(day,x,y,z,rz,s=1):
    with grab() as G: # folded twice, held by a rubber band
        box(0,0,0,.30,.20,.032,'#e6dfcb',.007); picture(X.news(day),.288,.188,(0,0,.0328)); box(.085,0,-.001,.006,.204,.036,RED)
    return group(G.objs,(x,y,z),rz,s)
def newspapers():
    world('#d5e2e0',.7,'#8fb0bb'); sun(40,215,3.0,'#ffe3b5',2)
    D=(-1.29,-.41,.36,2.5); W=(.2,1.7,1.12,2.3); cl=['#dfd6c0','#e6decb','#d8ceb6']
    z=.36; i=0
    while z<3.4: # weatherboards
        zz=min(z+.2,3.4); parts=[(-3.4,3.4)]
        for h in(D,W):
            if z<h[3]-.02 and zz>h[2]+.02: parts=[q for p,e in parts for q in((p,min(e,h[0])),(max(p,h[1]),e)) if q[1]-q[0]>.03]
        for p,e in parts: raw([(p,0,z),(e,0,z),(e,.0,zz),(p,.0,zz),(p,-.045,z),(e,-.045,z),(e,-.012,zz),(p,-.012,zz)],[(4,5,6,7),(0,1,5,4),(2,3,7,6),(3,0,4,7),(1,2,6,5)],cl[i%3])
        z=zz; i+=1
    wall(-3.4,3.4,0,3.4,.0,.2,'#c9bfa8',[D,W]); wall(-3.4,3.4,0,.36,-.06,.06,'#8b8f88')
    frame(-1.39,-.31,.36,2.6,-.03,'#f4eede',.1,.12); model('house','Door_1',-.85,.06,.36,0,h=2.14,col={'White':'#1f5b48','Metal':'#d8b160'})
    frame(.12,1.78,1.04,2.38,-.03,'#f4eede',.09,.12); box(.95,-.09,1.0,1.8,.2,.05,'#f4eede',.01); pane(.95,.03,1.12,1.5,1.18,a=.07)
    box(-.85,-.8,0,2.3,1.7,.18,'#a7a498',.015); box(-.85,-.55,.18,2.0,1.1,.18,'#b5b2a5',.015); box(-.85,-.33,.36,.85,.5,.012,'#6d5a40')
    ground(-7,7,-7,.0,.8,['#7ba65e','#6f9a55','#86ae68'],seed=2); 
    for i in range(5): box(-.85,-1.95-i*.85,.0,1.2,.75,.03,['#b9b2a1','#aea695','#c3bcab'][i%3],.01)
    newspaper('TUE',-1.42,-.70,.36,13,1.45); newspaper('WED',-.85,-.78,.36,-6,1.45); newspaper('THU',-.28,-.68,.36,8,1.45)
    # kitchen
    box(1.1,1.7,0,4.6,3.2,.36,'#b79a72'); wall(-1.2,3.4,.36,3.2,3.2,.1,'#8fb0a0'); box(3.4,1.7,.36,.1,3.2,2.9,'#8fb0a0'); box(-.25,1.7,.36,.08,3.0,2.9,'#8fb0a0'); box(1.1,1.7,3.2,4.6,3.2,.05,'#efe8d8')
    box(1.15,.72,1.08,1.45,.95,.04,'#b07d50',.01); [box(1.15+sx*.65,.72+sy*.4,.36,.07,.07,.72,WOOD) for sx in(-1,1) for sy in(-1,1)]
    picture(X.news('MON',True),1.0,.72,(1.0,.70,1.135),(6,0,4)); cyl(1.66,.40,1.12,.04,.10,'#c7553f',9,.045)
    for i in range(4): box(.2+i*.62,2.95,.36,.6,.5,.86,'#e6decb',.01); box(.2+i*.62,2.93,1.22,.62,.56,.04,'#6b5a48'); box(.2+i*.62,3.05,1.95,.6,.3,.65,'#e6decb',.01)
    point((1.1,1.5,2.9),55,'#ffe0ae')
    for x,s in((-2.6,1),(-3.1,4)): model('house','Houseplant_1',x+.25,-.45,0,s*40,h=.95,col={'Black':'#a4553f','Plant_Green':'#3f7d52'})
    hedge(3.1,-.55,0,2.6,.7,.75,3)
    with grab() as G: lathe([(.05,0),(.07,.03),(.08,.16),(.02,.2)],mat('#ffe2a8',emit=1.2),n=6)
    group(G.objs,(-.1,-.14,2.15)); cam((-.05,-4.0,2.75),(.05,.05,1.05),36)

def name_plate(n,x,y,z,rz=0,w=.24):
    with grab() as G: raw([(-w/2,-.035,0),(w/2,-.035,0),(w/2,.035,0),(-w/2,.035,0),(-w/2,-.004,.075),(w/2,-.004,.075),(w/2,.004,.075),(-w/2,.004,.075)],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],mat('#e9d9ae',.5)); text(n,0,-.0215,.037,.052,'#1d2a25',(67.5,0,0))
    return group(G.objs,(x,y,z),rz)
def three_colleagues():
    world('#d9e2dc',.55); wall(-4,4,0,3,.95,.1,'#7fa090'); ground(-4,4,-2,1,.7,['#9a8468','#927c61'],jit=0); wall(-4,4,0,.14,.92,.05,'#e9e0cb')
    # key board: twelve hooks with numbers, all empty
    box(0,.92,1.78,1.5,.04,.66,'#8a6243',.01); box(0,.895,1.82,1.40,.02,.58,'#c9ab7c'); text('KEYS',0,.88,2.335,.075,'#2c2219')
    for i in range(12):
        x=-.55+i%6*.22; z=2.16-i//6*.22; box(x,.88,z,.10,.008,.055,CREAM,.003); text(str(i+1),x,.873,z+.027,.042,'#2c2219'); tube([(x,.885,z-.012),(x,.84,z-.015),(x,.825,z-.035),(x,.832,z-.055)],.005,mat('#d8b160',.35,.6))
    # office behind them
    shelf(-1.95,.74,1.52,2.0,[.12+lv*.47 for lv in range(4)],True); model('house','Houseplant_1',1.95,.55,0,0,h=1.15,col={'Black':'#c0c7bd','Plant_Green':'#3f7d52'})
    r=random.Random(3)
    for lv in range(4):
        x=-2.64
        while x<-1.27:
            w=r.uniform(.04,.08)
            if abs(x+1.95)<.055: x=-1.89; continue # the upright in the middle
            box(x,.72,.12+lv*.47,w*.92,.22,r.uniform(.26,.34),r.choice(['#2f6f5c','#c98a2b','#8d9995','#a4553f','#e6decb'])); x+=w
    box(0,-.42,0,3.6,.62,.99,'#b98d5f',.012); box(0,-.42,.99,3.8,.74,.05,'#e9e0cb',.012)
    for i in range(6): box(-1.5+i*.6,-.735,.08,.56,.02,.83,'#a87e52',.008)
    for n,x in(('ANA',-1.02),('BEN',0),('CARA',1.02)): name_plate(n,x,-.66,1.04,0,.30)
    # as people wait at a counter: a slight lean, forearms on the top, elbows a little wider than the shoulders. Ana and Ben have their fingers folded into each other
    # (each finger lies between two of the other hand), Cara has one hand on the back of the other. The same calm look on all three.
    calm=dict(face={'eyebrows-left-inner-up':.2,'eyebrows-right-inner-up':.2,'mouth-depression':-.25}); lean=lambda a:{**STAND,'spine03':('rot',(a,0,0)),'spine01':('rot',(a*.5,0,0)),'neck02':('rot',(-a*.8,0,0)),'head':('rot',(-a*.95,0,0))}
    person('female',clothes='female_elegantsuit01',palette=('#d9a23f','#38423f'),hair='ponytail01',haircol='#7d4527',skin='#e0ac88',shoes='shoes03',pose=lean(12),at=(-1.02,.13,0),reach={'L':((-.9364,-.2651,1.0962),(.25,-.45,-1),20),'R':((-1.1073,-.2376,1.0939),(-.25,-.45,-1),20)},hands={'L':((-.587,-.805,-.09),(.988,.037,.149)),'R':((.321,-.947,-.006),(-.451,-.893,-.014))},curl={'L':{2:(35,46,26),3:(35,55,30),4:(35,61,34),5:(35,43,24)},'R':{2:(31,60,33),3:(31,52,29),4:(31,54,30),5:(31,39,22)}},thumb={'L':(-6,36,29),'R':(7,17,45)},spread={'L':1.21,'R':1.03},**calm)
    person('male',race='african',clothes='male_casualsuit02',palette=('#e8e4d8','#2c3a44'),hair='short01',haircol='#17110e',skin='#7a4b32',pose=lean(16),at=(0,.13,0),scale=.97,reach={'L':((.0954,-.276,1.0878),(.45,-.35,-1),20),'R':((-.0833,-.3173,1.1058),(-.45,-.35,-1),20)},hands={'L':((-.171,-.982,.078),(.981,-.142,.135)),'R':((.64,-.767,.048),(-.639,-.748,.179))},curl={'L':{2:(59,54,30),3:(59,45,24),4:(59,39,21),5:(59,42,23)},'R':{2:(55,63,35),3:(55,57,31),4:(55,35,19),5:(55,30,17)}},thumb={'L':(-22,11,5),'R':(-14,13,27)},spread={'L':0.67,'R':0.64},**calm)
    person('female',race='asian',clothes='female_casualsuit01',palette=('#2f7a63','#3a4a5c'),hair='long01',haircol='#1d1614',skin='#d9a883',shoes='shoes03',pose=lean(12),at=(1.02,.13,0),scale=1.09,reach={'L':((1.0856,-.2484,1.1086),(.3,-.35,-1),20),'R':((.937,-.2391,1.0634),(-.3,-.35,-1),20)},hands={'L':((-.623,-.77,-.138),(.039,-.405,.913)),'R':((.786,-.598,.154),(-.179,-.062,.982))},curl={'L':{2:(19,15,8),3:(19,13,7),4:(19,12,6),5:(19,11,6)},'R':{2:(18,20,11),3:(18,17,9),4:(18,16,9),5:(18,15,8)}},thumb={'L':(-14,11,1),'R':(-22,30,30)},spread={'L':0.64,'R':0.82},**calm)
    area((-2.2,-3.2,3.2),(0,0,1.3),2.2,150,'#fff0d8'); area((3,-2.5,2.6),(0,0,1.3),2,45,'#d8ecff'); cam((0,-3.7,1.72),(0,.1,1.47),46)
def left_hand():
    world('#d5cdb8',.4); t=mat('#7c5d47',.5); box(0,0,-.05,2.4,1.5,.05,t,.01); [box(0,-.70+i*.2,.0,2.378,.002,.0008,'#7a5230') for i in range(8)]
    # open notebook
    picture(X.notebook(),.42,.297,(.07,-.03,.0165),(0,0,0)); box(.07,-.03,0,.434,.310,.006,'#1f5b48',.003); box(.07,-.03,.006,.42,.297,.010,'#efe8d6',.002)
    for i in range(3): box(.07,-.03,.006+i*.003,.4205,.2975,.0006,'#c9c0a8')
    # pen to the left of it
    with grab() as G:
        cyl(0,0,0,.0052,.105,mat('#1b2f4e',.35),8); cyl(0,0,.105,.0060,.035,mat('#1b2f4e',.35),8); cyl(0,0,.101,.0063,.006,mat('#d8b160',.3,.7),8); cyl(0,0,-.018,.0012,.018,mat('#c9d2ce',.3,.7),8,.005); box(.0072,0,.098,.0022,.004,.038,mat('#d8b160',.3,.7))
    group(G.objs,(-.215,-.085,.0065),0,1,-90).rotation_euler=(math.radians(-90),0,math.radians(8))
    # mug, handle to the left
    with grab() as G:
        lathe([(.034,0),(.040,.006),(.0415,.095),(.0385,.095),(.036,.02),(0,.018)],'#d9d3bf',n=14); cyl(0,0,.076,.0375,.002,'#4a2c1b',14); tube([(-.040,0,.078),(-.066,0,.076),(-.074,0,.052),(-.064,0,.027),(-.040,0,.022)],.0062,'#d9d3bf',6)
    group(G.objs,(-.265,.125,0),6)
    # books and a lamp of the library
    for i,(w,d,h,c,a) in enumerate(((.24,.17,.035,'#a4553f',8),(.22,.155,.028,'#2f6f5c',-4),(.20,.145,.04,'#c98a2b',12))):
        z=sum((.035,.028,.04)[:i])
        with grab() as G: box(0,0,0,w,d,h,c,.002); box(.004,-.004,.004,w,d-.004,h-.008,'#e6dcc2')
        group(G.objs,(.46,.31,z),a)
    lathe([(.075,0),(.07,.014),(.014,.022),(.012,.26)],mat('#c79a45',.35,.6),(.02,.42,0),10)
    with grab() as G: raw([(math.cos(math.pi*i/6)*.055*k+0,s_,math.sin(math.pi*i/6)*.055*k) for s_,k in((-.13,1),(.13,1)) for i in range(7)],[(i,i+1,i+8,i+7) for i in range(6)],mat('#2a8a66',.25,emit=.35))
    group(G.objs,(.02,.40,.25),90)
    # shelves behind, out of focus
    r=random.Random(7); box(0,1.75,-.8,4.6,.03,3,'#4a3424')
    for lv in range(5):
        z=-.7+lv*.36; box(0,1.6,z-.03,4.6,.3,.03,'#6b4a30'); x=-2.2
        while x<2.2: w=r.uniform(.03,.065); box(x,1.6,z,w*.93,.2,r.uniform(.2,.3),r.choice(['#2f6f5c','#1f5b48','#c98a2b','#7d5a3c','#a4553f','#d9cdb2','#44585a'])); x+=w+(r.random()<.07)*.09
    area((-.9,-.5,1.3),(0,0,0),.6,13,'#fff0d8'); area((0,.40,.23),(0,.1,0),.1,2.2,'#ffdc9a'); area((1.5,.4,1.6),(0,1.6,0),1,26,'#ffd9a0'); cam((-.03,-.74,.56),(-.005,.055,.04),38)
def candle(x,y,z,h,r=.018):
    cyl(x,y,z,r,h,'#efe2c0',8,r*.92); lathe([(0,0),(.007,.012),(.004,.026),(0,.04)],mat('#ffbe55',emit=14),(x,y,z+h+.004),6); point((x,y,z+h+.05),2.2,'#ffae55',.02)
def the_reading():
    world('#1c2a3a',.35)
    # striped tent
    n=22
    for i in range(n):
        a0,a1=[math.pi*(-.08+1.16*(i+k)/n) for k in(0,1)]; R=2.5; p=[(R*math.cos(a),.2+R*.75*math.sin(a)) for a in(a0,a1)]; c='#2d6654' if i%2 else '#cfc3a4'
        raw([(*p[0],0),(*p[1],0),(*p[1],2.25),(*p[0],2.25)],[(0,1,2,3)],c); raw([(*p[0],2.25),(*p[1],2.25),(0,.4,3.9)],[(0,1,2)],c); m=((p[0][0]+p[1][0])/2*.985,(p[0][1]-.2+p[1][1]-.2)/2*.985+.2); raw([(p[0][0]*.985,p[0][1],2.27),(p[1][0]*.985,p[1][1],2.27),(m[0],m[1],2.05)],[(0,1,2)],'#d8a93f')
    ground(-3,3,-2,2.4,.6,['#5d6b48','#667550','#556242'],seed=3)
    # round table with a cloth in folds
    k=20; vs=[(0,0,.76)]+[(.56*math.cos(2*math.pi*i/k),.56*math.sin(2*math.pi*i/k),.76) for i in range(k)]+[((.62 if i%2 else .70)*math.cos(2*math.pi*i/k),(.62 if i%2 else .70)*math.sin(2*math.pi*i/k),.16 if i%2 else .10) for i in range(k)]
    raw(vs,[(0,1+i,1+(i+1)%k) for i in range(k)]+[(1+i,1+k+i,1+k+(i+1)%k,1+(i+1)%k) for i in range(k)],mat('#3c2a66',.8)); cyl(0,0,.7605,.30,.003,'#d8a93f',20); cyl(0,0,.764,.27,.002,'#4a3480',20)
    lathe([(.085,0),(.07,.02),(.05,.03),(.06,.045)],mat('#d8a93f',.35,.6),(0,0,.765),10); ico(0,0,.925,.125,mat('#a9d6ee',.03,trans=.85,emit=.10,spec=1),sub=2,jit=0); ico(0,0,.925,.05,mat('#c9e6ff',emit=.9),sub=1); point((0,-.02,.93),5,'#a9d4ff',.1)
    for x,y,h in((-.34,.30,.13),(-.26,.38,.08),(.36,.28,.11)): cyl(x,y,.76,.032,.008,mat('#d8a93f',.35,.6),10); candle(x,y,.768,h)
    for i in range(3): 
        with grab() as G: box(0,0,0,.062,.105,.0015,'#f0e6cf'); box(0,0,.0015,.050,.09,.0006,'#2f6f5c')
        group(G.objs,(.12+i*.075,-.36+i*.03,.7615+i*.0005),-10-14*i)
    chair=lambda x,rz:model('house','Chair_1',x,0,0,rz,h=.98,col={'Wood':'#6b4a30'})
    chair(-.80,90); chair(.93,-90)
    # she cups her hands around the ball without touching it; he leans in with his forearms on the table, one hand on the other
    person('female',age=.45,clothes='female_elegantsuit01',palette=('#7b2f4a','#2a2438'),hair='braid01',haircol='#3a221b',skin='#cf9a76',shoes='shoes03',pose={**SEAT,'spine03':('rot',(9,0,0)),'spine01':('rot',(5,0,0)),'neck02':('rot',(4,0,0)),'head':('rot',(10,0,-8))},reach={'L':((-.215,.165,.925),(-.3,.5,-1)),'R':((-.215,-.165,.945),(-.3,-.5,-1))},hands={'L':((1,-.12,.22),(-.05,1,.25)),'R':((1,.12,.22),(-.05,-1,.25))},curl={'L':.95,'R':.9},thumb={'L':(8,8,10),'R':(8,8,10)},at=(-.70,0,0),turn=90,sit=.52)
    person('male',clothes='male_casualsuit02',palette=('#3f8a70','#39424e'),hair='short02',haircol='#6b4526',skin='#e2b08c',pose={**SEAT,'spine03':('rot',(14,0,0)),'spine01':('rot',(8,0,0)),'neck02':('rot',(-2,0,0)),'head':('rot',(-4,0,8))},reach={'L':((.3,-.085,.789),(-.2,-1,-.12)),'R':((.315,.085,.8238),(-.2,1,-.3))},hands={'L':((-.72,.69,.16),(0,0,1)),'R':((-.68,-.73,.1),(0,0,1))},curl={'L':{2:(14,24,12),3:(15,26,12),4:(15,28,13),5:(15,30,14)},'R':{2:(2,24,12),3:(8,26,12),4:(7,28,13),5:(6,30,14)}},thumb={'L':(-20,10,10),'R':(-19,10,10)},face={'mouth-open':.4,'eyebrows-left-inner-up':.5,'eyebrows-right-inner-up':.5},at=(.83,0,0),turn=-90,sit=.52)
    for i in range(11):
        a=math.pi*(.12+.76*i/10); x,y=2.2*math.cos(a),.2+1.6*math.sin(a); z=2.12-.0*abs(math.sin(i*1.57)); ico(x,y,z,.035,mat('#ffd88a',emit=5),sub=0,jit=0)
    point((0,.5,2.3),45,'#ffbf78',.25); area((0,-2.6,2.5),(0,0,1),1.4,70,'#ffe9d0'); cam((.05,-2.75,1.50),(.05,0,.985),46.5); return .25
def join(root): # one mesh from a finished person, to copy many times
    dg=bpy.context.evaluated_depsgraph_get(); bpy.context.view_layer.update(); b=bmesh.new(); mats=[]; inv=root.matrix_world.inverted()
    for o in list(root.children):
        e=o.evaluated_get(dg); me=e.to_mesh(); me.transform(o.matrix_world); ix=len(mats); mats+=[x for x in o.data.materials]; n=len(b.faces); b.from_mesh(me); b.faces.ensure_lookup_table()
        for f in b.faces[n:]: f.material_index+=ix; f.smooth=False
    me=bpy.data.meshes.new('crowd'); b.to_mesh(me); b.free(); [me.materials.append(x) for x in mats]
    for o in list(root.children): bpy.data.objects.remove(o)
    return me
def the_screening():
    """Staff of a company pass a screening gate one by one. Most lamps are green; Eva's has just turned red."""
    world('#cfdfe6',.6,'#8fbad2'); sun(38,150,1.9,'#ffeccc',3)
    ground(-25,9,-4,9.1,1.0,[mat(c,.35,spec=.5) for c in('#b9bdb5','#b3b7af','#bec2ba')],jit=0)
    # lobby: glass front at the back, side wall with the company's reception
    for i in range(17): box(-24+i*2,9.0,0,.10,.16,4.2,'#3a474a')
    for z in(0,2.6,4.1): box(-8,9.0,z,32.2,.14,.10,'#3a474a')
    B=Batch(); [B.face([(-24+i*2,9.02,0),(-22+i*2,9.02,0),(-22+i*2,9.02,4.2),(-24+i*2,9.02,4.2)],mat('#bcd3da',.05,alpha=.22,spec=1)) for i in range(16)]; glass(B.build())
    for k,x in enumerate((-9.4,0,9.4,-18.8,-28.2)): cityhouse(x,20,0,0,9.4,9,4,('plaster','brick','plaster')[k%3],('#d9c9a2','#9a5640','#cdd5cc','#c9b6a0','#a7604a')[k],seed=60+k,shop=(None,('BOOKS','#2f5d4c'),None)[k%3])
    ground(-40,30,9.1,22,1.4,['#8d918b','#878b85'],lambda x,y:-.02,.2)
    for x in(-6.6,6.4): cyl(x,8.0,0,.34,.62,'#5b6663',10,.40); model('house','Houseplant_4',x,8.0,.5,x*20,h=1.5,col={'Black':'#5b6663','Plant_Green':'#3f7d52'})
    def gate(x,y,col,on):
        for s in(-1,1): box(x+s*.50,y,0,.13,.46,2.12,'#e8e6dc',.025); box(x+s*.50,y-.236,.35,.045,.012,1.45,mat(col,.4,emit=on))
        box(x,y,2.12,1.13,.46,.24,'#2b3638',.025); text('SCREENING',x-.10,y-.236,2.24,.115,'#eef0e6'); box(x+.43,y-.235,2.185,.13,.03,.11,mat(col,.4,emit=on*1.6),.02); cyl(x,y,2.36,.10,.05,'#59676a',10); lathe([(.085,0),(.085,.07),(.055,.12),(0,.135)],mat(col,.3,emit=on*2.2),(x,y,2.41),12)
        box(x,y,0,.88,.9,.012,mat('#4b5557',.8))
    gate(-1.55,1.7,'#35b06f',2.0); gate(.75,1.7,'#e2392c',3.2); point((.75,1.2,2.45),16,'#ff4a35',.1)
    for x,y,l in((-.40,2.6,2.4),(2.05,2.6,2.4)): [cyl(x,y+q,0,.022,.95,mat('#b9c0bd',.3,.7),8) or cyl(x,y+q,0,.16,.02,mat('#8d9693',.4,.6),14) for q in(-1.0,.2,1.4,2.6)]; box(x,y+.8,.88,.012,3.6,.05,'#1f5b48')
    WALK={**STAND,'upperleg01.L':('aim',(.03,-.34,-1)),'lowerleg01.L':('aim',(.0,-.02,-1)),'foot.L':('aim',(.08,-1,-.12)),'upperleg01.R':('aim',(-.02,.24,-1)),'lowerleg01.R':('aim',(-.01,.66,-1)),'foot.R':('aim',(-.06,-.75,-.85)),'upperarm01.L':('aim',(.14,.30,-1)),'lowerarm01.L':('aim',(.02,.08,-1)),'upperarm01.R':('aim',(-.14,-.26,-1)),'lowerarm01.R':('aim',(-.04,-.62,-1))}
    # Eva has stopped under the red lamp, forearms lifted, palms up: what does it want from me?
    U=dict(STAND); [U.pop(k) for k in('upperarm01.L','upperarm01.R','lowerarm01.L','lowerarm01.R','wrist.L','wrist.R')]
    person('female',clothes='female_elegantsuit01',palette=('#e6decb','#39424e'),hair='ponytail01',haircol='#5a3521',skin='#deac88',shoes='shoes03',pose={**U,'head':('rot',(-7,0,-10)),'neck02':('rot',(-3,0,-6))},reach={'L':((.75+.27,1.17,1.01),(.4,.6,-1)),'R':((.75-.27,1.17,1.01),(-.4,.6,-1))},hands={'L':((.45,-1,.22),(.45,.0,-1)),'R':((-.45,-1,.22),(-.45,.0,-1))},curl={'L':.7,'R':.7},face={'eyebrows-left-inner-up':.6,'eyebrows-right-inner-up':.6,'mouth-open':.12},at=(.75,1.42,0))
    person('male',race='african',clothes='male_casualsuit02',palette=('#5d7f9a','#4a5560'),hair='short04',haircol='#1a1412',skin='#7a4b32',shoes='shoes03',pose={**WALK,'head':('rot',(0,0,14))},at=(-1.62,.55,0),turn=-6)
    Q=[(.80,3.0,'male','caucasian','#deac88','male_casualsuit02',('#2f7a63','#39424e'),'short02','#8b8379',.55),(.70,3.95,'female','asian','#d9a883','female_casualsuit01',('#c98a2b','#39424e'),'long01','#1a1412',.1),(.86,4.9,'male','african','#94603f','male_casualsuit06',('#d9c08a','#5b5148'),'short04','#1a1412',.3),(.72,5.8,'female','caucasian','#d29a76','female_casualsuit01',('#5d7f9a','#2c3a44'),'bob01','#b08a52',.4),(.84,6.7,'male','asian','#d9a883','male_casualsuit02',('#b9b2a1','#4b4640'),'short01','#1a1412',.2),
       (-1.50,3.0,'female','african','#7a4b32','female_elegantsuit01',('#a4553f','#2c3a44'),'braid01','#1a1412',.2),(-1.62,4.0,'male','caucasian','#deac88','male_casualsuit04',('#44585a','#d9d3c4'),'short01','#7a4a26',.1),(-1.48,4.95,'male','asian','#d9a883','male_casualsuit02',('#7f97a3','#39424e'),'short02','#2a1a14',.5),(-1.60,5.9,'female','caucasian','#deac88','female_casualsuit01',('#2f7a63','#5b5148'),'ponytail01','#7a4a26',.0)]
    for i,(x,y,g,race,sk,cl,pal,hr,hc,age) in enumerate(Q): person(g,race=race,age=age,clothes=cl,palette=pal,hair=hr,haircol=hc,skin=sk,shoes='shoes03',pose={**STAND,'head':('rot',(0,0,(9,-12,6,-8,10,-14,8,-5,7)[i]))},at=(x+(.24 if i%2 else -.22)*(i>0),y,0),turn=(4,-8,6,-5,8,10,-6,5,-8)[i],palm={'L':20,'R':20})
    area((0,-2.6,3.4),(0,1.6,1.2),2.4,150,'#fff3e0'); cam((2.35,-3.55,1.86),(-.12,2.2,1.24),32)
def nervous_witness():
    world('#5b6f6c',.5); wall(-3,3,0,3,1.7,.1,'#83a093'); box(0,1.66,0,6,.05,1.1,'#5f8173'); ground(-3,3,-3,1.7,.6,['#6f716a','#686a63'],jit=0); wall(-1.75,-.35,1.25,2.15,1.64,.03,mat('#2c3f3e',.5)); frame(-1.82,-.28,1.18,2.22,1.63,'#2c3b38',.07,.06)
    box(0,0,.71,1.7,.85,.04,'#a8a99f',.01); [box(sx*.75,sy*.35,0,.05,.05,.71,'#3a4543') for sx in(-1,1) for sy in(-1,1)]
    with grab() as G: # plain metal chair
        box(0,0,.44,.44,.42,.04,'#3f5a52',.012); box(0,.22,.62,.44,.035,.36,'#3f5a52',.012); [tube([(sx*.19,.22,.96),(sx*.19,.21,.44),(sx*.21,.25,0)],.012,'#2b3634') or tube([(sx*.19,-.18,.45),(sx*.21,-.21,0)],.012,'#2b3634') for sx in(-1,1)]
    group(G.objs,(.05,.95,0),0)
    pr={}; person('male',age=.25,clothes='male_casualsuit01',palette=('#8fa9b0',),hair='short02',haircol='#6b4526',skin='#deab88',pose={**SEAT,'spine02':('rot',(6,0,0)),'neck02':('rot',(9,8,8)),'head':('rot',(9,7,14))},reach={'R':((-0.0657,0.7185,1.1417),(-1,-0.6,-0.1),6),'L':((.175,.375,.7812),(1,-.1,-.5))},hands={'R':((0.715,0.699,-0.032),(-0.364,0.842,0.398)),'L':((-.86,-.5,.16),(0,0,1))},curl={'R':{2:(20,32,18),3:(42,14,8),4:(35,28,16),5:(14,31,17)},'L':{2:(16,24,12),3:(17,26,12),4:(18,28,13),5:(20,30,14)}},spread={'R':0.03},thumb={'R':(-33,3,19,36),'L':(-17,10,10)},face={'eyebrows-left-inner-up':.8,'eyebrows-right-inner-up':.8,'mouth-depression':.5},at=(.05,.80,0),sit=.50,probe=pr); contact(pr,'R')
    lathe([(.030,0),(.036,.11)],mat('#cfe6e4',.05,alpha=.35,spec=1),(-.42,.10,.75),10); cyl(-.42,.10,.752,.030,.06,mat('#bfe0e0',.05,alpha=.6,spec=1),10,.033)
    with grab() as G: box(0,0,0,.21,.28,.008,'#2b3a36',.002); box(0,0,.008,.195,.262,.004,'#efe8d6'); [box(-.01,.09-i*.022,.0121,.15 if i%4<3 else .08,.003,.0004,'#5c6a78') for i in range(8)]
    group(G.objs,(.02,-.22,.75),-8); 
    with grab() as G: box(0,0,0,.105,.065,.028,'#22292b',.004); cyl(-.025,0,.028,.018,.002,'#55605f',10); cyl(.02,0,.028,.018,.002,'#55605f',10); ico(.045,.022,.031,.004,mat('#ff3b2a',emit=8),sub=0)
    group(G.objs,(.42,-.05,.75),14)
    lathe([(.018,.20),(.05,.16),(.24,0),(.232,0),(.04,.15)],'#1f5b48',(0,-.02,1.98),12); tube([(0,-.02,2.15),(0,-.02,3)],.008,'#15191a'); ico(0,-.02,2.02,.045,mat('#ffe9bf',emit=22),sub=1,jit=0)
    spot((0,-.02,1.99),(0,.12,0),60,125,'#ffdfa8',.7,.05); area((-1.8,-2,2.0),(0,.6,1.1),1,26,'#bfdcff'); area((1.2,-1.5,1.6),(.05,.7,1.2),.8,34,'#ffe6c4'); cam((-.10,-1.35,1.42),(.05,.45,1.035),48); return .5

def one_way_tracks():
    world('#dfe9ef',.8,'#8fb4cf'); sun(17,118,3.6,'#ffd2a0',.8); r=random.Random(9)
    path=lambda t:(1.9-2.0*t+.55*math.sin(t*2.6),-3.0+5.3*t)
    edge=lambda x:-3.28+.10*math.sin(x*1.3)+.07*math.sin(x*3.1+1)+.04*math.sin(x*7.3) # where the plough stopped
    def land(x,y): return .16+.07*math.sin(x*.9+1)*math.cos(y*.7)+.03*math.sin(x*2.1+y*1.7)+max(0,y-7)*.16+max(0,abs(x)-7)*.10
    def bank(x,y): # the ridge of pushed snow along the road, lower and trodden where somebody stepped over it
        d=y-edge(x); k=1-.55*math.exp(-((x-path(0)[0])/.42)**2); q=mnoise.noise(Vector((x*2.3,y*2.3,3)))*.5+mnoise.noise(Vector((x*6,y*6,1)))*.25
        return -.05 if d<0 else min(1,d/.16)**.6*(.15+.03*q)+k*(.20+.16*q)*math.exp(-((d-.34)/.26)**2)
    # the footprints: one walker, left and right in turn, about 65 cm a step; first foot on the snow, never on the road
    S=[]; t=0.02; k=1
    while t<1:
        x,y=path(t); x2,y2=path(t+.01); a=math.atan2(y2-y,x2-x)-math.pi/2; off=.085+r.uniform(-.015,.02); px,py=x+k*off*math.cos(a),y+k*off*math.sin(a)
        if py>1.72: break
        S.append((px,py,a-k*math.radians(r.uniform(4,11)),k)); k=-k; L=math.hypot(path(t+.01)[0]-x,path(t+.01)[1]-y)/.01; t+=r.uniform(.60,.69)/L
    def sole(u,v): # signed distance (metres, < 0 inside) to a boot print 31 cm long: a wide ball, a narrow waist, a round heel
        ball=math.hypot(u/.060,(v-.055)/.105)-1; heel=math.hypot(u/.043,(v+.095)/.062)-1; waist=max(abs(u)/.032,abs(v+.02)/.09)-1; return min(ball*.058,heel*.043,waist*.032)
    def h(x,y):
        q=min(1,max(0,(y+2.75)/1.9)); q=q*q*(3-2*q); z=land(x,y)*q+(bank(x,y) if y<0 else .15)*(1-q)
        return z+stamp(x,y)
    def stamp(x,y,S=S,deep=1): # what the boots change in the height of the snow
        z=0
        for px,py,a,k in S:
            dx,dy=x-px,y-py
            if dx*dx+dy*dy>.16: continue
            u=dx*math.cos(a)+dy*math.sin(a); v=-dx*math.sin(a)+dy*math.cos(a); d=sole(u-.008*k*(v>0),v); n_=mnoise.noise(Vector((x*30,y*30,0)))
            # hole with slightly sloping walls, toe pressed deeper, a crumbly rim, and a scuff where the boot drags in and out
            if d<.016: z-=deep*(.125+.02*(v>.03)+.006*n_)*min(1,max(0,(.016-d)/.018))**.6
            elif d<.066: z+=deep**.5*(.010+.008*n_)*math.sin(math.pi*(d-.016)/.050)
            if -.36<v<-.13 and abs(u)<.045: z-=deep*.030*(1-abs(u)/.045)*(1-abs(v+.2)/.16 if v<-.2 else 1)
        return z
    sn=['#f1f6f8','#eaf1f5','#f5f8f8']; far=lambda lo,hi,w: [lo+k*w for k in range(int((hi-lo)/w))]
    X_=[*far(-24,-9.4,.7),*far(-9.4,-1.0,.04),*far(-1.0,2.8,.017),*far(2.8,9.8,.04),*far(9.8,24,.7),24]; Y_=[*far(-3.8,2.3,.017),*far(2.3,5,.08),*far(5,34,.6),34]; wide=lambda x,y:(x<-9.5 or x>10) and y>5.3
    step=lambda y:(lambda k:k*k*(3-2*k))(min(1,max(0,(-1.4-y)/1.3)))
    vs=[(x+r.uniform(-.2,.2)*wide(x,y),y+r.uniform(-.2,.2)*wide(x,y)+(edge(x)+3.28)*step(y),0) for y in Y_ for x in X_]; vs=[(x,y,h(x,y)) for x,y,_ in vs]; nx=len(X_); fs=[(a,a+1,a+nx+1,a+nx) for q in range(len(Y_)-1) for a in range(q*nx,q*nx+nx-1)]; raw(vs,fs,sn[0])
    # the cleared road, wet and still a little white near the edge
    ground(-24,24,-7.5,-3.0,.9,[mat(c,.55,spec=.5) for c in('#6c777c','#667176','#727d81')],lambda x,y:0,.3,5)
    for i in range(150): x=r.uniform(-8,8); y=edge(x)-abs(r.gauss(0,.16))-.02; ico(x,y,.012,r.uniform(.012,.045),sn[i%3],(1.2,1,.7),0,.2,i)
    for i in range(60): x=r.uniform(-7,7); (ico(x,edge(x)+r.uniform(.15,.6),h(x,edge(x)+.35)+.02,r.uniform(.03,.075),sn[i%3],(1.2,1,.8),0,.22,i) if abs(x-path(0)[0])>.6 else None)
    for x in(-5.4,-1.5,4.6): box(x,edge(x)-.12,-.02,.05,.05,1.2,'#c98a2b'); box(x,edge(x)-.12,.88,.054,.054,.16,'#f4eede')
    # log cabin
    lg=['#8a5c3a','#7d5233','#94663f']; X,Y,Z=0,4.6,.18; w,d=4.4,3.4; R=.13
    def log(a,b,z,c): v=Vector(b)-Vector(a); o=cyl(0,0,0,R,v.length,c,8); o.location=((a[0]+b[0])/2,(a[1]+b[1])/2,z); o.rotation_euler=(math.radians(90),0,math.radians(90) if abs(v.x)>abs(v.y) else 0)
    for i in range(10):
        z=Z+R+i*.235; c=lg[i%3]; y=Y-d/2; op=[(-.55,.55,0,2.15),(1.05,1.85,.95,1.75),(-1.85,-1.05,.95,1.75)]; seg=[(-w/2-.25,w/2+.25)]
        for a,b,z0,z1 in op:
            if z0<z-Z<z1: seg=[q for p,e in seg for q in((p,min(e,a)),(max(p,b),e)) if q[1]-q[0]>.05]
        for a,b in seg: log((a,y),(b,y),z,c)
        log((-w/2,Y-d/2-.25),(-w/2,Y+d/2+.25),z+.117,lg[(i+1)%3]); log((w/2,Y-d/2-.25),(w/2,Y+d/2+.25),z+.117,lg[(i+2)%3])
    f=Y-d/2; box(0,Y+.1,Z,w-.1,d-.3,2.35,'#4b3625'); 
    for x in(-1.45,1.45): box(x,f+.05,Z+.93,.86,.05,.86,mat('#ffcf7a',emit=1.5)); frame(x-.45,x+.45,Z+.88,Z+1.82,f-.09,'#e6decb',.08,.12); box(x,f-.09,Z+.93,.04,.08,.84,'#e6decb'); box(x,f-.087,Z+1.33,.84,.08,.04,'#e6decb'); box(x,f-.17,Z+1.82,1.0,.16,.07,'#f4f8f9',.02)
    for i in range(5): box(-.36+i*.18,f+.02,Z,.17,.07,2.02,['#1f5b48','#256650'][i%2],.006)
    frame(-.56,.56,Z-.05,Z+2.14,f-.05,'#5b3f2c',.10,.2); ico(.36,f-.05,Z+1.0,.04,'#d8b160',sub=0); box(0,f-.55,Z-.12,1.5,.9,.13,'#8a6a4a',.01); # the snow on the doorstep is thinner; whoever walked in had to step on it as well: one foot, then the other right in front of the door
    k=S[-1][3]; D=[(.24-k*.10,f-.80,math.radians(8+k*6),-k),(.10+k*.10,f-.42,math.radians(4-k*6),k)]; nx,ny=206,116; X0,X1,Y0,Y1=-.72,.72,f-1.0,f-.20
    side=lambda q:min(1,max(0,q)/.035)**.5
    top=[(X0+(X1-X0)*i/(nx-1),Y0+(Y1-Y0)*j/(ny-1)) for j in range(ny) for i in range(nx)]; raw([(x,y,Z+.012+max(0,(.078+.006*mnoise.noise(Vector((x*5,y*5,2))))*side(min(x-X0,X1-x,y-Y0,Y1-y))+stamp(x,y,D,.52))) for x,y in top],[(q*nx+i,q*nx+i+1,q*nx+nx+i+1,q*nx+nx+i) for q in range(ny-1) for i in range(nx-1)],'#f1f6f8')
    rz=Z+2.42; top=1.75; ov=.55
    for s in(-1,1):
        e=[(-w/2-ov,Y+s*(d/2+ov),rz-.32),(w/2+ov,Y+s*(d/2+ov),rz-.32),(w/2+ov,Y,rz+top-.32),(-w/2-ov,Y,rz+top-.32)]; up=lambda q,k:[(a,b,c+k) for a,b,c in q]
        raw(e+up(e,.12),[(0,1,2,3),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],'#4a3527',fix=True); e2=[(e[0][0]+.03,e[0][1],e[0][2]),(e[1][0]-.03,e[1][1],e[1][2]),(e[2][0]-.03,Y,e[2][2]),(e[3][0]+.03,Y,e[3][2])]
        raw(up(e2,.12)+up(e2,.34),[(0,1,2,3),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],'#f4f8fa',fix=True)
    for s in(-1,1): raw([(s*w/2,Y-d/2,rz-.25),(s*w/2,Y+d/2,rz-.25),(s*w/2,Y,rz+top-.45)],[(0,1,2)],'#7d5233')
    box(1.35,Y+.5,rz+.55,.55,.55,1.45,'#8d8579',.02); box(1.35,Y+.5,rz+2.0,.66,.66,.12,'#f4f8fa',.03)
    for i in range(3):
        for j in range(4-i): o=cyl(0,0,0,.085,.6,['#a57a50','#94663f'][(i+j)%2],7); o.location=(-2.75+(j+i/2)*.175-.1,f+.05,h(-2.7,f)+.09+i*.15); o.rotation_euler=(math.radians(90),0,0)
    for i,(x,y,hh) in enumerate(((-5.6,3.4,4.6),(-7.6,5.4,5.8),(-4.6,8.2,6),(5.0,4.4,5),(6.8,6.4,6.4),(4.2,9,6.2),(-10,8,6.6),(9.6,8.5,6.6),(0.8,10.5,6.4),(-2.2,11.5,7),(-12.6,5,5.6),(12,5.4,5.4),(-7,13,7),(7.6,13,7.4),(3,15,7.4),(-14,12,7),(14,12,7))): pine(x,y,h(x,y)-.1,hh,i+1,True)
    for i,(x,y,q,c) in enumerate(((-17,62,17,'#a9c0d3'),(2,72,23,'#b9cedd'),(24,64,18,'#a4bccf'),(-42,68,19,'#b4c9d9'),(44,72,20,'#b4c9d9'))): lathe([(q*1.3,-3),(q*.62,q*.45),(0,q)],c,(x,y,0),7,None,i*.3)
    cam((2.9,-10.9,4.5),(.45,.6,1.32),36.5)
def gothic(x,y,z,h,c='#6d675c',roof='#3f5552'): # church tower with the four small corner spires typical of Prague
    w=h*.17; box(x,y,z,w,w,h*.58,c); box(x,y,z+h*.57,w*1.12,w*1.12,h*.025,'#857e70')
    for s in range(4):
        for k in(.18,.42): 
            dx,dy=[(0,-1),(1,0),(0,1),(-1,0)][s]; q=w/2+.01; o=poly([(-w*.13,0),(w*.13,0),(w*.13,h*.10),(0,h*.14),(-w*.13,h*.10)],0,'#2b302e',(x+dx*q,y+dy*q,z+h*k),(90,0,s*90))
    lathe([(w*.74,0),(w*.40,h*.16),(0,h*.40)],roof,(x,y,z+h*.595),4,None,.5)
    for i in(-1,1):
        for j in(-1,1): cyl(x+i*w*.46,y+j*w*.46,z+h*.595,w*.12,h*.06,c,6); cyl(x+i*w*.46,y+j*w*.46,z+h*.655,w*.17,h*.13,roof,6,0)
    ico(x,y,z+h*1.0,h*.012,'#d8b160',sub=0)
def house(x,y,z,w,d,h,rz,wallc,roofc,seed=1):
    r=random.Random(seed); 
    with grab() as G:
        box(0,0,0,w,d,h,wallc); q=d*.42; o=.12*w**.5
        raw([(-w/2-.1,-d/2-o,h-.05),(w/2+.1,-d/2-o,h-.05),(w/2+.1,d/2+o,h-.05),(-w/2-.1,d/2+o,h-.05),(-w/2-.1,0,h+q),(w/2+.1,0,h+q)],[(0,1,5,4),(2,3,4,5),(1,2,5),(3,0,4),(3,2,1,0)],roofc)
        for i in range(max(1,int(w/1.5))):
            for k in range(max(1,int(h/2.2))): box(-w/2+(i+.5)*w/max(1,int(w/1.5)),-d/2-.01,.9+k*2.2,.62,.04,1.05,'#3b4a4c'); 
        if r.random()<.8: box(w*r.uniform(-.3,.3),d*.15,h+q*.35,.5,.5,q*.8,'#a5674e')
        if w>4: box(0,-d*.30,h+q*.12,1.0,.8,.9,wallc); box(0,-d*.30-.41,h+q*.2,.55,.02,.5,'#3b4a4c'); box(0,-d*.30,h+q*.12+.9,1.2,1.0,.08,roofc)
    return group(G.objs,(x,y,z),rz)
def rooftop():
    world('#ffdcae',.38,'#7fb0cc'); sun(13,271,8,'#ffc98c',.6) # the camera faces north (+y); the sun stands low in the west
    ground(-4.6,4.6,-4,3.2,.62,['#d3b092','#cfab8c','#d7b598'],jit=0,seed=2)
    box(0,3.25,0,9.6,.3,.42,'#d9cdb2',.02); box(0,3.25,.42,9.8,.42,.06,'#c2b498',.01)
    for i in range(24): box(-4.6+i*.4,3.25,.48,.03,.03,.55,'#2f3f3b')
    box(0,3.25,1.03,9.6,.06,.045,'#2f3f3b')
    model('house','Table_RoundSmall',-.55,.9,0,0,h=.74,col={'Wood':'#e6decb'}); C={'Wood':'#2f7a63'}
    for x,y,a in((-1.75,.7,80),(.55,1.25,-75),(1.9,.2,-20)): model('house','Chair_1',x,y,0,a,h=.95,col=C)
    # breakfast
    cyl(-.75,.72,.74,.12,.012,'#f4eede',12); ico(-.77,.74,.785,.05,'#c98a4a',(1.5,.8,.7),0); cyl(-.35,.78,.74,.035,.08,'#f4eede',9,.045); cyl(-.55,1.15,.74,.05,.17,mat('#f0a53a',.3),9,.06); lathe([(.05,0),(.075,.08),(.05,.17),(.055,.2)],'#7fa09a',(-.2,1.1,.74),9)
    model('house','Houseplant_4',-3.7,2.6,0,0,h=1.05,col={'Black':'#a4553f','Plant_Green':'#3f7d52'}); model('house','Houseplant_1',3.6,2.5,0,0,h=1.1,col={'Black':'#a4553f','Plant_Green':'#3f7d52'})
    r=random.Random(5); wc=['#e8d8b0','#dcc6a0','#e6cdb8','#d9d2bd','#efe3c6']; rc=['#b0573a','#a34d33','#bb6544','#98472f']
    for row in range(8):
        x=-30-row*4
        while x<30+row*4: w=r.uniform(4,7); house(x+w/2,10+row*8+r.uniform(-1,1),-12+row*.9,w,r.uniform(5,7),r.uniform(7.5,9.8),r.choice((0,0,90 if w<5 else 0,r.uniform(-8,8))),r.choice(wc),r.choice(rc),row*50+int(x)); x+=w*.98
    gothic(5.2,33,-6,18.5); gothic(-15,62,-5,20,'#8a8272'); 
    lathe([(3.2,0),(3.2,5),(3.0,6.6),(2.0,8.2),(.7,9.1),(.6,10.2),(0,11.2)],'#5f9a86',(-9,47,4),10); cyl(-9,47,-6,3.1,10,'#e0d3b0',10)
    for i in range(9): ico(-60+i*16,120,-6,17+4*(i%2),['#7d9a94','#8aa69c'][i%2],(1.2,.5,.8),1,.1,i)
    cam((.25,-4.9,2.7),(.25,3.0,1.42),27)
def sunrise_photo():
    world('#cfd6cc',.45); box(0,0,-.05,1.6,1.1,.05,mat('#7c5d47',.5),.01); [box(0,-.55+i*.16,.0,1.578,.0016,.0006,'#64493a') for i in range(1,7)]
    with grab() as G: box(0,0,0,.40,.345,.0022,'#f5f0e4'); picture(WORK+'sub/rooftop.png',.368,.2576,(0,.030,.0023)); text('Breakfast at sunrise',0,-.133,.0024,.034,'#26304a',(0,0,0),'homemadeapple',ext=.0001)
    group(G.objs,(-.155,.0,.001),4)
    with grab() as G: picture(X.city_map(),.30,.30,(0,0,0)); raw([(-.15,-.15,0),(.15,-.15,0),(.15,.15,0),(-.15,.15,0)],[(0,1,2,3)],'#ffffff',(0,0,-.001))
    group(G.objs,(.24,.015,.0025),-5)
    with grab() as G: cyl(0,0,0,.0052,.13,mat('#1f5b48',.35),8); cyl(0,0,-.018,.0012,.018,mat('#c9d2ce',.3,.7),8,.005); box(.0065,0,.09,.002,.004,.038,mat('#d8b160',.3,.7))
    group(G.objs,(.33,-.175,.0062)).rotation_euler=(math.radians(-90),0,math.radians(68))
    area((-.7,.5,1.0),(0,0,0),.6,13,'#fff2dc'); area((.8,-.6,1.1),(0,0,0),.8,5,'#dcebff'); cam((.025,-.51,.68),(.025,-.008,0),35.5)
def gate():
    world('#e9d3b4',.7,'#7fa6bd'); sun(11,262,4.2,'#ffc890',1.5); ground(-16,16,-6,16,1.3,['#59646a','#535e63','#5e696e'],jit=.28)
    for x in(-2.4,3.4): box(x,2,0,.35,16,.16,'#b9bfb6')
    [box(.55,-4+i*2.4,.0,.12,1.2,.01,'#dfe4dd') for i in range(8)]
    # office with lit windows
    with grab() as G:
        box(0,0,0,13,5,7.4,'#a9b5ae'); box(0,0,7.4,13.3,5.3,.25,'#7d8a85')
        for i in range(8):
            for k in range(3): on=(i*3+k*5)%4!=0; box(-5.6+i*1.6,-2.52,.8+k*2.3,1.25,.06,1.35,mat('#ffd98f',emit=1.1) if on else mat('#3b4e58',.2))
        text('OFFICE',-3.8,-2.58,7.0,.55,mat('#f4eede',emit=.5))
    group(G.objs,(1,13.5,0)); box(-3.3,1.2,0,1.5,1.7,2.4,'#dcd6c4',.02); box(-3.3,1.2,2.4,1.8,2.0,.12,'#1f5b48'); box(-3.3,.34,1.15,1.1,.04,.8,mat('#ffd98f',emit=1.0)); box(-2.53,1.2,1.15,.04,1.2,.8,mat('#ffd98f',emit=1.0))
    box(-2.1,1.9,0,.32,.32,1.05,'#c98a2b',.02); a=math.radians(62)
    for i in range(10): c='#d8392b' if i%2 else '#f4eede'; d=.25+i*.5; o=box(-2.1+math.cos(a)*d,1.75,.92+math.sin(a)*d-.05,.5,.05,.10,c,0,(0,-62,0))
    e=model('veh','Hatchback',.65,-.2,0,0,l=4.1,col={'body dark yellow':'#c23b2c','headlights':('#fff1c4',5)}); 
    for s in(-1,1): spot((.65+s*.7,-2.3,.65),(.65+s*.9,-6,0),70,70,'#ffe9b8'); 
    for i,(x,y) in enumerate(((-7,6),(-9,9),(7,5),(9.5,8),(6.2,9))): tree(x,y,0,4+i%3,i+1)
    hedge(-6.6,2.5,0,6,1,1.1,1); hedge(7.2,2.0,0,6.5,1,1.1,2); cam((-1.5,-8.6,4.9),(-.15,1.5,1.45),32)
def petrol():
    world('#c2a9a0',.5,'#4a6585'); ground(-20,20,-8,24,1.5,['#59646a','#535e63','#5e696e'],jit=.28)
    # canopy
    for x in(-3.4,3.4): box(x,2.6,0,.4,.4,4.7,'#dfe4dd',.02)
    box(0,2.6,4.7,11,6.2,.7,'#f1efe6',.02); box(0,-.52,4.85,11.04,.04,.42,mat('#1f7a5c',emit=.35)); text('PETROL',0,-.55,5.06,.36,mat('#fff6df',emit=2))
    for x in(-3,0,3):
        for y in(1.2,3.6): box(x,y,4.68,1.1,.55,.03,mat('#fff3d6',emit=7)); point((x,y,4.4),75,'#fff0d0',.3)
    # islands and pumps
    for x in(-1.9,2.6):
        box(x,2.2,0,.9,3.2,.16,'#c9cec3',.03)
        with grab() as G:
            box(0,0,0,.62,.44,1.55,'#f1efe6',.02); box(0,0,1.55,.66,.48,.16,mat('#1f7a5c',.6),.02); box(0,-.225,1.08,.44,.02,.30,mat('#16262a',.2)); text('48.20',0,-.238,1.29,.085,mat('#d9f2c4',emit=1.6)); text('31.9',0,-.238,1.17,.085,mat('#d9f2c4',emit=1.6)); box(0,-.225,.2,.5,.02,.62,'#d9d6c8')
            for s,c in((-1,'#1d2325'),(1,'#1f7a5c')): box(s*.35,-.05,.78,.08,.14,.32,c,.01); tube([(s*.36,-.1,.80),(s*.47,-.14,.45),(s*.45,-.12,.28),(s*.36,-.05,.5)],.018,'#15191a')
        group(G.objs,(x,1.9,.16))
    # shop
    with grab() as G:
        box(0,0,0,9,4,3.2,'#d9d3c0'); box(0,-.05,3.2,9.4,4.4,.35,mat('#1f7a5c')); box(-.6,-2.02,.55,6.4,.04,2.0,mat('#ffe3a8',emit=1.4)); [box(-3.8+i*1.6,-2.05,.55,.08,.06,2.0,'#f4eede') for i in range(5)]; box(3.4,-2.02,0,1.3,.04,2.4,mat('#ffe3a8',emit=1.2)); text('SHOP',0,-2.3,3.37,.3,mat('#fff6df',emit=2))
    group(G.objs,(.5,9.8,0))
    model('veh','Hatchback',.55,1.0,0,0,l=4.1,col={'body dark yellow':'#c23b2c','headlights':('#fff1c4',2)})
    for i in range(12): pine(-19+i*3.4,17+i%3*2,0,6+i%4,i+2)
    cam((-1.7,-9.6,3.5),(.1,1.8,2.75),30); return .45
def fast_drive():
    world('#4a5d57',.6); box(0,0,-.05,2.4,1.1,.05,'#80634d',.01); wall(-2,2,-.05,1.6,.5,.05,'#6d9080')
    for x,n,t,cap in((-.36,'gate','18:10','OFFICE GATE'),(.36,'petrol','18:50','PETROL STATION')):
        with grab() as G:
            box(0,.02,.10,.62,.035,.475,'#1a2022',.008); picture(X.cctv(WORK+'sub/'+n+'.png',cap,t),.592,.4144,(0,.0015,.3385),(90,0,0),.85); box(0,.045,0,.05,.03,.12,'#1a2022'); box(0,.03,0,.24,.16,.012,'#1a2022',.004); ico(.285,.0015,.112,.004,mat('#56e09a',emit=5),sub=0)
        group(G.objs,(x,.18,0),7 if x<0 else -7)
    # the distance, as a road sign between the two
    with grab() as G: box(0,0,0,.012,.012,.10,'#8d9995'); box(0,0,.09,.150,.010,.072,mat('#f4eede',.5),.004); box(0,-.0055,.094,.142,.002,.064,mat('#1f6b52',.5)); text('96 km',0,-.0075,.1255,.036,'#fbf7ea'); lathe([(.03,0),(.03,.008)],'#59646a',n=8)
    group(G.objs,(0,-.03,0),0,1.12)
    tube([(-.30,-.10,.004),(-.09,-.10,.004)],.0022,mat('#d8a93f')); tube([(.09,-.10,.004),(.29,-.10,.004)],.0022,mat('#d8a93f')); poly([(.29,-.112),(.325,-.10),(.29,-.088)],.002,mat('#d8a93f'),(0,0,.003)); ico(-.31,-.10,.006,.011,'#d8a93f',sub=0)
    area((0,-1.0,1.3),(0,.1,.15),1.0,20,'#ffe9c8'); point((-.36,-.05,.25),.5,'#ffc890',.1); cam((0,-1.42,.50),(0,.1,.235),41); return .2
def big_ben(x,y,z,h): # Elizabeth Tower, London
    w=h*.13; c='#b39a68'; box(x,y,z,w,w,h*.62,c); [box(x+i*w*.25,y-w/2,z+h*.02,w*.05,.02*w,h*.58,'#9c8557') for i in(-1,0,1)]; box(x,y,z+h*.62,w*1.16,w*1.16,h*.14,'#bda573')
    cyl(x,y-w*.60,z+h*.69-.01*h,w*.44,h*.02,'#f4efdc',16,rot=(90,0,0)); tube([(x,y-w*.69,z+h*.69),(x,y-w*.69,z+h*.69+w*.36)],w*.022,'#1d2325'); tube([(x,y-w*.69,z+h*.69),(x+w*.22,y-w*.69,z+h*.69-w*.1)],w*.03,'#1d2325')
    box(x,y,z+h*.76,w*1.0,w*1.0,h*.05,c); lathe([(w*.80,0),(w*.46,h*.07)],'#4f6660',(x,y,z+h*.81),4,None,.5); box(x,y,z+h*.875,w*.55,w*.55,h*.03,'#bda573'); lathe([(w*.45,0),(0,h*.11)],'#4f6660',(x,y,z+h*.905),4,None,.5)
def theater_note():
    world('#c9d3d8',.7); wall(-2,2,0,2.7,1.15,.2,'#c9cfbf',[(-1.05,1.05,.92,2.3)]); frame(-1.1,1.1,.86,2.36,1.13,'#f1ead9',.07,.12); box(0,1.15,.92,.05,.05,1.4,'#f1ead9'); box(0,1.05,.84,2.4,.25,.05,'#f1ead9',.01)
    big_ben(4.6,31,-6,22); r=random.Random(4)
    for i in range(26): x=-22+i*1.75; h=r.uniform(3,5.6); box(x,30+r.uniform(-3,8),-6,2.1,3,h,r.choice(['#8f8a80','#a3988a','#7d8488','#9a7f6c'])); 
    box(-9,35,-6,12,3,6.4,'#b39a68'); [box(-14.5+i*1.0,33.4,-5,.3,.3,6.2,'#a48b5b') for i in range(12)]; box(0,28,-6.2,120,3,1.7,'#7f98a3')
    box(0,.35,.70,2.2,1.3,.04,mat('#7c5d47',.5),.01); T=.7405
    with grab() as G: picture(X.note(),.285,.20,(0,0,.0015)); box(0,0,0,.285,.20,.0012,'#f6f0dc')
    group(G.objs,(-.085,-.055,T),4)
    with grab() as G: poly([(-.12,-.16),(.12,-.16),(.12,.16),(.05,.16),(.04,.175),(-.045,.175),(-.055,.16),(-.12,.16)],.0016,'#7d8486'); box(.002,.0,.002,.225,.305,.005,'#f0ead8',0,(0,0,1)); poly([(-.12,-.16),(.12,-.16),(.12,.152),(-.12,.152)],.0016,mat('#8f9698'),(0,0,.0075),(0,-1.2,0)); picture(X.label('GENERAL'),.075,.032,(0,.05,.0125),(0,-1.2,0))
    group(G.objs,(.225,.045,T),-9)
    with grab() as G: cyl(0,0,0,.0050,.12,mat('#15191a',.3),8); cyl(0,0,-.016,.0010,.016,mat('#d8b160',.3,.7),8,.0046); cyl(0,0,.07,.0056,.005,mat('#d8b160',.3,.7),8)
    group(G.objs,(-.335,-.10,T+.0056)).rotation_euler=(math.radians(-90),0,math.radians(-8))
    lathe([(.03,0),(.037,.006),(.039,.09),(.036,.09),(.034,.02),(0,.018)],'#1f5b48',(-.315,.12,T),12); cyl(-.315,.12,T+.070,.0345,.002,'#6b4430',12); tube([(-.353,.12,T+.074),(-.377,.12,T+.07),(-.382,.12,T+.048),(-.374,.12,T+.026),(-.353,.12,T+.022)],.0056,'#1f5b48')
    with grab() as G:
        box(0,0,0,.44,.13,.014,'#2b3436',.004)
        for a in range(5):
            for b in range(14 if a else 4): box(-.2035+b*.0313 if a else (-.187,-.155,.0,.178)[b],-.048+a*.0235,.014,.027 if a or b!=2 else .22,.019,.005,'#e6decb',.002)
    group(G.objs,(-.03,.27,T),-2)
    with grab() as G: lathe([(.075,0),(.07,.012),(.012,.02),(.010,.05)],'#c79a45',n=10); tube([(0,0,.05),(-.05,0,.26),(.06,0,.42)],.008,'#c79a45'); lathe([(.025,.06),(.07,0),(.066,0),(.02,.05)],'#1f5b48',(.09,0,.385),10,(0,18,0)); ico(.092,0,.392,.022,mat('#ffe2a8',emit=9),sub=0)
    group(G.objs,(.42,.32,T),200); spot((.33,.29,T+.38),(.05,.02,T),4.5,100,'#ffdca0')
    area((-.7,-.8,1.8),(0,0,.74),.8,13,'#fff2dc'); area((0,1.0,1.7),(0,0,.74),1.3,9,'#d8e8f2'); big_ben(.20,.38,T,.165); lathe([(.030,0),(.026,.012)],DARKW,(.20,.38,T-.001),8); cam((.02,-.70,1.30),(.025,.075,.785),37)

def silent_log():
    world('#aebdb8',.4); D=(-1.35,-.43,0,2.1); wall(-3,3,0,2.9,1.2,.15,'#9fb5a6',[D]); ground(-3,3,-2.2,1.2,.6,['#9a8468','#8f795d'],jit=0); wall(-3,3,0,.13,1.17,.05,'#efe8d6'); box(-.89,1.9,-.02,4,1.2,.02,'#59646a'); wall(-4,3,0,3,2.6,.1,'#26343a')
    # the only door: closed, glass above, two locks, an alarm contact at the top
    frame(-1.45,-.33,-.05,2.2,1.18,'#efe8d6',.10,.12); y=1.20; d='#1f5b48'
    box(-.89,y,.01,.90,.05,1.02,d); [box(-.89+s*.39,y,1.03,.12,.05,1.05,d) for s in(-1,1)]; box(-.89,y,1.94,.66,.05,.14,d); box(-.89,y-.03,.22,.62,.02,.62,'#256650',.01); box(-.89,y+.01,1.03,.66,.012,.91,mat('#22363f',.1,spec=1))
    box(-.52,y-.035,.98,.045,.02,.20,mat('#d8b160',.35,.6)); tube([(-.52,y-.05,1.10),(-.52,y-.085,1.10),(-.63,y-.085,1.10)],.011,mat('#d8b160',.35,.6)); cyl(-.52,y-.04,1.27,.025,.02,mat('#d8b160',.35,.6),10,rot=(90,0,0)); box(-.60,y-.04,2.0,.09,.03,.035,'#f4f0e4'); box(-.60,1.10,2.105,.09,.03,.035,'#f4f0e4')
    # alarm panel with its log
    with grab() as G: box(0,0,0,1.12,.05,.86,'#e9e4d6',.015); picture(X.log(),1.02,.68,(0,-.0265,.475),(90,0,0),.55); ico(.46,-.027,.065,.012,mat('#56e09a',emit=4),sub=0); [box(-.44+i*.09,-.03,.045,.06,.012,.04,'#b9b7aa',.004) for i in range(5)]
    group(G.objs,(.62,1.14,1.12)); 
    # counter with an open, empty cash box
    box(.2,-.30,0,3.2,.62,.90,'#8a6243',.01); box(.2,-.30,.90,3.3,.72,.045,'#d9cdb2',.01); T=.945; c=mat('#3b6b8a',.5); k=mat('#24303a',.8)
    with grab() as G:
        w,dp,h,t=.32,.23,.085,.006; box(0,0,0,w,dp,t,k); [box(0,s*(dp/2-t/2),0,w,t,h,c) for s in(-1,1)]; [box(s*(w/2-t/2),0,0,t,dp,h,c) for s in(-1,1)]
        tr=mat('#59646a'); z=.045; box(0,.055,z,w-.02,.004,.035,tr); [box(-.10+i*.066,.085,z,.004,.055,.035,tr) for i in range(4)]; box(0,.082,z,w-.02,.058,.003,tr)
        with grab() as L: box(0,.0,0,w+.006,.010,dp,c,.003); box(0,-.007,.01,w-.02,.004,dp-.02,k); tube([(-.05,.008,.11),(-.05,.035,.12),(.05,.035,.12),(.05,.008,.11)],.005,mat('#c9d2ce',.3,.6))
        group(L.objs,(0,dp/2,h),0,1,-14); cyl(0,-dp/2-.003,.05,.012,.006,mat('#c9d2ce',.3,.7),12,rot=(90,0,0)); box(0,-dp/2-.0095,.044,.0025,.002,.012,'#15191a') # a steel lock with its keyhole
    group(G.objs,(.12,-.37,T),10,1.35)
    model('house','Houseplant_4',-1.22,-.28,T,0,h=.42,col={'Black':'#a4553f','Plant_Green':'#3f7d52'}); r=random.Random(2)
    shelf(2.255,.96,1.41,2.11,[.14+lv*.49 for lv in range(4)])
    for lv in range(4):
        [cyl(1.74+i*.255,.94,.14+lv*.49,.085,.22,r.choice(['#c98a2b','#2f6f5c','#a4553f','#e6decb']),9) for i in range(5)]
    area((-1.0,-1.6,2.6),(0,.2,1),1.4,62,'#fff0d8'); area((1.6,-.4,2.8),(.6,1.1,1.3),1,16,'#fff0d8'); cam((.02,-2.55,2.02),(-.02,.35,1.30),33)
def four_rooms():
    world('#3c4d55',.45); X_=[-2.55,-.85,.85,2.55]; H=[(x-.45,x+.45,0,2.56) for x in X_]; wall(-4.5,4.5,0,3.1,1.0,.18,'#6f9181',H); [box((p+q)/2,.965,0,q-p,.03,.16,'#e9e0cb') for p,q in zip([-4.5]+[x+.53 for x in X_],[x-.53 for x in X_]+[4.5])]; box(0,.965,3.0,9,.07,.1,'#e9e0cb'); ground(-4.5,4.5,-3,1.2,.7,['#7d5d45','#73543d'],jit=0,seed=2); box(0,-.35,.0,9.2,1.5,.012,'#7b3a33'); [box(0,-.35+s*.68,.0,9.2,.05,.016,'#d8b160') for s in(-1,1)]
    for i,x in enumerate(X_):
        on=i==3; frame(x-.53,x+.53,-.08,2.64,.99,'#efe8d6',.08,.22); box(x,.99,2.10,.90,.2,.07,'#efe8d6'); box(x,1.04,2.18,.88,.02,.38,mat('#ffd27a',emit=2.6) if on else mat('#22313a',.15,spec=.8)); box(x,1.02,2.18,.03,.05,.38,'#efe8d6')
        box(x,1.05,.022,.89,.05,2.075,'#8a5f3f'); [box(x+a*.21,1.02,z,.33,.02,h,'#99704c',.012) for a in(-1,1) for z,h in((.16,.70),(1.0,.92))]; ico(x+.35,.985,1.0,.035,'#d8b160',sub=0); box(x,1.012,1.50,.20,.03,.20,'#f4eede',.01); text(str(i+1),x,.993,1.60,.17,'#1d2a25')
        if on: box(x,1.10,.0,.90,.02,.024,mat('#ffd27a',emit=30)); area((x,1.02,.03),(x,-.6,0),.05,5,'#ffcf7a'); area((x,.90,2.37),(x,-1.5,.4),.3,14,'#ffcf7a')
        if i<3: 
            u=x+.85; lathe([(.02,0),(.09,.14),(.085,.14),(.015,.01)],mat('#f2dfb5',emit=.8),(u,.90,2.02),8); box(u,.95,1.98,.05,.10,.10,'#c79a45'); point((u,.85,2.25),4,'#ffd9a0',.05)
    box(-1.7,.78,0,.50,.32,.74,'#7a5233',.012); lathe([(.05,0),(.08,.1),(.04,.2),(.05,.24)],'#c7a24a',(-1.7,.78,.74),9); model('house','Houseplant_4',1.7,.72,0,0,h=.85,col={'Black':'#c9a24a','Plant_Green':'#3f7d52'})
    area((0,-3.2,2.9),(0,1,1.2),3,75,'#cfe0f2'); cam((0,-5.6,1.62),(0,1,1.42),37); return .25
def two_interviews():
    world('#2b4259',.6,'#13263a'); ground(-3.4,3.4,-9,60,1.3,[mat(c,.45,spec=.5) for c in('#3a444b','#353f46','#3f494f')],jit=.25)
    for s in(-1,1): box(s*5.2,25,0,3.6,70,.15,'#6d757a',.02)
    for i in range(16): box(0,-6+i*3.4,.003,.13,1.7,.006,'#b9c0b8')
    r=random.Random(8); wc=[('plaster','#b9a98a'),('brick','#8a4f3c'),('plaster','#9fa79a'),('plaster','#c2b7a0'),('brick','#7d5546'),('plaster','#a89482')]; shops=[None,('BAKERY','#2f5d4c'),None,('BOOKS','#5b3a34',1),None,('CAFE','#2c4a5e',1)]; k=0
    for s in(-1,1):
        y=-4 if s<0 else -1.5
        while y<62:
            w=r.choice((7.05,9.4,9.4,11.75)); st,c=wc[k%6]; cityhouse(s*6.9,y+w/2,.15,-90*s,w,9,r.choice((3,4,4)),st,c,trim='#cfc8b8',frame='#d9d5ca',roof=r.choice(('#7a4334','#4a5257')),seed=k+3,shop=shops[(k*5+1+(2 if s>0 else 0))%6],lit=.20 if y>3 else .12,glow=1.5); y+=w; k+=1
    for i,(s,y) in enumerate(((1,4.5),(-1,13),(1,22),(-1,32))):
        tube([(s*3.75,y,0),(s*3.75,y,4.6),(s*3.5,y,5.0),(s*2.8,y,5.1)],.055,'#2c363a',8); box(s*2.75,y,5.0,.55,.22,.1,'#2c363a'); box(s*2.75,y,4.97,.42,.16,.03,mat('#ffdca0',emit=14 if i else 6)); spot((s*2.75,y,4.95),(s*2.3,y,0),[150,330,420,420][i],125,'#ffcf8c',.9,.12)
    # the van drives away: a colour between grey and green
    rear(model('veh','Van',-1.35,8.4,0,180,l=5.1,col={'body dark blue':'#5e6d66','rear lights':'#5e6d66','body white':'#7d8782'}),'Van',('#ff2a1c',9)); [point((-1.35+s*.85,5.6,.95),7,'#ff3a26',.1) for s in(-1,1)]; [spot((-1.35+s*.7,11.2,.7),(-1.35+s*.9,20,0),260,60,'#ffeac0') for s in(-1,1)]
    person('female',clothes='female_casualsuit01',palette=('#d8a24a','#3a4a5c'),hair='ponytail01',haircol='#5a3521',skin='#dba682',shoes='shoes03',pose={**STAND,'head':('rot',(0,0,6))},at=(3.95,2.1,.15),turn=200)
    rear(model('veh','Hatchback',2.5,12.5,0,180,l=4.1,col={'body dark yellow':'#44545c'}),'Hatchback'); rear(model('veh','Sedan',2.5,19,0,180,l=4.6,col={'body grey':'#5a4a44'}),'Sedan')
    area((6,-5,4),(3.6,1,1),2,60,'#b9d2f0'); area((-6,-6,7),(0,7,1),5,420,'#a9c4e8'); cam((2.1,-4.6,2.15),(.95,6,1.25),31); return 1.55
def warn_sign(x,y,z,h,rz=0): # triangle with a red border and the crossroads symbol, on a pole
    tri=lambda s:[(s*math.sin(a)*1,s*math.cos(a)) for a in(0,2*math.pi/3,4*math.pi/3)]
    def rnd(s,k): # triangle with cut corners
        p=tri(s); q=[]
        for i in range(3): a,b,c=p[i-1],p[i],p[(i+1)%3]; q+=[tuple(b[j]+(a[j]-b[j])*k for j in(0,1)),tuple(b[j]+(c[j]-b[j])*k for j in(0,1))]
        return q
    with grab() as G:
        cyl(0,.05,0,.045,h+.38,'#9aa5a3',10); poly(rnd(.62,.07),.03,'#c9302a',(0,0,h),(90,0,0)); poly(rnd(.435,.05),.004,'#fbf9f2',(0,-.031,h),(90,0,0)); box(0,-.038,h-.17,.085,.006,.40,'#15191a'); box(0,-.038,h-.055,.31,.006,.075,'#15191a'); box(0,.03,h-.32,.12,.04,.06,'#6f7a78')
    return group(G.objs,(x,y,z),rz)
def speed_sign():
    world('#cfe2ea',.8,'#7fb2d0'); sun(44,215,3.3,'#ffecc9',2); W=3.3; ground(-60,60,-26,70,1.5,['#566167','#515c62','#5b666c'],lambda x,y:0,.28)
    for sx in(-1,1):
        for sy in(-1,1):
            pts=[(W,W+1.2),(W+.35,W+.35),(W+1.2,W),(26,W),(26,26),(W,26)]; poly([(sx*a,sy*b) for a,b in pts],.14,'#c3c2b4'); [box(sx*(W+.6+i*1.5),sy*(W+.02),.0,1.44,.16,.16,'#a9a89c') or box(sx*(W+.02),sy*(W+.6+i*1.5),.0,.16,1.44,.16,'#a9a89c') for i in range(1,15)]
    m=mat('#eceee6',.6)
    for i in range(7): q=-2.7+i*.9; [box(q,s*(W+1.2),.004,.5,1.9,.008,m) for s in(-1,1)]; [box(s*(W+1.2),q,.004,1.9,.5,.008,m) for s in(-1,1)]
    for i in range(7): 
        for s in(-1,1): box(0,s*(7+i*2.6),.004,.13,1.3,.008,m); box(s*(7+i*2.6),0,.004,1.3,.13,.008,m)
    for s in(-1,1): box(-s*1.65,s*(W+2.55),.004,3.1,.3,.008,m); box(s*(W+2.55),s*1.65,.004,.3,3.1,.008,m)
    q=W+3.0
    cityhouse(q+5.9,q,.17,0,11.8,11.8,3,'plaster','#e6d3a8',trim='#f3ecdb',roof='#a34d33',seed=4,shop=('BAKERY','#2f6b57',1),sides='fl'); cityhouse(-q-5.9,q,.17,0,11.8,11.8,3,'brick','#a4583f',trim='#efe8d8',roof='#4a5257',seed=8,shop=('CAFE','#28483d'),sides='fr')
    for k,(x,w,st,c,f) in enumerate(((-1,9.4,'plaster','#c9d3c2',3),(1,9.4,'brick','#94503c',4),(-1,9.4,'plaster','#e6cdb8',4),(1,9.4,'plaster','#d5dadb',3),(-1,9.4,'brick','#8d5a48',3),(1,9.4,'plaster','#e3d6b8',4))): cityhouse(x*q,q+11.8+(k//2)*9.4+4.7,.17,-90*x,w,10,f,st,c,seed=20+k,roof=('#a34d33','#4a5257','#98472f')[k%3])
    for k in range(3): cityhouse(-q-11.8-4.7-k*9.4,q,.17,0,9.4,10,(4,3,4)[k],('plaster','plaster','brick')[k],('#dfe0d2','#e3c9a4','#9a5a44')[k],seed=30+k,shop=(None,('BOOKS','#3a4a66'),None)[k]); cityhouse(q+11.8+4.7+k*9.4,q,.17,0,9.4,10,(3,4,3)[k],('plaster','brick','plaster')[k],('#c7d0cf','#94503c','#e6d9bd')[k],seed=40+k)
    for i,(x,y,h) in enumerate(((-4.7,16.5,4.6),(4.7,19,4.8),(-14.4,4.7,4.4),(15,4.7,4.2),(4.7,30,5),(-4.7,29,5))): tree(x,y,.15,h,i+1)
    model('veh','Hatchback',-1.65,9.5,0,0,l=4.1,col={'body dark yellow':'#c98a2b'}); model('veh','Sedan',-8.6,-1.65,0,90,l=4.6,col={'body grey':'#7f97a3'}); model('veh','SUV',8.6,1.65,0,-90,l=4.6,col={'body dark purple':'#a4392f'})
    group([warn_sign(0,0,0,2.1,0)],(4.45,-5.2,.14),24,1.3); cam((8.8,-15.6,7.2),(1.2,-.4,2.05),35)
def hospital(name,pct,x,cl,seed):
    """A modern hospital wing: light render, green cladding between the windows, a glass entrance under a canopy, plant on the flat roof."""
    r=random.Random(seed); B=Batch(); w=mat('#f0eee6'); pl=plaster('#e9e7de'); al='#c9d0cd'; W,H0,H=9.4,3.6,3.05; n=6; s=W/n; fr='#f7f6f0'
    for k in range(3):
        z=0 if k==0 else H0+(k-1)*H; hk=H0 if k==0 else H
        a0=1 if k==0 else 0
        if k==0: # ground floor: entrance hall in the middle, windows on both sides
            B.face([(-W/2,0,0),(-2.4,0,0),(-2.4,0,hk),(-W/2,0,hk)],pl); B.face([(2.4,0,0),(W/2,0,0),(W/2,0,hk),(2.4,0,hk)],pl); B.face([(-2.4,0,3.0),(2.4,0,3.0),(2.4,0,hk),(-2.4,0,hk)],pl)
            B.face([(-2.4,.5,0),(2.4,.5,0),(2.4,.5,3.0),(-2.4,.5,3.0)],mat('#6f97a0',.07,spec=1)); [B.box(q-.035,q+.035,.38,.5,0,3.0,fr) for q in(-2.36,-1.55,-.78,0,.78,1.55,2.36)]; B.box(-2.4,2.4,.38,.5,2.28,2.36,fr); [B.face([(q,0,0),(q,.5,0),(q,.5,3),(q,0,3)],w) for q in(-2.4,2.4)]
            for c in(-3.75,3.75): B.face([(c-.75,-.004,.95),(c+.75,-.004,.95),(c+.75,-.004,2.65),(c-.75,-.004,2.65)],mat('#4d727d',.08,spec=1)); [B.box(a,b,-.05+.006*(b-a>.2),.0,c0,c1,fr) for a,b,c0,c1 in((c-.78,c-.70,.92,2.68),(c+.70,c+.78,.92,2.68),(c-.78,c+.78,.92,1.0),(c-.78,c+.78,2.6,2.68),(c-.03,c+.03,.92,2.68))]; B.box(c-.86,c+.86,-.13,0,.84,.92,al)
        else:
            for i in range(n):
                a,b=-W/2+i*s,-W/2+(i+1)*s; c=(a+b)/2; q=.52; zz=z+.95; h=1.55; g=.16
                for f in([(a,0,z),(c-q,0,z),(c-q,0,z+hk),(a,0,z+hk)],[(c+q,0,z),(b,0,z),(b,0,z+hk),(c+q,0,z+hk)],[(c-q,0,z),(c+q,0,z),(c+q,0,zz),(c-q,0,zz)],[(c-q,0,zz+h),(c+q,0,zz+h),(c+q,0,z+hk),(c-q,0,z+hk)]): B.face(f,pl)
                B.face([(c-q,g,zz),(c+q,g,zz),(c+q,g,zz+h),(c-q,g,zz+h)],mat(r.choice(('#4d727d','#557c86','#456873')),.08,spec=1)); [B.face(f,w) for f in([(c-q,0,zz),(c-q,g,zz),(c-q,g,zz+h),(c-q,0,zz+h)],[(c+q,g,zz),(c+q,0,zz),(c+q,0,zz+h),(c+q,g,zz+h)],[(c-q,0,zz+h),(c-q,g,zz+h),(c+q,g,zz+h),(c+q,0,zz+h)])]
                if r.random()<.6: v=r.uniform(.25,.7); B.face([(c-q,g-.012,zz+h*(1-v)),(c+q,g-.012,zz+h*(1-v)),(c+q,g-.012,zz+h),(c-q,g-.012,zz+h)],mat('#c4cfcc',.5))
                [B.box(x0,x1,g-.07+.006*(x1-x0>.2),g-.015,z0,z1,fr) for x0,x1,z0,z1 in((c-q,c-q+.06,zz,zz+h),(c+q-.06,c+q,zz,zz+h),(c-q,c+q,zz,zz+.06),(c-q,c+q,zz+h-.06,zz+h),(c+.08,c+.14,zz,zz+h))]; B.box(c-q-.06,c+q+.06,-.10,.02,zz-.07,zz,al)
                if i<n-1: B.box(b-.24,b+.24,-.03,0,zz,zz+h,cl) # cladding between two windows
            B.box(-W/2,W/2,-.02,0,z-.03,z+.03,al)
    T=H0+2*H; [B.face(f,pl) for f in([(W/2,0,0),(W/2,9,0),(W/2,9,T),(W/2,0,T)],[(-W/2,9,0),(-W/2,0,0),(-W/2,0,T),(-W/2,9,T)],[(-W/2,0,T),(W/2,0,T),(W/2,9,T),(-W/2,9,T)])]; B.box(-W/2-.08,W/2+.08,-.10,9.05,T,T+.42,al)
    B.box(-W/2-.02,W/2+.02,-.04,0,0,.35,'#9aa19d'); B.box(-2.9,2.9,-2.5,.1,2.95,3.20,cl); B.box(-2.95,2.95,-2.55,.1,3.20,3.27,fr); [B.box(q-.07,q+.07,-2.35,-2.21,.0,2.95,al) for q in(-2.7,2.7)]; B.box(-3.2,3.2,-2.9,0,0,.10,'#c3c2b4')
    B.box(2.6,4.0,3,5,T+.42,T+1.5,'#a9b2ae'); B.box(-4.0,-2.9,4,5.2,T+.42,T+1.2,'#b7bfbb')
    with grab() as G:
        B.build(); box(0,.25,T+.42,7.4,.18,1.9,'#f8f5ea',.03); [box(q*2.9,.55,T+.42,.1,.5,.7,'#8d9995') for q in(-1,1)]; text(name,-1.25,.14,T+1.38,.80,'#1d2a25'); text(pct,2.15,.14,T+1.38,1.12,'#1f5b48'); text('HOSPITAL',0,-2.57,3.08,.30,'#f8f5ea')
        # white H on a blue sign, the usual road sign for a hospital
        box(-3.95,-3.55,0,.09,.09,1.9,'#8d9995'); box(-3.95,-3.56,1.75,1.0,.07,1.0,'#2b67a3',.02); text('H',-3.95,-3.60,2.25,.82,'#ffffff')
    return group(G.objs,(x,0,0))
def ambulance(x,y,z):
    e=model('veh','Ambulance',x,y,z,90,l=4.9,col={'body red':'#c98a2b','flashers siren red':('#4a9be0',1.5),'body white':'#f4f2ea'}); bpy.context.view_layer.update(); C=[]
    for o in bpy.data.objects: # the cross on the side is a protected emblem: paint it over and write the word instead
        q=o
        while q.parent: q=q.parent
        if q!=e or o.type!='MESH': continue
        n=[s.material.name.lower().split('.')[0] if s.material else '' for s in o.material_slots]
        if 'body red' in n and 'body white' in n:
            for p in o.data.polygons:
                c=o.matrix_world@p.center
                if p.material_index==n.index('body red') and c.z>z+1.05: p.material_index=n.index('body white'); C.append(c)
    print('cross',len(C)); c=[c for c in C if c.y<y]; lo=min(v.y for v in c); cx=sum(v.x for v in c)/len(c); cz=sum(v.z for v in c)/len(c); text('AMBULANCE',cx+.42,lo-.03,cz,.38,'#1f5b48')
def two_hospitals():
    world('#cfe2ea',.85,'#8fbad2'); sun(42,212,3.2,'#ffecc9',2); ground(-24,24,-16,24,1.6,['#7ba65e','#739d57','#83ad66'],jit=.28); ground(-24,24,-8.6,-4.9,1.2,['#566167','#515c62'],lambda x,y:.03,jit=.0); [box(-22+i*2.4,-6.75,.035,1.3,.12,.006,'#eceee6') for i in range(19)]; box(0,-4.75,0,48,.35,.10,'#c3c2b4'); box(0,-8.75,0,48,.35,.10,'#c3c2b4')
    hospital('NORTH','73%',-5.9,'#3f8a72',2); hospital('SOUTH','92%',5.9,'#3f8a72',5); box(0,-2.6,-.02,30,4.2,.05,'#c9c7ba'); [box(q,-3.9,0,2.6,.7,.42,'#b5b4a8',.02) or hedge(q,-3.9,.40,2.4,.5,.35,3) for q in(-10.4,10.4)]
    for x in(-4.2,6.2):
        ambulance(x,-5.95,.03)
    for i,(x,y,h) in enumerate(((-12.6,-1,5.6),(0,3.5,6.6),(12.6,-1,5.6),(-14,8,8),(14,8,8),(17.5,4,7),(-17.5,4,7),(0,-2.9,3.0))): tree(x,y,0,h,i+2)
    cam((0,-29.5,6.2),(0,-1.2,5.35),41)
CITY_END={} # where each row of the night city stops on the right; spaces.py goes on from there
def the_match():
    world('#2f4b68',.8,'#142a42'); box(0,0,-.05,2.6,1.0,.05,mat('#5f4a3b',.5),.01)
    # the city at night outside the window: rows of houses seen from an upper floor
    r=random.Random(4); cc=['#8f8270','#7d5546','#8b9086','#9a8b74','#6f7a80']; k=0
    for row in range(5):
        x=-31-row*11
        while x<29+row*11: w=r.choice((7.05,9.4,9.4)); cityhouse(x+w/2,38+row*17,-23.5+row*5.4+r.uniform(-.8,.8),0,w,10,r.choice((3,4,4)),'brick' if k%5==1 else 'plaster',cc[k%5],trim='#a39b8a',frame='#bdb7a8',roof=('#5d352a','#3a4349')[r.random()<.4],seed=100+k,lit=.36,glow=1.5); x+=w; k+=1
        CITY_END[row]=x
    for i in range(9): point((-27+i*6.8,34.5,-17),420,'#ffb765',.2)
    wall(-2,2,-.05,2,.40,.12,'#4a6b5e',[(-1.05,1.05,.07,1.3)]); frame(-1.1,1.1,.02,1.35,.38,'#d9cdb2',.05,.08); box(.0,.40,.07,.022,.04,1.2,'#d9cdb2')
    # the card with the trace
    with grab() as G: box(0,0,0,.40,.27,.002,'#f2ecdb'); picture(X.print_card(),.392,.262,(0,0,.0023))
    group(G.objs,(-.01,.012,.001),-3)
    # magnifying glass: a real lens would hide the print from this angle, so the enlarged print is drawn inside the ring; the print on the card is small and lies wholly under the glass
    cx,cy,z=(.055,-.005,.034); R=.112; k=28
    with grab() as G:
        o=raw([(R*math.cos(2*math.pi*i/k),R*math.sin(2*math.pi*i/k),0) for i in range(k)],[tuple(range(k))],'#ffffff'); u=o.data.uv_layers.new(); [setattr(u.data[i],'uv',(.5+.5*math.cos(2*math.pi*i/k),.5+.5*math.sin(2*math.pi*i/k))) for i in range(k)]
        m=bpy.data.materials.new('lens'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(X.print_big()); nt.links.new(t.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.12; b.inputs['Coat Weight'].default_value=.6; o.data.materials.clear(); o.data.materials.append(m)
        tube([((R+.004)*math.cos(2*math.pi*i/k),(R+.004)*math.sin(2*math.pi*i/k),0) for i in range(k)],.0085,mat('#d8b160',.3,.7),8,True); cyl(R+.022,0,-.009,.0085,.03,mat('#d8b160',.3,.7),8,rot=(0,90,0)); lathe([(.010,0),(.014,.015),(.012,.05),(.016,.11),(.012,.14),(0,.145)],mat('#5b3426',.5),(R+.034,0,0),9,(0,90,0))
    g=group(G.objs,(cx,cy,z)); g.rotation_euler=(0,math.radians(7),math.radians(-38))
    with grab() as G: cyl(0,0,0,.0048,.12,mat('#1f5b48',.35),8); cyl(0,0,-.016,.001,.016,mat('#c9d2ce',.3,.7),8,.0046)
    group(G.objs,(-.29,-.06,.006)).rotation_euler=(math.radians(-90),0,math.radians(-14))
    area((-.55,-.55,1.0),(0,0,0),.4,14,'#ffe4b8'); sun(35,150,.5,'#9dc0ea',5); cam((0,-.58,.42),(.01,.10,.118),31); return .45
# ---- the memory palace: four stops of one route, put together on one sheet by render.py ----------------------------
def sticker(path,w,h,loc,rot): # a flat image with see-through parts
    o=picture(path,w,h,loc,rot); m=o.data.materials[0]; nt=m.node_tree; t=[n for n in nt.nodes if n.type=='TEX_IMAGE'][0]; nt.links.new(t.outputs['Alpha'],nt.nodes['Principled BSDF'].inputs['Alpha']); return o
# What sticks in memory is a thing that behaves like a person: thin arms and legs, white gloves, shoes, no face.
INK_='#22292b'
def limb(a,b,bend=(0,0,0),r=.021): # a soft arm or leg from a to b; bend moves the elbow or the knee
    a,b=Vector(a),Vector(b); m=(a+b)/2+Vector(bend)*2; tube([tuple(a*(1-u)**2+m*(2*u*(1-u))+b*u*u) for u in[k/9 for k in range(10)]],r,INK_,8)
def glove(p,s=(1,1,1)): ico(*p,.052,'#f4eede',s,2,0)
def shoe(x,y,z,turn=0): # the toe points to +y
    with grab() as G: ico(0,.035,.040,.075,'#7a3b2a',(.78,1.45,.62),2,0); box(0,.03,0,.105,.20,.018,'#2b1d17',.006)
    group(G.objs,(x,y,z),turn)
def palace_door(): # a bottle of milk has come to stay: suitcase in one hand, the other on the bell
    world('#9fb7bd',.8); bricks(-3,3,.0,3.0,.0,[(-.55,.55,.0,2.30)]); wall(-3,3,0,3,.06,.1,'#cdbfa8',[(-.55,.55,0,2.30)]); frame(-.53,.53,.10,2.28,.0,'#f1ead9',.10,.16); model('house','Door_5',0,.10,.16,0,h=2.05,col={'Wood':'#22604d','Metal':'#d8b160'})
    box(.25,-.40,0,2.3,.90,.16,'#a9a396',.012); ground(-4,4,-3,.05,.6,['#b9b2a1','#aea695','#c3bcab'],jit=.05,seed=3); box(-.02,-.36,.16,.92,.46,.014,'#7a5a3a',.004)
    box(.80,-.022,1.33,.12,.03,.23,mat('#d8b160',.35,.6),.012); cyl(.80,-.052,1.445,.026,.02,'#f4eede',14,rot=(90,0,0))
    # an old glass pint: two thirds body, a shoulder, a narrow neck with a lip and a foil cap
    bx,by,z=.36,-.42,.50; k=1.0; lathe([(0,0),(.17,.0),(.205,.03),(.212,.10),(.212,.62),(.205,.70),(.175,.80),(.125,.90),(.100,.97),(.096,1.05)],mat('#fbfaf4',.16,spec=.8),(bx,by,z),28); lathe([(.096,1.04),(.112,1.055),(.114,1.085),(.104,1.10)],mat('#eef4f2',.1,spec=1),(bx,by,z),28); lathe([(.118,1.075),(.120,1.115),(.108,1.135),(0,1.138)],mat('#b8473a',.3,.5),(bx,by,z),20)
    lathe([(.128,.905),(.146,.925),(.140,.965),(.112,.985)],'#2f6f9a',(bx,by,z),20); tube([(bx-.09,by-.125,z+.94),(bx-.13,by-.215,z+.80),(bx-.125,by-.235,z+.62)],.034,'#2f6f9a',6)
    limb((bx-.09,by,z+.03),(bx-.10,by,.22),(-.02,-.02,0),.026); limb((bx+.09,by,z+.03),(bx+.10,by,.22),(.02,-.02,0),.026); shoe(bx-.10,by-.02,.16,8); shoe(bx+.10,by-.02,.16,-8)
    limb((bx+.20,by+.02,z+.70),(.80,-.115,1.445),(.09,-.05,-.13)); glove((.80,-.125,1.44),(.9,1,.9)); tube([(.80,-.12,1.445),(.80,-.066,1.445)],.016,'#f4eede',8)
    hx,hy=bx-.42,by-.10; limb((bx-.20,by,z+.68),(hx,hy,.72),(-.07,-.02,.05)); glove((hx,hy,.71),(1.1,.9,.8))
    box(hx,hy,.16,.52,.17,.40,'#a4653a',.03); [box(hx+q*.15,hy,.155,.045,.182,.41,'#5b3426',.006) for q in(-1,1)]; [box(hx+q*.15,hy-.093,.44,.05,.012,.05,mat('#d8b160',.35,.6),.004) for q in(-1,1)]; tube([(hx-.075,hy,.55),(hx-.065,hy,.62),(hx,hy,.655),(hx+.065,hy,.62),(hx+.075,hy,.55)],.014,'#5b3426',6); [ico(hx+u,hy-.088,v,.036,c,(1,.12,1),1,0) for u,v,c in((-.02,.40,'#d8a93f'),(.045,.29,'#3f7d6e'),(-.045,.25,'#b8473a'))]
    model('house','Houseplant_4',-1.12,-.40,.0,0,h=.95,col={'Black':'#a4553f','Plant_Green':'#3f7d52'}); sun(44,205,2.6,'#ffe9c8',3); area((-1.6,-3,2.6),(0,0,1),2,60,'#eaf2f5'); cam((-.75,-4.1,1.55),(.08,-.1,1.02),39); return .1
def palace_mirror(): # a battery puts its bow tie straight before it goes out
    world('#41564f',.55); wall(-3,3,0,3,.5,.1,'#4f7d6e'); wall(-3,3,0,.72,.47,.04,'#e9e0cb'); box(0,.455,.72,6,.05,.05,'#f3ecda'); [box(-2.6+i*.65,.45,.14,.50,.02,.48,'#ddd3bb',.012) for i in range(9)]; ground(-3,3,-3,.5,.7,['#8a6446','#7f5b3f'],jit=0); box(0,-4.2,0,9,.1,4,mat('#7fa090',emit=.25))
    n=30; gold=mat('#d8a93f',.3,.65); mx,mz=.43,1.42; oval=lambda a,b,y:[(mx+a*math.cos(6.283*i/n),y,mz+b*math.sin(6.283*i/n)) for i in range(n)]; raw(oval(.42,.60,.455),[tuple(range(n))],mat('#dfe9e6',.02,1)); tube(oval(.44,.62,.45),.032,gold,8,True); tube(oval(.485,.665,.462),.014,gold,6,True); lathe([(0,0),(.05,.02),(.03,.07),(0,.11)],gold,(mx,.44,2.11),8)
    with grab() as G: # an AA cell, 14.5 : 50.5, gold top third, a small raised contact; it faces -y here
        z,R=.40,.165; H=R*2*50.5/14.5; cyl(0,0,z,R,H*.68,mat('#1d2a2c',.35,.2),28); cyl(0,0,z+H*.68,R,H*.29,mat('#d39a3a',.28,.6),28); cyl(0,0,z+H*.97,R*.88,.016,mat('#cfd6d2',.25,.8),24); cyl(0,0,z+H*.97+.016,R*.34,.045,mat('#cfd6d2',.25,.8),16); cyl(0,0,z-.014,R*.93,.016,mat('#cfd6d2',.25,.8),24)
        for f in(1,-1):
            with grab() as K: text('AA',0,-R-.001,z+H*.40,.12,'#f4eede'); text('+',0,-R-.001,z+H*.80 if f<0 else z+H*.86,.17,'#1d2a2c')
            group(K.objs,(0,0,0),0 if f>0 else 140)
        ty=z+H*.70; [raw([(0,-R-.03,ty-.022),(0,-R-.03,ty+.022),(q*.135,-R-.035,ty+.072),(q*.150,-R-.015,ty),(q*.135,-R-.035,ty-.072)],[(0,1,2,3,4) if q<0 else (4,3,2,1,0)],'#b8473a').modifiers.new('t','SOLIDIFY').__setattr__('thickness',.03) for q in(-1,1)]; ico(0,-R-.045,ty,.030,'#8f3329',(1,.8,1.1),1,0)
        for q in(-1,1): limb((q*R*.95,0,z+H*.60),(q*.135,-R-.07,ty-.02),(q*.19,-.02,-.10)); glove((q*.140,-R-.065,ty-.01),(.9,.9,1)); limb((q*.07,0,z),(q*.08,0,.06),(q*.015,-.01,0),.026)
    group(G.objs,(.80,-.14,0),180+14); shoe(.72,-.12,0,14); shoe(.88,-.16,0,2)
    # an umbrella stand and a coat on its hook: the battery is about to leave
    lathe([(.11,0),(.12,.02),(.125,.50),(.115,.50),(.11,.03)],'#1f5b48',(-.72,.24,0),14); [(tube([(-.72+u,.24,.10),(-.72+u*2.2,.24+v,.80)],.012,'#7a4d2c',6),tube([(-.72+u*2.2,.24+v,.80),(-.72+u*2.3,.24+v,.90),(-.72+u*2.3-.05,.24+v,.94),(-.72+u*2.3-.09,.24+v,.90)],.013,'#7a4d2c',6),lathe([(.014,.0),(.036,.10),(.030,.42),(.012,.52)],c,(-.72+u*1.45,.24+v*.4,.20),8)) for u,v,c in((-.03,.02,'#b8473a'),(.035,-.02,'#2f6f9a'))]
    area((-1.6,-2.6,2.6),(.1,.2,1.2),1.3,66,'#ffe7c4'); area((2.9,-1.5,1.8),(.6,-.1,1.2),1.2,40,'#cfe4ef'); area((.2,.0,2.7),(.6,-.1,1.2),.6,12,'#ffe7c4'); cam((-.95,-3.45,1.62),(.34,.10,1.01),40); return .25
def palace_stairs(): # a postage stamp climbs home with a letter under its arm. A real flight: 17.5 cm up, 27 cm along, the treads stick out 2.5 cm, the rail 90 cm above them
    world('#c9d4cf',.7); N,U,T,w=11,.175,.27,1.0; x0,x1=-w/2,w/2; wood=mat('#9a6a40',.45); white='#f2ecdd'; r=random.Random(8)
    ground(-3,3,-3,.3,.6,['#8a6446','#7f5b3f','#84603f'],jit=0,seed=2); box(-.62,1.5,0,.2,12,4.4,'#7fa494'); box(0,T*N+1.2,0,12,.1,5,'#8fb0a1'); box(3,T*N+1.13,0,6,.04,.16,white); box(-.51,-1.6,0,.03,3.3,.15,white); ground(.4,5,.3,4.2,.6,['#8a6446','#7f5b3f','#84603f'],jit=0,seed=5); model('house','Houseplant_7',1.62,2.7,0,0,h=1.25,col={'Black':'#a4553f'}); frame(1.25,2.05,1.45,2.35,T*N+1.12,'#7a4d2c',.06,.05); box(1.65,T*N+1.13,1.45,.8,.02,.9,'#efe6d0'); poly([(-.3,0),(-.1,.28),(.02,.12),(.14,.36),(.32,0)],.01,'#3f7d6e',(1.65,T*N+1.11,1.60),(90,0,0)); ico(1.85,T*N+1.11,2.14,.05,'#d8a93f',(1,.2,1),2,0)
    for i in range(N):
        y=i*T; z=(i+1)*U; box(0,y+T/2+.02,i*U,w,T+.02,U-.03,white); box(.012,y+T/2-.012,z-.035,w+.05,T+.028,.035,wood,.007)
    side=[(-.02,0)]+[q for i in range(N) for q in((i*T,(i+1)*U-.035),((i+1)*T,(i+1)*U-.035))]+[(N*T,0)]; o=poly(side,.03,white,(x1+.03,0,0),(90,0,90)) # the closed side of the flight
    rail=mat('#7a4d2c',.35); X1=x1-.02; top=lambda y:(y/T+1)*U+.90
    for i in range(N):
        for k in(.25,.75): y=(i+k)*T; z=(i+1)*U; box(X1,y,z,.028,.028,top(y)-z-.02,white)
    tube([(X1,-.02,top(-.02)),(X1,N*T,top(N*T))],.032,rail,8); box(X1,-.06,0,.10,.10,1.16,rail,.008); box(X1,-.06,1.16,.135,.135,.03,rail,.006); ico(X1,-.06,1.235,.058,rail,sub=1,jit=0); box(X1,-.06,0,.13,.13,.16,rail,.006)
    # the stamp: left foot on the third tread, right foot already on the fifth, one hand on the rail
    c=Vector((.0,3.05*T,1.42)); W_,H_=.66,.80
    with grab() as G: box(0,0,-H_/2+.045,W_-.09,.016,H_-.09,'#f6f0de'); sticker(X.stamp(1),W_,H_,(0,-.0095,0),(90,0,0)); sticker(X.stamp(1),W_,H_,(0,.0095,0),(90,0,180))
    g=group(G.objs,tuple(c)); g.rotation_euler=(math.radians(-9),math.radians(4),math.radians(-7))
    limb((-.17,3.0*T,1.05),(-.17,2.50*T,3*U+.06),(0,.06,0)); shoe(-.17,2.42*T,3*U,0); limb((.14,3.08*T,1.05),(.14,4.42*T,5*U+.06),(0,.20,.16)); shoe(.14,4.36*T,5*U,0)
    ry=4.15*T; limb((.30,3.08*T,1.50),(X1-.01,ry,top(ry)+.045),(.10,.0,-.10)); glove((X1,ry,top(ry)+.045),(.9,1.25,.75))
    limb((-.33,3.02*T,1.48),(-.35,2.75*T,1.16),(-.11,-.06,-.03)); glove((-.35,2.72*T,1.15))
    with grab() as G: box(0,0,-.12,.36,.022,.24,'#efe6d0',.004); [tube([(0,-.013,-.01),(sx*.175,-.013,.112)],.0035,'#a4553f',4) for sx in(-1,1)]; ico(0,-.014,-.012,.024,'#b8473a',(1,.35,1),1,0)
    g=group(G.objs,(-.31,2.62*T,1.20)); g.rotation_euler=(0,math.radians(-14),math.radians(-12))
    area((-.2,-2.6,3.0),(0,1,.9),1.6,95,'#ffeccd'); area((2.6,-1.4,2.4),(0,1.2,1.0),1.5,38,'#dcebf4'); cam((-.30,-2.45,1.72),(.16,.70,1.12),36); return .2
def palace_bed(): # a warm loaf, fast asleep under the quilt
    world('#4a6074',.75,'#1d2c3c'); W=(-1.62,-.72,1.05,2.10); wall(-5,6,0,3,1.12,.1,'#5f8577',[W]); frame(*W,1.10,'#efe8d6',.06,.1); box(-1.17,1.10,1.05,.03,.05,1.05,'#efe8d6'); box(-1.17,1.10,1.56,.9,.05,.03,'#efe8d6'); box(-1.17,3,0,6,.1,4,mat('#24405c',emit=.35)); ico(-1.02,2.6,2.12,.12,mat('#fff3cf',emit=5),sub=2,jit=0); curtain(-1.80,-1.56,.75,2.22,1.02,'#b98a4a',6,.04); curtain(-.78,-.56,.75,2.22,1.02,'#b98a4a',6,.04)
    ground(-5,6,-3,1.12,.7,['#8a6446','#7f5b3f'],jit=0,seed=2); box(.1,-.35,.0,2.9,2.0,.014,'#a4553f',.004); box(.1,-.35,.014,2.7,1.8,.003,'#c98a5a')
    # bed 1.40 x 2.00 m, head against the wall: frame, four legs, headboard with rails, mattress, sheet, two pillows, quilt
    wood=mat('#8a5c3a',.5); bx=.25; yh,yf=1.02,-1.02; [box(bx+sx*.70,y,0,.075,.075,h,wood,.006) for sx in(-1,1) for y,h in((yh,1.18),(yf,.56))]; box(bx,yh,1.06,1.48,.055,.10,wood,.012); box(bx,yh,.52,1.36,.035,.50,'#99693f',.01); [box(bx-.45+i*.30,yh-.022,.56,.20,.02,.42,'#a5754a',.008) for i in range(4)]; box(bx,yf,.24,1.40,.045,.24,wood,.01); [box(bx+sx*.70,0,.24,.045,2.0,.16,wood,.008) for sx in(-1,1)]
    box(bx,0,.36,1.36,1.94,.20,'#efe9dc',.05); mz=.56
    def cushion(cx,cy,z,a,b,h,m,rz=0,tilt=0): # plump in the middle, thin at the seam, four pulled corners
        n=14; vs=[]; 
        for s in(1,-1):
            for j in range(n+1):
                for i in range(n+1): u,v=2*i/n-1,2*j/n-1; e=max(0,(1-u**4)*(1-v**4))**.5; k=1-.07*(1-abs(u*v)); vs.append((a*u*(1-.06*(1-v*v)*0-.05*(v*v<.8)*abs(u)**6),b*v*(1-.05*(u*u<.8)*abs(v)**6),s*h*e*(.92+.10*mnoise.noise(Vector((u*2.3+cx,v*2.3,s))))))
        m0=(n+1)**2; fs=[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)]; return raw(vs,fs+[tuple(m0+k for k in f[::-1]) for f in fs],m,(cx,cy,z),(tilt,0,rz))
    cushion(bx-.33,.74,mz+.105,.33,.23,.10,'#f7f3e9',3,16); cushion(bx+.35,.72,mz+.115,.31,.21,.10,'#f7f3e9',-4,14)
    # the loaf: long, domed, floured, with slashes that opened in the oven and show the pale crumb
    lx=bx-.33; ly=.24; a,b,h=.215,.46,.215; dome=lambda u,v:max(0,1-abs(u)**2.4-abs(v)**2.6)**.5
    cuts=[-.62,-.30,.02,.34,.66]
    def loafz(x,y): u,v=(x-lx)/a,(y-ly)/b; return mz+.02+h*dome(u,v)
    nx,ny=110,220; vs=[];cols=[]
    for j in range(ny+1):
        for i in range(nx+1):
            t=6.283*0; u=2*i/nx-1; v=2*j/ny-1; rr=max(abs(u),abs(v)) or 1; L=math.hypot(u,v) or 1; u2,v2=u*rr/L,v*rr/L; z=h*max(0,1-u2*u2-v2*v2)**.42
            g=min(abs((v2-c)-.22*u2) for c in cuts); e=max(0,1-(u2/.66)**2)**.5; z+=e*(.014*math.exp(-((g-.050)/.018)**2)-.012*math.exp(-(g/.026)**2))+.004*mnoise.noise(Vector((u*6,v*9,0))); vs.append((lx+a*u2,ly+b*v2,mz+.012+z+.10*max(0,v2+.1)**1.4)); cols.append(1 if g<.040*e else 0)
    fs=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]; crust=[f for f in fs if sum(cols[k] for k in f)<2]; crumb=[f for f in fs if sum(cols[k] for k in f)>=2]; raw(vs,crust,mat('#c98039',.6)); raw(vs,crumb,mat('#f1d49a',.85))
    # quilt: lies over the mattress and the loaf, hangs down at the sides and the foot; its top edge is folded back
    q0,q1=yf+.02,.02; nx,ny=60,58; vs=[]
    def quilt(x,y):
        d=max(0,abs(x-bx)-.66); u,v=(x-lx)/(a+.17),(y-ly)/(b+.20); z=mz+.055+.018*mnoise.noise(Vector((x*4,y*4,1)))+.012*mnoise.noise(Vector((x*11,y*9,4))); z=max(z,mz+.05+(h+.055)*max(0,1-u*u-max(0,-v)**2)**1.15); return z+.012*(abs(math.sin((x-bx)*math.pi/.24))**.5*abs(math.sin((y-q0)*math.pi/.24))**.5)
    for j in range(ny+1):
        for i in range(nx+1):
            s=-1+2*i/nx; S=s*(.70+.34); y=q0+(q1-q0)*j/ny; ax=min(abs(S),.70); down=max(0,abs(S)-.70); x=bx+math.copysign(ax+.035*math.sin(min(1,down/.10)*1.57)+.012*math.sin(y*17)*min(1,down/.2),S); vs.append((x,y,quilt(bx+math.copysign(min(ax,.69),S),y)-down))
    fs=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]; o=raw(vs,fs,mat('#2f7a63',.9)); m=o.modifiers.new('t','SOLIDIFY'); m.thickness=.03; m.offset=1
    vs=[];ny=8 # the turned-back edge shows the light lining
    for j in range(ny+1):
        for i in range(nx+1): s=-1+2*i/nx; S=s*(.70+.30); y=q1-.17+.19*j/ny; ax=min(abs(S),.70); down=max(0,abs(S)-.70); e=math.sin(math.pi*min(1,j/ny*1.0))*.018; vs.append((bx+math.copysign(ax+.052*math.sin(min(1,down/.10)*1.57),S),y,quilt(bx+math.copysign(min(ax,.69),S),min(y,q1))+.050+e-down))
    fs=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]; o=raw(vs,fs,mat('#e9d9ae',.9)); m=o.modifiers.new('t','SOLIDIFY'); m.thickness=.022; m.offset=1
    model('house','NightStand_1',1.42,.80,0,0,h=.55,col={'White':'#b98d5f'}); lathe([(.07,0),(.06,.02),(.02,.05),(.018,.20)],mat('#d8a93f',.35,.6),(1.42,.80,.55),12); lathe([(.13,.17),(.085,.36)],mat('#ffe0a6',emit=2.2),(1.42,.80,.55),14); point((1.42,.74,.82),9,'#ffcf8a',.08)
    area((-1.4,-2.2,2.6),(.1,0,.6),1.4,62,'#ffe6c2'); area((-1.2,1.0,1.7),(.2,0,.6),.7,10,'#a9c8ea'); cam((-1.30,-1.75,2.25),(.14,.18,.62),37); return .3
