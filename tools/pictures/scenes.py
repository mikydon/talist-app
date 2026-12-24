# One function per picture, named after the case id. Each returns the exposure. rooftop, gate and petrol are pictures used inside other scenes.
from kit import *
import bmesh
G1='#2a5a47'; CRE='#f1e6cc'
def room(w=9,wall=G1,y=2.2,floor=None,h=4.5):
    box(0,y,0,w,.2,h,mat(wall,.85),0); box(0,y-3.5,-.2,w,7,.2,floor or wood(),0); box(0,y-.13,0,w,.06,.22,mat('#1d4233',.6),.015)
def asphalt(c1,c2,rlo,rhi,scale=3):
    m=mat(c1,.5).copy(); n=m.node_tree; b=n.nodes['Principled BSDF']; t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=5; r=n.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value=.4; r.inputs[2].default_value=.62; r.inputs[3].default_value=rlo; r.inputs[4].default_value=rhi
    q=n.nodes.new('ShaderNodeValToRGB'); q.color_ramp.elements[0].color=lin(c1); q.color_ramp.elements[1].color=lin(c2); g=n.nodes.new('ShaderNodeTexNoise'); g.inputs['Scale'].default_value=90; u=n.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value=.12; u.inputs['Distance'].default_value=.02; co=n.nodes.new('ShaderNodeTexCoord')
    for x in(t,g): n.links.new(co.outputs['Object'],x.inputs['Vector'])
    n.links.new(t.outputs['Fac'],r.inputs[0]); n.links.new(r.outputs[0],b.inputs['Roughness']); n.links.new(t.outputs['Fac'],q.inputs['Fac']); n.links.new(q.outputs['Color'],b.inputs['Base Color']); n.links.new(g.outputs['Fac'],u.inputs['Height']); n.links.new(u.outputs['Normal'],b.inputs['Normal']); return m
def rrect(w,h,r,n=8):
    P=[]
    for cx,cy,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(n+1): a=math.radians(a0+90*i/n); P.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    return P

def dry_rectangle():
    box(0,2,-.2,16,14,.2,asphalt('#23292b','#30383a',.03,.38,1.1),0)
    for x in(-3.6,-1.2,1.2,3.6): box(x,.2,0,.09,3.6,.006,mat('#dfe5df',.35),0)
    box(0,2.35,0,16,.22,.16,mat('#9aa39a',.4),.03); box(0,4.8,0,16,4.7,.12,mat('#33664a',.9,bump=40),0)
    m=asphalt('#8b8d84','#9a9b91',.9,.98,2); o=poly([(x+random.uniform(-.008,.008),y+random.uniform(-.008,.008)) for x,y in rrect(1.35,2.75,.17,5)],.004,m,(0,.15,.003))
    car3(-2.4,.2,0,'#2f7d63',90,1.42); car3(4.8,.3,0,'#c9a24a',90,1.42)
    for i,x in enumerate((-5,-3.1,3.4,5.2)): bush(x,3.6+i%2*.5,.1,.62,i)
    cyl(1.9,2.75,.1,.05,2.0,mat('#aab6b0',.3,.8)); box(1.9,2.6,2.05,.2,.42,.18,mat('#e8ebe6',.4),.04); cyl(1.9,2.36,2.08,.06,.1,mat('#101010',.1),.01,(90,0,0))
    area(-4,6,7,0,0,0,6,900,'#e4f0f0'); world('#9fb4b8',.9); cam((0,-6.9,5.9),(0,.75,.1),46); return .35
def pale_band():
    box(0,-.1,-.2,7,4.0,.2,wood('#8a6340','#6b4a2d'),.05); box(0,2.0,-.2,8,.25,.5,mat('#1c4435',.5),.04)
    box(0,14,-3,60,.1,14,mat('#a8d3d0',1,emit=.9),0)
    for i,(y,c,h) in enumerate(((12,'#6fa88a',1.2),(9,'#4f8f6c',.4),(6.5,'#3a7a58',-.5))): sph(-5+i*5,y,h-6,7,mat(c,1),(2.2,.3,1)); sph(8-i*6,y,h-6.4,7,mat(c,1),(1.8,.3,1))
    sk=mat('#b9794f',.5,coat=.08)
    # a left hand seen from its back, fingers away from the camera: thumb on the right
    F={'little':[(-.42,-.02),(-.62,.72),.105],'ring':[(-.18,.08),(-.28,1.14),.12],'middle':[(.07,.1),(.10,1.30),.124],'index':[(.32,.04),(.45,1.10),.12]}
    ps=[]
    for n,(a,b,r) in F.items():
        d=((b[0]-a[0]),(b[1]-a[1])); ps.append(tube([(a[0]-d[0]*.3,a[1]-d[1]*.35,.2),(a[0],a[1],.27),(a[0]+d[0]*.5,a[1]+d[1]*.5,.29),(b[0],b[1],.14)],r,sk))
        ps.append(sph(b[0],b[1],.14,r,sk)); ps.append(sph(a[0]+d[0]*.5,a[1]+d[1]*.5,.29,r*1.04,sk)); ps.append(sph(a[0],a[1],.27,r*1.1,sk))
    ps+= [tube([(.12,-.8,.2),(.48,-.52,.22),(.72,-.24,.18),(.86,.06,.14)],.132,sk),sph(.86,.06,.14,.13,sk),sph(.36,-.52,.17,.19,sk,(1,1.2,.8)),sph(-.04,-.27,.2,.46,sk,(1.0,1.0,.34)),sph(-.04,-.58,.2,.42,sk,(1.0,1.15,.40)),sph(-.05,-1.15,.2,.33,sk,(1,2.0,.62))]
    for o in ps:
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.convert(target='MESH')
    bpy.ops.object.select_all(action='DESELECT')
    for o in ps: o.select_set(True)
    bpy.context.view_layer.objects.active=ps[0]; bpy.ops.object.join(); o=bpy.context.object; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    d=o.modifiers.new('r','REMESH'); d.mode='VOXEL'; d.voxel_size=.014; d.use_smooth_shade=True; d=o.modifiers.new('s','SMOOTH'); d.factor=.5; d.iterations=60; bpy.ops.object.convert(target='MESH')
    o.data.materials.clear(); o.data.materials.append(sk); o.data.materials.append(mat('#dcae88',.55)); a,b,_=F['ring']; L=math.hypot(b[0]-a[0],b[1]-a[1]); ux,uy=(b[0]-a[0])/L,(b[1]-a[1])/L
    for p in o.data.polygons:
        x,y,z=p.center; t=(x-a[0])*ux+(y-a[1])*uy; s=abs(-(x-a[0])*uy+(y-a[1])*ux)
        if .20<t<.315 and s<.15: p.material_index=1
        p.use_smooth=True
    for n,(a,b,r) in F.items(): an=math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))-90; sph(b[0],b[1]-.0,.14+r*.80,.066,mat('#d39b78',.3,coat=.4),(1,1.3,.4),(-24,0,an))
    sph(.865,.075,.14+.1,.072,mat('#d39b78',.3,coat=.4),(1,1.3,.4),(-20,0,-25))
    cyl(-.05,-1.75,.27,.44,.9,mat('#2b5c48',.85,bump=60),.05,(90,0,0),r2=.47).location=(-.05,-1.65,.3); cyl(-.05,0,0,.40,.2,mat('#f3efe2',.7),.05,(90,0,0)).location=(-.05,-1.17,.29)
    sun(38,-60,3.2,'#ffe9c4',4); area(3,-2,4,0,0,0,3,90,'#cfe9df'); world('#a9cfc9',.55); cam((.12,-4.6,3.5),(.12,.42,.25),62,8,(-.2,.4,.25)); return .35
