# Modelling kit for Talist's case pictures: small dioramas, z is up, the camera looks towards +y (north).
import bpy, math, random, os, sys
from mathutils import Vector
WORK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'work','')  # fonts and renders, not committed
FONT=WORK
_m={}
def lin(h):
    h=h.lstrip('#'); return tuple(((v/12.92) if v<=.04045 else ((v+.055)/1.055)**2.4) for v in (int(h[i:i+2],16)/255 for i in (0,2,4)))+(1,)
def mat(h,rough=.6,metal=0,emit=0,trans=0,coat=0,bump=0,alpha=1):
    k=(h,rough,metal,emit,trans,coat,bump,alpha)
    if k in _m: return _m[k]
    m=bpy.data.materials.new(str(len(_m))); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=lin(h); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Transmission Weight'].default_value=trans; b.inputs['Coat Weight'].default_value=coat; b.inputs['Alpha'].default_value=alpha
    if emit: b.inputs['Emission Color'].default_value=lin(h); b.inputs['Emission Strength'].default_value=emit
    if bump:
        t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=bump; t.inputs['Detail'].default_value=6
        u=n.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value=.25; u.inputs['Distance'].default_value=.02
        n.links.new(t.outputs['Fac'],u.inputs['Height']); n.links.new(u.outputs['Normal'],b.inputs['Normal'])
    _m[k]=m; return m
def wood(h1='#7a5233',h2='#5f3d25',scale=2.2,rough=.45,axis='X'):
    k=('w',h1,h2,scale,rough,axis)
    if k in _m: return _m[k]
    m=bpy.data.materials.new('w'+str(len(_m))); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=rough
    c=n.nodes.new('ShaderNodeTexCoord'); mp=n.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value={'X':(.12,1,1),'Y':(1,.12,1),'Z':(1,1,.12)}[axis]
    t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale*4; t.inputs['Detail'].default_value=8; t.inputs['Distortion'].default_value=1.1
    r=n.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.35; r.color_ramp.elements[1].position=.68; r.color_ramp.elements[0].color=lin(h2); r.color_ramp.elements[1].color=lin(h1)
    n.links.new(c.outputs['Object'],mp.inputs['Vector']); n.links.new(mp.outputs['Vector'],t.inputs['Vector']); n.links.new(t.outputs['Fac'],r.inputs['Fac']); n.links.new(r.outputs['Color'],b.inputs['Base Color'])
    _m[k]=m; return m
def M(x): return mat(x) if isinstance(x,str) else x
def fin(o,m,bev=0,smooth=False,rot=None,seg=3):
    o.data.materials.append(M(m))
    if rot: o.rotation_euler=[math.radians(a) for a in rot]
    if bev:
        d=o.modifiers.new('b','BEVEL'); d.width=bev; d.segments=seg; d.limit_method='ANGLE'
    if smooth or bev:
        for p in o.data.polygons: p.use_smooth=True
        if bev: d=o.modifiers.new('n','WEIGHTED_NORMAL'); d.keep_sharp=True
    return o
def box(x,y,z,sx,sy,sz,m,bev=.03,rot=None):   # x,y centre, z bottom; straight to data, because operators get slow with many objects
    me=bpy.data.meshes.new('b'); a,b,c=sx/2,sy/2,sz/2
    me.from_pydata([(i*a,j*b,k*c) for i in(-1,1) for j in(-1,1) for k in(-1,1)],[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.update()
    o=bpy.data.objects.new('b',me); bpy.context.collection.objects.link(o); o.location=(x,y,z+c); return fin(o,m,min(bev,sx*.45,sy*.45,sz*.45),rot=rot)
def cyl(x,y,z,r,h,m,bev=.02,rot=None,r2=None,v=48):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,location=(x,y,z+h/2),vertices=v)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=h,location=(x,y,z+h/2),vertices=v)
    return fin(bpy.context.object,m,bev,True,rot) if bev else fin(bpy.context.object,m,0,v>16,rot) if False else fin(bpy.context.object,m,max(bev,.004),True,rot)
