import numpy as np, trimesh
from trimesh.creation import cylinder, box, icosphere, cone

GOLD=[222,170,40,255]; GOLD2=[245,200,80,255]; CREAM=[236,228,208,255]; DARK=[60,50,40,255]; BLUE=[110,140,170,255]
parts=[]
def col(m,c):
    m.visual.vertex_colors=np.tile(np.array(c,dtype=np.uint8),(len(m.vertices),1)); parts.append(m); return m
RX=trimesh.transformations.rotation_matrix(-np.pi/2,[1,0,0])
def ycyl(r,h,s=8):
    m=cylinder(radius=r,height=h,sections=s); m.apply_transform(RX); return m
def cyl(r,h,y0,c,x=0,z=0,s=24):
    m=ycyl(r,h,s); m.apply_translation([x,y0+h/2,z]); return col(m,c)
def lathe(profile,c,s=48):
    # profile: list of (r,y)
    prof=np.array(profile,float)
    m=trimesh.creation.revolve(prof,sections=s)
    # trimesh revolve around Z with profile (x=r, y=z) -> rotate so axis is Y
    m.apply_transform(trimesh.transformations.rotation_matrix(-np.pi/2,[1,0,0]))
    return col(m,c)

# podium / building top slab
cyl(2.9,0.25,-4.2,CREAM,s=32)
cyl(2.6,0.2,-3.95,CREAM,s=32)
# drum with columns and windows
y0=-3.75; H=2.2; R=2.2; N=16
cyl(R,H,y0,CREAM,s=32)
for i in range(N):
    a=2*np.pi*(i+0.5)/N
    x,z=np.cos(a)*(R+0.04),np.sin(a)*(R+0.04)
    cyl(0.13,H,y0,CREAM,x,z,s=8)
    # window between columns
    a2=2*np.pi*i/N
    wx,wz=np.cos(a2)*(R+0.02),np.sin(a2)*(R+0.02)
    w=box(extents=[0.05,H*0.55,0.34]); w.apply_transform(trimesh.transformations.rotation_matrix(-a2,[0,1,0]))
    w.apply_translation([wx,y0+H*0.5,wz]); col(w,BLUE)
# entablature rings
cyl(R+0.18,0.18,y0+H,CREAM,s=32); cyl(R+0.1,0.12,y0+H+0.18,CREAM,s=32)
yb=y0+H+0.3
# gold dome (slightly pointed ogive profile)
prof=[(0.001,yb)]
Rd=R+0.02; Hd=3.0
for t in np.linspace(0,1,10):
    a=t*np.pi/2*0.97
    prof.append((Rd*np.cos(a)*(1-0.12*t),yb+Hd*np.sin(a)))
prof.append((0.001,prof[-1][1]))
# need closed profile starting on axis
lathe(prof,GOLD,32)
top=prof[-1][1]
# ribs on dome
for i in range(16):
    a=2*np.pi*i/16
    pts=[(p[0]+0.015,p[1]) for p in prof[1:-1:2]]+[(prof[-2][0]+0.015,prof[-2][1])]
    for p,q in zip(pts[:-1],pts[1:]):
        L=np.hypot(q[0]-p[0],q[1]-p[1])
        r=ycyl(0.025,L,4)
        ang=np.arctan2(q[0]-p[0],q[1]-p[1])
        r.apply_transform(trimesh.transformations.rotation_matrix(-ang,[0,0,1]))
        r.apply_translation([(p[0]+q[0])/2,(p[1]+q[1])/2,0])
        r.apply_transform(trimesh.transformations.rotation_matrix(a,[0,1,0]))
        col(r,GOLD2)
# lantern
yl=top-0.05
cyl(0.5,0.12,yl,GOLD2,s=24)
for i in range(8):
    a=2*np.pi*i/8
    cyl(0.05,0.7,yl+0.12,GOLD2,np.cos(a)*0.4,np.sin(a)*0.4,6)
cyl(0.34,0.7,yl+0.12,BLUE,s=16)
cyl(0.5,0.1,yl+0.82,GOLD2,s=24)
cap=cone(radius=0.45,height=0.45,sections=24); cap.apply_transform(trimesh.transformations.rotation_matrix(-np.pi/2,[1,0,0])); cap.apply_translation([0,yl+0.92+0.225,0]); col(cap,GOLD2)
# pedestal and statue (Nossa Senhora, bracos abertos para baixo, coroa)
yp=yl+1.37
cyl(0.22,0.25,yp,GOLD,s=12)
lathe([(0.001,yp+0.25),(0.28,yp+0.25),(0.26,yp+0.6),(0.17,yp+1.1),(0.1,yp+1.45),(0.001,yp+1.45)],GOLD,12)
h=icosphere(subdivisions=1,radius=0.1); h.apply_translation([0,yp+1.57,0]); col(h,GOLD2)
for sg in (-1,1):
    arm=ycyl(0.03,0.55,5)
    arm.apply_transform(trimesh.transformations.rotation_matrix(np.radians(35)*sg,[0,0,1]))
    arm.apply_translation([0.17*sg,yp+1.1,0]); col(arm,GOLD2)
cr=trimesh.creation.annulus(r_min=0.1,r_max=0.14,height=0.04,sections=10); cr.apply_transform(RX); cr.apply_translation([0,yp+1.7,0]); col(cr,GOLD2)

scene=trimesh.util.concatenate(parts)
b=scene.bounds; c=(b[0]+b[1])/2
scene.apply_translation(-c)
s=6.0/(b[1][1]-b[0][1]); scene.apply_scale(s)
print(len(scene.faces),'tris',scene.bounds)
scene.export('/home/user/gen/golden-dome.glb')
