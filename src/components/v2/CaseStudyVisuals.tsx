/** Washington Law Group case: the documented pipeline, illustrated without fabricated records or a product-console mockup. */
export function AccidentAgentWorkflow({ animated = false }: { animated?: boolean }) {
  return <div className="csv-agent-workflow" data-animated={animated || undefined} role="img" aria-label="Published news and police sources feed extraction and fixed qualification rules. Names are checked against article text. Unnamed crashes stay on a watchlist; named qualifying crashes are emailed and reviewed by the firm in its private console.">
    <svg className="csv-workflow-wide" viewBox="0 0 960 330" fill="none" aria-hidden="true">
      <g className="csv-flow-lines" stroke="#8A7668" strokeWidth="2"><path d="M152 99h108q24 0 24 24v42M152 165h132M152 231h108q24 0 24-24v-42M336 165h117M517 165h116M697 165h100"/><path d="M485 196v62h180v-62" strokeDasharray="5 7"/><path d="m432 158 7 7-7 7m180-14 7 7-7 7m165-14 7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></g>
      {[64,130,196].map((y) => <g key={y}><rect x="36" y={y} width="116" height="70" rx="12" fill="white" stroke="#E7DED6"/><rect x="53" y={y+17} width="25" height="35" rx="3" fill="#FFF8F5" stroke="#C94A1A"/><path d={`M87 ${y+22}h46M87 ${y+33}h35M87 ${y+44}h40`} stroke="#B9AEA5" strokeWidth="3" strokeLinecap="round"/></g>)}
      <g className="csv-flow-engine"><rect x="254" y="119" width="82" height="92" rx="16" fill="#FFF8F5" stroke="#C94A1A"/><path d="M276 142h38M276 155h27M276 168h38M276 181h18" stroke="#C94A1A" strokeWidth="3" strokeLinecap="round"/><circle cx="318" cy="187" r="4" fill="#F05A28"/></g>
      <g><rect x="453" y="127" width="64" height="76" rx="12" fill="white" stroke="#E7DED6"/><path d="m485 143 19 7v16c0 12-19 23-19 23s-19-11-19-23v-16l19-7Z" fill="#FFF8F5" stroke="#C94A1A"/><path d="m476 164 7 7 12-15" stroke="#C94A1A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></g>
      <g><rect x="633" y="127" width="64" height="76" rx="12" fill="white" stroke="#E7DED6"/><rect x="645" y="148" width="40" height="30" rx="5" fill="#FFF8F5" stroke="#C94A1A"/><path d="m646 151 19 15 19-15" stroke="#C94A1A" strokeWidth="2"/></g>
      <g><rect x="797" y="103" width="125" height="108" rx="14" fill="white" stroke="#E7DED6"/><path d="M810 124h99" stroke="#E7DED6"/><circle cx="815" cy="115" r="2" fill="#F05A28"/><path d="M813 139h17M813 151h17M813 163h17M840 139h56M840 151h46M840 163h56M840 175h37" stroke="#B9AEA5" strokeWidth="3" strokeLinecap="round"/><path d="M859 211v17m-22 0h44" stroke="#C94A1A" strokeWidth="2"/></g>
      <g><circle cx="574" cy="258" r="21" fill="white" stroke="#E7DED6"/><path d="M574 245v13l9 5" stroke="#C94A1A" strokeWidth="2" strokeLinecap="round"/></g>
      <circle className="csv-flow-pulse" cx="378" cy="165" r="5" fill="#F05A28"/>
      <circle className="csv-flow-pulse csv-flow-pulse-delayed" cx="554" cy="165" r="5" fill="#F05A28"/>
    </svg>
    <svg className="csv-workflow-compact" viewBox="0 0 360 410" fill="none" aria-hidden="true">
      <g stroke="#8A7668" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M80 87v17h200V87M180 87v34m-5-7 5 7 5-7M180 184v34m-5-7 5 7 5-7M180 282v31M180 313H86v19m94-19h94v19"/>
        <path d="M211 250h55q14 0 14 14v24q0 12-14 12h-36" strokeDasharray="4 5"/>
      </g>
      {[38,138,238].map((x)=><g key={x}><rect x={x} y="26" width="84" height="61" rx="10" fill="white" stroke="#E7DED6"/><rect x={x+12} y="40" width="18" height="29" rx="2" fill="#FFF8F5" stroke="#C94A1A"/><path d={`M${x+40} 43h30M${x+40} 54h23M${x+40} 65h27`} stroke="#8A7668" strokeWidth="2.2" strokeLinecap="round"/></g>)}
      <g><rect x="149" y="121" width="62" height="63" rx="12" fill="#FFF8F5" stroke="#C94A1A"/><path d="M163 137h33M163 148h24M163 159h33M163 170h17" stroke="#C94A1A" strokeWidth="2.5" strokeLinecap="round"/><circle cx="200" cy="173" r="3" fill="#F05A28"/></g>
      <g><rect x="149" y="218" width="62" height="64" rx="12" fill="white" stroke="#E7DED6"/><path d="m180 230 19 7v14c0 11-19 21-19 21s-19-10-19-21v-14l19-7Z" fill="#FFF8F5" stroke="#C94A1A"/><path d="m171 247 7 7 12-15" stroke="#C94A1A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></g>
      <g><circle cx="268" cy="286" r="17" fill="white" stroke="#E7DED6"/><path d="M268 275v11l7 4" stroke="#C94A1A" strokeWidth="1.8" strokeLinecap="round"/></g>
      <g><rect x="55" y="332" width="62" height="58" rx="12" fill="white" stroke="#E7DED6"/><rect x="66" y="348" width="40" height="28" rx="4" fill="#FFF8F5" stroke="#C94A1A"/><path d="m67 351 19 14 19-14" stroke="#C94A1A" strokeWidth="1.8"/></g>
      <g><rect x="231" y="332" width="86" height="58" rx="10" fill="white" stroke="#E7DED6"/><path d="M241 345h65M242 357h14m8 0h33M242 367h14m8 0h25M274 390v9m-15 0h30" stroke="#8A7668" strokeWidth="1.8" strokeLinecap="round"/><circle cx="242" cy="340" r="1.7" fill="#F05A28"/></g>
      <circle className="csv-flow-pulse" cx="180" cy="104" r="4" fill="#F05A28"/><circle className="csv-flow-pulse csv-flow-pulse-delayed" cx="180" cy="202" r="4" fill="#F05A28"/>
    </svg>
  </div>
}