def sph(x,y,z,r,m,s=(1,1,1),rot=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=(x,y,z),segments=48,ring_count=24); o=bpy.context.object; o.scale=s; return fin(o,m,0,True,rot)
def tor(x,y,z,R,r,m,rot=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=(x,y,z),major_segments=64,minor_segments=20); return fin(bpy.context.object,m,0,True,rot)
def ico(x,y,z,r,m,s=(1,1,1),sub=2,jit=.12,seed=1):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=r,location=(x,y,z),subdivisions=sub); o=bpy.context.object; rnd=random.Random(seed)
    for v in o.data.vertices: v.co*=1+rnd.uniform(-jit,jit)
    o.scale=s; return fin(o,m)
def lathe(prof,m,loc=(0,0,0),n=56):
    vs=[];fs=[];k=len(prof)
    for i in range(n):
        a=2*math.pi*i/n
        for r,z in prof: vs.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(n):
        for j in range(k-1): q=(i+1)%n; fs.append((i*k+j,q*k+j,q*k+j+1,i*k+j+1))
    me=bpy.data.meshes.new('l'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('l',me); bpy.context.collection.objects.link(o); o.location=loc; bpy.context.view_layer.objects.active=o
    import bmesh; b=bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free()
    d=o.modifiers.new('s','SUBSURF'); d.levels=d.render_levels=2; return fin(o,m,0,True)
def picture(path,w,h,loc,rot,rough=.4,emit=0):
    bpy.ops.mesh.primitive_plane_add(size=1,location=loc); o=bpy.context.object; o.scale=(w,h,1); o.rotation_euler=[math.radians(a) for a in rot]
    m=bpy.data.materials.new('pic'); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; t=n.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(path); b.inputs['Roughness'].default_value=rough
    n.links.new(t.outputs['Color'],b.inputs['Base Color'])
    if emit: n.links.new(t.outputs['Color'],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit
    o.data.materials.append(m); return o
def poly(pts,h,m,loc=(0,0,0),rot=None,bev=0):  # extruded outline in the xy plane
    if sum(pts[i][0]*pts[(i+1)%len(pts)][1]-pts[(i+1)%len(pts)][0]*pts[i][1] for i in range(len(pts)))<0: pts=pts[::-1]
    me=bpy.data.meshes.new('p'); n=len(pts); me.from_pydata([(x,y,0) for x,y in pts]+[(x,y,h) for x,y in pts],[],[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]); me.update()
    o=bpy.data.objects.new('p',me); bpy.context.collection.objects.link(o); o.location=loc; bpy.context.view_layer.objects.active=o; return fin(o,m,bev,False,rot)
def tube(pts,r,m,cyc=False,bez=True):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=6; cu.use_fill_caps=True
    if bez:
        s=cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
        for b,p in zip(s.bezier_points,pts): b.co=p; b.handle_left_type=b.handle_right_type='AUTO'
    else:
        s=cu.splines.new('POLY'); s.points.add(len(pts)-1)
        for b,p in zip(s.points,pts): b.co=(*p,1)
    s.use_cyclic_u=cyc; s.resolution_u=16; o=bpy.data.objects.new('t',cu); bpy.context.collection.objects.link(o); cu.materials.append(M(m)); return o
def text(s,x,y,z,size,m,rot=(0,0,0),font='ui',align='CENTER',ext=.004,sp=1):
    cu=bpy.data.curves.new('x','FONT'); cu.body=s; cu.size=size; cu.align_x=align; cu.align_y='CENTER'; cu.extrude=ext; cu.space_character=sp; f=FONT+{'ui':'ui.ttf','book':'book.ttf'}[font]
    if os.path.exists(f): cu.font=bpy.data.fonts.load(f,check_existing=True)
    o=bpy.data.objects.new('x',cu); bpy.context.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=[math.radians(a) for a in rot]; cu.materials.append(M(m)); return o
def group(objs,loc=(0,0,0),rz=0,s=1,rx=0,ry=0):
    e=bpy.data.objects.new('g',None); bpy.context.collection.objects.link(e)
    for o in objs:
        if o.parent is None: o.parent=e
    e.location=loc; e.rotation_euler=(math.radians(rx),math.radians(ry),math.radians(rz)); e.scale=(s,s,s); return e
class grab:  # with grab() as g: ...  -> g.objs
    def __enter__(self): self.b=set(bpy.data.objects); return self
    def __exit__(self,*a): self.objs=[o for o in bpy.data.objects if o not in self.b]
def area(x,y,z,tx,ty,tz,size,power,col='#fff1d8'):
    d=bpy.data.lights.new('a','AREA'); d.size=size; d.energy=power; d.color=lin(col)[:3]; o=bpy.data.objects.new('a',d); bpy.context.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=(Vector((tx,ty,tz))-o.location).to_track_quat('-Z','Y').to_euler(); return o
def point(x,y,z,power,col='#ffd89a',r=.1):
    d=bpy.data.lights.new('p','POINT'); d.energy=power; d.color=lin(col)[:3]; d.shadow_soft_size=r; o=bpy.data.objects.new('p',d); o.visible_camera=False; o.visible_transmission=False; o.visible_glossy=False; bpy.context.collection.objects.link(o); o.location=(x,y,z); return o
def spot(x,y,z,tx,ty,tz,power,ang=50,col='#ffe2b0',blend=.6,r=.1):
    d=bpy.data.lights.new('s','SPOT'); d.energy=power; d.color=lin(col)[:3]; d.spot_size=math.radians(ang); d.spot_blend=blend; d.shadow_soft_size=r; o=bpy.data.objects.new('s',d); bpy.context.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=(Vector((tx,ty,tz))-o.location).to_track_quat('-Z','Y').to_euler(); return o
def sun(elev,az,power,col='#fff1d8',ang=3): # az: compass direction the light COMES from, 0=+y(north), 90=+x(east)
    d=bpy.data.lights.new('u','SUN'); d.energy=power; d.color=lin(col)[:3]; d.angle=math.radians(ang); o=bpy.data.objects.new('u',d); bpy.context.collection.objects.link(o)
    a,e=math.radians(az),math.radians(elev); v=Vector((math.sin(a)*math.cos(e),math.cos(a)*math.cos(e),math.sin(e))); o.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler(); return o
def world(h,s=1.0):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=lin(h); b.inputs[1].default_value=s
def cam(loc,look,lens=50,f=0,focus=None):
    d=bpy.data.cameras.new('c'); d.lens=lens; o=bpy.data.objects.new('c',d); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o
    if f: d.dof.use_dof=True; d.dof.aperture_fstop=f; d.dof.focus_distance=(Vector(focus or look)-Vector(loc)).length
SKIN=['#e6b48c','#b87d52','#7d4e33']
def peg(x,y,z,top,skin=0,hair='#4a2c1a',long=False,face=0,s=1,look=0,brow=0,smile=0,arms=None,tilt=0):
    """Wooden toy figure, about 1.5 high. face: heading in degrees, 0 looks at the camera (-y)."""
    sk=mat(SKIN[skin],.5,coat=.15); hm=mat(hair,.6); tm=mat(top,.55,coat=.1); dk=mat('#1b1512',.35)
    with grab() as G:
        lathe([(0,0),(.30,0),(.345,.03),(.36,.1),(.35,.3),(.31,.55),(.265,.74),(.2,.86),(.12,.92),(0,.93)],tm); cyl(0,0,.86,.1,.14,sk)
    body=G.objs
    with grab() as H:
        sph(0,0,0,.31,sk,(1,.96,1.04))
        for q in(-1,1):
            sph(q*.108+look*.05,-.292,.03,.031,dk,(1,.5,1.25)); tube([(q*.058+look*.05,-.304,.122+brow*.03),(q*.11+look*.05,-.300,.130),(q*.16+look*.05,-.283,.116)],.010,hm)
        sph(look*.06,-.312,-.045,.028,sk); tube([(-.055+look*.05,-.286,-.135+smile*.012),(look*.05,-.294,-.135-smile*.012),(.055+look*.05,-.286,-.135+smile*.012)],.009,mat('#7a3328'))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.335,location=(0,.035,.05),segments=48,ring_count=24); o=bpy.context.object
        import bmesh; b=bmesh.new(); b.from_mesh(o.data); bmesh.ops.delete(b,geom=[v for v in b.verts if (v.co.z<(.10 if v.co.y<-.12 else (-.12 if not long else -.22)-v.co.y*.1) ) or (v.co.y<-.22 and v.co.z<.19)],context='VERTS'); b.to_mesh(o.data); b.free(); fin(o,hm,0,True); d=o.modifiers.new('s','SOLIDIFY'); d.thickness=.03
        if long: sph(0,.13,-.16,.29,hm,(1.08,.62,1.25))
    h=group(H.objs,(0,0,1.22),0,1,tilt); 
    al=[]
    if arms:
        with grab() as A:
            for a in arms: tube(a,.075,tm); sph(*a[-1],.085,sk)
        al=A.objs
    return group(body+[h]+al,(x,y,z),face,s)
def pine(x,y,z,s,snow=False):
    with grab() as G:
        cyl(0,0,0,.07,.3,'#5a3b25')
        for i in range(4): cyl(0,0,.2+i*.3,.46-i*.1,.5,mat('#2c6045' if i%2 else '#28563e',.8),.02,r2=.03,v=10)
        if snow:
            for i in range(4): cyl(0,0,.37+i*.3,.30-i*.07,.34,mat('#f3f8f6',.8),.02,r2=.02,v=10)
    return group(G.objs,(x,y,z),random.random()*90,s)
def bush(x,y,z,r,seed=1): return ico(x,y,z+r*.7,r,mat('#2f6b4b' if seed%2 else '#3b7d5a',.85),(1,1,.85),3,.06,seed)
def car3(x,y,z,col,rz=0,s=1,lights=False):
    b=mat(col,.25,coat=.8); g=mat('#16262a',.1,coat=1); k=mat('#14110f',.7)
    with grab() as G:
        box(0,0,.16,1.9,.84,.36,b,.13); 
        o=box(-.08,0,.48,1.08,.74,.32,g,.13)
        for v in o.data.vertices:
            if v.co.z>0: v.co.x*=.72; v.co.y*=.88
        o=box(-.08,0,.765,.72,.60,.05,b,.025)
        for a in(-.58,.6):
            for q in(-.4,.4): cyl(a,q-.07,.0,.19,.14,k,.03,(90,0,0)).location=(a,q,.19); cyl(0,0,0,.1,.15,mat('#c9d2ce',.3,.8),.01,(90,0,0)).location=(a,q,.19)
        for q in(-.27,.27): box(.945,q,.3,.03,.17,.1,mat('#fff0c0',.3,emit=3 if lights else .6),.01); box(-.945,q,.3,.03,.17,.1,mat('#d8352a',.3,emit=2 if lights else .25),.01)
    return group(G.objs,(x,y,z),rz,s)
def start(): bpy.ops.wm.read_factory_settings(use_empty=True); _m.clear(); random.seed(4)
def render(path,w=1080,h=600,spp=96,exp=0.0):
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=spp; s.cycles.use_denoising=True; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.03; s.cycles.max_bounces=8; s.cycles.transparent_max_bounces=24; s.cycles.caustics_reflective=False; s.cycles.caustics_refractive=False
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100; s.view_settings.view_transform='AgX'; 
    try: s.view_settings.look='AgX - Medium High Contrast'
    except Exception as e: print(e)
    s.view_settings.exposure=exp; s.render.image_settings.file_format='PNG'; s.render.filepath=path; T=int(os.environ.get('T','0')); s.render.threads_mode='FIXED' if T else 'AUTO'; s.render.threads=T or 4; bpy.ops.render.render(write_still=True)
