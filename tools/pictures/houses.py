"""City houses with the parts that real ones have: windows set back in the wall, frames, sills, string courses, a cornice, tiled roofs, chimneys, downpipes, doors and shops.
Seen on the CC0 street panoramas of polyhaven.com (urban_street_01 and 04, cobblestone_street_night, quattro_canti)."""
import bpy, math, random
from mathutils import Vector, Matrix
from kit import mat, M, lin, text, group, grab
class Batch:
    """Collects boxes and faces and turns them into one object, so that a whole street stays quick."""
    def __init__(s): s.v=[]; s.f=[]; s.i=[]; s.m=[]; s.T=Matrix.Identity(4)
    def face(s,pts,m):
        m=M(m)
        if m not in s.m: s.m.append(m)
        n=len(s.v); s.v+=[tuple(s.T@Vector(p)) for p in pts]; s.f.append(tuple(range(n,n+len(pts)))); s.i.append(s.m.index(m))
    def box(s,x0,x1,y0,y1,z0,z1,m):
        a=[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
        for q in((3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)): s.face([a[k] for k in q],m)
    def build(s,loc=(0,0,0),rz=0):
        me=bpy.data.meshes.new('house'); me.from_pydata(s.v,[],s.f); [me.materials.append(m) for m in s.m]; me.polygons.foreach_set('material_index',s.i); me.update(); o=bpy.data.objects.new('house',me); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler[2]=math.radians(rz); return o
_c={}
def _coords(nt,sx=1,sz=1): # (along the wall, height), the same for every side of a house
    N=nt.nodes.new; c=N('ShaderNodeTexCoord'); x=N('ShaderNodeSeparateXYZ'); a=N('ShaderNodeMath'); p=N('ShaderNodeCombineXYZ'); a.operation='ADD'; nt.links.new(c.outputs['Object'],x.inputs[0]); nt.links.new(x.outputs['X'],a.inputs[0]); nt.links.new(x.outputs['Y'],a.inputs[1]); nt.links.new(a.outputs[0],p.inputs[0]); nt.links.new(x.outputs['Z'],p.inputs[1]); v=N('ShaderNodeVectorMath'); v.operation='MULTIPLY'; v.inputs[1].default_value=(sx,sz,1); nt.links.new(p.outputs[0],v.inputs[0]); return v.outputs[0]
def rows(colour,w,h,joint,gap=.012,spread=.14,rough=.9): # bricks and roof tiles
    k=(colour,w,h,joint,gap)
    if k in _c and _c[k].name in bpy.data.materials: return _c[k]
    m=bpy.data.materials.new('rows'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; t=nt.nodes.new('ShaderNodeTexBrick'); c=lin(colour); t.inputs['Color1'].default_value=tuple(q*(1-spread) for q in c[:3])+(1,); t.inputs['Color2'].default_value=tuple(min(1,q*(1+spread)) for q in c[:3])+(1,); t.inputs['Mortar'].default_value=lin(joint); t.inputs['Scale'].default_value=1; t.inputs['Mortar Size'].default_value=gap; t.inputs['Brick Width'].default_value=w; t.inputs['Row Height'].default_value=h
    nt.links.new(_coords(nt),t.inputs['Vector']); nt.links.new(t.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=rough; _c[k]=m; return m
def plaster(colour): # painted render: a little uneven, darker near the ground
    if colour in _c and _c[colour].name in bpy.data.materials: return _c[colour]
    m=bpy.data.materials.new('plaster'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=.55; n.inputs['Detail'].default_value=6; r=nt.nodes.new('ShaderNodeValToRGB'); c=lin(colour); r.color_ramp.elements[0].position=.3; r.color_ramp.elements[1].position=.7; r.color_ramp.elements[0].color=tuple(q*.86 for q in c[:3])+(1,); r.color_ramp.elements[1].color=c
    nt.links.new(_coords(nt,1,.45),n.inputs['Vector']); nt.links.new(n.outputs['Fac'],r.inputs[0]); nt.links.new(r.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.92; _c[colour]=m; return m
WARM=('#ffcf86','#ffdca6','#ffc070','#ffe6bd')
def window(B,r,cx,z,w,h,trim,frame,style,lit,glow,cap):
    """A casement window: glass 14 cm back, two sashes and a transom, sill, surround and sometimes a small cornice."""
    a,b=cx-w/2,cx+w/2; g=.14
    on=r.random()<lit; gl=mat(r.choice(WARM),emit=glow*r.uniform(.6,1.15)) if on else mat(r.choice(('#2c3a42','#34444c','#27343b','#3c4c54')),.08,spec=1)
    B.face([(a,g,z),(b,g,z),(b,g,z+h),(a,g,z+h)],gl)
    for q in(((a,0,z),(a,g,z),(a,g,z+h),(a,0,z+h)),((b,g,z),(b,0,z),(b,0,z+h),(b,g,z+h)),((a,0,z+h),(a,g,z+h),(b,g,z+h),(b,0,z+h)),((a,g,z),(a,0,z),(b,0,z),(b,g,z))): B.face(q,trim)
    k=r.random()
    if k<.55: # curtains or a blind behind the glass
        c=mat('#d9a968',emit=glow*.35) if on else mat(r.choice(('#8f979a','#a39f94','#7f8a8e')),.35,spec=.8); e=g-.012
        if k<.38: [B.face([(x0,e,z+.05),(x1,e,z+.05),(x1-(.10*w if x0==a else 0),e,z+h),(x0+(.10*w if x0!=a else 0),e,z+h)],c) for x0,x1 in((a,a+w*.27),(b-w*.27,b))]
        else: B.face([(a,e,z+h*r.uniform(.45,.8)),(b,e,z+h*.6),(b,e,z+h),(a,e,z+h)][:0] or [(a,e,z+h*.62),(b,e,z+h*.62),(b,e,z+h),(a,e,z+h)],c)
    f=.055; y0,y1=g-.06,g-.015
    u,v=cx-f/2,cx+f/2 # the bars meet but never overlap: two faces in the same place render black
    for x0,x1,z0,z1 in((a,a+f,z,z+h),(b-f,b,z,z+h),(a+f,b-f,z,z+f),(a+f,b-f,z+h-f,z+h),(u,v,z+f,z+h-f),*([(a+f,u,z+h*.70,z+h*.70+f*.9),(v,b-f,z+h*.70,z+h*.70+f*.9)] if h>1.35 else [])): B.box(x0,x1,y0,y1,z0,z1,frame)
    B.box(a-.09,b+.09,-.11,.03,z-.08,z,trim)
    if style!='brick':
        t=.12; [B.box(x0,x1,-.035,.0,z0,z1,trim) for x0,x1,z0,z1 in((a-t,a,z,z+h),(b,b+t,z,z+h),(a-t,b+t,z+h,z+h+t))]
        if cap: B.box(a-t-.06,b+t+.06,-.16,0,z+h+t+.05,z+h+t+.14,trim); B.box(a-t,b+t,-.05,0,z+h+t,z+h+t+.05,trim)
    else: B.box(a-.10,b+.10,-.02,.0,z+h,z+h+.22,trim)
def facade(B,r,L,floors,style,wallm,basem,trim,frame,shop,lit,glow,door=True,pipe=True):
    """One side of a house: L metres wide, looking to -y, its lower left corner at the origin. Returns the height of the eaves."""
    G=3.7 if shop else 3.3; Hs=[G]+[3.15]*(floors-2)+[2.85]*(floors>1); n=max(1,round(L/2.35)); s=L/n; z=0; ww=min(1.12,s*.52); D=r.randrange(n) if door else -1
    for k,Hk in enumerate(Hs):
        m=basem if k==0 else wallm; holes=[]
        for i in range(n):
            c=(i+.5)*s
            if k==0 and i==D: holes.append((c-.62,c+.62,0,2.75,'door'))
            elif k==0 and shop: holes.append((c-s*.44,c+s*.44,.45,2.75,'shop'))
            else: wh=(1.75 if k==1 else 1.6 if k<floors-1 else 1.35) if k else 1.6; zz=.85 if k else 1.05; holes.append((c-ww/2,c+ww/2,zz,zz+wh,'win'))
        # wall around the holes
        xs=[0]; 
        for a,b,z0,z1,t in holes:
            B.face([(xs[-1],0,z),(a,0,z),(a,0,z+Hk),(xs[-1],0,z+Hk)],m)
            if z0>0: B.face([(a,0,z),(b,0,z),(b,0,z+z0),(a,0,z+z0)],m)
            B.face([(a,0,z+z1),(b,0,z+z1),(b,0,z+Hk),(a,0,z+Hk)],m); xs.append(b)
        B.face([(xs[-1],0,z),(L,0,z),(L,0,z+Hk),(xs[-1],0,z+Hk)],m)
        for a,b,z0,z1,t in holes:
            c=(a+b)/2
            if t=='win': window(B,r,c,z+z0,b-a,z1-z0,trim,frame,style,lit*(1 if k else .5),glow,k==1)
            else:
                e=.30 if t=='door' else .16; dk=mat(r.choice(('#24443a','#2b3438','#4a2f26','#273a4a')),.5)
                for q in(((a,0,z0),(a,e,z0),(a,e,z1),(a,0,z1)),((b,e,z0),(b,0,z0),(b,0,z1),(b,e,z1)),((a,0,z1),(a,e,z1),(b,e,z1),(b,0,z1)),((a,e,z0),(a,0,z0),(b,0,z0),(b,e,z0))): B.face(q,trim)
                on=lit>0 and r.random()<(.45 if t=='shop' else .6); gl=mat(r.choice(WARM),emit=glow*.9) if on else mat('#2b3a40',.06,spec=1)
                if t=='door':
                    B.face([(a,e,z0),(b,e,z0),(b,e,2.15),(a,e,2.15)],dk); B.face([(a,e,2.2),(b,e,2.2),(b,e,z1),(a,e,z1)],gl); B.box(a,b,e-.06,e,2.13,2.22,frame); [B.box(x0,x1,e-.05,e,z2,z3,dk) for x0,x1 in((a+.10,c-.06),(c+.06,b-.10)) for z2,z3 in((.18,.80),(.95,1.98))]; B.box(c+.03,c+.07,e-.10,e,1.0,1.14,'#c9a052'); B.box(a-.1,b+.1,-.38,.05,0,.15,'#b5b3a8')
                    [B.box(x0,x1,-.05,0,0,z1+.14,trim) for x0,x1 in((a-.16,a),(b,b+.16))]; B.box(a-.24,b+.24,-.18,0,z1+.12,z1+.26,trim)
                else:
                    B.face([(a,e,z0),(b,e,z0),(b,e,z1),(a,e,z1)],gl); [B.box(x0,x1,e-.07+.006*(x1-x0>.1),e,z2,z3,dk) for x0,x1,z2,z3 in((a,a+.07,z0,z1),(b-.07,b,z0,z1),(a,b,z0,z0+.09),(a,b,z1-.08,z1),(c-.03,c+.03,z0,z1),(a,b,2.15,2.21))]; B.box(a,b,-.05,.02,.0,z0-.02,dk)
        if k==0 and shop:
            c=mat(shop[1],.6); q=[h for h in holes if h[4]=='shop']; a,b=min(h[0] for h in q)-.12,max(h[1] for h in q)+.12
            if len(shop)>2: # striped awning
                w=.42; j=0; x=a
                while x<b-.05: x1=min(b,x+w); cc=mat('#eee6d4') if j%2 else c; B.face([(x,-1.05,2.42),(x1,-1.05,2.42),(x1,-.02,2.98),(x,-.02,2.98)],cc); B.face([(x,-1.05,2.24),(x1,-1.05,2.24),(x1,-1.05,2.42),(x,-1.05,2.42)],cc); x=x1; j+=1
            B.box(a,b,-.10,0,2.92,3.36,c); B.box(a-.04,b+.04,-.16,0,3.36,3.44,trim); B.text=(shop[0],(a+b)/2,-.105,3.14,B.T.copy())
        z+=Hk
        if k==0: B.box(0,L,-.10,0,z-.16,z-.02,trim)
        elif k<len(Hs)-1 and style!='brick': B.box(0,L,-.05,0,z-.07,z+.05,trim)
    if style!='brick' and not shop: [B.box(0,L,-.012,.0,q,q+.03,mat('#8d8a80')) for q in (.55,)]
    B.box(0,L,-.05,.0,0,.45,mat('#8b8a82'))
    # cornice in two steps on small brackets, gutter and downpipe
    B.box(-.02,L+.02,-.14,0,z-.34,z-.20,trim); B.box(-.05,L+.05,-.34,0,z-.08,z+.06,trim); [B.box(x*L/(n*3)-.06,x*L/(n*3)+.06,-.28,0,z-.24,z-.08,trim) for x in range(1,n*3)]
    B.box(-.05,L+.05,-.46,-.32,z+.02,z+.13,'#6f7a7c')
    if pipe: B.box(L-.16,L-.07,-.14,-.05,.1,z,'#6f7a7c'); B.box(L-.16,L-.07,-.40,-.05,z-.06,z+.03,'#6f7a7c')
    return z
def cityhouse(x,y,z,rz=0,w=9,d=10,floors=4,style='plaster',c='#e3d6b8',base=None,trim='#efe9da',frame='#f3efe4',roof='#9a4b35',seed=1,shop=None,lit=0,glow=1.6,sides='f',pitch=.62,dormers=True):
    """A house whose street front runs along x (centre x, front at y, looking to -y before the turn rz). sides: which walls have windows, f r b l."""
    r=random.Random(seed); B=Batch(); B.text=None; wm=rows(c,.24,.078,'#b9ad9c' if style=='brick' else c,.010) if style=='brick' else plaster(c); bm=plaster(base or trim) if style!='brick' or base else wm; T=M(trim); F=M(frame); texts=[]
    side={'f':(w,Matrix.Translation((-w/2,0,0))),'r':(d,Matrix.Translation((w/2,0,0))@Matrix.Rotation(math.pi/2,4,'Z')),'b':(w,Matrix.Translation((w/2,d,0))@Matrix.Rotation(math.pi,4,'Z')),'l':(d,Matrix.Translation((-w/2,d,0))@Matrix.Rotation(-math.pi/2,4,'Z'))}
    H=0
    for k in 'f'+sides.replace('f',''):
        L,B.T=side[k]; H=facade(B,r,L,floors,style,wm,bm,T,F,shop if k in 'fr' and (k=='f' or len(sides)>1) else None,lit,glow,door=k=='f',pipe=k=='f')
        if B.text: texts.append(B.text); B.text=None
    B.T=Matrix.Identity(4); i=.02
    for k in 'rbl': # plain fire walls where no windows were asked for
        if k not in sides: L,B.T=side[k]; B.face([(0,0,0),(L,0,0),(L,0,H),(0,0,H)],wm)
    B.T=Matrix.Identity(4); rm=rows(roof,.26,.20,'#5a3328' if roof!='#4a5257' else '#30373b',.014,.16); o=.36; q=d/2*pitch; hip=len(sides)>1; e=min(w,d)/2 if hip else 0; q=(min(w,d)/2 if hip else d/2)*pitch; rx=w/2-e; ov=.05 if not hip else o; za=H+.02
    A=[(-w/2-ov,-o,za),(w/2+ov,-o,za),(w/2+ov,d+o,za),(-w/2-ov,d+o,za)]
    if hip and d>w: R1,R2=(0,w/2,za+q),(0,d-w/2,za+q); B.face([A[0],A[1],R1],rm); B.face([A[1],A[2],R2,R1],rm); B.face([A[2],A[3],R2],rm); B.face([A[3],A[0],R1,R2],rm)
    else: R1,R2=(-rx,d/2,za+q),(rx,d/2,za+q); B.face([A[0],A[1],R2,R1],rm); B.face([A[1],A[2],R2],rm if hip else wm); B.face([A[2],A[3],R1,R2],rm); B.face([A[3],A[0],R1],rm if hip else wm)
    if not hip: [B.box(*sorted((s*(w/2-.03),s*(w/2+ov+.015))),-.05,d+.05,H-.10,za+.03,T) for s in(-1,1)] # a thin moulding closes the joint between wall and gable
    B.box(min(R1[0],R2[0])-.08,max(R1[0],R2[0])+.08,min(R1[1],R2[1])-.08,max(R1[1],R2[1])+.08,za+q-.03,za+q+.07,mat('#7d3f2e' if roof!='#4a5257' else '#3a4246'))
    if dormers:
        n=max(1,int((w-2*e*.6)/3.2))
        for j in range(n): # dormer windows
            cx=(j-(n-1)/2)*3.0; y0=1.0; zz=za+y0*q/(d/2 if not hip else min(w,d)/2); hh=1.25; dw=.62; on=r.random()<lit
            B.box(cx-dw,cx+dw,y0-.1,y0+1.7,zz-.2,zz+hh,T); B.face([(cx-.42,y0-.115,zz+.12),(cx+.42,y0-.115,zz+.12),(cx+.42,y0-.115,zz+hh-.12),(cx-.42,y0-.115,zz+hh-.12)],mat(r.choice(WARM),emit=glow) if on else mat('#2c3a42',.08,spec=1)); B.box(cx-.03,cx+.03,y0-.15,y0-.1,zz+.12,zz+hh-.12,F)
            B.face([(cx-dw-.12,y0-.3,zz+hh),(cx+dw+.12,y0-.3,zz+hh),(cx,y0-.3,zz+hh+.42)],T); [B.face([(cx+s*(dw+.12),y0-.3,zz+hh),(cx,y0-.3,zz+hh+.42),(cx,y0+2.6,zz+hh+.42),(cx+s*(dw+.12),y0+2.6,zz+hh)],rm) for s in(-1,1)]
    for s in(-1,1): # chimneys with pots
        if r.random()<.8:
            cx=s*(w/2-.55-e*.75); cy=d/2+r.uniform(-.6,.6); B.box(cx-.32,cx+.32,cy-.6,cy+.6,za+q-1.0,za+q+.95,rows('#8f5140',.24,.078,'#a99a8a',.010)); B.box(cx-.38,cx+.38,cy-.66,cy+.66,za+q+.95,za+q+1.05,'#a9a498'); [B.box(cx-.11,cx+.11,cy+k-.11,cy+k+.11,za+q+1.05,za+q+1.35,'#a4563c') for k in(-.3,.3)]
    with grab() as G:
        B.build()
        for t,tx,ty,tz,Tm in texts: o_=text(t,0,0,0,.42,mat('#f6efdc',emit=.5 if lit else 0)); o_.matrix_world=Tm@Matrix.Translation((tx,ty,tz))@Matrix.Rotation(math.pi/2,4,'X')
    return group(G.objs,(x,y,z),rz)
