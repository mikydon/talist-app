"""Finds hand poses in which skin touches skin and nothing goes through anything. render.py doesn't need it: the found numbers are written in scenes.py.
Hand(probe, side) is a fast copy of one hand from people.person(probe=...); pose() moves it, tree() and signed() measure the distance to another
surface in millimetres (minus = inside) and cma() searches for the pose with the lowest cost. Used for the folded hands in three_colleagues and
for the hand on the neck in nervous_witness, with photographs of real people as the starting point."""
import numpy as np, math
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
import people as PP
def rot(a,deg):
    a=np.array(a,float); a=a/np.linalg.norm(a); c,s=math.cos(math.radians(deg)),math.sin(math.radians(deg)); K=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]); return np.eye(3)*c+s*K+(1-c)*np.outer(a,a)
def hom(R,h): M=np.eye(4); M[:3,:3]=R; M[:3,3]=h-R@h; return M
class Hand:
    def __init__(s,pr,side):
        s.k=side; o=pr['order']; own=pr['M'].argmax(1); s.A=pr['arms'][side]; H=lambda b:np.array(pr['head'](b)); Tl=lambda b:np.array(pr['tail'](b))
        s.ids=np.array([i for i,k in enumerate(own) if o[k].endswith('.'+side) and o[k].startswith(('wrist','metacarpal','finger'))]); s.V=pr['rest'][s.ids]; pos={v:i for i,v in enumerate(s.ids)}
        s.F=[tuple(pos[i] for i in f) for f in pr['faces'] if all(i in pos for i in f)]; s.bones=['w']+[f'finger{i}-{j}' for i in range(1,6) for j in(1,2,3)]; W=np.zeros((len(s.ids),16)); M=pr['M'][s.ids]
        for c,b in enumerate(o):
            n=b.partition('.')[0]; W[:,s.bones.index(n) if b.endswith('.'+side) and n in s.bones else 0]+=M[:,c]
        s.Wt=W/W.sum(1,keepdims=True); s.own=np.array([o[own[i]].partition('.')[0] for i in s.ids]); s.h={b:H(b+'.'+side) for b in s.bones[1:]}; s.W0=H('wrist.'+side); s.m=np.array(s.A.m); s.b=np.array(s.A.b); s.D={}
        for i in range(1,6): D=[Tl(f'finger{i}-{j}.{side}')-H(f'finger{i}-{j}.{side}') for j in(1,2,3)]; s.D[i]=[d/np.linalg.norm(d) for d in D]
        s.grp={g:np.array([k for k,n in enumerate(s.own) if n.startswith(g)]) for g in ['wrist','metacarpal',*s.bones[1:]]}
        s.pads={i:np.array([k for k in s.grp[f'finger{i}-3'] if (s.V[k]-s.h[f'finger{i}-3'])@s.b<0]) for i in range(1,6)}
        d=(s.V-s.W0); s.palm=np.array([k for k in range(len(s.V)) if s.own[k].startswith(('metacarpal','wrist')) and d[k]@s.b<-.008 and d[k]@s.m>.01])
        b=s.b-s.m*(s.b@s.m); b/=np.linalg.norm(b); s.R0=np.stack([s.m,b,np.cross(s.m,b)],1)
    def pose(s,w,d,n,curl,thumb,spread):
        """wrist, finger direction, back of the hand -> skin and joints"""
        d=np.array(d)/np.linalg.norm(d); n=np.array(n)-d*(np.array(n)@d); n/=np.linalg.norm(n); Rw=np.stack([d,n,np.cross(d,n)],1)@s.R0.T; Gw=np.eye(4); Gw[:3,:3]=Rw; Gw[:3,3]=np.array(w)-Rw@s.W0; G=[Gw]; sg=1 if s.k=='L' else -1
        for i in range(1,6):
            D=s.D[i]; Gp=Gw
            for j in range(3):
                if i==1: ax=np.cross(D[1],D[2]); R=rot(s.b,-sg*(thumb[3] if len(thumb)>3 else 0))@rot(s.m,sg*thumb[0]) if j==0 else rot(ax,thumb[j]-math.degrees(math.acos(min(1,D[j-1]@D[j]))))
                else:
                    ax=np.cross(D[0],D[1])+np.cross(D[1],D[2]); ax/=np.linalg.norm(ax); m=s.m-ax*(s.m@ax); rest=PP.signed(m,Vector(D[0]),ax) if j==0 else math.degrees(math.acos(min(1,D[j-1]@D[j]))); R=rot(ax,curl[i][j]-rest)
                    if j==0: f=D[0]-s.b*(D[0]@s.b); R=rot(s.b,-(1-spread)*PP.signed(s.m,Vector(f),s.b))@R
                Gp=Gp@hom(R,s.h[f'finger{i}-{j+1}']); G.append(Gp)
        G=np.array(G); V=np.einsum('vb,bij,vj->vi',s.Wt,G[:,:3,:3],s.V)+s.Wt@G[:,:3,3]; return V,{b:G[k+1][:3,:3]@s.h[b]+G[k+1][:3,3] for k,b in enumerate(s.bones[1:])}
    def tree(s,V): return BVHTree.FromPolygons(V.tolist(),s.F)