def flashing_clock():
    room(10,'#2f6350',1.9); box(1.75,1.76,1.55,1.9,.1,1.6,mat(CRE,.5),.03); box(1.75,1.70,1.66,1.66,.04,1.38,mat('#fdeec2',1,emit=2.2),0)
    box(1.75,1.67,1.62,.07,.06,1.45,mat(CRE,.5),.01); box(1.75,1.67,2.3,1.7,.06,.07,mat(CRE,.5),.01)
    for q in(-1,1):
        for i in range(5): cyl(1.75+q*(.98+i*.1),1.58+.03*(i%2),1.2,.075,2.4,mat('#d08f68',.9),.02)
    box(.15,.6,0,2.5,1.2,.95,wood('#8a5f3c','#6b4529'),.05); box(.15,.55,.95,2.7,1.36,.09,wood('#96693f','#75502f'),.035); box(.15,-.02,.45,2.1,.04,.38,wood('#96693f','#75502f'),.02); sph(.15,-.07,.64,.055,mat('#d8b070',.25,1))
    box(-.12,.45,1.04,1.5,.42,.78,mat('#131b19',.3,coat=.6),.11); box(-.12,.235,1.13,1.3,.03,.6,mat('#07100d',.12,coat=1),.02); text('2:40',-.12,.21,1.43,.56,mat('#4fe0a0',.4,emit=2.2),(90,0,0)); point(-.12,-.25,1.4,9,'#6df5b8',.2)
    with grab() as g: box(0,0,0,.4,.05,.74,mat('#101413',.25,coat=.8),.03); box(0,-.027,.04,.35,.01,.66,mat('#cfe6dc',.4,emit=.9),.004); text('9:10',0,-.036,.44,.155,mat('#10231b'),(90,0,0))
    group(g.objs,(1.08,.32,1.04),-12,1,-14); box(1.09,.5,1.04,.42,.1,.1,mat('#d08f68'),.03)
    box(-2.9,.7,0,2.5,2.4,.62,mat('#f0e9d8',.9),.14); box(-3.0,.35,.5,2.5,1.9,.34,mat('#3b8066',.95,bump=25),.15); sph(-2.7,1.35,.86,.62,mat('#fbf6ea',.95),(1.15,.62,.38)); box(-4.0,.7,0,.16,2.6,1.6,wood('#7a5233','#5f3d25'),.05)
    area(2.4,1.3,2.6,-.4,-1,.4,1.3,120,'#ffe3a8'); area(-3,-4,4,0,0,1,3,130,'#dfeee6'); world('#54786a',.45); cam((.1,-5.9,2.4),(.0,.4,1.45),50,5,(-.1,.25,1.4)); return .55
def bricks(x0,x1,z0,z1,y,hole,cols=('#8a5a47','#7d4f3f','#96664f','#84543f')):
    mo=box((x0+x1)/2,y+.14,z0,x1-x0,.16,z1-z0,mat('#a79a86',.95),0); w,h=.42,.17; i=0; z=z0
    bpy.ops.mesh.primitive_cube_add(size=1,location=((hole[0]+hole[1])/2,y+.14,(hole[2]+hole[3])/2)); c=bpy.context.object; c.scale=(hole[1]-hole[0],1,hole[3]-hole[2]); c.hide_render=True; d=mo.modifiers.new('h','BOOLEAN'); d.object=c; d.operation='DIFFERENCE'
    while z<z1:
        x=x0-(.21 if i%2 else 0)
        while x<x1:
            a,b=x,x+w-.025
            if not(b>hole[0] and a<hole[1] and z+h>hole[2] and z<hole[3]): box((a+b)/2,y+.05,z,b-a,.08,h-.025,mat(random.choice(cols),.9),.012)
            else:
                if a<hole[0]-.05: box((a+hole[0])/2,y+.05,z,hole[0]-a,.08,h-.025,mat(random.choice(cols),.9),.012)
                if b>hole[1]+.05: box((b+hole[1])/2,y+.05,z,b-hole[1],.08,h-.025,mat(random.choice(cols),.9),.012)
            x+=w
        z+=h; i+=1
def broken_window():
    H=(-1.35,1.35,.95,2.75); bricks(-3.7,3.7,0,3.4,1.5,H)
    box(0,-.6,-.1,9,4.2,.1,mat('#a9aa9c',.85),0)
    for i in range(6):
        for j in range(4): box(-3.75+i*1.5+(j%2)*.3,-2.1+j*1.02,0,1.46,.98,.03,mat(random.choice(('#b4b5a7','#a6a899','#bcbcae')),.85,bump=30),.015)
    W=mat(CRE,.5)
    for x in(H[0]+.05,H[1]-.05): box(x,1.55,H[2],.12,.24,H[3]-H[2],W,.02)
    for z in(H[2],H[3]-.1): box(0,1.545,z,2.71,.26,.12,W,.02)
    box(0,1.42,H[2]-.1,3.0,.36,.1,W,.03)
    gl=mat('#cfeee6',.02,trans=.85,coat=1); L,R,B,T=-1.22,1.22,1.09,2.62
    for P in ([(L,B),(L+.62,B),(L+.35,B+.42)],[(L,B),(L+.30,B+.5),(L,B+.95)],[(L,T),(L,B+.8),(L+.42,T-.42),(L+.8,T)],[(L+.75,T),(L+1.2,T-.55),(L+1.5,T)],[(R,T),(R-1.0,T),(R-.42,T-.36),(R,T-.75)],[(R,B),(R,B+.45),(R-.42,B+.22),(R-.7,B)],[(L+.8,B),(L+1.05,B+.26),(L+1.3,B)]): poly(P,.02,gl,(0,1.58,0),(90,0,0))
    gs=mat('#c4ece2',.04,trans=.35,coat=1); rn=random.Random(5)
    for i in range(58):
        a=rn.gauss(0,.95); y=1.15-abs(rn.gauss(0,.85)); s=rn.uniform(.07,.27) if i>14 else rn.uniform(.24,.36); n=rn.choice((3,3,4)); q=sorted(rn.uniform(0,6.28) for _ in range(n))
        if max(q)-min(q)<2.6: q=[.2,2.3,4.4]
        poly([(math.cos(t)*s*rn.uniform(.6,1),math.sin(t)*s*rn.uniform(.6,1)) for t in q],.018,gs,(max(-2.6,min(2.6,a)),y,.05+rn.uniform(0,.03)),(rn.uniform(-9,9),rn.uniform(-9,9),0))
    box(0,3.6,0,6,.1,3.6,mat('#3a7059',.9),0); box(0,2.6,-.0,6,2,.02,mat('#8f5b4b',.95),0); box(.1,2.7,.9,2.1,.7,.07,wood(),.02)
    for x in(-.8,1.0): box(x,2.7,0,.08,.6,.9,wood(),.02)
    tube([(.2,2.5,.985),(.45,2.42,.985),(.6,2.6,.985),(.85,2.45,.985),(1.1,2.36,.9),(1.12,2.36,.3)],.016,mat('#111111',.5)); cyl(-.55,2.75,.97,.13,.24,mat('#c98a63',.7),.02,r2=.16); bush(-.55,2.75,1.15,.22,2)
    point(.6,2.7,2.9,55,'#ffd89a',.2); cyl(2.55,.75,.03,.26,.5,mat('#b9694a',.8),.03,r2=.36); bush(2.55,.75,.45,.46,3); cyl(-2.75,.85,.03,.22,.42,mat('#b9694a',.8),.03,r2=.3); bush(-2.75,.85,.38,.38,4)
    sun(42,215,2.6,'#fff0d6',3); area(0,-5,5,0,0,1,5,160,'#cfe6df'); world('#8fb0aa',.5); cam((-.6,-6.7,3.6),(0,.75,1.2),46); return .35
