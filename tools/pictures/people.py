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
        n=M.sum(1); M[n==0,order.index('root')]=1; M/=M.sum(1)[:,None]; _b=(v,f,M,S,order,vt)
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
def mesh(name,P,faces,mats,idx,ratio,uv=None):
    used=sorted({i for f in faces for i in f}); r={k:i for i,k in enumerate(used)}
    m=bpy.data.meshes.new(name); m.from_pydata([tuple(P[k]) for k in used],[],[[r[i] for i in f] for f in faces]); 
    for x in mats: m.materials.append(x)
    if uv and len(m.polygons)==len(faces): m.uv_layers.new().data.foreach_set('uv',np.array([uv[0][k] for t in uv[1] for k in t],dtype=np.float32).ravel())
    m.polygons.foreach_set('material_index',idx); o=bpy.data.objects.new(name,m); bpy.context.scene.collection.objects.link(o)
    if ratio<1: d=o.modifiers.new('d','DECIMATE'); d.ratio=ratio
    return o
# ---- how a body bends ------------------------------------------------------------------------------------------
# The elbow is a hinge: it bends about one axis only. The palm turns because the two bones of the forearm roll over each other, so the
# turn is spread along the whole forearm and not put into the wrist. The wrist only tips. Average limits in degrees (physio-pedia.com):
LIMIT={'elbow':145,'palm':80,'wrist':60,'side':30}
def frame3(a,b): a=Vector(a).normalized(); b=Vector(b); b=(b-a*b.dot(a)).normalized(); return Matrix((a,b,a.cross(b))).transposed()
def around(axis,deg): return Matrix.Rotation(math.radians(deg),3,Vector(axis).normalized())
def signed(a,b,axis): return math.degrees(math.atan2(Vector(axis).normalized().dot(Vector(a).cross(b)),Vector(a).dot(b)))
class Arm:
    """One arm at rest: its bones, the hinge of the elbow and the plane of the palm."""
    def __init__(s,side,head):
        s.k=side; s.S,s.E,s.W=head('upperarm01.'+side),head('lowerarm01.'+side),head('wrist.'+side); s.u,s.f=(s.E-s.S).normalized(),(s.W-s.E).normalized(); s.a,s.c=(s.E-s.S).length,(s.W-s.E).length; s.n=s.u.cross(s.f).normalized()
        i5,i2=head('finger5-1.'+side),head('finger2-1.'+side); s.m=(head('finger3-1.'+side)-s.W).normalized(); s.b=(i2-s.W).cross(i5-s.W).normalized()*(1 if side=='L' else -1); s.p0=s.palm(s.u,s.f,s.n,Matrix.Identity(3))
    def palm(s,u,f,n,R): # 0 = thumb up with the elbow bent, + = palm turning down
        r=R@(s.m.cross(s.b)*(1 if s.k=='L' else -1)); r=r-f*r.dot(f); e=-(u-f*u.dot(f)).normalized(); med=n if s.k=='L' else -n; return math.degrees(math.atan2(r.dot(med),r.dot(e)))
    def solve(s,sh,t,hand,hint,palm,quiet=False,hold=1):
        """Shoulder, wrist, (finger direction, back of the hand) -> rotations of the arm. The elbow swings to where the joints are most at ease;
        hold > 1 keeps it closer to the hint."""
        d=t-sh; L=min(d.length,(s.a+s.c)*.998); d.normalize(); x=(s.a**2-s.c**2+L*L)/(2*L); y=math.sqrt(max(s.a**2-x*x,0)); h=Vector(hint); h=(h-d*h.dot(d)).normalized(); best=None
        for q in range(-90,91,3):
            e=around(d,q)@h; u=(d*x+e*y).normalized(); f=(d*L-u*s.a).normalized(); n=u.cross(f).normalized(); R0=frame3(f,n)@frame3(s.f,s.n).transposed()
            if hand: Rh=frame3(*hand)@frame3(s.m,s.b).transposed(); w=(R0.transposed()@Rh).to_quaternion(); tw=2*math.degrees(math.atan2(Vector((w.x,w.y,w.z)).dot(s.f),w.w)); tw=(tw+180)%360-180; Rf=R0@around(s.f,tw)
            else: tw=(palm-s.p0)*(1 if s.k=='L' else -1); Rf=R0@around(s.f,tw); Rh=Rf@between(s.m,s.f)
            m,b=Rh@s.m,Rh@s.b; r=Rf@s.m.cross(s.b); pr=s.palm(u,f,n,Rf); bk=(Rf@s.b); bk=(bk-f*bk.dot(f)).normalized(); tip=math.degrees(math.atan2(m.dot(bk),m.dot(f))); dev=math.degrees(math.asin(max(-1,min(1,m.dot(bk.cross(f))))))
            c=hold*(q/45)**2+(max(0,abs(pr)-35)/20)**2+(tip/35)**2+(dev/15)**2+10*max(0,abs(pr)-LIMIT['palm'])+10*max(0,abs(tip)-LIMIT['wrist'])+10*max(0,abs(dev)-LIMIT['side'])
            if best is None or c<best[0]: best=(c,u,f,n,R0,tw,Rh,pr,tip,dev,q)
        s.cost=best[0]
        if quiet: return best
        c,u,f,n,R0,tw,Rh,pr,tip,dev,q=best; bend=math.degrees(u.angle(f)); bad=[k for k,v in(('elbow',bend),('palm',pr),('wrist',tip),('side',dev)) if abs(v)>LIMIT[k]+.5]
        print(f"arm {s.k}: elbow {bend:.0f}, palm {pr:.0f}, wrist {tip:.0f}, sideways {dev:.0f}, swing {q}"+(' TOO SHORT by %.3f'%((t-sh).length-s.a-s.c) if (t-sh).length>s.a+s.c else '')+(' IMPOSSIBLE '+' '.join(bad) if bad else ''),flush=True)
        Rs=between(s.u,u); w=(Rs.transposed()@(frame3(u,n)@frame3(s.u,s.n).transposed())).to_quaternion(); st=(2*math.degrees(math.atan2(Vector((w.x,w.y,w.z)).dot(s.u),w.w))+180)%360-180
        return {'upperarm01':Rs@around(s.u,st*.45),'upperarm02':Rs@around(s.u,st),'lowerarm01':R0@around(s.f,tw*.35),'lowerarm02':R0@around(s.f,tw*.85),'wrist':Rh}
