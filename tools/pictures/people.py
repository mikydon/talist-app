"""Low-poly people from MakeHuman's CC0 base mesh, clothes and hair: build, dress, pose, then simplify."""
import bpy, json, os, math, numpy as np
from mathutils import Matrix, Vector, Quaternion
A=os.environ.get('TALIST_MODELS',os.path.join(os.path.dirname(os.path.abspath(__file__)),'work','models'))+'/' # filled by models.py
def _obj(path):
    v,vt,f,g=[],[],[],None
    for l in open(path,errors='ignore'):
        s=l.split()
        if not s: continue
        if s[0]=='v': v.append([float(x) for x in s[1:4]])
        elif s[0]=='vt': vt.append([float(x) for x in s[1:3]])
        elif s[0]=='g': g=s[1] if len(s)>1 else None
        elif s[0]=='f':
            q=[x.split('/') for x in s[1:]]; f.append((g,[int(x[0])-1 for x in q],[int(x[1])-1 if len(x)>1 and x[1] else 0 for x in q]))
    return np.array(v),np.array(vt),f
_b=None
def base():
    global _b
    if _b is None:
        v,vt,f=_obj(A+'base.obj'); W=json.load(open(A+'default_weights.mhw'))['weights']; S=json.load(open(A+'default.mhskel'))
        order=[]; B=S['bones']
        def add(b):
            if b in order: return
            if B[b]['parent']: add(B[b]['parent'])
            order.append(b)
        for b in B: add(b)
        M=np.zeros((len(v),len(order)))
        for i,b in enumerate(order):
            for k,w in W.get(b,[]): M[k,i]=w
        n=M.sum(1); M[n==0,order.index('root')]=1; M/=M.sum(1)[:,None]; _b=(v,f,M,S,order)
    return _b
def target(v,name,w):
    for l in open(A+'targets/'+name+'.target'):
        s=l.split()
        if len(s)==4 and s[0]!='#': v[int(s[0])]+=w*np.array([float(x) for x in s[1:]])
def lin(h): h=h.lstrip('#'); return tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/255/12.92 for i in(0,2,4))+(1,)
def mat(c,rough=.75,name='m'):
    m=bpy.data.materials.new(name); m.use_nodes=True; p=m.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value=lin(c) if isinstance(c,str) else tuple(c)+(1,); p.inputs['Roughness'].default_value=rough; p.inputs['Specular IOR Level'].default_value=.25; return m
def between(a,b): return Vector(a).normalized().rotation_difference(Vector(b).normalized()).to_matrix()
def clothing(path,v,M):
    d=os.path.dirname(path)+'/'; sc=[1,1,1]; refs=[]; dele=[]; mode=None; obj=None; mt=None
    for l in open(path,errors='ignore'):
        s=l.split()
        if not s or s[0]=='#': continue
        if s[0] in('x_scale','y_scale','z_scale'): i='xyz'.index(s[0][0]); sc[i]=abs(v[int(s[1])][i]-v[int(s[2])][i])/float(s[3])
        elif s[0]=='obj_file': obj=s[1]
        elif s[0]=='material': mt=s[1]
        elif s[0]=='verts': mode='v'
        elif s[0]=='delete_verts': mode='d'
        elif mode=='v' and (s[0].isdigit()): refs.append(s)
        elif mode=='d':
            i=0
            while i<len(s):
                if i+2<len(s) and s[i+1]=='-': dele+=range(int(s[i]),int(s[i+2])+1); i+=3
                else:
                    if s[i].isdigit(): dele.append(int(s[i]))
                    i+=1
    P=[];W=[]
    for s in refs:
        if len(s)==1: k=int(s[0]); P.append(v[k]); W.append(M[k])
        else:
            k=[int(x) for x in s[:3]]; w=np.array([float(x) for x in s[3:6]]); o=np.array([float(x) for x in s[6:9]])*sc if len(s)>=9 else 0
            P.append(w@v[k]+o); ww=np.clip(w,0,None); W.append((ww/ww.sum())@M[k])
    _,vt,f=_obj(d+obj); tex=None
    for l in open(d+mt,errors='ignore') if mt and os.path.exists(d+mt) else []:
        if l.startswith('diffuseTexture'): tex=os.path.normpath(d+l.split()[1])
    return np.array(P),np.array(W),vt,f,dele,tex