def newspapers():
    H=(.55,3.05,1.0,2.55); 
    for (x,w,z,h) in((-1.45,4.0,0,3.6),(3.7,1.3,0,3.6),(1.8,2.5,0,1.0),(1.8,2.5,2.55,1.05)):
        for i in range(int(h/.2)+1):
            if i*.2<h-.02: box(x,1.6,z+i*.2,w,.12,min(.195,h-i*.2),mat('#e3d8bd',.75),.01)
    box(0,-1.2,-.1,10,5.6,.1,mat('#4f7f62',.95,bump=30),0); box(-1.5,.3,-.05,3.0,2.5,.2,mat('#b7b9aa',.85,bump=30),.04)
    box(-1.5,1.5,.15,1.5,.16,2.65,mat(CRE,.5),.03); box(-1.5,1.42,.15,1.24,.12,2.5,mat('#1f6b50',.35,coat=.5),.02)
    for z,h in((.35,.85),(1.4,.95)): box(-1.5,1.35,z,.86,.05,h,mat('#1a5c45',.35,coat=.5),.03)
    sph(-1.02,1.3,1.27,.06,mat('#e0b75c',.2,1)); box(-1.5,1.33,1.27,.42,.03,.09,mat('#e0b75c',.25,1),.01); text('12',-1.5,1.30,2.52,.17,mat('#e0b75c',.25,1),(90,0,0))
    W=mat(CRE,.5)
    for x in(H[0]+.03,H[1]-.03): box(x,1.52,H[2],.12,.2,H[3]-H[2],W,.02)
    for z in(H[2]-.02,H[3]-.08): box(1.8,1.515,z,2.52,.22,.12,W,.02)
    box(1.8,3.6,0,5,.1,3.6,mat('#4b8a6e',.9),0); box(1.8,2.35,1.06,2.2,1.1,.07,wood('#a87749','#8a5f3a'),.02)
    with grab() as g:
        for q in(-1,1): poly([(0,0),(q*.62,0),(q*.62,.72),(0,.72)][::q],.012,mat('#fbf7ea',.8),(0,0,0),(0,-q*5,0)); text('MON' if q<0 else 'NEWS',q*.31,.58,.05,.19 if q<0 else .15,mat('#25201a'),(0,-q*5,0),'ui')
        for q in(-1,1):
            for i in range(5): box(q*.31,.42-i*.085,.022+.027,.46,.022,.004,mat('#a59f8f'),0)
    group(g.objs,(1.75,1.98,1.17),0,1,22); point(1.8,2.3,2.9,60,'#ffe0a6',.25); lathe([(0,.0),(.24,0),(.1,.22),(0,.24)],mat('#e9b85e',.5,emit=1),(1.05,2.6,2.3))
    def roll(x,y,rz,d,z=.16):
        with grab() as g: cyl(0,0,0,.14,1.0,mat('#efe7d0',.8),.012,(0,90,0)).location=(0,0,.14); cyl(0,0,0,.146,.13,mat('#c94f3d',.6),.004,(0,90,0)).location=(.06,0,.14); tor(.501,0,.14,.085,.008,mat('#b7ad92'),(0,90,0)); tor(.501,0,.14,.04,.008,mat('#b7ad92'),(0,90,0)); text(d,-.24,-.128,.195,.17,mat('#25201a'),(62,0,0),ext=.001)
        group(g.objs,(x,y,z),rz)
    roll(-2.05,.35,12,'TUE'); roll(-1.05,.55,-9,'WED'); roll(-1.4,-.25,3,'THU')
    for i,x in enumerate((.95,1.6,2.3,3.0)): bush(x,1.05,-.05,.36+.05*(i%2),i)
    sun(40,205,2.8,'#fff0d6',3); area(-3,-5,4,0,0,1,4,150,'#d8eee6'); world('#9fc3bb',.55); cam((-.1,-6.5,3.1),(.22,.7,1.12),44); return .1
def three_colleagues():
    room(9); box(0,2.06,1.92,2.3,.08,.5,wood('#96693f','#75502f'),.03); br=mat('#e0b75c',.22,1)
    for i in range(5): x=-.88+i*.44; cyl(0,0,0,.045,.03,br,.005,(90,0,0)).location=(x,2.0,2.27); tube([(x,1.99,2.27),(x,1.95,2.12),(x,1.89,2.05),(x,1.84,2.11)],.02,br)
    peg(-1.35,.5,0,'#3f8a6d',0,'#7a3e22',True,8,look=.5,smile=1); peg(0,.65,0,'#d9a441',1,'#1c1410',False,0,look=-.6,smile=-1); peg(1.35,.5,0,'#b04f40',2,'#120d0a',True,-8,look=-.5,smile=1)
    for x,n in((-1.35,'Ana'),(0,'Ben'),(1.35,'Cara')): 
        with grab() as g: box(0,0,0,.74,.07,.32,mat(CRE,.6),.025); text(n,0,-.04,.16,.23,mat('#2b2417'),(90,0,0))
        group(g.objs,(x,-.2,0),0,1,-12)
    area(-3,-3.5,4.5,0,.5,.9,2.4,420); area(4,-2,2.5,0,.5,.8,2,110,'#9fe0c4'); area(0,-.5,4.6,0,2,2,1,60); world('#24503f',.6); cam((0,-7.2,2.3),(0,.4,1.26),52,5,(0,.3,1.1)); return .45
def left_hand():
    box(0,0,-.2,9,7,.2,wood('#8a6340','#6b4a2d'),0); ink=mat('#2c4a6e',.4)
    with grab() as g:
        box(0,0,0,3.3,2.3,.06,mat('#1f5a45',.6),.03)
        for q in(-1,1):
            for k in range(4): box(q*.8,0,.05+k*.018,1.56,2.16,.017,mat('#f6eeda',.85),.008)
        rn=random.Random(2)
        for q,n in((-1,9),(1,5)):
            for i in range(n):
                y=.86-i*.215; x=q*.8-.62; e=q*.8+(.62 if i<n-1 or q<0 else -.05); P=[]
                while x<e:
                    if rn.random()<.11: 
                        if len(P)>3: tube(P,.0105,ink,bez=False)
                        P=[]; x+=.07; continue
                    P.append((x+.012*math.cos(x*118),y+rn.uniform(.6,1.25)*.036*math.sin(x*118)+(.05 if rn.random()<.04 else 0),.126)); x+=.0066
                if len(P)>3: tube(P,.0105,ink,bez=False)
        for (x,y,a) in((-.95,.64,.3),(-.5,.21,.34),(-1.05,-.22,.3),(-.55,-.64,.32),(.75,.42,.32)):
            for k in range(6): poly([(a*(1.25-k*.17)*math.cos(t*.2618),.085*(1.2-k*.13)*math.sin(t*.2618)) for t in range(24)],.0002,mat('#3b5c84',.9,alpha=.035),(x+.1+k*.03,y,.140+k*.0012))
        tor(0,0,.10,.0,.01,ink)
    group(g.objs,(.55,.02,0),-4)
    with grab() as g: cyl(0,0,0,.062,1.5,mat('#1b6b50',.25,coat=.8),.02,(90,0,0)).location=(0,0,.07); cyl(0,0,0,.066,.42,mat('#e0b75c',.2,1),.01,(90,0,0)).location=(0,.6,.07); cyl(0,0,0,.055,.2,mat('#e0b75c',.2,1),.004,(90,0,0),r2=.012).location=(0,-.84,.07); box(0,.62,.13,.03,.36,.025,mat('#e0b75c',.2,1),.008)
    group(g.objs,(-1.55,-.35,0),-13)
    cu=mat('#efe7d3',.25,coat=.7); lathe([(0,0),(.36,0),(.42,.04),(.44,.5),(.44,.8),(.42,.83),(.395,.8),(.39,.5),(.36,.1),(0,.09)],cu,(-2.15,1.0,0)); cyl(-2.15,1.0,.62,.39,.02,mat('#3a2013',.08,coat=1),.002); tube([(-2.56,1.0,.66),(-2.84,.98,.64),(-2.9,.97,.42),(-2.78,.98,.2),(-2.55,1.0,.17)],.055,cu)
    box(2.95,1.25,0,1.3,1.7,.22,mat('#a8483b',.6),.03,(0,0,14)); box(2.95,1.25,.22,1.2,1.6,.2,mat('#d9a441',.6),.03,(0,0,4))
    area(-3.5,3,5,0,0,0,2,380,'#ffeccb'); area(3,-3,4,0,0,0,3,70,'#cfe9df'); world('#5d7f70',.5); cam((-.5,-3.7,5.9),(-.42,.12,0),46); return .3