def relaxed(k=1,flat=0): # fingers at rest bend more and more from the index to the little finger
    return {i+2:(m*k,p*k,d*k) for i,(m,p,d) in enumerate(((12,24,12),(17,30,14),(22,34,16),(27,36,18)))}
def dq_skin(MM,P,W): # dual quaternions: a turned forearm keeps its thickness (plain averaging pinches it like a sweet wrapper)
    Q=np.array([Matrix(m.tolist()).to_quaternion()[:] for m in MM[:,:3,:3]]); T=MM[:,:3,3]; w,x,y,z=Q.T; tx,ty,tz=T.T
    D=.5*np.stack([-tx*x-ty*y-tz*z,tx*w+ty*z-tz*y,-tx*z+ty*w+tz*x,tx*y-ty*x+tz*w],1); piv=Q[W.argmax(1)]; sg=np.where(piv@Q.T<0,-1.,1.); WW=W*sg; q=WW@Q; d=WW@D; n=np.linalg.norm(q,axis=1)[:,None]; q/=n; d/=n
    qv,qw=q[:,1:],q[:,:1]; dv,dw=d[:,1:],d[:,:1]; r=P+2*np.cross(qv,np.cross(qv,P)+qw*P); return r+2*(qw*dv-dw*qv+np.cross(qv,dv))