def islands(faces,n):
    """Number of the connected piece each face belongs to, largest first."""
    p=list(range(n))
    def r(i):
        while p[i]!=i: p[i]=p[p[i]]; i=p[i]
        return i
    for f in faces:
        for i in f[1:]: p[r(i)]=r(f[0])
    k=[r(f[0]) for f in faces]; u,c=np.unique(k,return_counts=True); o={x:i for i,x in enumerate(u[np.argsort(-c)])}; return np.array([o[x] for x in k])
_px={}
def pixels(p):
    if p not in _px:
        im=bpy.data.images.load(p); w,h=im.size; a=np.empty(w*h*4,dtype=np.float32); im.pixels.foreach_get(a); _px[p]=a.reshape(h,w,4); bpy.data.images.remove(im)
    return _px[p]
def mesh(name,P,faces,mats,idx,ratio,smooth=False):
    used=sorted({i for f in faces for i in f}); r={k:i for i,k in enumerate(used)}
    m=bpy.data.meshes.new(name); m.from_pydata([tuple(P[k]) for k in used],[],[[r[i] for i in f] for f in faces]); 
    for x in mats: m.materials.append(x)
    m.polygons.foreach_set('material_index',idx); o=bpy.data.objects.new(name,m); bpy.context.scene.collection.objects.link(o)
    if ratio<1: d=o.modifiers.new('d','DECIMATE'); d.ratio=ratio
    return o