def the_reading():
    box(0,3,0,12,.1,6,mat('#33204a',.95),0)
    for i in range(23): cyl(-5+i*.46,2.75,0,.26,6,mat('#5a3568' if i%2 else '#43264f',.95),.02)
    box(0,0,-.2,12,8,.2,mat('#2b1b30',.95),0); cl=mat('#7b4a86',.95,bump=18)
    lathe([(0,.86),(1.62,.86),(1.72,.82),(1.78,.6),(1.82,.0)],cl,(0,.15,0)); tor(0,.15,.72,1.79,.03,mat('#e0b75c',.3,.9))
    peg(-1.55,1.25,.42,'#93588f',0,'#2f1b26',True,30,look=.7,smile=.6,arms=[[(.18,-.1,.72),(.42,-.42,.62),(.62,-.72,.78)],[(-.2,-.12,.72),(-.02,-.5,.6),(.28,-.86,.74)]],tilt=8); peg(1.5,1.25,.42,'#2f8a6b',1,'#2a1a12',False,-32,look=-.6,smile=.2,brow=1.3)
    lathe([(0,0),(.34,0),(.36,.05),(.24,.12),(.27,.2),(.2,.22),(0,.2)],mat('#e0b75c',.25,1),(0,-.15,.87)); sph(0,-.15,1.42,.43,mat('#d8fff0',.02,trans=1,coat=1)); sph(0,-.15,1.42,.405,mat('#7fe8c2',1,emit=.55,alpha=.22)); point(0,-.75,1.25,26,'#9bf5d4',.25); point(0,-.15,2.2,16,'#9bf5d4',.2)
    for q in(-1,1): cyl(q*1.05,-.45,.87,.075,.3,mat('#f1e6cc',.6),.01); sph(q*1.05,-.45,1.24,.035,mat('#ffcf7a',.5,emit=14),(1,1,1.7)); point(q*1.05,-.45,1.32,10,'#ffb95e',.05)
    P=[(-4+i*.4,2.0,3.15-.28*math.sin(math.pi*((i%5)/5)) ) for i in range(21)]; tube(P,.012,mat('#1a1210'))
    for i,q in enumerate(P): sph(q[0],q[1],q[2]-.09,.065,mat(('#ffcf7a','#ff9b6b')[i%2],.5,emit=6))
    area(-2,-5,5,0,.5,1.2,3,150,'#ffdcc0'); world('#3a2647',.5); cam((0,-6.4,2.7),(0,.5,1.55),47,5,(0,.1,1.4)); return .8
def the_screening():
    box(0,3,-.2,40,30,.2,mat('#1b4637',.7),0); m=mat('#d9cfb4',.5,coat=.2); d=lathe([(0,0),(.145,0),(.16,.02),(.155,.07),(.09,.2),(.065,.32),(0,.33)],m); d2=sph(0,0,.40,.105,m); src=[d,d2]
    for o in src: bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.convert(target='MESH')
    ex,ey=20,0
    for y in range(25):
        for x in range(40):
            X=(x-19.5)*.46; Y=y*.46-1.4
            if (x,y)==(ex,ey): continue
            for o in src: c=o.copy(); c.location=(X,Y,o.location.z); bpy.context.collection.objects.link(c)
    for o in src: c=o.copy(); c.location=((ex-19.5)*.46,ey*.46-1.4,o.location.z); bpy.context.collection.objects.link(c); o.location.x=500
    X=(ex-19.5)*.46+.16; cyl(X,-1.4,0,.014,1.15,mat('#e0b75c',.25,1),.003); poly([(0,0),(.52,.0),(.40,.15),(.52,.3),(0,.3)],.02,mat('#e0503f',.6,emit=.35),(X,-1.41,.83),(90,0,0)); spot(X-.4,-4,5,X-.05,-1.4,.4,420,15,'#ffe2b0',.8)
    area(-5,-3,7,0,2,0,5,650,'#ffeccb'); area(6,8,5,0,3,0,5,350,'#7fd8b4'); world('#1f4a3b',.5); cam((.25,-6.6,4.4),(.2,.3,.1),41,3.2,(.2,-1.4,.4)); return .3
S=WORK
def nervous_witness():
    room(9,'#214a3a',2.4,mat('#33241a',.8)); t=wood('#8a5f3c','#6b4529'); box(0,-.35,.62,3.6,1.3,.1,t,.04)
    for x in(-1.6,1.6): box(x,-.2,0,.12,.9,.62,t,.02)
    peg(0,.75,.12,'#4f7f9e',0,'#4a2c1a',False,-24,look=-1.1,brow=1.4,smile=-1,arms=[[(.24,-.05,.74),(.56,-.20,.70),(.46,-.34,.86),(.17,-.27,.89)],[(-.24,-.08,.72),(-.42,-.42,.62),(-.2,-.72,.64)]],tilt=-6)
    lathe([(0,.62),(.12,.62),(.2,.5),(.62,.12),(.66,.0),(.62,.02),(.18,.42),(0,.5)],mat('#2f8a6b',.35,.2,coat=.6),(0,.35,2.5)); cyl(0,.35,3.1,.02,2,mat('#111111',.6)); sph(0,.35,2.62,.13,mat('#ffe9b8',.5,emit=9)); spot(0,.2,2.42,0,.25,0,420,125,'#ffdca0',.5,.12)
    gl=mat('#e6fff8',.02,trans=.95,coat=1); lathe([(0,0),(.13,0),(.16,.36),(.145,.36),(.12,.04),(0,.035)],gl,(1.05,-.45,.72)); box(-1.0,-.55,.72,.72,.5,.02,mat('#f6eeda',.8),.005,(0,0,10))
    for i in range(4): box(-1.02+.02*i,-.41-i*.085,.742,.5-(i==3)*.2,.016,.003,mat('#6d6a60'),0,(0,0,10))
    with grab() as g: cyl(0,0,0,.03,.66,mat('#1b6b50',.3),.004,(0,90,0)).location=(0,0,0)
    group(g.objs,(-.95,-.70,.78),-14)
    for i in range(6): box(-2.4,2.28,1.35+i*.2,1.5,.04,.12,mat('#15382b',.6),.01,(28,0,0))
    area(3,-4,3,0,0,1,3,45,'#9fd6e0'); world('#1c3b30',.35); area(-3,-4,3.2,0,.4,1.2,2.5,120,'#ffe6c4'); cam((.15,-6.4,2.3),(.0,.3,1.5),43,5,(0,.5,1.3)); return .7
