"""Low-poly kit for Talist's case pictures. Real sizes in metres, z is up, the camera looks towards +y (north).
Everything is flat shaded. Models come from CC0 packs, see models.py."""
import bpy, bmesh, math, random, os, sys
from mathutils import Vector, Matrix
from people import person, contact, mat as pmat, STAND, SEAT, A as MODELS
WORK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'work','') # models, fonts and renders, not committed
_m={}
def lin(h):
    h=h.lstrip('#'); return tuple(((v/12.92) if v<=.04045 else ((v+.055)/1.055)**2.4) for v in (int(h[i:i+2],16)/255 for i in (0,2,4)))+(1,)
def vary(h,a=.06,rnd=random):
    k=1+rnd.uniform(-a,a); h=h.lstrip('#'); return '#'+''.join('%02x'%max(0,min(255,round(int(h[i:i+2],16)*k+rnd.uniform(-3,3)*a*8))) for i in(0,2,4))
def mat(h,rough=.85,metal=0,emit=0,trans=0,alpha=1,spec=.3):
    k=(h,rough,metal,emit,trans,alpha,spec)
    if k in _m: return _m[k]
    m=bpy.data.materials.new(h); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    for n,v in(('Base Color',lin(h)),('Roughness',rough),('Metallic',metal),('Transmission Weight',trans),('Alpha',alpha),('Specular IOR Level',spec)): b.inputs[n].default_value=v
    if emit: b.inputs['Emission Color'].default_value=lin(h); b.inputs['Emission Strength'].default_value=emit
    _m[k]=m; return m
def M(x): return mat(x) if isinstance(x,str) else x
def raw(vs,fs,m,loc=(0,0,0),rot=None,fix=False):
    me=bpy.data.meshes.new('r'); me.from_pydata(vs,[],fs); me.update()
    if fix: b=bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free()
    o=bpy.data.objects.new('r',me); bpy.context.scene.collection.objects.link(o); o.location=loc
    if rot: o.rotation_euler=[math.radians(a) for a in rot]
    for x in(m if isinstance(m,(list,tuple)) else [m]): me.materials.append(M(x))
    return o
def box(x,y,z,sx,sy,sz,m,ch=0,rot=None,top=1): # x,y centre, z bottom; ch: one flat chamfer; top: scale of the upper face
    a,b,c=sx/2,sy/2,sz/2; vs=[(i*a*(top if k>0 else 1),j*b*(top if k>0 else 1),k*c) for i in(-1,1) for j in(-1,1) for k in(-1,1)]
    o=raw(vs,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,(x,y,z+c),rot)
    if ch: d=o.modifiers.new('b','BEVEL'); d.width=min(ch,sx*.45,sy*.45,sz*.45); d.segments=1; d.limit_method='ANGLE'
    return o
def lathe(prof,m,loc=(0,0,0),n=12,rot=None,phase=0):
    vs=[];fs=[];k=len(prof)
    for i in range(n):
        a=2*math.pi*(i+phase)/n; vs+=[(r*math.cos(a),r*math.sin(a),z) for r,z in prof]
    for i in range(n):
        for j in range(k-1): q=(i+1)%n; fs.append((i*k+j,q*k+j,q*k+j+1,i*k+j+1))
    if prof[0][0]>1e-6: fs.append(tuple(i*k for i in range(n))[::-1])
    if prof[-1][0]>1e-6: fs.append(tuple(i*k+k-1 for i in range(n)))
    return raw(vs,fs,m,loc,rot,True)
def cyl(x,y,z,r,h,m,n=12,r2=None,rot=None,phase=.5): # z bottom; with rot the centre stays put
    r2=r if r2 is None else r2; o=lathe([(r,-h/2),(r2,h/2)],m,(x,y,z+h/2),n,rot,phase); return o
def ico(x,y,z,r,m,s=(1,1,1),sub=1,jit=.1,seed=1,rot=0):
    b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=sub+1,radius=r); rnd=random.Random(seed)
    for v in b.verts: v.co*=1+rnd.uniform(-jit,jit)
    me=bpy.data.meshes.new('i'); b.to_mesh(me); b.free(); o=bpy.data.objects.new('i',me); bpy.context.scene.collection.objects.link(o); o.location=(x,y,z); o.scale=s; o.rotation_euler[2]=rot; me.materials.append(M(m)); return o
def poly(pts,h,m,loc=(0,0,0),rot=None): # extruded outline in the xy plane
    if sum(pts[i][0]*pts[(i+1)%len(pts)][1]-pts[(i+1)%len(pts)][0]*pts[i][1] for i in range(len(pts)))<0: pts=pts[::-1]
    n=len(pts)
    if not h: return raw([(x,y,0) for x,y in pts],[tuple(range(n))],m,loc,rot)
    return raw([(x,y,0) for x,y in pts]+[(x,y,h) for x,y in pts],[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],m,loc,rot)