def person(gender='male',race='caucasian',age=0,clothes='male_casualsuit01',hair='short02',haircol='#3a2618',skin='#d9a27e',palette=(),shoes='shoes01',pose={},curl={},face={},at=(0,0,0),turn=0,scale=1,ratio=.3,brow='eyebrow001',sit=None,extra=(),reach={},hands={},low0=None,band=None,bodyratio=None):
    """palette: colours that replace the main colours of the clothes, largest area first. pose: bone -> ('aim',(x,y,z)[,roll]) or ('rot',(x,y,z)); the person faces -y."""
    v0,F,M,S,order=base(); v=v0.copy()
    for a,w in(('young',1-age),('old',age)):
        if w: target(v,f'{race}-{gender}-{a}',w); target(v,f'universal-{gender}-{a}-averagemuscle-averageweight',w)
    for k,w in face.items(): target(v,k,w)
    C=lambda P:np.stack([P[:,0],-P[:,2],P[:,1]],1)*.1
    J={k:C(np.array([v[i].mean(0)]))[0] for k,i in S['joints'].items()}
    parts=[]; dead=set()
    names=[('clothes',c) for c in [clothes]+([shoes] if shoes else [])+list(extra)]+[('hair',hair)]*bool(hair)+[('eyes','low-poly'),('eyebrows',brow)]
    for kind,n in names:
        P,W,vt,f,de,tex=clothing(f'{A}mh/{kind}/{n}/{n}.mhclo',v,M); parts.append((kind,n,C(P),W,vt,f,tex))
        if kind=='clothes': dead|=set(de)
    bf=[f for g,f,_ in F if g=='body' and not any(i in dead for i in f)]
    # skeleton; reach: side -> world position of the wrist (+ direction of the elbow); hands: side -> (finger direction, back of the hand), world directions
    pose=dict(pose); Zr=Matrix.Rotation(math.radians(turn),3,'Z')
    base_z=(J[S['bones']['root']['head']][2]-sit) if sit is not None else -(low0 if low0 is not None else -min(float(C(v)[f][:,2].min()) for g_,f,_ in F if g_=='body')+.012)
    G={}; I=Matrix.Identity(4)
    head=lambda b:Vector(J[S['bones'][b]['head']]); tail=lambda b:Vector(J[S['bones'][b]['tail']])
    end={'upperarm01':'lowerarm01','lowerarm01':'wrist','upperleg01':'lowerleg01','lowerleg01':'foot','wrist':'finger3-1'}
    for b in order:
        p=S['bones'][b]['parent']; Gp=G[p] if p else I; R=Matrix.Identity(3); side=b[-1]
        if b.startswith('upperarm01') and side in reach:
            t,hint=(reach[side] if len(reach[side])==2 else (reach[side],(.9 if side=='L' else -.9,.25,-1))); t=Zr.inverted()@((Vector(t)-Vector(at))/scale)+Vector((0,0,base_z)); sh=Gp@head(b)
            a=(head('lowerarm01.'+side)-head(b)).length; c_=(head('wrist.'+side)-head('lowerarm01.'+side)).length; d=t-sh; L=min(d.length,(a+c_)*.995); d=d.normalized(); h_=Vector(hint); h_=(h_-d*h_.dot(d)).normalized(); x=(a*a-c_*c_+L*L)/(2*L); y=math.sqrt(max(a*a-x*x,0)); u=d*x+h_*y
            pose['upperarm01.'+side]=('aim',u); pose['lowerarm01.'+side]=('aim',d*L-u)
            if (t-sh).length>a+c_: print('reach',side,'too far by',round((t-sh).length-a-c_,3))
        if b.startswith('wrist') and side in hands:
            f1,n1=[Zr.inverted()@Vector(q).normalized() for q in hands[side]]; w,i5,i2=head(b),head('finger5-1.'+side),head('finger2-1.'+side); f0=(head('finger3-1.'+side)-w).normalized(); n0=(i2-w).cross(i5-w).normalized()*(1 if side=='L' else -1)
            fr=lambda f,n:Matrix((f,(n-f*n.dot(f)).normalized(),f.cross(n-f*n.dot(f)).normalized())).transposed()
            G[b]=Gp@Matrix.Translation(w)@(Gp.to_3x3().inverted()@fr(f1,n1)@fr(f0,n0).inverted()).to_4x4()@Matrix.Translation(-w); continue
        if b in pose:
            q=pose[b]
            if q[0]=='rot': R=(Matrix.Rotation(math.radians(q[1][2]),3,'Z')@Matrix.Rotation(math.radians(q[1][0]),3,'X')@Matrix.Rotation(math.radians(q[1][1]),3,'Y'))
            else:
                n,_,side=b.partition('.'); rest=(head(end[n]+'.'+side) if n in end else tail(b))-head(b); g=Gp.to_3x3(); want=g.inverted()@Vector(q[1]); R=between(rest,want)
                if len(q)>2: R=Matrix.Rotation(math.radians(q[2]),3,want.normalized())@R
        elif b.startswith('finger'):
            side=b[-1]; c=curl.get(side,18); k=int(b[6])
            if isinstance(c,(tuple,list)): c=c[k-1] if len(c)==5 else c[int(b[8])-1]
            w,i5,i2=head('wrist.'+side),head('finger5-1.'+side),head('finger2-1.'+side); nrm=(i2-w).cross(i5-w).normalized()*(-1 if side=='L' else 1)
            d=(tail(b)-head(b)).normalized()
            if k==1: c*=.45
            R=Matrix.Rotation(math.radians(c),3,d.cross(nrm).normalized())
        h=head(b); G[b]=Gp@Matrix.Translation(h)@R.to_4x4()@Matrix.Translation(-h)
    MM=np.array([np.array(G[b]) for b in order])
    def skin_(P,W): T=np.tensordot(W,MM,1); return np.einsum('nij,nj->ni',T[:,:3,:3],P)+T[:,:3,3]
    lows=[]; root=bpy.data.objects.new('person',None); bpy.context.scene.collection.objects.link(root); out=[]
    B=skin_(C(v),M); sk=mat(skin,.6,'skin'); lip=mat(tuple(x*y for x,y in zip(lin(skin)[:3],(.78,.52,.5))),.55,'lip')
    bo=mesh('body',B,bf,[sk]+([mat(band,.6,'band')] if band else []),[0]*len(bf),bodyratio or ratio); out.append(bo)
    if band: # two clean cuts around the left ring finger; the skin between them is paler
        import bmesh
        q='finger4-1.L'; h,t=G[q]@head(q),G[q]@tail(q); d=t-h; used=sorted({i for f in bf for i in f}); w={k:M[i,order.index(q)] for k,i in enumerate(used)}; bm=bmesh.new(); bm.from_mesh(bo.data); tag=bm.faces.layers.int.new('t'); bm.verts.ensure_lookup_table(); near=lambda f:all(((v.co-h)-d*((v.co-h).dot(d)/d.dot(d))).length<.016 and -.3<(v.co-h).dot(d)/d.dot(d)<1.4 for v in f.verts)
        ids={v.index for v in bm.verts if w.get(v.index,0)>.05}; own=[f for f in bm.faces if all(v.index in ids for v in f.verts) and near(f)]
        for f in own: f[tag]=1
        for u in(.36,.70): fs=[f for f in bm.faces if f[tag]]; bmesh.ops.bisect_plane(bm,geom=fs+list({e for f in fs for e in f.edges})+list({v for f in fs for v in f.verts}),plane_co=h+d*u,plane_no=d)
        for f in bm.faces:
            if f[tag] and 0.36<(f.calc_center_median()-h).dot(d)/d.dot(d)<.70: f.material_index=1
        bm.to_mesh(bo.data); bm.free()
    for kind,n,P,W,vt,f,tex in parts:
        P=skin_(P,W); lows.append(float(P[:,2].min())); faces=[x[1] for x in f]; uv=np.array([vt[x[2]].mean(0) for x in f])
        if kind=='clothes':
            px=pixels(tex); hh,ww,_=px.shape; col=px[np.clip((uv[:,1]%1*hh).astype(int),0,hh-1),np.clip((uv[:,0]%1*ww).astype(int),0,ww-1),:3]
            lab=islands(faces,len(P))
            if n==shoes and 'elegant' not in clothes: keep=lab<2; faces=[x for x,q in zip(faces,keep) if q]; col=col[keep]; lab=lab[keep] # socks stick out of trousers; under a skirt they turn into the ankles
            k=lab.max()+1; ms=[]; toLin=lambda c:tuple(np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4))
            for j in range(k): ms.append(sk if n==shoes and j>1 else mat(palette[j] if n==clothes and j<len(palette) and palette[j] else toLin(np.median(col[lab==j],0)),.85,n))
            out.append(mesh(n,P,faces,ms,lab,ratio))
        elif kind=='hair':
            px=pixels(tex); hh,ww,_=px.shape; al=px[np.clip((uv[:,1]%1*hh).astype(int),0,hh-1),np.clip((uv[:,0]%1*ww).astype(int),0,ww-1),3]
            keep=[x for x,a in zip(faces,al) if a>.35]; o=mesh('hair',P,keep,[mat(haircol,.8,'hair')],[0]*len(keep),1)
            s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.016; s.offset=.3; q=o.modifiers.new('r','REMESH'); q.mode='VOXEL'; q.voxel_size=.0075; d=o.modifiers.new('d','DECIMATE'); d.ratio=.045; out.append(o)
        elif kind=='eyes':
            px=pixels(A+'mh/eyes/materials/brown_eye.png'); hh,ww,_=px.shape; col=px[np.clip((uv[:,1]%1*hh).astype(int),0,hh-1),np.clip((uv[:,0]%1*ww).astype(int),0,ww-1),:3]; dark=(col.mean(1)<.5).astype(int)
            out.append(mesh('eyes',P,faces,[mat('#f4efe6',.35),mat('#2a1a12',.25)],dark,1))
        else:
            m=mat(haircol,.8,'brow'); nt=m.node_tree; t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(tex,check_existing=True); nt.links.new(t.outputs['Alpha'],nt.nodes['Principled BSDF'].inputs['Alpha'])
            o=mesh('brow',P,faces,[m],[0]*len(faces),1); u=o.data.uv_layers.new(); k=0
            for x in f:
                for a in x[2]: u.data[k].uv=vt[a]; k+=1
            out.append(o)
    for o in out: o.parent=root
    hips=Vector(skin_(np.array([J[S['bones']['root']['head']]]),np.eye(len(order))[[order.index('root')]])[0])
    low=min([float(B[f][:,2].min()) for f in bf]+lows)
    root.scale=(scale,)*3; root.rotation_euler=(0,0,math.radians(turn)); root.location=(at[0],at[1],at[2]-(low*scale if sit is None else (hips.z-sit)*scale))
    return root,{b:root.matrix_basis@(G[b]@head(b)) for b in order}
STAND={'upperleg01.L':('aim',(.045,0,-1)),'upperleg01.R':('aim',(-.045,0,-1)),'lowerleg01.L':('aim',(.02,.04,-1)),'lowerleg01.R':('aim',(-.02,.04,-1)),'foot.L':('aim',(.12,-1,-.45)),'foot.R':('aim',(-.12,-1,-.45)),'upperarm01.L':('aim',(.16,.02,-1)),'upperarm01.R':('aim',(-.16,.02,-1)),'lowerarm01.L':('aim',(.08,-.18,-1)),'lowerarm01.R':('aim',(-.08,-.18,-1)),'wrist.L':('aim',(.02,-.2,-1)),'wrist.R':('aim',(-.02,-.2,-1))}
SEAT={'upperleg01.L':('aim',(.12,-1,-.05)),'upperleg01.R':('aim',(-.12,-1,-.05)),'lowerleg01.L':('aim',(.02,-.05,-1)),'lowerleg01.R':('aim',(-.02,-.05,-1)),'foot.L':('aim',(.1,-1,-.35)),'foot.R':('aim',(-.1,-1,-.35))}
