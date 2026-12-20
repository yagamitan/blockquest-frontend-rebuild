import { useId } from "react";

const colors = {
  "oracle-crown":"#b993ff", "penguin-cap":"#63c9dc", "nebula-coat":"#8666e3",
  "pixel-robe":"#e59b48", "validator-greaves":"#66bfc4", "comet-boots":"#65a9f7",
  "aurora-focus":"#c477ff", "lucky-dog":"#ffbd58",
  "fork-visor":"#7cbbfb", "harbor-mantle":"#3b9eb1", "prism-leggings":"#9e88e4",
  "pudding-shoes":"#e1a24f", "genesis-crystal":"#58e0bb", "sleepy-block":"#d0a0ed",
};

export default function ExplorerFigure({ player, className = "" }) {
  const id=useId().replace(/:/g,"");
  const a=player?.appearance || {};
  const e=player?.equipped || {};
  const skin=a.skin || "#d9a278", hair=a.hair || "#302b42";
  const hue=(slot,fallback)=>colors[e[slot]] || fallback;
  const body=hue("body","#187c85"), legs=hue("legs","#263d58"), boots=hue("feet","#27364d");
  const outline="#111c32";
  const grad=(name)=>"url(#"+id+name+")";
  const fox=a.species==="fox", bot=a.species==="automaton";
  const eyeWidth=a.presentation==="feminine"?6:5;
  const width=a.build==="broad"?1.12:a.build==="slim" ? 0.9 : 1;
  return <svg className={"explorer-figure "+className} viewBox="0 0 320 450" role="img" aria-label="Full-body explorer character">
    <defs>
      <linearGradient id={id+"metal"} x2=".85" y2="1"><stop stopColor="#fff0ba"/><stop offset=".42" stopColor="#d5a34e"/><stop offset="1" stopColor="#85572a"/></linearGradient>
      <linearGradient id={id+"shade"} x2=".9" y2="1"><stop stopColor="#ffffff" stopOpacity=".32"/><stop offset=".55" stopColor="#ffffff" stopOpacity="0"/><stop offset="1" stopColor="#08182d" stopOpacity=".5"/></linearGradient>
      <radialGradient id={id+"glow"}><stop stopColor="#8fffe0" stopOpacity=".7"/><stop offset="1" stopColor="#36d6c2" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="158" cy="420" rx="118" ry="24" fill={grad("glow")}/>
    <ellipse cx="158" cy="419" rx="79" ry="10" fill="#071624" opacity=".55"/>
    <g stroke={outline} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {fox && <path d="M205 281 Q290 244 280 321 Q259 365 209 330 Q253 335 252 306 Q234 318 207 307Z" fill="#dc8b52"/>}
      <g transform={`translate(160 0) scale(${width} 1) translate(-160 0)`}>
        <path d="M112 165 Q160 140 208 165 L232 322 Q193 302 160 319 Q120 309 87 327Z" fill="#30234b"/>
        <path d="M112 172 L96 315 M208 172 L224 310" fill="none" stroke={grad("metal")} strokeWidth="5"/>
        <path d="M119 274 L155 278 L151 366 L111 368Z M165 278 L202 274 L211 368 L170 366Z" fill={legs}/>
        <path d="M120 289 L148 292 L143 348 L114 350Z M172 292 L198 288 L205 349 L176 348Z" fill={grad("shade")} stroke="none"/>
        <path d="M109 345 L152 344 L151 392 Q157 402 148 411 L94 412 Q89 400 102 390Z M168 344 L211 345 L218 389 Q232 401 226 412 L172 411 Q163 400 170 390Z" fill={boots}/>
        <path d="M108 348 L151 347 L151 357 L106 360Z M169 347 L210 348 L214 360 L169 357Z" fill={grad("metal")}/>
        <path d="M94 405 H150 M172 405 H226" stroke="#78929c"/>
        <path d={e.body==="pixel-robe"?"M116 166 Q160 151 204 166 L218 255 L228 323 Q160 343 92 323 L102 255Z":e.body==="harbor-mantle"?"M116 166 Q160 151 204 166 L220 250 L207 292 Q160 305 113 292 L100 250Z":"M116 166 Q160 151 204 166 L214 245 L202 291 Q160 305 116 291 L106 245Z"} fill={body}/>
        <path d="M116 166 Q160 151 204 166 L214 245 L202 291 Q160 305 116 291 L106 245Z" fill={grad("shade")} stroke="none"/>
        <path d="M120 172 L147 185 L139 246 L111 235 M200 172 L173 185 L181 246 L209 235" fill="#ffffff" fillOpacity=".13" stroke={grad("metal")}/>
        <path d="M109 249 Q160 262 211 249 L207 265 Q160 278 112 265Z" fill="#4a3444"/>
        <rect x="148" y="253" width="24" height="17" rx="4" fill={grad("metal")}/>
        <path d="M115 171 Q99 166 90 187 L70 243 Q68 252 84 259 L105 249 L126 194Z M205 171 Q222 166 231 187 L250 239 Q256 250 240 258 L216 247 L194 194Z" fill={body}/>
        <path d="M88 189 L112 198 M207 198 L231 189" stroke={grad("metal")} strokeWidth="6"/>
        <path d="M72 236 L102 246 L96 260 L68 250Z M220 244 L249 233 L254 248 L226 261Z" fill={grad("metal")}/>
        <path d="M69 249 Q58 255 64 272 Q71 280 83 270 L95 258Z M228 258 L239 272 Q253 281 258 269 Q263 257 251 247Z" fill={skin}/>
        <path d="M132 151 L130 169 L160 186 L190 169 L186 150Z" fill={skin}/>
        <path d="M119 160 Q160 181 201 160 L209 172 Q180 191 160 194 Q133 187 111 173Z" fill="#483469" stroke={grad("metal")}/>
      </g>
      {fox && <><path d="M111 85 L100 28 Q126 35 139 66Z M181 65 Q196 34 220 28 L209 88Z" fill={hair}/><path d="M110 42 L117 70 L132 66Z M210 42 L188 66 L203 72Z" fill="#e79d8f" stroke="none"/></>}
      {bot ? <>
        <path d="M113 81 L130 61 L191 61 L209 83 L207 133 L187 154 L132 154 L112 134Z" fill="#718a9d"/>
        <path d="M121 88 Q160 73 199 88 L195 125 Q160 142 125 125Z" fill="#14283e"/>
        <path d="M133 105 L148 109 M172 109 L187 105" stroke="#69ffe0" strokeWidth="6"/>
        <path d="M160 62 V46" stroke="#e8be6b" strokeWidth="4"/><circle cx="160" cy="43" r="5" fill="#61efd8"/>
      </> : <>
        <path d="M113 98 Q101 91 102 110 Q104 124 115 125 M207 98 Q219 91 218 110 Q216 124 205 125" fill={skin}/>
        <path d={a.face==="round" ? "M112 91 Q115 58 160 57 Q203 58 208 92 L206 127 Q195 155 160 157 Q125 155 114 127Z" : a.face==="angular" ? "M112 91 Q115 58 160 57 Q203 58 208 92 L203 124 L181 148 L160 157 L139 148 L117 124Z" : "M112 91 Q115 58 160 57 Q203 58 208 92 L204 125 Q196 149 160 157 Q124 149 116 125Z"} fill={skin}/>
        <path d={a.face==="round" ? "M112 91 Q115 58 160 57 Q203 58 208 92 L206 127 Q195 155 160 157 Q125 155 114 127Z" : a.face==="angular" ? "M112 91 Q115 58 160 57 Q203 58 208 92 L203 124 L181 148 L160 157 L139 148 L117 124Z" : "M112 91 Q115 58 160 57 Q203 58 208 92 L204 125 Q196 149 160 157 Q124 149 116 125Z"} fill={grad("shade")} stroke="none"/>
        {a.style==="long" && <path d="M111 90 Q97 108 102 164 L126 153 L126 104 M194 103 L193 153 L218 164 Q222 112 207 88Z" fill={hair}/>}
        <path d={a.style==="short"
          ? "M111 96 Q102 70 128 60 Q155 48 184 58 Q207 62 209 92 L199 96 L194 79 Q150 72 115 93Z"
          : "M110 99 Q101 73 124 60 Q148 43 179 54 Q210 57 211 90 L201 105 L194 78 Q174 94 144 93 L151 78 Q130 91 110 99Z"} fill={hair}/>
        <path d="M120 76 Q141 55 172 59 M150 71 Q167 62 181 63" fill="none" stroke="#fff" opacity=".25"/>
        <path d="M125 104 Q135 98 146 103 M175 103 Q187 98 196 104" fill="none" stroke={hair}
          strokeWidth={a.presentation==="masculine"?4:2.5}/>
        {a.presentation==="feminine" && <path d="M129 111 l-5-4 M191 111 l5-4" stroke={hair} strokeWidth="2"/>}
        <ellipse cx="137" cy="113" rx={eyeWidth} ry="8" fill="#26334a"/><ellipse cx="184" cy="113" rx={eyeWidth} ry="8" fill="#26334a"/>
        <path d="M133 118 Q137 121 141 118 M180 118 Q184 121 188 118" fill="none" stroke="#71d6d0" strokeWidth="1.5" opacity=".8"/>
        <ellipse cx="137" cy="115" rx="3" ry="5" fill={a.eyes || "#44c9bd"} stroke="none"/><ellipse cx="184" cy="115" rx="3" ry="5" fill={a.eyes || "#44c9bd"} stroke="none"/>
        <circle cx="139" cy="110" r="2" fill="white" stroke="none"/><circle cx="186" cy="110" r="2" fill="white" stroke="none"/>
        <path d="M157 119 L154 128 Q160 131 164 127" fill="none" stroke="#784b42" strokeWidth="1.5" opacity=".6"/>
        <path d="M122 125 Q130 129 138 125 M182 125 Q190 129 198 125" fill="none" stroke="#dc8580" strokeWidth="3" opacity=".45"/>
        <path d="M150 137 Q160 144 170 136" fill="none" stroke="#754744"/>
      </>}
    </g>
  </svg>;
}