def one_way_tracks():
    sn=mat('#eef4f4',.75,bump=14); bpy.ops.mesh.primitive_grid_add(x_subdivisions=90,y_subdivisions=90,size=26,location=(0,6,0)); o=bpy.context.object
    def h(x,y): return .10*math.sin(x*.55+1)*math.sin(y*.5)*min(1,max(0,(abs(x-.2)+abs(y-1)*.2-1.5)*.5)) + max(0,(y-5.5))*.18
    for v in o.data.vertices: v.co.z=h(v.co.x,v.co.y+6)
    fin(o,sn,0,True); w=wood('#7b5233','#5a3a22',3); X,Y=1.65,2.7
    for i in range(9):
        for q in(-1,1): cyl(0,0,0,.1,2.5,w,.01,(0,90,0)).location=(X,Y+q*.95,.1+i*.17); cyl(0,0,0,.1,2.1,w,.01,(90,0,0)).location=(X+q*1.12,Y,.1+i*.17)
    box(X,Y,0,2.1,1.8,1.5,w,0); poly([(-1.1,0),(1.1,0),(0,.95)],2.0,w,(X,Y+1.0,1.55),(90,0,0))
    for q in(-1,1): box(X+q*.72,Y,1.82,1.85,2.5,.09,wood('#5a3a22','#452b18'),.02,(0,q*40.5,0)); box(X+q*.72+q*.05,Y,1.93,1.95,2.62,.17,sn,.08,(0,q*40.5,0))
    box(X+.75,Y+.35,2.1,.34,.34,.85,mat('#8e8d86',.9,bump=30),.03); box(X+.75,Y+.35,2.95,.42,.42,.1,sn,.05)
    D=X-.38; box(D,Y-1.05,.02,.62,.07,1.18,wood('#4a2f1c','#38220f',3,axis='Z'),.02); sph(D+.2,Y-1.1,.6,.035,mat('#e0b75c',.25,1)); box(X+.55,Y-1.05,.62,.55,.07,.5,mat('#1b2b33',.1,coat=1),.01)
    for a in((0,.0),): box(X+.55,Y-1.1,.85,.6,.04,.04,mat(CRE),.005); box(X+.55,Y-1.1,.6,.04,.04,.54,mat(CRE),.005)
    box(D,Y-1.35,-.02,.95,.5,.08,sn,.03)
    n=17; pr=mat('#8fb0c4',.9); P0,P1=(-2.3,-2.35),(D,Y-1.42)
    def C(u): return (P0[0]+(P1[0]-P0[0])*u+.42*math.sin(u*math.pi),P0[1]+(P1[1]-P0[1])*u)
    for i in range(n):
        u=i/(n-1); a=C(max(0,u-.03)); b=C(min(1,u+.03)); c=C(u); an=math.atan2(b[1]-a[1],b[0]-a[0]); q=1 if i%2 else -1; x=c[0]-math.sin(an)*q*.13; y=c[1]+math.cos(an)*q*.13
        with grab() as g: sph(.06,0,0,.13,pr,(1,.56,.03)); sph(-.15,0,0,.075,pr,(1,.85,.05))
        group(g.objs,(x,y,h(x,y)+.012),math.degrees(an))
    box(-1.2,-3.55,-.0,16,1.5,.05,mat('#5a666b',.7,bump=30),.02,(0,0,-6))
    for x,y,s in((-3.4,1.6,1.5),(-2.5,3.2,1.25),(-4.4,3.4,1.7),(3.9,2.0,1.45),(4.6,3.9,1.8),(-1.0,5.0,1.2),(3.2,5.4,1.5)): pine(x,y,h(x,y)-.05,s,True)
    for x,y,r,hh in((-7,19,6,6.4),(0,22,7,8),(7,19,6,5.6)): 
        cyl(x,y,-1,r,hh,mat('#6f93a5',.95),0,r2=.05,v=7); cyl(x,y,-1+hh*.62,r*.385,hh*.4,mat('#f3f7f7',.9),0,r2=.03,v=7)
    sun(13,112,3.0,'#ffc890',2); world('#8fb7d0',.75); point(X+.55,Y-.6,.9,10,'#ffd89a'); cam((-.7,-8.9,3.9),(-.1,1.2,1.0),35); return .2
def rooftop():  # a real sunset: the camera looks north, the light comes from the west
    box(0,0,-.2,9,7,.2,mat('#c4926b',.85),0)
    for i in range(12): box(-4.1+i*.75,0,0,.71,7,.03,wood('#d8b590','#c49d76',2,axis='Y'),.01)
    for x in range(-9,10): box(x*.5,3.3,0,.05,.05,.95,mat('#4b3426'),.005)
    box(0,3.3,.95,9.2,.1,.08,mat('#4b3426'),.02)
    w=mat('#5b3a28',.5); cyl(.0,.5,.86,.62,.06,w,.02); cyl(0,.5,.03,.05,.84,w); cyl(0,.5,.03,.34,.05,w,.01)
    def chair(x,y,rz):
        with grab() as g:
            box(0,0,.5,.55,.55,.06,w,.02)
            for a in(-.23,.23):
                for b in(-.23,.23): box(a,b,.03,.05,.05,.5,w,.005)
            for a in(-.23,.23): box(a,.25,.5,.05,.05,.72,w,.005)
            for k in range(3): box(0,.25,.72+k*.18,.5,.04,.1,w,.01)
        group(g.objs,(x,y,0),rz)
    chair(-1.15,.35,80); chair(1.2,.75,-75); cyl(.18,.38,.92,.09,.16,mat('#f6f0e2',.4),.01); cyl(-.2,.62,.92,.17,.02,mat('#f6f0e2',.4),.005); sph(-.2,.62,.97,.09,mat('#d99a4e',.7),(1.3,.8,.6))
    st=mat('#8a5f55',.9)
    for i in range(22): box(-13+i*1.25,12+(i*7)%5,-7,1.3,2,6+((i*37)%10)*.13,mat(('#a8705c','#94604f','#b57f64')[i%3],.9),0); poly([(-.68,0),(.68,0),(0,.6)],2,mat('#9c4a35',.9),(-13+i*1.25,13+(i*7)%5,((i*37)%10)*.13-1),(90,0,0))
    box(3.0,11.2,-6,1.4,1.4,6.9,st,0); cyl(3.0,11.2,.9,1.0,2.3,mat('#5f4a50',.8),0,r2=.02,v=8); cyl(3,11.2,3.1,.03,.5,mat('#e0b75c',.3,1)); box(3,10.47,-.3,.4,.04,.8,mat('#3a2a2a'),0)
    for q in(-.65,.65): cyl(3+q,10.6,.9,.16,.8,mat('#5f4a50',.8),0,r2=.02,v=8)
    sun(15,270,17,'#ffc08a',.7); world('#e8b79c',.42); cam((.6,-4.3,3.2),(.75,2.2,.72),32); return -.1
def sunrise_photo():
    box(0,0,-.2,9,7,.2,wood('#7a5233','#5f3d25'),0)
    with grab() as g: box(0,0,0,3.5,2.86,.035,mat('#faf6ea',.5),.012); picture(S+'sub/rooftop.png',3.2,2.24,(0,.18,.0385),(0,0,0),.6); text('Breakfast at sunrise',0,-1.17,.038,.27,mat('#3a2a1c'),font='book',ext=.0005)
    group(g.objs,(-1.15,.05,.0),4)
    with grab() as g:
        box(0,0,0,2.2,3.0,.02,mat('#e6dfc3',.85),.004); rd=mat('#fffdf4',.8)
        for a,b,rz in((-.45,0,12),(.55,0,-8)): box(a,b,.021,.13,2.96,.003,rd,0,(0,0,rz)).scale=(1,.96,1)
        for b,rz in((-.75,8),(.55,-10)): box(0,b,.0215,2.14,.12,.003,rd,0,(0,0,rz)).scale=(.97,1,1)
        for x,y,c in((-.02,-.1,'#a9cfa6'),(.05,1.05,'#d8c79d'),(-.8,-.1,'#d8c79d'),(.78,-.2,'#d8c79d'),(.05,-1.15,'#c9d6c0')): box(x,y,.0205,.42,.55,.004,mat(c,.85),0)
        re=mat('#c8402f',.4,coat=.5); poly([(-.055,0),(.055,0),(.055,.75),(.19,.75),(0,1.05),(-.19,.75),(-.055,.75)],.012,re,(-.05,-.1,.028)); cyl(-.05,-.1,.02,.11,.04,re,.01); text('N',-.05,1.2,.03,.34,re)
    group(g.objs,(1.95,-.05,.0),-9)
    area(-4.5,1,4.2,0,0,0,2.4,330,'#ffeccb'); area(4,-3,4,0,0,0,3,90,'#cfe9df'); world('#5d7f70',.5); cam((.12,-2.6,6.4),(.12,.0,0),43); return .4
def gate():
    box(0,0,-.1,30,16,.1,asphalt('#4a5356','#545e60',.7,.9),0); box(-1,5.5,0,9,2,4.4,mat('#8fa79c',.8),.03)
    for i in range(7):
        for j in range(3): box(-4.7+i*1.2,4.46,.6+j*1.25,.72,.06,.8,mat('#ffdf9a' if (i*5+j*3)%4 else '#26393b',.3,emit=1.4 if (i*5+j*3)%4 else 0),.01)
    car3(-.2,.6,0,'#b8402f',0,1.7,True); box(3.0,1.8,0,.4,.4,1.3,mat('#e8ebe6'),.05)
    with grab() as g:
        for i in range(8): box(-.32-i*.42,0,-.06,.42,.1,.13,mat('#d8412f' if i%2 else '#f6f0e2',.5),.005)
    group(g.objs,(3.0,1.6,1.2),0,1,0,52); box(-6.2,2.8,0,.2,.2,4,mat('#7d8a86'),.02); area(-3,-6,8,0,1,0,5,1100,'#dfeef0'); world('#7f9aa5',.7); cam((.4,-7.2,4.4),(.2,1.6,.9),38)