def drape(P0,P1,faces,centres,r0=.11,r1=.21,n=24,keep=.75):
    """Cloth around the armpits. Plain skinning folds it into a sharp fin when the arm leaves the side; real cloth runs smoothly from the
    chest and the back into the sleeve. The posed surface is evened out and gets its own small shapes back from the surface at rest."""
    e=np.array(sorted({(min(a,b),max(a,b)) for f in faces for a,b in zip(f,f[1:]+f[:1])})); a=np.concatenate([e[:,0],e[:,1]]); b=np.concatenate([e[:,1],e[:,0]]); N=len(P0); deg=np.maximum(np.bincount(a,minlength=N),1)[:,None]
    def even(P):
        for _ in range(n): Q=np.zeros_like(P); np.add.at(Q,a,P[b]); P=np.where(np.bincount(a,minlength=N)[:,None]>0,.5*P+.5*Q/deg,P)
        return P
    tri=np.array([(f[0],f[i],f[i+1]) for f in faces for i in range(1,len(f)-1)]); first=np.arange(N); first[a[::-1]]=b[::-1]
    def axes(P):
        g=np.cross(P[tri[:,1]]-P[tri[:,0]],P[tri[:,2]]-P[tri[:,0]]); q=np.zeros_like(P); [np.add.at(q,tri[:,i],g) for i in range(3)]; q/=np.linalg.norm(q,axis=1)[:,None]+1e-12
        t=P[first]-P; t-=q*(t*q).sum(1)[:,None]; t/=np.linalg.norm(t,axis=1)[:,None]+1e-12; return np.stack([q,t,np.cross(q,t)],1)
    S0,S1=even(P0),even(P1); d=np.einsum('nij,nj->ni',axes(S0),P0-S0)*keep; new=S1+np.einsum('nij,ni->nj',axes(S1),d)
    k=np.clip((r1-min_dist(P0,centres))/(r1-r0),0,1); k=k*k*(3-2*k)
    from collections import Counter
    n2=Counter((min(x,y),max(x,y)) for f in faces for x,y in zip(f,f[1:]+f[:1])); rim=sorted({v for q,c in n2.items() if c==1 for v in q}) # a hem stays where it is, or the skin would show through
    if rim: h=np.clip((np.concatenate([min_dist(P0[i:i+500],P0[rim]) for i in range(0,N,500)])-.01)/.06,0,1); k*=h*h*(3-2*h)
    k=k[:,None]; return P1*(1-k)+new*k
