uniform float uTime;
uniform vec3 uBaseColor;
uniform vec3 uNoiseColor;
uniform vec3 uInnerColor;
uniform vec3 uLineColor;
uniform float uLineFactor;
uniform float uNoiseFrequency;
uniform float uNoiseStrength;

varying vec3 vPosition;

#include ../includes/fbm.glsl

void main()
{
    vec3 eyeColor = vec3(1.0); // white
    vec3 pupilColor = vec3(0.0); // black

    float angle = atan(vPosition.x, vPosition.y);
    
    // base color
    float d = length(vPosition.xy);
    float dBase = d; // for making vignette effect static
    float baseEye = smoothstep(0.082, 0.095, d);
    vec3 color = mix(uBaseColor, eyeColor, baseEye);

    // animation
    float ss = 0.5 + 0.5 * sin(4.0 * uTime); // -1 to 1
    float animation = 1.0 + 0.1 * ss * clamp(1.0 - d, 0.0, 1.0); // so final range 1.0 to 1.1
    d *= animation;

    // add fbm noise to the base color
    vec3 p = normalize(vPosition);
    float u = atan(p.z, p.x) / (2.0 * PI) + 0.5; // spherical coordinate → 2D UV unwrap. (this is like doing uv-unwrapping on the sphere)
    float v = asin(p.y) / PI + 0.5;
    float fbmNoise = fbm(uNoiseFrequency * vec2(u, v));
    color = mix(color, uNoiseColor, fbmNoise * uNoiseStrength);

    // inner subtle color around pupil
    float innerCircle = 1.0 - smoothstep(0.045, 0.085, d);
    color = mix(color, uInnerColor,  innerCircle);

    // black lines
    float blackLines = fbm(vec2(d, 100.0 * angle)) - baseEye;
    blackLines = smoothstep(0.5, 1.0, blackLines);
    color = mix(color, uLineColor, blackLines * uLineFactor);
    // color *= 1.0 - blackLines; // just black
    

    // // vignette
    float vignetteCircle = smoothstep(0.065, 0.09, dBase)- baseEye; // if I use d, it's a little too much, so I used dBase for static effect here
    color *= 1.0 - vignetteCircle;

    // // blur the edge??
    // float vignetteCircle = baseEye - smoothstep(0.07, 0.09, d);
    // color = mix(color, pupilColor, vignetteCircle);

    // pupil
    float pupil = smoothstep(0.05, 0.055, d);
    // color *= 1.0 - mix(color, pupilColor, pupil); // not black, darker blue
    color *= pupil; // black


    csm_DiffuseColor = vec4(color, 1.0);
    // csm_DiffuseColor = vec4(vec3(pupil), 1.0);
}