def signed(T,P,far=.03):
    """millimetres to the skin, minus = inside"""
    r=np.full(len(P),far*1000)
    for i,p in enumerate(P.tolist()):
        if p[0]>90: continue
        c,n,_,d=T.find_nearest(p,far)
        if c is not None: r[i]=d*1000*(1 if (p[0]-c.x)*n.x+(p[1]-c.y)*n.y+(p[2]-c.z)*n.z>=0 else -1)
    return r
def cma(f,x0,s0,secs,seed=0,report=None):
    import time; rng=np.random.default_rng(seed); n=len(x0); s0=np.array(s0,float); lam=4+int(3*math.log(n)); mu=lam//2; w=math.log(mu+.5)-np.log(np.arange(1,mu+1)); w/=w.sum(); me=1/(w**2).sum(); cc=(4+me/n)/(n+4+2*me/n); cs=(me+2)/(n+me+5); c1=2/((n+1.3)**2+me); cm=min(1-c1,2*(me-2+1/me)/((n+2)**2+me)); dm=1+2*max(0,math.sqrt((me-1)/(n+1))-1)+cs
    x=np.zeros(n); sig=1.; Cv=np.eye(n); pc=np.zeros(n); ps=np.zeros(n); chi=math.sqrt(n)*(1-1/(4*n)+1/(21*n*n)); t=time.time(); best=(f(np.array(x0,float)),np.array(x0,float)); g=0
    while time.time()-t<secs and sig>1e-3:
        if g%5==0: ev,B=np.linalg.eigh(Cv); ev=np.sqrt(np.maximum(ev,1e-14)); inv=B@np.diag(1/ev)@B.T
        Y=(rng.standard_normal((lam,n))*ev)@B.T; X=x+sig*Y; c=np.array([f(x0+q*s0) for q in X]); k=c.argsort(); Y=Y[k]
        if c[k[0]]<best[0]: best=(c[k[0]],x0+X[k[0]]*s0)
        y=w@Y[:mu]; x=x+sig*y; ps=(1-cs)*ps+math.sqrt(cs*(2-cs)*me)*inv@y; hs=np.linalg.norm(ps)/math.sqrt(1-(1-cs)**(2*(g+1)))<(1.4+2/(n+1))*chi; pc=(1-cc)*pc+hs*math.sqrt(cc*(2-cc)*me)*y; Cv=(1-c1-cm)*Cv+c1*(np.outer(pc,pc)+(1-hs)*cc*(2-cc)*Cv)+cm*(Y[:mu].T*w)@Y[:mu]; sig*=math.exp(cs/dm*(np.linalg.norm(ps)/chi-1)); g+=1
    return best,g*lam