def petrol():
    box(0,0,-.1,30,16,.1,asphalt('#4a5356','#545e60',.7,.9),0); box(0,2.6,3.0,8.4,3.4,.5,mat('#2f9a73',.35,coat=.5),.05); box(0,2.6,2.9,8.2,3.2,.12,mat('#fff6dc',.5,emit=1.2),.02)
    for x in(-3.2,3.2): cyl(x,2.6,0,.14,3,mat('#e8ebe6'))
    box(1.9,2.3,0,1.5,.8,.12,mat('#b8bdb4'),.03); box(1.9,2.3,.12,.72,.5,1.6,mat('#e8b84e',.35,coat=.6),.06); box(1.9,2.03,1.15,.5,.03,.34,mat('#14261f',.2),.01); tube([(2.28,2.2,1.3),(2.6,2.1,1.0),(2.5,2.1,.45),(2.3,2.2,.7)],.035,mat('#111111'))
    box(0,6,0,9,1,2.4,mat('#8fa79c',.8),.03); box(-1,5.45,.5,4,.05,1.3,mat('#ffdf9a',.3,emit=1.6),.01); car3(-.7,.5,0,'#b8402f',0,1.7,True); area(0,2.5,2.8,0,1.5,0,3,170,'#fff0cc'); area(-3,-6,8,0,1,0,5,500,'#cfe0ea'); world('#4e6a7d',.7); cam((.4,-7.2,4.4),(.2,1.6,.9),38)
def fast_drive():
    room(12,'#1f4a3a',1.6,wood('#6b4a2f','#523722')); 
    for x,im,tm,n in((-1.62,'gate','18:10','OFFICE GATE'),(1.62,'petrol','18:50','PETROL STATION')):
        with grab() as g:
            box(0,0,.42,3.0,.3,2.2,mat('#141a18',.3,coat=.6),.09); picture(S+'sub/'+im+'.png',2.76,1.96,(0,-.153,1.52),(90,0,0),.25,.62); box(0,.02,0,.3,.2,.45,mat('#141a18',.4),.03); box(0,.0,0,1.1,.6,.06,mat('#141a18',.4),.03)
            box(.83,-.158,.62,.98,.01,.4,mat('#0a0f0d',.5),0); text(tm,.83,-.166,.82,.34,mat('#ffe09a',.5,emit=1.3),(90,0,0),ext=.001); box(-.62 if len(n)>12 else -.8,-.158,2.2,1.42 if len(n)>12 else 1.12,.01,.27,mat('#0a0f0d',.5),0); text(n,-1.27,-.166,2.33,.17,mat('#f2fff9',.5,emit=1.4),(90,0,0),align='LEFT',ext=.001)
        group(g.objs,(x,.1,0),-7 if x>0 else 7)
    with grab() as g: box(0,0,0,1.0,.08,.36,mat(CRE,.6),.02); text('96 km',0,-.046,.18,.24,mat('#2b2417'),(90,0,0))
    group(g.objs,(0,-.85,0),0,1,-12); d=mat('#65d6a4',.4,emit=.8)
    for q in(-1,1):
        for i in range(6): sph(q*(.72+i*.17),-.85,.03,.026,d)
        sph(q*1.78,-.85,.05,.06,d)
    area(0,-4,5,0,0,1,4,200,'#ffeccb'); world('#24503f',.5); cam((0,-6.9,2.5),(0,0,1.33),36); return .35
def theater_note():
    box(0,0,-.2,9,7,.2,wood('#6f4a2e','#543520'),0); ink=mat('#1b2f4c',1)
    with grab() as g:
        box(0,0,0,2.9,2.3,.03,mat('#7f8b87',.8),.01); poly([(-1.4,0),(-.4,0),(-.3,.22),(-1.3,.22)],.03,mat('#7f8b87',.8),(0,1.13,0)); box(.0,.05,.03,2.7,2.1,.03,mat('#f4eedd',.8),.004); box(0,-.06,.06,2.9,2.2,.03,mat('#98a4a0',.8),.012); box(-.6,.62,.09,1.2,.36,.006,mat('#f4eedd',.8),.002)
    group(g.objs,(1.5,.28,0),-9)
    with grab() as g:
        box(0,0,0,3.1,2.2,.014,mat('#fbf5e4',.85),.003)
        for i,l in enumerate(('Meet me at','the theater on 11/13.','Bring the','gray folder.')): text(l,-1.32,.72-i*.47,.016,.345,ink,font='book',align='LEFT',ext=.0004)
    group(g.objs,(-1.0,-.12,.10),4)
    for o in g.objs: pass
    with grab() as g: cyl(0,0,0,.06,1.5,mat('#1b6b50',.25,coat=.8),.02,(90,0,0)).location=(0,0,.07); cyl(0,0,0,.064,.42,mat('#e0b75c',.2,1),.01,(90,0,0)).location=(0,.6,.07); cyl(0,0,0,.055,.2,mat('#e0b75c',.2,1),.004,(90,0,0),r2=.012).location=(0,-.84,.07)
    group(g.objs,(1.45,-.85,.12),52); cu=mat('#2f8a6b',.3,coat=.7); lathe([(0,0),(.3,0),(.36,.04),(.38,.6),(.36,.63),(.335,.6),(.33,.1),(0,.09)],cu,(-2.5,1.45,0)); cyl(-2.5,1.45,.48,.33,.02,mat('#a8622e',.08,coat=1),.002)
    area(-4.5,1.5,4,-.5,0,0,1.8,330,'#ffe6bd'); area(3,-3,4,0,0,0,3,70,'#cfe9df'); world('#56776a',.5); cam((-.0,-2.8,6.0),(.0,.05,0),42); return .35
def silent_log():
    room(10,'#28594a',1.9,wood('#5f4129','#4a301d')); box(-1.95,1.78,0,1.75,.16,3.3,wood('#6b4529','#54351e',2.2,axis='Z'),.03); box(-1.95,1.70,.02,1.45,.1,3.1,wood('#96693f','#7a5230',2.2,axis='Z'),.03); box(-1.95,1.64,1.15,1.05,.05,1.65,mat('#13262e',.08,coat=1),.02); sph(-1.4,1.55,1.0,.07,mat('#e0b75c',.2,1))
    tube([(-2.25,1.58,2.05),(-1.95,1.56,2.42),(-1.65,1.58,2.05)],.01,mat('#d8cba8')); box(-1.95,1.56,1.62,.95,.05,.44,mat(CRE,.5),.03); text('CLOSED',-1.95,1.528,1.84,.215,mat('#b23a2a'),(90,0,0))
    box(1.05,1.72,1.97,3.1,.14,1.42,mat('#17201d',.3,coat=.6),.1); box(1.05,1.65,2.08,2.86,.02,1.2,mat('#0b1f18',.2,coat=1),.02); w=mat('#eafff6',.5,emit=1.5); gr=mat('#65d6a4',.5,emit=1.6); 
    text('DOOR LOG',-.25,1.632,3.09,.17,gr,(90,0,0),align='LEFT',ext=.001,sp=1.15); sph(2.3,1.63,3.09,.045,gr)
    for z,a,b in((2.75,'Fri 18:02','closed'),(2.35,'Mon 7:55','opened')): text(a,-.25,1.632,z,.30,w,(90,0,0),align='LEFT',ext=.001); text(b,2.36,1.632,z,.27,gr,(90,0,0),align='RIGHT',ext=.001)
    box(1.2,.35,0,4.2,1.1,.72,wood('#7a5233','#5f3d25'),.03); box(1.2,.33,.72,4.4,1.3,.09,wood('#a87749','#8a5f3a'),.03); me=mat('#5f8276',.35,.5,coat=.4); dk=mat('#1a2a24',.7)
    with grab() as g:
        box(0,0,0,1.5,.8,.05,me,.02)
        for x in(-.73,.73): box(x,0,0,.05,.8,.32,me,.015)
        for y in(-.38,.38): box(0,y,0,1.5,.05,.32,me,.015)
        box(0,0,.05,1.4,.7,.01,dk,0)
        for x in(-.37,0,.37): box(x,0,.05,.025,.7,.2,me,.005)
        box(0,.05,.055,1.4,.025,.18,me,.005); box(0,.60,.27,1.5,.06,.7,me,.03,(-38,0,0)); cyl(0,-.41,.13,.05,.03,mat('#e0b75c',.25,1),.004,(90,0,0))
    group(g.objs,(1.05,.28,.81),-7)
    area(-3,-4,5,0,.8,1.4,2.6,430,'#ffeccb'); area(4,-3,3,0,1,1,2.5,90,'#9fe0c4'); world('#2a5a48',.5); cam((.1,-7,3.1),(.12,1,1.75),43); return .45
