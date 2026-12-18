import * as T from 'three'

// Tileable microstructure. Red and green hold tangent slopes, blue carries
// long fibres, alpha is the finer nap. Mips keep small moving surfaces stable.
const size = 512,
  count = size * size,
  px = new Uint8Array(count * 4)
let seed = 47
const noise = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296 - 0.5
const grain = Float32Array.from({ length: count }, noise)
const at = (x, y) => grain[(y & 511) * size + (x & 511)]
for (let y = 0; y < size; y++)
  for (let x = 0; x < size; x++) {
    const j = (y * size + x) * 4
    const fibre = (at(x - 2, y) + at(x - 1, y) + 2 * at(x, y) + at(x + 1, y) + at(x + 2, y)) / 6
    px[j] = 128 + 106 * (at(x + 1, y) - at(x - 1, y))
    px[j + 1] = 128 + 106 * (at(x, y + 1) - at(x, y - 1))
    px[j + 2] = 128 + 230 * fibre
    px[j + 3] = 128 + 252 * noise()
  }
const weave = new T.DataTexture(px, size, size)
weave.wrapS = weave.wrapT = T.RepeatWrapping
weave.generateMipmaps = true
weave.minFilter = T.LinearMipmapLinearFilter
weave.magFilter = T.LinearFilter
weave.anisotropy = 4
weave.needsUpdate = true

export const worldLight = { value: 0 }
export function felt(tint, finish = 'matte') {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { worldLight, tint: { value: new T.Color(tint) }, weave: { value: weave } },
    defines: { [finish.toUpperCase()]: 1 },
    vertexShader: `
      varying vec3 N,P,D;
      varying vec2 thread;
      void main(){
        N=normalMatrix*normal;
        D=normal;
        thread=uv;
        P=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 N,P,D;
      varying vec2 thread;
      uniform float worldLight;
      uniform vec3 tint;
      uniform sampler2D weave;
      void main(){
        vec3 n=normalize(N);
        if(n.z<0.) n=-n;
        #ifdef CLOTH
          vec4 tex=texture2D(weave,thread*.36)*.63+texture2D(weave,thread*.139+vec2(.31,.1))*.37;
          float rough=.28;
        #else
          vec3 a=pow(abs(normalize(D)),vec3(4.));
          a/=max(.001,a.x+a.y+a.z);
          vec3 p=P*.29;
          vec4 tex=a.x*texture2D(weave,p.yz)+a.y*texture2D(weave,p.zx)+a.z*texture2D(weave,p.xy);
          float rough=.089;
        #endif
        vec4 detail=tex-.5;
        n=normalize(n+vec3(detail.xy*rough,0.));
        float key=clamp(dot(n,normalize(vec3(-.72,.92,.62)))*.83+.17,0.,1.);
        float edge=pow(1.-abs(n.z),2.6);
        float sky=max(0.,dot(n,normalize(vec3(.8,.3,-.25))));
        float occlusion=.70+.30*smoothstep(-.25,.36,P.z);
        float sheen=pow(max(0.,dot(n,normalize(vec3(-.36,.51,.81)))),14.);
        float bounce=max(0.,dot(n,normalize(vec3(.4,-.48,.65))));
        vec3 col=tint*(vec3(.18,.19,.28)+1.08*key+sky*.34+.13*bounce)*occlusion;
        col+=vec3(.98,.83,.72)*sheen*.10;
        col+=vec3(.13,.16,.23)*pow(max(0.,dot(n,normalize(vec3(.66,.65,.38)))),4.);
        col+=edge*vec3(1.,.86,.68)*(.09+key*.52+sky*.44);
        col+=vec3(1.,.69,.46)*max(0.,-n.y)*.14;
        #ifdef CLOTH
          float grazing=pow(1.-abs(n.z),1.6);
          col+=vec3(.94,.84,.72)*grazing*(.12+detail.z*.32)*(.25+key);
          col*=1.+detail.z*.28+detail.w*.14;
        #endif
        #ifdef PAPER
          col*=1.+detail.z*.21+detail.w*.12;
        #endif
        #ifdef TIMBER
          float cut=P.y+.017*sin(P.x*5.)+.009*cos(P.x*14.);
          col*=.94+.046*sin(cut*115.+detail.z)+.037*cos(cut*59.)+detail.w*.08;
        #endif
        #ifdef ENAMEL
          col+=vec3(.45,.44,.38)*pow(sheen,4.)+vec3(.18,.17,.22)*edge;
        #endif
        // Keep the eye enamel legible while the hood and sleeves catch the environment.
        #ifdef CLOTH
          if(worldLight==2.){
            col*=vec3(.69,.75,.81);
            col+=vec3(.15,.55,.37)*max(0.,-n.y)*.19;
            col+=edge*(vec3(.22,.57,.46)*(.54+sky)+tint*.38);
          }else if(worldLight==9.){
            col*=vec3(.69,.72,.95);
            col+=edge*vec3(.25,.43,.84)*(.55+sky);
            col+=vec3(.21,.08,.04)*max(0.,-n.y);
          }else if(worldLight==8.){
            col*=vec3(1.02,.93,.87);
            col+=vec3(.4,.23,.09)*max(n.y,0.)*.29;
            col+=vec3(.07,.1,.22)*max(-n.y,0.)*.28;
            col+=edge*vec3(.35,.22,.11);
          }
        #endif
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=detail.w*.035;
      }`,
  })
}
