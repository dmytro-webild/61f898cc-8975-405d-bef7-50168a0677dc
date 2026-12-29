"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as THREE from "three";
import { ArrowUpRight } from "lucide-react";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { frameBudget } from "@/components/kit/frameBudget";
import { BeadCloud, StirField } from "@/components/kit/beadCloud";
import TextAnimation from "@/components/ui/TextAnimation";
import { cls } from "@/lib/utils";

export type ClientLogoShape =
  | "muehle-hunziken"
  | "garage-burri"
  | "tz-architekten"
  | "solina"
  | "fc-huenibach"
  | "lab37"
  | "spital-thun"
  | "hovelit"
  | "teamgraf";

export type ParticleBentoItem = {
  title: string;
  href: string;
  shape: ClientLogoShape;
};

type ParticleBentoProps = {
  items: ParticleBentoItem[];
  tag?: string;
  title?: string;
  description?: string;
  textAnimation?: "slide-up" | "fade-blur" | "fade";
  ariaLabel?: string;
  className?: string;
  still?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

const SPANS_7 = [
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-3",
  "md:col-span-3",
];

const LOGO_FIT_SCALE: Partial<Record<ClientLogoShape, number>> = {
  lab37: 0.72,
  teamgraf: 0.84,
};

// Exact wordmark traced from the uploaded HoveLIT logo (bounds: 553.5 x 103)
const HOVELIT_WIDTH = 553.5;
const HOVELIT_HEIGHT = 103;
const HOVELIT_LOGO_PATH =
  "M127,0.3L146.8,0L155.5,2.3L163.5,6.3L175.5,17.3L180.5,25.3L184.8,38L185.8,60L182.5,72.8L177.5,82.8L164.5,95.8L148.8,102L142.8,103L125.8,102L109,94.8L103,89.8L95,78.8L89.8,64L88.8,57L89.8,39L96,22.3L107,9.3L117,3.3ZM309,0.3L328.8,0L344.5,6.3L355.5,16.3L359.5,22.3L365.8,40L366.8,46L366.8,57L365.8,58L296,58.3L296.8,65L301,74.8L307,79.8L313.8,82L329.5,80.8L334.5,77.8L341.8,70L364.5,70.3L357.5,85.8L345.5,96.8L332.8,102L310.8,103L301.8,101L292,96.8L280,86.8L273,74.8L269.8,65L268.8,44L275,24.3L279,18.3L288,9.3L296,4.3ZM0,2.3L18.5,2.3L18.8,38L19.8,39L58.5,38.8L58,3.3L59.8,2L80.5,2.3L80.5,99.8L59.5,100.8L58,99.8L58.8,60L56.8,58L20,58.3L18.8,60L19.5,99.8L0,99.8ZM182,2.3L202.8,2L204.5,3.3L225.8,69L247,3.3L248.8,2L269.5,2.3L269.8,5L237.5,99.8L213,99.8L182.8,8ZM374,2.3L394.8,2L395.8,3L396,81.8L443.5,82.3L443.5,99.8L374,99.8ZM450,2.3L470.8,2L471.8,3L471.8,99L470.8,100L454,100.8L449.8,99ZM477,2.3L553.5,2.3L553.5,20.8L528.8,21L527.8,22L527.5,99.8L506,99.8L505.8,22L504.8,21L478,20.8L476.8,19ZM134.8,18L123,22.3L117,28.3L112.8,38L110.8,53L114,68.8L119,76.8L128.8,83L141.8,84L152.5,79.8L159.5,71.8L163.8,57L163.8,45L160.5,33.3L154.5,24.3L144.8,19ZM316.8,20L308,22.3L302,26.3L298,32.3L296,39.3L297,40.8L338.5,40.8L336.5,31.3L331.5,24.3L324.8,21Z";

// Exact emblem traced from the uploaded TEAM GRAF logo (bounds: 616 x 542.8)
const TEAMGRAF_WIDTH = 616;
const TEAMGRAF_HEIGHT = 542.8;
const TEAMGRAF_LOGO_PATH =
  "M2.3,0L103.8,0L103.8,22.5L71.3,23L65,25.8L65,130.8L62.8,133.5L43,133.8L40,130.8L39.8,25L37,22.8L2.3,22.5L0,16.8L0,2.8ZM159.3,0L260.8,0L261,21.8L258,23.8L188,22.8L183,25.8L183,49.8L185.3,52.5L234,52.8L237,55.8L235.8,76.5L184.3,77L183.3,107.5L187,110.8L259.8,111L259.8,133.5L162,133.8L158.3,131.5L158,81.8L155.8,77L146,76.8L142.3,74.5L141,59.8L143.3,54L155,52.8L158,49.8L157,2.8ZM319.3,0L373.8,0L429.8,130L427.8,133.5L404.3,132.5L396.8,115L392,108.8L339,108.8L335.3,112L328.8,129.5L325.8,132.5L302.3,132.5L302.3,128L347,25.8L346.8,23L344,21.8L320.3,21.5L318,18.8ZM479.3,0L536,55.8L592.3,0L595.8,1L596,130.8L593.8,133.5L575,133.8L571,129.8L569.8,53L537,85.8L503.3,54L502,130.8L498,133.8L478.3,132.5L477,1.8ZM364,42.8L350.3,74L347.3,85.5L381.8,86.5L382,77.8L373.8,57L368.8,45ZM567.3,210L597.8,210L598,232.8L524,236.8L454,249.8L410,261.8L267,308.8L219,320.8L194,324.8L183,324.8L169.3,320.5L161.3,313.5L158,303.8L161.3,286L179.8,251.5L178,245.8L161,245.8L123,253.8L82,265.8L26,285.8L21.3,282.5L16,268.8L16.3,265L20.3,262L112,232.8L146,224.8L169.3,222L181,222.8L195.8,229L200.8,234L204,241.8L204,250.8L200.8,261.5L182,297.8L184,300.8L199,300.8L252,288.8L396,241.8L454,225.8L521,213.8ZM68.3,403L83,402.8L108.8,410L122.8,419L131.8,428L132,431.8L115,444.8L112.3,444.5L101.8,434L85,426.8L69,426.8L49.3,435L36.3,450L31,464.8L32.3,487.5L36.3,496.5L49.3,510.5L66,518.8L88,518.8L106.8,509.5L118.8,493.5L121,485.8L118,482.8L77.3,482.5L77.3,460L145,458.8L149,465.8L148,486.8L135.8,514.5L114.8,533.5L89,542.8L60,541.8L48.3,538.5L34.3,530.5L19.3,516.5L12.3,506.5L4,482.8L4,463.8L8,448.8L20.3,428L41.3,411ZM199.3,406L269,405.8L285.8,411L300.8,423L309,439.8L309,462.8L301.8,476.5L292.8,485.5L281.3,491L280,493.8L308.8,535L308.8,539.5L284.3,540.5L278.3,537.5L256.8,503L250,497.8L223.3,499L221.8,537.5L217,540.8L198.3,539.5L197,500.8L193,497.8L184.3,498.5L181.3,496.5L181,476.8L183,474.8L194,474.8L197,472.8L197,407.8ZM359.3,406L413.8,407L465.8,528L469,536.8L467.8,539.5L444.3,539.5L432,514.8L379,514.8L375.3,517L369.8,532.5L364.8,539.5L342.3,539.5L342.3,533L386,434.8L386,429.8L384,427.8L358.3,426.5ZM514.3,406L613,405.8L616,409.8L616,422.8L613,429.8L540,429.8L537.3,432L537,455.8L540.3,459.5L588.8,459L592,464.8L592,478.8L589,482.8L538.3,484L537,536.8L534,539.8L515,539.8L512.3,537.5L512,485.8L509,482.8L499,482.8L496,480.8L496.3,462L502,458.8L508.8,459.5L512,455.8L512,407.8ZM225,429.8L222,431.8L223.3,473.5L269,473.8L275.8,470.5L283.8,460.5L284.8,445L280.8,438L271.8,431ZM404,447.8L387.3,487L387.3,492.5L420,492.8L422.8,490.5L409.8,455Z";

// Exact palm tree silhouette traced from the uploaded Mühle Hunziken emblem (bounds: 159 x 245)
const MUEHLE_HUNZIKEN_PALM_PATH =
  "M87,0.4L95.9,9L96.4,21L92.1,42.9L116,35.1L136,36.4L148,40.4L158.6,49L116.4,64L130.9,75L142.9,100.6L134,97.6L115,84.3L94,79.1L90.4,81L88.1,92L103.7,125L104.9,144L89.1,199L97.1,213L116.9,234L117.9,239.9L111,242.9L78,245L63,243.6L50,238.6L42.1,232.1L57,222.9L61.7,217L66.3,185L75.6,163L83.9,134L84.9,127L81.9,120L73.9,108.1L62,100.1L41,109.3L12.1,135.6L11.4,130L37.6,89L34,87.1L25.1,90.6L27.6,84L26,81.7L14,84.4L3.9,93.6L0.4,91L9.8,63L19,50.3L37,44L62.9,48.9L64.1,31L69.8,13L76,6.1Z";

// Exact silhouette traced from the uploaded Spital Thun logo (bounds: 444.8 x 110.6)
const SPITAL_THUN_LOGO_PATH =
  "M120.5,0.4L132.4,0.4L121.5,0.9L90.5,6.1L71.5,11.1L50.5,19.1L39.5,25.1L29.5,32.1L22.5,38.7L17.3,45.4L13.3,54.4L12.1,62.4L13.1,70.4L16.5,78.3L21.4,85.4L26.5,90.7L32.5,95.6L43.5,102.7L55.5,108.4L53.5,108.9L50.5,107.8L38.5,102.9L28.5,97.8L19.5,91.9L14.5,87.7L10,83.4L5.3,77.4L1.1,68.4L0,61.4L0.9,54.4L2.1,50.4L5.9,43.4L10.9,37.4L23.5,27.1L42.5,17.1L62.5,10L88.5,4L102.5,2ZM243.8,32.4L249.5,32.1L250.5,33.4L250.7,75.4L251,77.4L252.5,78.8L256.7,79.4L258.1,83.4L258.2,84.4L257.5,84.9L249.5,84.7L245.8,82.4L243.9,79.4L243.2,73.4L243.2,33.4ZM307.6,32.4L319.1,32.4L319.6,33.4L319.6,49.4L320.5,50.3L324.5,47.2L330.5,45.9L337.5,47.1L341.6,50.4L343.6,54.4L344.1,58.4L344.2,83.4L343.5,84.5L332.3,84.4L331.8,83.4L331.5,60.4L330.3,58.4L327.5,57.7L324.5,58.2L322.8,59.4L320.3,63.4L319.5,84.1L307.5,84.1L307.1,33.4ZM150.1,34.4L157.5,34.1L157.9,41.4L150.5,41.8ZM274.9,37.4L275.5,36.7L286.5,36.7L287,37.4L287.4,47.4L293.5,47.5L294.8,48.4L294.5,57L287.5,57.4L287,58.4L287,68.4L288,71.4L289.5,72.7L294.5,73.5L295.3,74.4L295.3,83.4L294.5,84.6L289.5,84.6L281.5,82.5L277.5,79.3L275.2,75.4L274.5,58.4L273.5,57.4L270.5,57.4L269.7,56.4L269.7,48.4L270.5,47.5L274.5,47.4L274.9,46.4ZM179.5,38.4L181.6,38.4L181.7,47.4L191.5,47.8L192.9,48.4L192.5,53.7L182.5,53.8L181.7,54.4L182.5,77.3L183.5,78.7L185.5,79L190.5,77.2L193.8,81.4L192.5,82.9L187.5,84.9L180.5,84.8L176,81.4L174.3,75.4L174.3,54.4L167.5,54L166.9,53.4L166.9,48.4L174.4,47.4L174.8,40.4ZM427.4,46.4L433.5,45.9L437.5,46.9L441.1,49.4L443.8,53.4L444.8,59.4L444.8,83.4L443.5,84.5L432.5,84.4L432,83.4L431.8,60.4L430.5,58.2L427.5,57.8L425.5,58L423,59.4L421.4,61.4L420.3,64.4L419.5,84.4L408.5,84.5L407.5,83.4L407.5,47.4L408.5,46.8L418.5,46.8L419.5,47.4L419.5,50.4L420.5,50.8L423.5,48ZM76.4,47.4L81.5,47L86.5,48L92.4,51.4L89.8,55.4L88.5,56.1L84.5,54L79.5,53L74.5,54.2L73,56.4L73.2,59.4L74.5,60.6L87.5,64.9L91.3,67.4L93.7,70.4L94.6,75.4L92.8,80.4L90.5,82.6L85.5,84.9L79.5,85.7L72.5,84.8L67.5,82.8L64.2,80.4L68.5,75.9L73.5,78.7L78.5,79.7L84.5,78.8L86.7,76.4L86.8,74.4L85.5,72.3L83.5,71.1L74.5,68.7L70.5,66.9L67.4,64.4L65.1,60.4L65.3,55.4L67.5,51.8L71.5,48.8ZM212.6,47.4L217.5,47L222.5,48.2L225.5,49.9L228.6,53.4L229.8,56.4L230.2,61.4L230.2,83.4L229.5,84.7L223.5,84.6L222.5,81.7L216.5,84.8L211.5,85.5L207.5,84.8L203.8,82.4L201,78.4L200.5,74.4L200.9,71.4L204.5,66.3L208.5,64L212.5,63L222.7,62.4L221.8,56.4L219.5,53.9L217.5,53.1L213.5,53.2L206.5,56.9L202.9,53.4L202.7,52.4L205.5,50ZM356.9,47.4L358.5,46.8L368.5,46.8L369.4,47.4L369.6,69.4L370.4,72.4L373.5,73.7L378.5,71.6L380.7,67.4L381,47.4L382.5,46.8L393.5,47.1L393.5,83.8L382.5,84.2L381.7,83.4L381.5,79.5L376.5,83.8L372.5,85L365.5,84.6L360.5,81.7L358.2,78.4L357.1,74.4ZM106.1,48.4L112.5,47.9L113.5,48.4L114.5,50.7L118.5,48.2L121.5,47.6L127.5,47.9L130.5,49.1L135.9,54.4L137.8,58.4L138.8,63.4L138.8,69.4L137.7,74.4L134.9,79.4L131.5,82.8L128.5,84.6L123.5,85.7L118.5,84.8L114.5,82.5L113.8,83.4L113.8,97.4L113.7,98.4L112.5,98.9L106.2,98.4ZM150.4,48.4L151.5,47.9L157.7,48.4L157.8,83.4L157.5,84.4L156.5,84.7L151.5,84.7L150.3,83.4ZM122.5,53.4L118.5,54.1L114.5,57L113.9,58.4L113.9,74.4L117.5,77.8L122.5,79.3L125.5,78.8L128.5,76.4L130.8,71.4L131.2,66.4L130.8,61.4L128.6,56.4L126.3,54.4ZM216.5,68.2L210.5,70L208.2,72.4L208.1,76.4L209.5,78.7L211.5,79.8L216.5,79.4L222.6,75.4L222.9,68.4Z";

const CRISP_BEAD_VERTEX = `
  uniform float uSize;
  uniform float uScale;
  uniform float uForm;
  uniform float uTime;
  uniform float uDrift;
  attribute float aRandom;
  attribute float aDepth;
  varying float vDepth;
  void main() {
    vec3 p = position + uDrift * vec3(
      sin(uTime * (1.0 + aRandom * 0.7) + aRandom * 40.0),
      cos(uTime * (0.85 + aRandom * 0.6) + aRandom * 30.0),
      sin(uTime * (0.7 + aRandom * 0.5) + aRandom * 20.0)
    );
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = aDepth;
    gl_PointSize = uSize * (0.88 + aRandom * 0.24) * mix(0.62, 1.0, uForm) * uScale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const LIGHT_BEAD_FRAGMENT = `
  uniform vec3 uTint;
  uniform float uForm;
  uniform float uDepthTone;
  uniform float uAlpha;
  varying float vDepth;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(c, c);
    if (r2 > 1.0) discard;
    vec3 n = vec3(c.x, -c.y, sqrt(1.0 - r2));
    vec3 L = normalize(vec3(-0.35, 0.55, 0.8));
    float diffuse = max(dot(n, L), 0.0);
    vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
    float spec = pow(max(dot(n, H), 0.0), 48.0) * 0.14;
    float shade = 0.82 + diffuse * 0.24;
    vec3 col = uTint * shade + vec3(1.0) * spec;
    col *= 0.96 + vDepth * uDepthTone * 0.14;
    float edge = smoothstep(1.0, 0.6, r2);
    gl_FragColor = vec4(col, mix(0.5, 1.0, uForm) * edge * uAlpha);
  }
