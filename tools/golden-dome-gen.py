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
cyl(2.9,0.25,-4.2,CREAM,s=48)
cyl(2.6,0.2,-3.95,CREAM,s=48)
# drum with columns and windows
y0=-3.75; H=2.2; R=2.2; N=16
cyl(R,H,y0,CREAM,s=64)
for i in range(N):
    a=2*np.pi*(i+0.5)/N
    x,z=np.cos(a)*(R+0.04),np.sin(a)*(R+0.04)
    cyl(0.13,H,y0,CREAM,x,z,s=10)
    # window between columns
    a2=2*np.pi*i/N
    wx,wz=np.cos(a2)*(R+0.02),np.sin(a2)*(R+0.02)
    w=box(extents=[0.05,H*0.55,0.34]); w.apply_transform(trimesh.transformations.rotation_matrix(-a2,[0,1,0]))
    w.apply_translation([wx,y0+H*0.5,wz]); col(w,BLUE)
# entablature rings
cyl(R+0.18,0.18,y0+H,CREAM,s=64); cyl(R+0.1,0.12,y0+H+0.18,CREAM,s=64)
yb=y0+H+0.3
# gold dome (slightly pointed ogive profile)
prof=[(0.001,yb)]
Rd=R+0.02; Hd=2.7
for t in np.linspace(0,1,14):
    a=t*np.pi/2*0.97
    prof.append((Rd*np.cos(a)*(1-0.12*t),yb+Hd*np.sin(a)))
prof.append((0.001,prof[-1][1]))
# need closed profile starting on axis
lathe(prof,GOLD,64)
top=prof[-1][1]
# ribs on dome
for i in range(24):
    a=2*np.pi*i/24
    pts=[(p[0]+0.015,p[1]) for p in prof[1:-1]]
    for p,q in zip(pts[:-1],pts[1:]):
        L=np.hypot(q[0]-p[0],q[1]-p[1])
        r=ycyl(0.02,L,5)
        ang=np.arctan2(q[0]-p[0],q[1]-p[1])
        r.apply_transform(trimesh.transformations.rotation_matrix(ang,[0,0,1]))
        r.apply_translation([(p[0]+q[0])/2,(p[1]+q[1])/2,0])
        r.apply_transform(trimesh.transformations.rotation_matrix(a,[0,1,0]))
        col(r,GOLD2)
# lantern
yl=top-0.05
cyl(0.5,0.12,yl,GOLD2,s=24)
for i in range(8):
    a=2*np.pi*i/8
    cyl(0.05,0.7,yl+0.12,GOLD2,np.cos(a)*0.4,np.sin(a)*0.4,8)
cyl(0.34,0.7,yl+0.12,BLUE,s=16)
cyl(0.5,0.1,yl+0.82,GOLD2,s=24)
cap=cone(radius=0.45,height=0.45,sections=24); cap.apply_transform(trimesh.transformations.rotation_matrix(-np.pi/2,[1,0,0])); cap.apply_translation([0,yl+0.92+0.225,0]); col(cap,GOLD2)
# pedestal and statue
yp=yl+1.37
cyl(0.2,0.2,yp,GOLD,s=16)
rb=lathe([(0.001,yp+0.2),(0.2,yp+0.2),(0.16,yp+0.55),(0.1,yp+0.95),(0.07,yp+1.15),(0.001,yp+1.15)],GOLD,24)  # robe
h=icosphere(subdivisions=2,radius=0.085); h.apply_translation([0,yp+1.24,0]); col(h,GOLD2)
# arms down/out
for s in (-1,1):
    arm=ycyl(0.022,0.42,6)
    arm.apply_transform(trimesh.transformations.rotation_matrix(np.radians(25)*s,[0,0,1]))
    arm.apply_translation([0.1*s,yp+0.8,0]); col(arm,GOLD)
# crown of stars: small ring
cr=trimesh.creation.torus(0.1,0.01,minor_sections=6,major_sections=16) if hasattr(trimesh.creation,'torus') else None
if cr is not None:
    cr.apply_transform(trimesh.transformations.rotation_matrix(np.pi/2,[1,0,0])); cr.apply_translation([0,yp+1.33,0]); col(cr,GOLD2)

scene=trimesh.util.concatenate(parts)
b=scene.bounds; c=(b[0]+b[1])/2
scene.apply_translation(-c)
s=6.0/(b[1][1]-b[0][1]); scene.apply_scale(s)
print(len(scene.faces),'tris',scene.bounds)
scene.export('/home/user/gen/golden-dome.glb')