def four_rooms():
    box(0,2,0,14,.2,4,mat('#2a5e4a',.85),0); box(0,-1.4,-.2,14,7,.2,wood('#6b4a2f','#523722'),0); box(0,.1,0,9.2,1.9,.02,mat('#8c3a35',.95,bump=60),.01)
    for q in(-1,1): box(0,.1+q*.82,.02,9.2,.06,.004,mat('#d9a95a',.8),0)
    box(0,1.88,0,14,.06,.24,mat('#1d4233',.6),.01); box(0,1.88,1.15,14,.05,.07,mat('#1d4233',.6),.01)
    for i in range(4):
        x=-3.15+i*2.1; on=i==3; box(x,1.85,0,1.55,.16,2.85,mat('#17382c',.5),.03); box(x,1.76,.07,1.28,.1,2.62,wood('#9a6c42','#7a5230',2,axis='Z'),.02)
        for z,h in((.3,.85),(1.35,1.1)): box(x,1.70,z,.92,.04,h,wood('#8a5f3a','#6b4628',2,axis='Z'),.025)
        cyl(0,0,0,.29,.05,mat(CRE,.5),.01,(90,0,0)).location=(x,1.665,1.95); text(str(i+1),x,1.632,1.95,.36,mat('#2b2417'),(90,0,0)); sph(x+.52,1.64,1.22,.06,mat('#e0b75c',.2,1))
        if on:
            box(x,1.72,.0,1.28,.12,.085,mat('#ffd98a',.5,emit=3),0); area(x,1.62,.12,x,-.6,-.1,.5,60,'#ffcf7a')
            for q in(-1,1): box(x+q*.65,1.73,.07,.014,.1,2.62,mat('#ffb95a',.5,emit=1.1),0)
            box(x,1.73,2.695,1.3,.1,.014,mat('#ffb95a',.5,emit=1.1),0)
    for x in(-2.1,2.1): lathe([(0,0),(.1,0),(.17,.26),(.15,.26),(.08,.03),(0,.03)],mat('#ffe2a8',.6,emit=1.1),(x,1.78,2.95)); spot(x,1.5,3.3,x,1.5,0,95,110,'#ffd89a',.8)
    area(0,-5,4,0,1.5,1.2,5,330,'#cfe6dc'); world('#1b3d31',.5); cam((0,-7.8,2.35),(0,1.2,1.5),37); return .55
def van(x,y,rz,c,s=1):
    b=mat(c,.35,coat=.5); k=mat('#0e1212',.6); gl=mat('#0d1517',.08,coat=1)
    with grab() as g:
        box(0,.3,.2,1.35,2.9,1.55,b,.14); box(0,1.75,.2,1.3,.7,.8,b,.14); box(0,-1.16,.98,.52,.03,.42,gl,.01).location.x=-.31; box(.31,-1.16,.98,.52,.03,.42,gl,.01); box(0,-1.165,.3,.025,.02,1.3,k,0); box(0,-1.2,.2,1.36,.14,.14,k,.03); box(0,-1.19,.42,.44,.02,.13,mat('#d9d3bd',.5),.005)
        for q in(-1,1): box(q*.6,-1.16,.5,.12,.05,.34,mat('#ff2f1f',.3,emit=9),.015)
        for q in(-.6,.6):
            for w in(-.7,1.35): cyl(0,0,0,.27,.2,k,.03,(0,90,0)).location=(q,w,.27)
    return group(g.objs,(x,y,0),rz,s)
def two_interviews():
    box(0,6,-.1,20,30,.1,asphalt('#252d2f','#30393b',.25,.6,1.4),0)
    for q in(-1,1): box(q*4.4,6,0,4,30,.16,mat('#5a6866',.85),.03)
    for i in range(8): box(0,-2+i*2.4,0,.12,1.2,.006,mat('#cfd3c4',.7),0)
    for q in(-1,1):
        for i in range(5):
            H=3.6+((i*7+q)%4)*.7; box(q*5.3,1+i*3.1,.1,2.4,2.95,H,mat(('#24363a','#1f2f33','#293c3d')[i%3],.9),.02)
            for a in range(3):
                for b in range(2): box(q*4.08,.2+i*3.1+b*1.3,.9+a*1.05,.05,.6,.62,mat('#ffd98a' if (i*3+a*2+b)%7==0 else '#101b1e',.3,emit=1.6 if (i*3+a*2+b)%7==0 else 0),0)
    van(.75,4.0,0,'#39453f',1.05); peg(-2.55,.2,.16,'#d9a441',1,'#2a1a12',True,128,s=1.05); 
    cyl(2.75,1.2,.1,.05,3.7,mat('#18211f',.4,.5)); tube([(2.75,1.2,3.7),(2.6,1.2,3.95),(2.2,1.2,4.0)],.04,mat('#18211f',.4,.5)); sph(2.15,1.2,3.92,.13,mat('#ffdf9a',.5,emit=12),(1.4,1,.5)); spot(2.15,1.2,3.85,1.9,1.1,0,260,95,'#ffd08a',.8)
    for q in(-1,1): point(.75+q*.63,2.55,.75,5,'#ff3a28',.08)
    spot(-3.4,-3.8,4,-2.5,.2,.9,480,36,'#ffe2bd',.9); area(0,-3,7,0,5,0,4,110,'#7fa9c4'); world('#1d3549',.9); cam((-.6,-5.9,2.7),(-.25,2.0,1.2),35); return .9
def speed_sign():
    g1=mat('#4f8f63',.95,bump=22); box(0,0,-.5,22,18,.4,g1,0); rd=asphalt('#4b5558','#566063',.75,.95); box(0,0,-.1,22,2.6,.06,rd,0); box(-1.1,0,-.095,2.6,18,.06,rd,0); w=mat('#f3efe0',.6)
    for x in(-1,1):
        for y in(-1,1): box(-1.1+x*6.3,y*5.15,-.12,10,7.7,.14,g1,.05)
    for i in range(-9,10):
        if abs(i*1.1+1.1)>1.9: box(i*1.1,0,-.035,.6,.07,.004,w,0)
        if abs(i*1.1)>1.8: box(-1.1,i*1.1,-.03,.07,.6,.004,w,0)
    for x in(-2.65,.45): box(x,-.65 if x<0 else .65,-.035,.1,1.2,.004,w,0)
    for y in(-1.55,1.55): box(-1.1+(.65 if y<0 else -.65),y,-.03,1.2,.1,.004,w,0)
    car3(-4.0,-.62,-.03,'#d9a441',0,.95); car3(-1.75,2.7,-.03,'#b8402f',-90,.95); car3(3.6,.62,-.03,'#6fa3b8',180,.95)
    with grab() as g:
        cyl(0,0,0,.055,2.35,mat('#c3cdc8',.3,.8)); T=lambda s:[(s*math.sin(math.radians(a)),s*math.cos(math.radians(a))) for a in(0,240,120)]
        poly(T(1.02)[::-1],.05,mat('#d8382a',.35,coat=.6),(0,-.06,2.45),(90,0,0),.02); poly(T(.72)[::-1],.02,mat('#fbf5e4',.5),(0,-.11,2.45),(90,0,0)); box(0,-.14,2.36,.12,.02,.42,mat('#171310'),.02); cyl(0,0,0,.07,.02,mat('#171310'),.003,(90,0,0)).location=(0,-.14,2.22)
    group(g.objs,(1.55,-2.35,0),-6,1.0)
    for i,(x,y,s) in enumerate(((-4.6,3.1,.9),(-6,2.3,1.1),(3.0,3.3,1.0),(5.4,2.5,1.2),(-4.0,-3.0,.8),(4.6,-2.6,.9),(-5.6,4.6,1.2))):
        cyl(x,y,0,.09,.6*s,mat('#6b4a2f')); ico(x,y,.6*s+.45,.62*s,mat(('#2f6b4b','#3b7d5a')[i%2],.9),(1,1,1.1),3,.06,i)
    for x,y,c in((1.6,4.6,'#e6d8b8'),(-3.4,5.6,'#c98a63')): box(x,y,0,1.9,1.5,1.2,mat(c,.8),.02); poly([(-1.1,0),(1.1,0),(0,.8)],1.7,mat('#a8483b',.8),(x,y+.85,1.2),(90,0,0)); box(x,y-.76,0,.35,.03,.7,mat('#4b3426'),.01)
    sun(44,215,3.4,'#fff0d6',3); world('#a5cbd0',.65); cam((.2,-9,6.5),(-.05,.35,.6),38); return .05