def min_dist(P,C): return np.min([np.linalg.norm(P-np.array(c),axis=1) for c in C],0)
def tinted(name,tex,colour,rough,mid,alpha=False,strength=1.0,plain=False): # the folds and seams of the texture, in our own colour
    m=mat(colour,rough,name); nt=m.node_tree; N=nt.nodes.new; b=nt.nodes['Principled BSDF']; t=N('ShaderNodeTexImage'); t.image=bpy.data.images.load(tex,check_existing=True)
    x=N('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.clamp_result=False; x.inputs['Factor'].default_value=1; d=N('ShaderNodeVectorMath'); d.operation='DIVIDE'; d.inputs[1].default_value=mid; nt.links.new(t.outputs['Color'],d.inputs[0])
    l=N('ShaderNodeMix'); l.data_type='RGBA'; l.inputs['Factor'].default_value=strength; l.inputs['A'].default_value=(1,1,1,1); nt.links.new(d.outputs[0],l.inputs['B']); x.inputs['A'].default_value=b.inputs['Base Color'].default_value[:]; nt.links.new(l.outputs['Result'],x.inputs['B']); nt.links.new(x.outputs['Result'],b.inputs['Base Color'])
    if plain: q=N('ShaderNodeVectorMath'); q.operation='MINIMUM'; q.inputs[1].default_value=(1.05,)*3; nt.links.new(d.outputs[0],q.inputs[0]); nt.links.new(q.outputs[0],l.inputs['B']) # no print on the shirt
    if alpha: nt.links.new(t.outputs['Alpha'],b.inputs['Alpha'])
    return m
def toLin(c): return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def person(gender='male',race='caucasian',age=0,clothes='male_casualsuit01',hair='short02',haircol='#3a2618',skin='#d9a27e',palette=(),shoes='shoes01',pose={},curl={},thumb={},face={},at=(0,0,0),turn=0,scale=1,ratio=1,brow='eyebrow001',sit=None,extra=(),reach={},hands={},palm={},low0=None,band=None,bodyratio=1,far=False,probe=None,spread={}):
    """palette: colours that replace the main colours of the clothes, largest area first. pose: bone -> ('aim',(x,y,z)[,roll]) or ('rot',(x,y,z)); the person faces -y.
    reach: side -> world position of the wrist (+ where the elbow points, + how firmly); hands: side -> (finger direction, back of the hand), world directions, else palm: side -> turn of the palm.
    curl: side -> how relaxed the fingers bend (1 = resting hand) or {finger 2-5: (knuckle, middle, last) in degrees}; thumb: side -> (towards the palm, middle, last[, in to the index finger]).
    spread: side -> how far apart the fingers lie (1 = as in the model, 0 = side by side)."""
    v0,F,M,S,order,uvs=base(); v=v0.copy()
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
    bodyf=[(f,t) for g,f,t in F if g=='body' and not any(i in dead for i in f)]; bf=[f for f,_ in bodyf]
    pose=dict(pose); Zr=Matrix.Rotation(math.radians(turn),3,'Z')
    base_z=(J[S['bones']['root']['head']][2]-sit) if sit is not None else -(low0 if low0 is not None else -min(float(C(v)[f][:,2].min()) for g_,f,_ in F if g_=='body')+.012)
    G={}; I=Matrix.Identity(4); local=lambda p:Zr.inverted()@((Vector(p)-Vector(at))/scale)+Vector((0,0,base_z)); ldir=lambda q:(Zr.inverted()@Vector(q)).normalized()
    head=lambda b:Vector(J[S['bones'][b]['head']]); tail=lambda b:Vector(J[S['bones'][b]['tail']]); arms={s:Arm(s,head) for s in 'LR'}; Rarm={}
    end={'upperarm01':'lowerarm01','lowerarm01':'wrist','upperleg01':'lowerleg01','lowerleg01':'foot','wrist':'finger3-1'}
    for b in order:
        p=S['bones'][b]['parent']; Gp=G[p] if p else I; R=Matrix.Identity(3); side=b[-1]; n_=b.partition('.')[0]; h=head(b)
        if n_=='clavicle' and side in reach and b not in pose: # the shoulder follows a raised or stretched arm
            t=local(reach[side][0] if isinstance(reach[side][0],tuple) else reach[side]); d=(t-Gp@arms[side].S); k=1 if side=='L' else -1; far_=min(1,d.length/.44); up=max(0,d.normalized().z+.2); G[b]=Gp@Matrix.Translation(h)@(Matrix.Rotation(math.radians(-k*18*up*far_),3,'Y')@Matrix.Rotation(math.radians(-k*12*max(0,-d.normalized().y)*far_**4),3,'Z')).to_4x4()@Matrix.Translation(-h); continue
        if n_=='upperarm01' and side not in reach and b in pose: # an arm given by two directions goes through the same joints
            A_=arms[side]; u,f=[Vector(pose[q+side][1]).normalized() for q in('upperarm01.','lowerarm01.')]; Rarm[side]=A_.solve(Gp@h,Gp@h+u*A_.a+f*A_.c,None,u-f*.5,palm.get(side,15))
        if side in Rarm and side not in reach and n_ in Rarm[side]: G[b]=Matrix.Translation(Gp@h)@Rarm[side][n_].to_4x4()@Matrix.Translation(-h); continue
        if side in reach and n_ in('upperarm01','upperarm02','lowerarm01','lowerarm02','wrist'):
            if n_=='upperarm01':
                r=reach[side]; hold=r[2] if len(r)==3 and isinstance(r[0],tuple) else 1; r=r[:2] if isinstance(r[0],tuple) else r; t,hint=r if len(r)==2 else (r,(.45 if side=='L' else -.45,.35,-1)); Rarm[side]=arms[side].solve(Gp@h,local(t),[ldir(q) for q in hands[side]] if side in hands else None,ldir(hint) if len(r)==2 else hint,palm.get(side,25),hold=hold)
            G[b]=Matrix.Translation(Gp@h)@Rarm[side][n_].to_4x4()@Matrix.Translation(-h); continue
        if b in pose:
            q=pose[b]
            if q[0]=='rot': R=(Matrix.Rotation(math.radians(q[1][2]),3,'Z')@Matrix.Rotation(math.radians(q[1][0]),3,'X')@Matrix.Rotation(math.radians(q[1][1]),3,'Y'))
            else:
                rest=(head(end[n_]+'.'+side) if n_ in end else tail(b))-h; want=Gp.to_3x3().inverted()@Vector(q[1]); R=between(rest,want)
                if len(q)>2: R=Matrix.Rotation(math.radians(q[2]),3,want.normalized())@R
        elif b.startswith('finger'):
            i,j=int(b[6]),int(b[8])-1; D=[(tail(f'finger{i}-{q}.{side}')-head(f'finger{i}-{q}.{side}')).normalized() for q in(1,2,3)]; A_=arms[side]
            if i==1: # thumb: the saddle joint swings it in front of the palm, the other two are hinges
                o=thumb.get(side,(0,12,12)); ax=D[1].cross(D[2]).normalized(); sg=1 if side=='L' else -1
                R=around(A_.b,-sg*(o[3] if len(o)>3 else 0))@around(A_.m,sg*o[0]) if j==0 else around(ax,o[j]-(math.degrees(D[1].angle(D[2])) if j==2 else math.degrees(D[0].angle(D[1]))))
            else:
                ax=(D[0].cross(D[1])+D[1].cross(D[2])).normalized(); c=curl.get(side,1); c=c if isinstance(c,dict) else relaxed(c); m=A_.m; m=m-ax*m.dot(ax); rest=signed(m,D[0],ax) if j==0 else math.degrees(D[j-1].angle(D[j])); R=around(ax,c[i][j]-rest)
                if j==0 and side in spread: f=D[0]-A_.b*D[0].dot(A_.b); R=around(A_.b,-(1-spread[side])*signed(A_.m,f,A_.b))@R # resting fingers lie close together
        G[b]=Gp@Matrix.Translation(h)@R.to_4x4()@Matrix.Translation(-h)
    MM=np.array([np.array(G[b]) for b in order]); skin_=lambda P,W:dq_skin(MM,P,W)
    lows=[]; root=bpy.data.objects.new('person',None); bpy.context.scene.collection.objects.link(root); out=[]; B=skin_(C(v),M)
    st=A+f"mh/skins/{'old' if age>.65 else 'middleage' if age>.3 else 'young'}_{race}_{gender}/"; st+=sorted(f for f in os.listdir(st) if f.endswith('.png') and 'normal' not in f and 'thumb' not in f)[0]; px=pixels(st); hh,ww,_=px.shape; mid=toLin(np.median(px[::9,::9,:3].reshape(-1,3)[px[::9,::9,:3].reshape(-1,3).max(1)>.12],0))
    sk=tinted('skin',st,skin,.52,tuple(mid),strength=.8); sk.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value=.08; sk.node_tree.nodes['Principled BSDF'].inputs['Subsurface Radius'].default_value=(.02,.008,.005)
    bo=mesh('body',B,bf,[sk]+([mat(band,.55,'band')] if band else []),[0]*len(bf),bodyratio,uv=(uvs,[t for _,t in bodyf])); out.append(bo)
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
        R0=P; P=skin_(P,W); faces=[x[1] for x in f]
        if kind=='clothes' and n!=shoes and not far: P=drape(R0,P,faces,[tuple(head('upperarm01.'+q)+Vector((0,0,-.05))) for q in 'LR'])
        lows.append(float(P[:,2].min())); ut=[x[2] for x in f]; uv=np.array([vt[x[2]].mean(0) for x in f])
        if kind=='clothes':
            px=pixels(tex); hh,ww,_=px.shape; col=px[np.clip((uv[:,1]%1*hh).astype(int),0,hh-1),np.clip((uv[:,0]%1*ww).astype(int),0,ww-1),:3]
            lab=islands(faces,len(P))
            if n==shoes and 'elegant' not in clothes: keep=lab<2; faces=[x for x,q in zip(faces,keep) if q]; ut=[x for x,q in zip(ut,keep) if q]; col=col[keep]; lab=lab[keep] # socks stick out of trousers; under a skirt they turn into the ankles
            k=lab.max()+1; ms=[]
            for j in range(k):
                md=toLin(np.median(col[lab==j],0)); own=n==clothes and j<len(palette) and palette[j]
                if n==shoes and j>1: ms.append(sk)
                elif own and not far: ms.append(tinted(n,tex,palette[j],.88,tuple(np.maximum(np.full(3,md@np.array([.3,.55,.15])),.02)),strength=.35 if 'elegant' in n else .45 if 'casualsuit0' in n and n[-1] in '1246' else .75,plain='casualsuit' in n and np.median(P[[x[0] for x,q in zip(faces,lab) if q==j],2])>J[S['bones']['root']['head']][2])); b=ms[-1].node_tree; bw=b.nodes.new('ShaderNodeRGBToBW'); t=[q for q in b.nodes if q.type=='TEX_IMAGE'][0]; dv=[q for q in b.nodes if q.type=='VECT_MATH'][0]; b.links.new(t.outputs['Color'],bw.inputs[0]); b.links.new(bw.outputs[0],dv.inputs[0])
                elif far: ms.append(mat(palette[j] if own else md,.85,n))
                else: ms.append(tinted(n,tex,'#ffffff',.8,(1,1,1)))
            out.append(mesh(n,P,faces,ms,lab,ratio,uv=(vt,ut)))
        elif kind=='hair' and far:
            px=pixels(tex); hh,ww,_=px.shape; al=px[np.clip((uv[:,1]%1*hh).astype(int),0,hh-1),np.clip((uv[:,0]%1*ww).astype(int),0,ww-1),3]
            keep=[x for x,a in zip(faces,al) if a>.35]; o=mesh('hair',P,keep,[mat(haircol,.8,'hair')],[0]*len(keep),1)
            s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.016; s.offset=.3; q=o.modifiers.new('r','REMESH'); q.mode='VOXEL'; q.voxel_size=.0075; d=o.modifiers.new('d','DECIMATE'); d.ratio=.045; out.append(o)
        elif kind=='hair': # strands: the real texture with its transparent tips, over a slightly smaller solid layer so that no scalp shows
            px=pixels(tex); q=px[::5,::5].reshape(-1,4); q=q[q[:,3]>.6][:,:3]; md=max(.01,float((toLin(np.median(q,0))@np.array([.3,.55,.15])))); m=tinted('hair',tex,haircol,.6,(md,)*3,alpha=True,strength=.9); b=m.node_tree; bw=b.nodes.new('ShaderNodeRGBToBW'); t=[x for x in b.nodes if x.type=='TEX_IMAGE'][0]; dv=[x for x in b.nodes if x.type=='VECT_MATH'][0]; b.links.new(t.outputs['Color'],bw.inputs[0]); b.links.new(bw.outputs[0],dv.inputs[0])
            out.append(mesh('hair',P,faces,[m],[0]*len(faces),1,uv=(vt,ut)))
        elif kind=='eyes':
            px=pixels(A+'mh/eyes/materials/brown_eye.png'); hh,ww,_=px.shape; col=px[np.clip((uv[:,1]%1*hh).astype(int),0,hh-1),np.clip((uv[:,0]%1*ww).astype(int),0,ww-1),:3]; dark=(col.mean(1)<.5).astype(int)
            out.append(mesh('eyes',P,faces,[mat('#f4efe6',.35),mat('#2a1a12',.25)] if far else [tinted('eye',A+'mh/eyes/materials/brown_eye.png','#ffffff',.2,(1,1,1))]*2,dark,1,uv=(vt,ut)))
        else:
            m=mat(haircol,.8,'brow'); nt=m.node_tree; t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(tex,check_existing=True); nt.links.new(t.outputs['Alpha'],nt.nodes['Principled BSDF'].inputs['Alpha']); out.append(mesh('brow',P,faces,[m],[0]*len(faces),1,uv=(vt,ut)))
    for o in out: o.parent=root
    hips=G['root']@head('root'); low=min([float(B[f][:,2].min()) for f in bf]+lows)
    root.scale=(scale,)*3; root.rotation_euler=(0,0,math.radians(turn)); root.location=(at[0],at[1],at[2]-(low*scale if sit is None else (hips.z-sit)*scale))
    if probe is not None: T=np.array(root.matrix_basis); probe.update(rest=C(v),G={b:np.array(G[b]) for b in order},head=head,tail=tail,T=T,scale=scale,arms=arms,P=(B@T[:3,:3].T+T[:3,3]),M=M,order=order,faces=[f for g,f,_ in F if g=='body'],clothfaces=[tuple(q.vertices) for q in out[1].data.polygons],cloth=[np.array([q.co for q in o.data.vertices])@T[:3,:3].T+T[:3,3] for o in out[1:2]])
    return root,{b:root.matrix_basis@(G[b]@head(b)) for b in order}
def contact(probe,side,parts=('neck','spine','clavicle','shoulder','head','upperleg'),other=None):
    """How the hand meets the body: deepest dip under the skin and the gap at each fingertip, in millimetres."""
    from mathutils.bvhtree import BVHTree
    P,M,o=probe['P'],probe['M'],probe['order']; own=M.argmax(1); isp=np.array([any(o[k].startswith(q) for q in parts) for k in own]); T=BVHTree.FromPolygons([tuple(p) for p in P],[f for f in probe['faces'] if all(isp[i] for i in f)]); r={}
    for i in range(0,6):
        g=[k for k,n in enumerate(o) if n.endswith('.'+side) and (n.startswith(f'finger{i}') if i else n.startswith(('wrist','metacarpal')))]; ids=np.where(np.isin(own,g))[0]; D=[]
        for k in ids:
            c,n,_,d=T.find_nearest(Vector(P[k])); D.append(d*(1 if (Vector(P[k])-c).dot(n)>=0 else -1)*1000)
        r['palm' if i==0 else f'finger{i}']=round(min(D),1)
    print('contact',side,r,flush=True); return r
STAND={'upperleg01.L':('aim',(.045,0,-1)),'upperleg01.R':('aim',(-.045,0,-1)),'lowerleg01.L':('aim',(.02,.04,-1)),'lowerleg01.R':('aim',(-.02,.04,-1)),'foot.L':('aim',(.12,-1,-.45)),'foot.R':('aim',(-.12,-1,-.45)),'upperarm01.L':('aim',(.16,.02,-1)),'upperarm01.R':('aim',(-.16,.02,-1)),'lowerarm01.L':('aim',(.08,-.18,-1)),'lowerarm01.R':('aim',(-.08,-.18,-1)),'wrist.L':('aim',(.02,-.2,-1)),'wrist.R':('aim',(-.02,-.2,-1))}
SEAT={'upperleg01.L':('aim',(.12,-1,-.05)),'upperleg01.R':('aim',(-.12,-1,-.05)),'lowerleg01.L':('aim',(.02,-.05,-1)),'lowerleg01.R':('aim',(-.02,-.05,-1)),'foot.L':('aim',(.1,-1,-.35)),'foot.R':('aim',(-.1,-1,-.35))}