def tube(pts,r,m,n=6,cyc=False):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=max(0,n//2-2); cu.use_fill_caps=True
    s=cu.splines.new('POLY'); s.points.add(len(pts)-1); s.use_smooth=False; s.use_cyclic_u=cyc
    for b,p in zip(s.points,pts): b.co=(*p,1)
    o=bpy.data.objects.new('t',cu); bpy.context.scene.collection.objects.link(o); cu.materials.append(M(m)); return o
def ground(x0,x1,y0,y1,step,m,h=lambda x,y:0,jit=.3,seed=3):
    rnd=random.Random(seed); nx,ny=int((x1-x0)/step),int((y1-y0)/step); ms=m if isinstance(m,(list,tuple)) else [m]; vs=[];fs=[]
    for j in range(ny+1):
        for i in range(nx+1):
            x=x0+i*(x1-x0)/nx; y=y0+j*(y1-y0)/ny
            if 0<i<nx: x+=rnd.uniform(-jit,jit)*step
            if 0<j<ny: y+=rnd.uniform(-jit,jit)*step
            vs.append((x,y,h(x,y)))
    for j in range(ny):
        for i in range(nx):
            a=j*(nx+1)+i; q=[a,a+1,a+nx+2,a+nx+1]; fs+=[(q[0],q[1],q[2]),(q[0],q[2],q[3])] if rnd.random()<.5 else [(q[0],q[1],q[3]),(q[1],q[2],q[3])]
    o=raw(vs,fs,ms); 
    for p in o.data.polygons: p.material_index=rnd.randrange(len(ms))
    return o
def text(s,x,y,z,size,m,rot=(90,0,0),font='ui',align='CENTER',ext=.002,sp=1):
    cu=bpy.data.curves.new('x','FONT'); cu.body=s; cu.size=size; cu.align_x=align; cu.align_y='CENTER'; cu.extrude=ext; cu.space_character=sp; cu.font=bpy.data.fonts.load(WORK+'fonts/'+font+'.ttf',check_existing=True)
    o=bpy.data.objects.new('x',cu); bpy.context.scene.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=[math.radians(a) for a in rot]; cu.materials.append(M(m)); return o
def picture(path,w,h,loc,rot=(0,0,0),emit=0,rough=.9): # flat image, w by h, facing up unless turned
    o=raw([(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],[(0,1,2,3)],'#ffffff',loc,rot); u=o.data.uv_layers.new()
    for i,c in enumerate(((0,0),(1,0),(1,1),(0,1))): u.data[i].uv=c
    m=bpy.data.materials.new('pic'); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; t=n.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(path); b.inputs['Roughness'].default_value=rough; b.inputs['Specular IOR Level'].default_value=.15
    n.links.new(t.outputs['Color'],b.inputs['Base Color'])
    if emit: n.links.new(t.outputs['Color'],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit
    o.data.materials.clear(); o.data.materials.append(m); return o
def group(objs,loc=(0,0,0),rz=0,s=1,rx=0,ry=0):
    e=bpy.data.objects.new('g',None); bpy.context.scene.collection.objects.link(e)
    for o in objs:
        if o.parent is None: o.parent=e
    e.location=loc; e.rotation_euler=(math.radians(rx),math.radians(ry),math.radians(rz)); e.scale=(s,s,s); return e
class grab: # with grab() as g: ...  -> g.objs
    def __enter__(self): self.b=set(bpy.data.objects); return self
    def __exit__(self,*a): self.objs=[o for o in bpy.data.objects if o not in self.b]
def model(pack,name,x=0,y=0,z=0,rz=0,h=None,l=None,w=None,col={},show=False,squash=None):
    """A model from a pack, standing on z. h/l/w: real height, depth or width in metres. col: part of a material name -> new colour."""
    f=MODELS+pack+'/'+name; before=set(bpy.data.objects); old=set(bpy.data.materials)
    if os.path.exists(f+'.glb'): bpy.ops.import_scene.gltf(filepath=f+'.glb')
    elif os.path.exists(f+'.fbx'): bpy.ops.import_scene.fbx(filepath=f+'.fbx')
    else: bpy.ops.wm.obj_import(filepath=f+'.obj')
    O=[o for o in bpy.data.objects if o not in before]
    for o in O:
        if o.type in('LIGHT','CAMERA'): bpy.data.objects.remove(o)
    O=[o for o in bpy.data.objects if o not in before]
    bpy.context.view_layer.update(); P=[o.matrix_world@Vector(c) for o in O if o.type=='MESH' for c in o.bound_box]
    lo=[min(p[i] for p in P) for i in range(3)]; hi=[max(p[i] for p in P) for i in range(3)]; d=[hi[i]-lo[i] for i in range(3)]
    k=h/d[2] if h else l/d[1] if l else w/d[0] if w else 1
    S=Matrix.Diagonal((k,k,k,1)) if not squash else Matrix.Diagonal((k*squash[0],k*squash[1],k*squash[2],1))
    T=Matrix.Translation((x,y,z))@Matrix.Rotation(math.radians(rz),4,'Z')@S@Matrix.Translation((-(lo[0]+hi[0])/2,-(lo[1]+hi[1])/2,-lo[2])); e=bpy.data.objects.new('model',None); bpy.context.scene.collection.objects.link(e)
    for o in O:
        if o.parent is None: o.matrix_world=T@o.matrix_world; o.parent=e
    ms=[m for m in bpy.data.materials if m not in old]
    if show: print(name,[round(q*k,2) for q in d],[(m.name,tuple(round(c,2) for c in m.diffuse_color[:3])) for m in ms])
    for m in ms:
        b=m.node_tree.nodes.get('Principled BSDF') if m.node_tree else None
        if not b: continue
        b.inputs['Roughness'].default_value=.7; b.inputs['Metallic'].default_value=0; b.inputs['Specular IOR Level'].default_value=.3
        for key,c in col.items():
            if m.name.lower().split('.')[0]==key.lower() or key=='*':
                for q in list(b.inputs['Base Color'].links): m.node_tree.links.remove(q)
                emit=0
                if isinstance(c,tuple): c,emit=c
                b.inputs['Base Color'].default_value=lin(c)
                if emit: b.inputs['Emission Color'].default_value=lin(c); b.inputs['Emission Strength'].default_value=emit
    for o in O:
        if o.type=='MESH':
            for p in o.data.polygons: p.use_smooth=False
    e['size']=[q*k for q in d]; return e
def glass(o): o.visible_shadow=False; return o
def pane(x,y,z,w,h,rot=None,col='#bfe6e0',a=.16): return glass(raw([(-w/2,0,0),(w/2,0,0),(w/2,0,h),(-w/2,0,h)],[(0,1,2,3)],mat(col,.05,alpha=a,spec=1),(x,y,z),rot))
def pine(x,y,z,h,seed=1,snow=False,c=('#24553f','#2b6249','#1f4a38')):
    rnd=random.Random(seed)
    with grab() as G:
        cyl(0,0,0,.05*h,.2*h,'#5a4030',6)
        for i in range(5):
            r=(.27-.045*i)*h; z0=(.13+.155*i)*h; n=9; vs=[(0,0,z0+.30*h)]+[((r*(1 if j%2 else .8)*rnd.uniform(.92,1.08))*math.cos(2*math.pi*j/(2*n)+i),(r*(1 if j%2 else .8)*rnd.uniform(.92,1.08))*math.sin(2*math.pi*j/(2*n)+i),z0-(.03*h if j%2 else 0)) for j in range(2*n)]+[(0,0,z0+.05*h)]
            raw(vs,[(0,1+j,1+(j+1)%(2*n)) for j in range(2*n)]+[(2*n+1,1+(j+1)%(2*n),1+j) for j in range(2*n)],[c[i%3]])
            if snow: raw([(0,0,z0+.312*h)]+[(p[0]*.66+0,p[1]*.66,z0+.108*h+(p[2]-z0)*.6+(.02*h if j%2 else -.01*h)) for j,p in enumerate(vs[1:-1])],[(0,1+j,1+(j+1)%(2*n)) for j in range(2*n)],'#eef5f6')
    return group(G.objs,(x,y,z),rnd.uniform(0,360))
def tree(x,y,z,h,seed=1,c=('#3f7d52','#4a8b5c','#357048')):
    rnd=random.Random(seed)
    with grab() as G:
        cyl(0,0,0,.045*h,.5*h,'#6b4b35',7,.03*h)
        for i in range(5): a=i*2.4+seed; q=0 if i==0 else .17*h; ico(q*math.cos(a),q*math.sin(a),(.72 if i==0 else rnd.uniform(.5,.68))*h,(.27 if i==0 else rnd.uniform(.16,.21))*h,c[i%3],(1,1,.9),1,.09,seed*9+i)
    return group(G.objs,(x,y,z),rnd.uniform(0,360))
def hedge(x,y,z,l,d,h,seed=1,c=('#2f6b4b','#377856','#2a5f43')):
    o=ground(-l/2,l/2,-d/2,d/2,.16,list(c),lambda a,b:h*(1-.25*abs(b/d*2)**3)+random.Random(int(a*977+b*531)).uniform(-.04,.04),seed=seed); o.location=(x,y,z)
    b=bmesh.new(); b.from_mesh(o.data); r=bmesh.ops.extrude_edge_only(b,edges=[e for e in b.edges if e.is_boundary])
    for v in r['geom']:
        if isinstance(v,bmesh.types.BMVert): v.co.z=0
    b.to_mesh(o.data); b.free(); return o
def _light(kind,loc,power,col,to=None):
    d=bpy.data.lights.new('l',kind); d.energy=power; d.color=lin(col)[:3]; o=bpy.data.objects.new('l',d); bpy.context.scene.collection.objects.link(o); o.location=loc
    if to is not None: o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    return o,d
def area(loc,to,size,power,col='#fff1d8'): o,d=_light('AREA',loc,power,col,to); d.size=size; return o
def point(loc,power,col='#ffd89a',r=.05): o,d=_light('POINT',loc,power,col); d.shadow_soft_size=r; o.visible_camera=o.visible_transmission=o.visible_glossy=False; return o
def spot(loc,to,power,ang=50,col='#ffe2b0',blend=.6,r=.05): o,d=_light('SPOT',loc,power,col,to); d.spot_size=math.radians(ang); d.spot_blend=blend; d.shadow_soft_size=r; return o
def sun(elev,az,power,col='#fff1d8',ang=1.5): # az: compass direction the light COMES from, 0 = north = +y, 90 = east = +x
    a,e=math.radians(az),math.radians(elev); v=Vector((math.sin(a)*math.cos(e),math.cos(a)*math.cos(e),math.sin(e))); o,d=_light('SUN',(0,0,0),power,col,-v); d.angle=math.radians(ang); return o
def world(h,s=1.0,top=None): # one colour, or a gradient from the horizon (h) to the top
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; n=w.node_tree; b=n.nodes['Background']; b.inputs[0].default_value=lin(h); b.inputs[1].default_value=s
    if top:
        c=n.nodes.new('ShaderNodeTexCoord'); x=n.nodes.new('ShaderNodeSeparateXYZ'); r=n.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=lin(h); r.color_ramp.elements[1].color=lin(top); r.color_ramp.elements[1].position=.45
        n.links.new(c.outputs['Generated'],x.inputs[0]); n.links.new(x.outputs['Z'],r.inputs[0]); n.links.new(r.outputs[0],b.inputs[0])
def cam(loc,look,lens=50,f=0,focus=None):
    d=bpy.data.cameras.new('c'); d.lens=lens; o=bpy.data.objects.new('c',d); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o
    if f: d.dof.use_dof=True; d.dof.aperture_fstop=f; d.dof.focus_distance=(Vector(focus or look)-Vector(loc)).length
def space(path,k=20,spp=48,exp=0.0,lon=95,low=-65,high=55): # everything around the camera, k pixels for a degree; the numbers are the same in js/space.js
    s=bpy.context.scene; o=s.camera; c=o.data; bpy.context.view_layer.update(); d=o.matrix_world.to_quaternion()@Vector((0,0,-1)); r=math.radians
    print('space',os.path.basename(path),'looks down',round(math.degrees(math.asin(d.z)),1),'width',round(math.degrees(2*math.atan(18/c.lens)),1),flush=True)
    c.type='PANO'; c.panorama_type='EQUIRECTANGULAR'; c.longitude_min,c.longitude_max,c.latitude_min,c.latitude_max=-r(lon),r(lon),r(low),r(high); c.dof.use_dof=False; o.rotation_euler=(math.pi/2,0,math.atan2(-d.x,d.y))
    for l in bpy.data.objects:
        if l.type=='LIGHT': l.visible_camera=False
    render(path,int(2*lon*k),int((high-low)*k),spp,exp)
def start(): bpy.ops.wm.read_factory_settings(use_empty=True); _m.clear(); random.seed(4)
def render(path,w=1080,h=600,spp=96,exp=0.0):
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=spp; s.cycles.use_denoising=True; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.03; s.cycles.max_bounces=6; s.cycles.transparent_max_bounces=24; s.cycles.caustics_reflective=False; s.cycles.caustics_refractive=False
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100; s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'
    s.view_settings.exposure=exp; s.render.image_settings.file_format='PNG'; s.render.filepath=path; T=int(os.environ.get('T','0')); s.render.threads_mode='FIXED' if T else 'AUTO'; s.render.threads=T or 4; bpy.ops.render.render(write_still=True)