def two_hospitals():
    box(0,0,-.2,30,20,.2,mat('#5c8f6e',.95,bump=22),0); box(0,-1.9,-.02,30,2.0,.04,asphalt('#4b5558','#566063',.75,.95),0)
    for i in range(-8,9): box(i*1.1,-1.9,.022,.6,.06,.004,mat('#f3efe0',.6),0)
    for x,n,p,c in((-2.45,'NORTH','73%','#9fb8ab'),(2.45,'SOUTH','92%','#cdb18b')):
        box(x,1.7,0,3.9,2.2,2.6,mat(c,.8),.04); box(x,1.7,2.6,4.1,2.4,.16,mat(CRE,.6),.03)
        for i in range(5):
            for j in range(2):
                if j==0 and i==2: continue
                on=(i*3+j*5+(x>0))%3; box(x-1.5+i*.75,.585,.35+j*.78,.46,.04,.5,mat('#ffe3a0' if on else '#2b4a48',.25,emit=.9 if on else 0),.01)
        box(x,.57,0,.8,.06,.95,mat('#1c4038',.15,coat=1),.01); box(x,.53,0,.03,.03,.95,mat(CRE),0); box(x,.25,1.0,1.2,.8,.07,mat(CRE,.6),.02)
        box(x,.55,1.92,3.3,.08,.54,mat('#143a2e',.4,coat=.4),.03); text(n+' '+p,x,.50,2.19,.40,mat('#ffffff',.5,emit=.5),(90,0,0))
        box(x,1.0,2.76,.95,.16,.95,mat('#fdf9ee',.4,coat=.4),.06); text('H',x,.90,3.235,.95,mat('#14704f',.5,emit=.15),(90,0,0))  # an H, because the red cross is a protected emblem
    def amb(x,rz):
        with grab() as g:
            box(-.15,0,.16,1.5,.8,.92,mat('#fbf7ec',.35,coat=.6),.08); box(.78,0,.16,.55,.78,.5,mat('#fbf7ec',.35,coat=.6),.1); box(.62,0,.55,.34,.7,.4,mat('#16262a',.1,coat=1),.08)
            for q in(-1,1): box(.02,q*.405,.42,1.75,.012,.12,mat('#d8382a',.4),0)
            box(.45,0,1.08,.14,.5,.1,mat('#3f9be0',.3,emit=2),.03)
            for a in(-.5,.65):
                for q in(-.38,.38): cyl(0,0,0,.18,.13,mat('#14110f',.7),.02,(90,0,0)).location=(a,q,.18)
        group(g.objs,(x,-1.45 if rz==0 else -2.35,.02),rz,.98)
    amb(-2.9,0); amb(2.55,180)
    for i,x in enumerate((-5.1,0,5.1)): cyl(x,1.0,0,.08,.6,mat('#6b4a2f')); ico(x,1.0,1.05,.62,mat('#2f6b4b' if i%2 else '#3b7d5a',.9),(1,1,1.15),3,.06,i)
    for i in range(6): bush(-4.4+i*.42 if i<2 else (.0+(i-2)*.4 -.6 if i<6 else 0),.2,-.05,.2,i)
    sun(40,212,3.0,'#fff0d6',3); world('#a5cbd0',.7); cam((0,-9.8,4.2),(0,.6,1.55),38); return .05
def the_match():
    box(0,8,-.2,50,40,.2,mat('#12242c',.6),0); rn=random.Random(8); dk=[mat(c,.7) for c in('#1c343c','#213d44','#182d35')]; lit=mat('#ffcf7a',.5,emit=3.2); li2=mat('#a9e6d0',.5,emit=2.2)
    me={}
    for i in range(-9,10):
        for j in range(9):
            if abs(i*1.05)<2.7 and j<1: continue
            H=rn.uniform(.8,2.0)+max(0,2.6-abs(i)*.32)*(j>2)*rn.uniform(.3,1.0); x=i*1.05; y=1.6+j*1.15; box(x,y,0,.8,.8,H,rn.choice(dk),.01); n=int(H/.24)
            vs=[];fs=[];v2=[];f2=[]
            for a in range(n):
                for b in range(4):
                    if rn.random()<.42:
                        V,Fc=(vs,fs) if rn.random()<.85 else (v2,f2); k=len(V); xx=x-.33+b*.18; zz=.12+a*.24; V+=[(xx,y-.406,zz),(xx+.1,y-.406,zz),(xx+.1,y-.406,zz+.13),(xx,y-.406,zz+.13)]; Fc.append((k,k+1,k+2,k+3))
            for V,Fc,m in((vs,fs,lit),(v2,f2,li2)):
                if V: q=bpy.data.meshes.new('w'); q.from_pydata(V,[],Fc); o=bpy.data.objects.new('w',q); bpy.context.collection.objects.link(o); q.materials.append(m)
    with grab() as g:
        cyl(0,0,0,1.2,.05,mat('#f3ead4',.8),.01); tor(0,0,.03,1.24,.11,mat('#e0b75c',.22,1)); cyl(0,0,.10,1.18,.03,mat('#ffffff',.01,trans=.0,coat=1,alpha=.06),.01); k=mat('#34544c',.7)
        for i in range(8):
            r=.13+i*.115; a0,a1=(-62-i*3+rn.uniform(-12,8),242+rn.uniform(-8,14)); P=[]
            for s in range(41): a=math.radians(a0+(a1-a0)*s/40); P.append((r*.80*math.cos(a),r*1.05*math.sin(a)-(.12 if math.sin(a)<0 else 0)*i*.12+.06,.062))
            cut=rn.randint(14,28)
            for Q in(P[:cut],P[cut+2:]): 
                if i<7 or Q is not P: tube(Q,.021,k,bez=False)
        poly([(.25,-1.15),(1.15,-.25),(1.18,.12),(-.08,-1.16)],.012,mat('#f3ead4',.8),(0,0,.075))
        with grab() as h: cyl(0,0,0,.13,1.5,wood('#8a5f3c','#6b4529'),.04,(0,90,0)).location=(2.25,0,.03); cyl(0,0,0,.15,.3,mat('#e0b75c',.22,1),.02,(0,90,0)).location=(1.45,0,.03)
        group(h.objs,(0,0,0),-38)
    group(g.objs,(-.25,-.35,1.45),0,1,62); area(-2.5,-4,4,-.2,-.4,1.4,1.6,170,'#ffeccb'); area(0,14,9,0,4,0,8,420,'#6fa3c4'); world('#16324a',.8); cam((.3,-6.6,2.9),(.3,1.2,1.5),37,6,(-.2,-.5,1.4)); return .35