`;

// Exact stylized soccer ball traced from the uploaded FC Hünibach crest (centered at 100,100; radius 100)
const FC_HUENIBACH_BALL_PATH =
  "M81.6,1.2L94.2,-0.0L97.7,1.1L82.8,9.5L73.6,16.6L64.2,26.0L63.3,28.8L64.2,29.8L70.9,30.5L72.9,29.8L85.2,18.9L101.3,9.8L113.2,5.7L124.4,3.8L133.6,5.1L140.3,7.7L157.8,17.6L160.1,19.8L159.1,20.6L141.1,26.4L129.3,32.7L125.2,35.8L117.6,42.0L111.9,48.0L105.0,57.3L97.1,72.9L94.2,74.6L82.6,75.2L70.9,74.0L61.6,71.6L50.3,66.9L37.6,59.1L29.0,51.2L22.4,43.6L21.1,40.7L22.0,36.8L33.2,24.8L49.5,13.0L66.4,5.2ZM167.6,29.1L171.0,29.9L174.0,31.8L183.2,43.4L189.9,55.1L197.0,73.4L199.5,84.9L200.2,101.2L199.2,117.2L194.8,133.5L190.1,145.0L183.3,156.7L175.3,167.0L168.6,173.5L176.3,147.7L178.0,133.3L178.2,122.2L177.5,120.7L175.6,120.6L173.8,121.7L170.4,124.8L169.5,126.7L166.6,149.8L161.9,165.9L157.6,175.3L151.2,184.9L145.0,190.1L128.6,196.7L112.8,199.8L108.4,199.7L107.6,198.9L108.2,197.8L118.4,182.3L125.2,166.1L127.9,154.7L129.5,136.0L127.9,119.8L125.1,108.3L118.3,92.1L107.3,75.4L107.7,71.3L110.7,65.6L117.5,55.9L127.9,45.4L131.3,44.3L133.9,46.2L145.1,58.7L154.4,72.8L163.0,91.6L164.1,92.5L165.5,92.0L170.1,87.2L169.5,82.7L167.3,78.0L162.7,68.8L155.4,57.3L140.0,38.4L142.0,36.1L148.1,33.5L157.0,30.7ZM12.5,50.4L14.8,49.3L16.1,50.1L24.9,59.7L39.3,71.2L41.0,73.5L37.8,94.2L37.5,103.5L39.1,119.8L41.1,124.8L47.7,127.2L48.8,126.4L48.9,122.1L46.9,110.5L46.7,94.2L47.6,85.4L49.2,78.2L50.3,77.3L70.9,83.4L91.6,84.4L92.6,85.2L90.8,108.1L91.1,115.1L93.3,129.1L94.6,131.8L96.5,132.7L105.8,132.3L117.4,130.0L119.4,130.6L120.1,131.7L120.2,143.0L117.6,158.8L114.7,161.9L103.4,164.3L96.5,164.9L75.6,164.6L61.7,162.2L52.6,159.7L40.9,155.3L27.0,148.4L10.7,136.9L6.0,132.3L3.0,126.5L0.2,112.8L-0.3,98.8L0.5,84.9L3.0,73.4L7.8,59.7ZM14.7,152.5L15.2,151.9L16.2,152.4L29.3,160.1L38.8,164.3L52.5,169.3L61.7,171.6L75.6,173.9L84.9,174.5L98.8,174.2L110.4,172.5L111.8,173.5L111.4,175.5L103.6,188.6L96.3,197.4L91.9,199.8L84.9,199.6L73.4,197.1L59.7,192.2L43.4,183.2L31.7,174.0L23.9,165.9L17.6,157.8Z";

const FC_HUENIBACH_TOP_ARC: ReadonlyArray<{ ch: string; deg: number }> = [
  { ch: "F", deg: -155.9 },
  { ch: "C", deg: -142.5 },
  { ch: "H", deg: -121.0 },
  { ch: "Ü", deg: -105.7 },
  { ch: "N", deg: -90.1 },
  { ch: "I", deg: -78.1 },
  { ch: "B", deg: -66.6 },
  { ch: "A", deg: -51.6 },
  { ch: "C", deg: -38.9 },
  { ch: "H", deg: -24.1 },
];

function drawPositionedArcText(
  ctx: CanvasRenderingContext2D,
  glyphs: ReadonlyArray<{ ch: string; deg: number }>,
  cx: number,
  cy: number,
  radius: number,
) {
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const { ch, deg } of glyphs) {
    const angle = (deg * Math.PI) / 180;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

// Exact layout measured from the uploaded trachsel.zeltner.architekten logo (bounds: 387 x 128)
const TZ_ARCHITEKTEN_WIDTH = 387;
const TZ_ARCHITEKTEN_HEIGHT = 128;

const TZ_ARCHITEKTEN_SQUARES: ReadonlyArray<{ x: number; y: number; w: number; h: number }> = [
  { x: 367, y: 0, w: 20, h: 20 },
  { x: 251, y: 58, w: 20, h: 20 },
  { x: 309, y: 58, w: 20, h: 20 },
];

const TZ_ARCHITEKTEN_DOTS: ReadonlyArray<{ x: number; y: number; w: number; h: number }> = [
  { x: 118, y: 123, w: 4, h: 4 },
  { x: 231, y: 123, w: 4, h: 4 },
  { x: 297.5, y: 107.5, w: 4, h: 4 },
];

const TZ_ARCHITEKTEN_BOLD_GLYPHS: ReadonlyArray<{ ch: string; cx: number }> = [
  { ch: "t", cx: 4.0 },
  { ch: "r", cx: 17.5 },
  { ch: "a", cx: 31.0 },
  { ch: "c", cx: 47.5 },
  { ch: "h", cx: 63.5 },
  { ch: "s", cx: 80.0 },
  { ch: "e", cx: 95.5 },
  { ch: "l", cx: 109.5 },
  { ch: "z", cx: 133.0 },
  { ch: "e", cx: 148.5 },
  { ch: "l", cx: 162.5 },
  { ch: "t", cx: 174.0 },
  { ch: "n", cx: 189.5 },
  { ch: "e", cx: 207.5 },
  { ch: "r", cx: 222.5 },
];

const TZ_ARCHITEKTEN_LIGHT_GLYPHS: ReadonlyArray<{ ch: string; cx: number }> = [
  { ch: "a", cx: 245.5 },
  { ch: "r", cx: 259.5 },
  { ch: "c", cx: 272.0 },
  { ch: "h", cx: 286.5 },
  { ch: "t", cx: 309.5 },
  { ch: "e", cx: 322.5 },
  { ch: "k", cx: 338.0 },
  { ch: "t", cx: 352.0 },
  { ch: "e", cx: 365.5 },
  { ch: "n", cx: 381.5 },
];

const DRAW_LOGOS: Record<ClientLogoShape, (ctx: CanvasRenderingContext2D, w: number, h: number) => void> = {
  "muehle-hunziken": (ctx, w, h) => {
    const palmW = 159;
    const palmH = 245;
    const scale = (h * 0.88) / palmH;
    const ox = (w - palmW * scale) / 2;
    const oy = (h - palmH * scale) / 2;

    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);
    ctx.fill(new Path2D(MUEHLE_HUNZIKEN_PALM_PATH));
    ctx.restore();
  },

  "garage-burri": (ctx, w, h) => {
    const boxW = w * 0.9;
    const boxH = h * 0.62;
    const bx = (w - boxW) / 2;
    const by = (h - boxH) / 2;

    ctx.lineWidth = 17;
    ctx.strokeRect(bx, by, boxW, boxH);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '800 84px "Manrope", "DM Sans", sans-serif';
    ctx.fillText("garage burri ag", w / 2, by + boxH * 0.42);

    const lineY = by + boxH * 0.78;
    const gap = 112;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(bx + 42, lineY);
    ctx.lineTo(w / 2 - gap, lineY);
    ctx.moveTo(w / 2 + gap, lineY);
    ctx.lineTo(bx + boxW - 42, lineY);
    ctx.stroke();

    ctx.font = '800 58px "DM Sans", sans-serif';
    ctx.fillText("1927", w / 2, lineY + 2);
  },

  "tz-architekten": (ctx, w, h) => {
    const scale = Math.min((w * 0.94) / TZ_ARCHITEKTEN_WIDTH, (h * 0.84) / TZ_ARCHITEKTEN_HEIGHT);
    const ox = (w - TZ_ARCHITEKTEN_WIDTH * scale) / 2;
    const oy = (h - TZ_ARCHITEKTEN_HEIGHT * scale) / 2;
    const fontPx = 25 * scale;
    const baselineY = oy + 126.7 * scale;

    // Three equal signature squares in the exact L-formation above "architekten"
    for (const sq of TZ_ARCHITEKTEN_SQUARES) {
      ctx.fillRect(ox + sq.x * scale, oy + sq.y * scale, sq.w * scale, sq.h * scale);
    }

    // Two square separator dots on the baseline and the square dot above "i"
    for (const dot of TZ_ARCHITEKTEN_DOTS) {
      ctx.fillRect(ox + dot.x * scale, oy + dot.y * scale, dot.w * scale, dot.h * scale);
    }

    // Crisp vertical stem for "i" so the square dot stays cleanly separated
    ctx.fillRect(ox + 298.5 * scale, oy + 114.5 * scale, 2.0 * scale, 12.2 * scale);

    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";

    ctx.font = `700 ${fontPx}px "Manrope", "DM Sans", sans-serif`;
    for (const { ch, cx } of TZ_ARCHITEKTEN_BOLD_GLYPHS) {
      ctx.fillText(ch, ox + cx * scale, baselineY);
    }

    ctx.font = `400 ${fontPx}px "Manrope", "DM Sans", sans-serif`;
    for (const { ch, cx } of TZ_ARCHITEKTEN_LIGHT_GLYPHS) {
      ctx.fillText(ch, ox + cx * scale, baselineY);
    }
  },

  solina: (ctx, w, h) => {
    // Bold organic dot-burst emblem (Bildmarke) above SOLINA wordmark
    const cx = w / 2;
    const cy = h * 0.34;
    const goldenAngle = 2.399963229728653;
    const dots = 42;
    for (let i = 0; i < dots; i++) {
      const t = (i + 0.5) / dots;
      const rad = Math.sqrt(t) * 124;
      const theta = i * goldenAngle;
      const x = cx + Math.cos(theta) * rad;
      const y = cy + Math.sin(theta) * rad;
      const dotR = 9 + ((i * 19) % 7) * 1.4;
      ctx.beginPath();
      ctx.arc(x, y, dotR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '800 138px "Manrope", "DM Sans", sans-serif';
    ctx.fillText("SOLINA", w / 2, h * 0.83);
  },

  "fc-huenibach": (ctx, w, h) => {
    const cx = w / 2;
    const cy = h / 2 + 4;
    const outerR = 228;
    const ballR = outerR * 0.647;
    const ballScale = ballR / 100;

    // Exact stylized FC Hünibach soccer ball traced from the uploaded crest
    ctx.save();
    ctx.translate(cx - ballR, cy - ballR);
    ctx.scale(ballScale, ballScale);
    ctx.fill(new Path2D(FC_HUENIBACH_BALL_PATH), "evenodd");
    ctx.restore();

    // Top arched club name positioned at the exact letter angles of the crest
    ctx.font = '800 58px "DM Sans", sans-serif';
    drawPositionedArcText(ctx, FC_HUENIBACH_TOP_ARC, cx, cy, outerR * 0.822);

    // Bottom founding year centered straight under the ball
    ctx.font = '800 52px "DM Sans", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const yearY = cy + outerR * 0.812;
    const yearDigits = ["1", "9", "7", "4"];
    const yearSpacing = 33;
    yearDigits.forEach((digit, idx) => {
      ctx.fillText(digit, cx + (idx - 1.5) * yearSpacing, yearY);
    });
  },

  lab37: (ctx, w, h) => {
    const baselineY = h * 0.42;
    const topY = baselineY - 72;
    const botY = baselineY + 70;
    const midY = (topY + botY) / 2;
    const barH = 30;
    const threeW = 130;
    const sevenW = 126;
    const gap = 30;

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = '900 176px "Manrope", "DM Sans", sans-serif';
    const labWidth = ctx.measureText("LAB").width;
    const totalW = labWidth + gap + threeW + gap + sevenW;
    const startX = (w - totalW) / 2;

    ctx.fillText("LAB", startX, baselineY + 5);

    // Signature geometric 3 (three horizontal bars joined on the right)
    const threeX = startX + labWidth + gap;
    ctx.fillRect(threeX, topY, threeW, barH);
    ctx.fillRect(threeX, midY - barH / 2, threeW, barH);
    ctx.fillRect(threeX, botY - barH, threeW, barH);
    ctx.fillRect(threeX + threeW - barH, topY, barH, botY - topY);

    // Geometric 7
    const sevenX = threeX + threeW + gap;
    ctx.beginPath();
    ctx.moveTo(sevenX, topY);
    ctx.lineTo(sevenX + sevenW, topY);
    ctx.lineTo(sevenX + sevenW, topY + barH);
    ctx.lineTo(sevenX + 52, botY);
    ctx.lineTo(sevenX + 18, botY);
    ctx.lineTo(sevenX + sevenW - 34, topY + barH);
    ctx.lineTo(sevenX, topY + barH);
    ctx.closePath();
    ctx.fill();

    ctx.textAlign = "center";
    ctx.font = '700 60px "DM Sans", sans-serif';
    ctx.fillText("Fussball Center Thun", w / 2, h * 0.79);
  },

  "spital-thun": (ctx, w, h) => {
    const logoW = 444.8;
    const logoH = 110.6;
    const scale = Math.min((w * 0.92) / logoW, (h * 0.86) / logoH);
    const ox = (w - logoW * scale) / 2;
    const oy = (h - logoH * scale) / 2;

    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);
    ctx.fill(new Path2D(SPITAL_THUN_LOGO_PATH), "evenodd");
    ctx.restore();
  },

  hovelit: (ctx, w, h) => {
    const scale = Math.min((w * 0.92) / HOVELIT_WIDTH, (h * 0.84) / HOVELIT_HEIGHT);
    const ox = (w - HOVELIT_WIDTH * scale) / 2;
    const oy = (h - HOVELIT_HEIGHT * scale) / 2;

    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);
    ctx.fill(new Path2D(HOVELIT_LOGO_PATH), "evenodd");
    ctx.restore();
  },

  teamgraf: (ctx, w, h) => {
    const scale = Math.min((w * 0.88) / TEAMGRAF_WIDTH, (h * 0.88) / TEAMGRAF_HEIGHT);
    const ox = (w - TEAMGRAF_WIDTH * scale) / 2;
    const oy = (h - TEAMGRAF_HEIGHT * scale) / 2;

    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);
    ctx.fill(new Path2D(TEAMGRAF_LOGO_PATH), "evenodd");
    ctx.restore();
  },
};

function makeShapeGeometry(shape: ClientLogoShape, targetCount: number, maxW: number, maxH: number) {
  const cw = 900;
  const ch = 500;
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  const paint = () => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#fff";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    DRAW_LOGOS[shape](ctx, cw, ch);
  };

  paint();
  const mask = ctx.getImageData(0, 0, cw, ch).data;
  ctx.filter = "blur(6px)";
  paint();
  ctx.filter = "none";
  const heightMap = ctx.getImageData(0, 0, cw, ch).data;

  let filledCount = 0;
  let minX = cw;
  let maxX = 0;
  let minY = ch;
  let maxY = 0;

  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const idx = y * cw + x;
      if (mask[idx * 4] > 110) {
        filledCount++;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (!filledCount) return null;

  // Hexagonal stratified sampling distributes beads evenly across every stroke without gaps or clumps
  const step = Math.max(1.5, Math.sqrt(filledCount / (targetCount * 0.866)));
  const rowStep = step * 0.866;
  const pts: Array<{ x: number; y: number; hVal: number }> = [];
  let row = 0;
  for (let y = minY; y <= maxY; y += rowStep) {
    const xOff = (row % 2) * (step * 0.5);
    for (let x = minX + xOff; x <= maxX; x += step) {
      const jx = x + (Math.random() - 0.5) * step * 0.24;
      const jy = y + (Math.random() - 0.5) * step * 0.24;
      const ix = Math.round(jx);
      const iy = Math.round(jy);
      if (ix >= 0 && ix < cw && iy >= 0 && iy < ch) {
        const idx = iy * cw + ix;
        if (mask[idx * 4] > 115) {
          pts.push({ x: jx, y: jy, hVal: heightMap[idx * 4] / 255 });
        }
      }
    }
    row++;
  }

  if (!pts.length) return null;

  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;
  const scale = Math.min(maxW / spanX, maxH / spanY);
  const worldW = spanX * scale;
  const worldH = spanY * scale;
  const spacingWorld = step * scale;

  const count = pts.length;
  const positions = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const randoms = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const p = pts[i];
    positions[i * 3] = (p.x - centerX) * scale;
    positions[i * 3 + 1] = (centerY - p.y) * scale;
    positions[i * 3 + 2] = (Math.random() * 2 - 1) * Math.sqrt(p.hVal) * worldH * 0.028;

    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * Math.max(worldW, worldH) * 0.72;
    scatter[i * 3] = Math.cos(a) * r;
    scatter[i * 3 + 1] = Math.sin(a) * r * 0.65;
    scatter[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
    randoms[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
  geometry.computeBoundingSphere();
  return { geometry, worldW, worldH, spacingWorld };
}

type ShapeRuntime = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  geometry: THREE.BufferGeometry;
  material: THREE.ShaderMaterial;
  points: THREE.Points;
  group: THREE.Group;
  cloud: BeadCloud;
  positions: THREE.BufferAttribute;
  field: StirField;
  ndc: THREE.Vector2;
  inside: boolean;
  hover: number;
  seenAt: number;
  worldW: number;
  worldH: number;
  fitScale: number;
};

const ParticleBento = ({
  items,
  tag,
  title,
  description,
  textAnimation = "slide-up",
  ariaLabel,
  className,
  still = false,
}: ParticleBentoProps) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    const grid = gridRef.current;
    if (!host || !grid) return;

    const renderer = createRenderer({ antialias: true, alpha: true });
    if (!renderer) {
      setWebglReady(false);
      return;
    }

    const budget = frameBudget();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    renderer.setScissorTest(true);

    const styles = getComputedStyle(host);
    const fgRaw = styles.getPropertyValue("--foreground").trim() || "#0c0a09";
    const accentRaw = styles.getPropertyValue("--accent").trim() || "#9e0001";

    const restTint = new THREE.Color().setStyle(fgRaw, THREE.LinearSRGBColorSpace);
    const accentTint = new THREE.Color().setStyle(accentRaw, THREE.LinearSRGBColorSpace);
    const isMobile = window.innerWidth < 768;

    const shapes: (ShapeRuntime | undefined)[] = [];
    let cancelled = false;
    let buildTimer = 0;

    const makeShape = (item: ParticleBentoItem): ShapeRuntime | undefined => {
      const targetCount = isMobile ? 2800 : 4200;
      const result = makeShapeGeometry(item.shape, targetCount, 4.6, 2.6);
      if (!result) return undefined;

      const { geometry, worldW, worldH, spacingWorld } = result;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1.6, 0.1, 50);
      camera.position.z = 6.2;

      const home = (geometry.attributes.position.array as Float32Array).slice();
      const cloud = new BeadCloud(
        home,
        geometry.attributes.aScatter.array as Float32Array,
        geometry.attributes.aRandom.array as Float32Array,
        3.6,
      );
      const depth = new Float32Array(cloud.count);
      for (let k = 0; k < cloud.count; k++) depth[k] = home[k * 3 + 2];
      geometry.setAttribute("aDepth", new THREE.BufferAttribute(depth, 1));

      const positions = new THREE.BufferAttribute(cloud.pos, 3);
      positions.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute("position", positions);

      const beadSize = THREE.MathUtils.clamp(
        spacingWorld * 1.14,
        isMobile ? 0.032 : 0.026,
        isMobile ? 0.072 : 0.062,
      );
      const tint = restTint.clone();
      const material = new THREE.ShaderMaterial({
        vertexShader: CRISP_BEAD_VERTEX,
        fragmentShader: LIGHT_BEAD_FRAGMENT,
        uniforms: {
          uSize: { value: beadSize },
          uScale: { value: 1 },
          uForm: { value: 0 },
          uDepthTone: { value: 0.45 },
          uTime: { value: 0 },
          uDrift: { value: reduce ? 0 : 0.0028 },
          uAlpha: { value: 1 },
          uTint: { value: tint },
        },
        transparent: true,
        depthWrite: false,
      });

      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      const group = new THREE.Group();
      group.add(points);
      scene.add(group);

      return {
        scene,
        camera,
        geometry,
        material,
        points,
        group,
        cloud,
        positions,
        field: new StirField(),
        ndc: new THREE.Vector2(9, 9),
        inside: false,
        hover: 0,
        seenAt: -1,
        worldW,
        worldH,
        fitScale: LOGO_FIT_SCALE[item.shape] ?? 1,
      };
    };

    const startBuild = () => {
      const build = (i: number) => {
        if (cancelled) return;
        shapes[i] = makeShape(items[i]);
        if (i + 1 < items.length) {
          buildTimer = window.setTimeout(() => build(i + 1), 0);
        }
      };
      if (items.length) buildTimer = window.setTimeout(() => build(0), 0);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) startBuild();
      });
    } else {
      startBuild();
    }

    const rects: { x: number; y: number; w: number; h: number }[] = [];
    const near: boolean[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, 1.75) * budget.scale();
      renderer.setPixelRatio(dpr);
      renderer.setSize(grid.clientWidth, grid.clientHeight, false);
      const g = grid.getBoundingClientRect();
      slotRefs.current.forEach((slot, i) => {
        if (!slot) return;
        const r = slot.getBoundingClientRect();
        rects[i] = { x: r.left - g.left, y: g.bottom - r.bottom, w: r.width, h: r.height };
      });
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(grid);

    const listeners: Array<() => void> = [];
    slotRefs.current.forEach((slot, i) => {
      const card = slot?.closest("li");
      if (!slot || !card) return;
      const move = (e: PointerEvent) => {
        const shape = shapes[i];
        if (!shape) return;
        const r = slot.getBoundingClientRect();
        shape.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        shape.inside = true;
      };
      const leave = () => {
        const shape = shapes[i];
        if (!shape) return;
        shape.inside = false;
        shape.ndc.set(9, 9);
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      listeners.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "0px" });
    io.observe(grid);
    const slotIo = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const idx = slotRefs.current.indexOf(e.target as HTMLDivElement);
          if (idx >= 0) near[idx] = e.isIntersecting;
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    slotRefs.current.forEach((slot) => slot && slotIo.observe(slot));

    let lost = false;
    let lastDrawn = -1;
    const canvasEl = renderer.domElement;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || lost || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      shapes.forEach((shape, i) => {
        const r = rects[i];
        if (!shape || !r || !near[i] || r.w === 0 || r.h === 0) return;

        if (shape.seenAt < 0) shape.seenAt = now;
        const u = shape.material.uniforms;
        const form = reduce ? 1 : Math.min(1, (now - shape.seenAt) / 700);
        u.uForm.value = form;

        // Smooth hover color blend from foreground to deep crimson accent
        const targetHover = shape.inside ? 1 : 0;
        shape.hover += (targetHover - shape.hover) * Math.min(1, dt * 6);
        (u.uTint.value as THREE.Color).copy(restTint).lerp(accentTint, shape.hover * 0.92);

        const aspect = r.w / r.h;
        shape.camera.aspect = aspect;
        const halfFov = THREE.MathUtils.degToRad(shape.camera.fov / 2);
        const neededZForH = (shape.worldH * 1.24) / (2 * Math.tan(halfFov));
        const neededZForW = (shape.worldW * 1.12) / (2 * Math.tan(halfFov) * aspect);
        shape.camera.position.z = Math.max(neededZForH, neededZForW) / shape.fitScale;
        shape.camera.updateProjectionMatrix();
        shape.camera.updateMatrixWorld();

        u.uScale.value = (r.h * dpr) / (2 * Math.tan(halfFov));

        if (!reduce && !still) {
          shape.group.rotation.set(
            Math.sin(now / 2800 + i * 1.1) * 0.025,
            Math.sin(now / 3300 + i * 1.7) * 0.06,
            0,
          );
        }
        shape.group.updateMatrixWorld(true);

        shape.field.update(
          dt,
          shape.inside && form > 0.6 ? { u: (shape.ndc.x + 1) / 2, v: (shape.ndc.y + 1) / 2 } : null,
          aspect,
        );
        const viewH = 2 * shape.camera.position.z * Math.tan(halfFov);
        u.uTime.value = still ? 0 : now / 1000;
        if (
          shape.cloud.step(
            dt,
            now,
            shape.field,
            shape.points,
            shape.camera,
            { x: viewH * aspect, y: viewH },
            form,
          )
        ) {
          shape.positions.needsUpdate = true;
        }

        renderer.setViewport(r.x, r.y, r.w, r.h);
        renderer.setScissor(r.x, r.y, r.w, r.h);
        renderer.render(shape.scene, shape.camera);
      });
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(buildTimer);
      listeners.forEach((off) => off());
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      slotIo.disconnect();
      shapes.forEach((shape) => {
        if (!shape) return;
        shape.geometry.dispose();
        shape.material.dispose();
      });
      releaseRenderer(renderer);
      renderer.domElement.remove();
    };
  }, [items, still]);

  const hasHeader = Boolean(tag || title || description);

  return (
    <section
      aria-label={ariaLabel || title || tag || "Referenzen"}
      className={cls("py-20 bg-background text-foreground", className)}
    >
      <div className="w-content-width mx-auto flex flex-col gap-8 md:gap-10">
        {hasHeader && (
          <div className="flex flex-col items-center gap-2">
            {tag && (
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>{tag}</p>
              </div>
            )}

            {title && (
              <TextAnimation
                text={title}
                variant={textAnimation}
                gradientText={false}
                tag="h2"
                className="bg-gradient-to-r from-black to-[#9e0001] bg-clip-text text-transparent pb-[0.1em] -mb-[0.1em] md:max-w-8/10 text-4xl md:text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
              />
            )}

            {description && (
              <TextAnimation
                text={description}
                variant={textAnimation}
                gradientText={false}
                tag="p"
                className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
              />
            )}
          </div>
        )}

        <div ref={gridRef} className="relative">
          <div ref={hostRef} className="pointer-events-none absolute inset-0 z-10" />

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-6">
            {items.map((item, i) => {
              const spanClass =
                items.length === 7
                  ? SPANS_7[i]
                  : items.length % 3 === 0
                    ? "md:col-span-2"
                    : "md:col-span-3";
              const isWide = spanClass === "md:col-span-3";

              return (
                <motion.li
                  key={item.href}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-5%" }}
                  transition={{ duration: 0.7, ease, delay: (i % 3) * 0.06 }}
                  className={cls(
                    "group card relative flex flex-col overflow-hidden rounded-[var(--radius)] transition-colors duration-500 hover:border-accent/45",
                    spanClass,
                  )}
                >
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.title} Website öffnen`}
                    className="flex h-full flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset rounded-[var(--radius)]"
                  >
                    <div
                      ref={(el) => {
                        slotRefs.current[i] = el;
                      }}
                      className={cls(
                        "relative w-full",
                        isWide ? "aspect-[16/9] md:aspect-[16/8.2]" : "aspect-[16/10] md:aspect-[4/3]",
                      )}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle,color-mix(in_srgb,var(--foreground)_5%,transparent)_1px,transparent_1.5px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black_28%,transparent_76%)]"
                      />
                      {!webglReady && (
                        <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                          {item.shape === "muehle-hunziken" ? (
                            <svg
                              viewBox="0 0 159 245"
                              aria-label={item.title}
                              className="h-28 w-auto text-foreground transition-colors duration-300 group-hover:text-accent"
                              fill="currentColor"
                            >
                              <path d={MUEHLE_HUNZIKEN_PALM_PATH} />
                            </svg>
                          ) : item.shape === "spital-thun" ? (
                            <svg
                              viewBox="0 0 445 111"
                              aria-label={item.title}
                              className="h-auto w-full max-w-[18rem] text-foreground transition-colors duration-300 group-hover:text-accent"
                              fill="currentColor"
                            >
                              <path d={SPITAL_THUN_LOGO_PATH} fillRule="evenodd" clipRule="evenodd" />
                            </svg>
                          ) : item.shape === "hovelit" ? (
                            <svg
                              viewBox={`0 0 ${HOVELIT_WIDTH} ${HOVELIT_HEIGHT}`}
                              aria-label={item.title}
                              className="h-auto w-full max-w-[15rem] text-foreground transition-colors duration-300 group-hover:text-accent"
                              fill="currentColor"
                            >
                              <path d={HOVELIT_LOGO_PATH} fillRule="evenodd" clipRule="evenodd" />
                            </svg>
                          ) : item.shape === "teamgraf" ? (
                            <svg
                              viewBox={`0 0 ${TEAMGRAF_WIDTH} ${TEAMGRAF_HEIGHT}`}
                              aria-label={item.title}
                              className="h-28 w-auto text-foreground transition-colors duration-300 group-hover:text-accent"
                              fill="currentColor"
                            >
                              <path d={TEAMGRAF_LOGO_PATH} fillRule="evenodd" clipRule="evenodd" />
                            </svg>
                          ) : item.shape === "fc-huenibach" ? (
                            <svg
                              viewBox="0 0 260 260"
                              aria-label={item.title}
                              className="h-32 w-auto text-foreground transition-colors duration-300 group-hover:text-accent"
                              fill="currentColor"
                            >
                              <g transform="translate(52 54) scale(0.78)">
                                <path d={FC_HUENIBACH_BALL_PATH} fillRule="evenodd" clipRule="evenodd" />
                              </g>
                              {FC_HUENIBACH_TOP_ARC.map(({ ch, deg }) => {
                                const rad = (deg * Math.PI) / 180;
                                const x = 130 + Math.cos(rad) * 98;
                                const y = 132 + Math.sin(rad) * 98;
                                return (
                                  <text
                                    key={`${ch}-${deg}`}
                                    x={x}
                                    y={y}
                                    textAnchor="middle"
                                    dominantBaseline="central"
                                    transform={`rotate(${deg + 90} ${x} ${y})`}
                                    fontSize="30"
                                    fontWeight="800"
                                    fontFamily="DM Sans, sans-serif"
                                  >
                                    {ch}
                                  </text>
                                );
                              })}
                              <text
                                x="130"
                                y="229"
                                textAnchor="middle"
                                dominantBaseline="central"
                                fontSize="27"
                                fontWeight="800"
                                letterSpacing="2"
                                fontFamily="DM Sans, sans-serif"
                              >
                                1974
                              </text>
                            </svg>
                          ) : item.shape === "tz-architekten" ? (
                            <svg
                              viewBox={`-4 -2 ${TZ_ARCHITEKTEN_WIDTH + 8} ${TZ_ARCHITEKTEN_HEIGHT + 4}`}
                              aria-label={item.title}
                              className="h-auto w-full max-w-[18rem] text-foreground transition-colors duration-300 group-hover:text-accent"
                              fill="currentColor"
                            >
                              {TZ_ARCHITEKTEN_SQUARES.map((sq) => (
                                <rect key={`sq-${sq.x}-${sq.y}`} x={sq.x} y={sq.y} width={sq.w} height={sq.h} />
                              ))}
                              {TZ_ARCHITEKTEN_DOTS.map((dot) => (
                                <rect key={`dot-${dot.x}-${dot.y}`} x={dot.x} y={dot.y} width={dot.w} height={dot.h} />
                              ))}
                              <rect x={298.5} y={114.5} width={2.0} height={12.2} />
                              {TZ_ARCHITEKTEN_BOLD_GLYPHS.map(({ ch, cx }) => (
                                <text
                                  key={`b-${ch}-${cx}`}
                                  x={cx}
                                  y={126.7}
                                  textAnchor="middle"
                                  fontSize="25"
                                  fontWeight="700"
                                  fontFamily="Manrope, DM Sans, sans-serif"
                                >
                                  {ch}
                                </text>
                              ))}
                              {TZ_ARCHITEKTEN_LIGHT_GLYPHS.map(({ ch, cx }) => (
                                <text
                                  key={`l-${ch}-${cx}`}
                                  x={cx}
                                  y={126.7}
                                  textAnchor="middle"
                                  fontSize="25"
                                  fontWeight="400"
                                  fontFamily="Manrope, DM Sans, sans-serif"
                                >
                                  {ch}
                                </text>
                              ))}
                            </svg>
                          ) : (
                            <span className="text-2xl font-semibold tracking-tight text-foreground">
                              {item.title}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 px-5 pb-4 pt-1 md:px-6 md:pb-5">
                      <h3 className="truncate text-base font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent md:text-lg">
                        {item.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-foreground/45 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                    </div>
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ParticleBento;
