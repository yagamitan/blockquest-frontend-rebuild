import { useId } from "react";
const diagrams={
 defi:[["Trader","Liquidity pool","Swap output"],["Pool reserves","Pricing curve","Price impact"],["Collateral","Borrowing limit","Liquidation risk"],["Price feed","Risk checks","Position status"],["Protocol","Yield source","Risk review"]],
 bitcoin:[["Candidate block","Hash header","Check target"],["Inputs","Signed transaction","Outputs"],["Mempool","Candidate block","Confirmations"],["Block subsidy","Transaction fees","Miner revenue"],["Hash rate","Difficulty","Block timing"]],
 ethereum:[["Wallet request","EVM execution","State update"],["Owner","Allowance","Spender"],["Gas limit","Execution","Fee paid"],["Validator","Attestation","Consensus"],["L2 execution","Proof or data","Base layer"]],
 wallets:[["Recovery backup","Private key","Signature"],["Check network","Verify address","Send"],["Device display","Review details","Authorize"],["Suspicious link","Verify source","Protect keys"],["Exposed key","New wallet","Secure assets"]],
 tokenomics:[["Price","Circulating supply","Market cap"],["Price","Max supply","FDV"],["Locked units","Unlock event","Available supply"],["New issuance","Burned units","Net supply"],["Order size","Market depth","Price impact"]],
 trading:[["Order book","Market order","Execution price"],["Collateral","Exposure","Risk"],["Price history","Strategy rules","Test results"],["Contract","Funding rate","Position cost"],["Position size","Price move","Profit or loss"]],
 networks:[["Source chain","Bridge checks","Destination"],["Native asset","Lock or verify","Representation"],["Transaction","Confirmations","Finality"],["Network rules","Validator set","Security model"],["Asset contract","Wallet support","Risk review"]]
};
const artPaths=["defi","bitcoin","ethereum","wallets","tokenomics","trading","networks"];
export default function QuestDiagram({path,section=0}){
 const id=useId().replaceAll(":","");
 const set=diagrams[path]||diagrams.networks;
 if(section>=set.length)return null;
 const labels=set[section];
 return <figure className="quest-diagram">
   {section===0 && artPaths.includes(path) && <img className="quest-diagram__art" src={path==="defi"?"/images/course-scenes/18-0.jpg":"/images/paths/"+path+".png"} alt={path+" field illustration featuring Mr. B"} loading="lazy"/>}
   <svg viewBox="0 0 480 116" role="img" aria-label={labels.join(" → ")}>
    <defs><linearGradient id={id}><stop stopColor="#123d48"/><stop offset="1" stopColor="#0b202d"/></linearGradient></defs>
    <rect x="1" y="1" width="478" height="114" rx="13" fill={"url(#"+id+")"} stroke="#56877e"/>
    {labels.map((label,i)=><g key={label} transform={"translate("+(12+i*157)+",18)"}>
      <rect width="140" height="80" rx="10" fill="#163540" stroke={i===1?"#d4ad63":"#478a86"}/>
      <circle cx="70" cy="23" r="13" fill="#21635f" stroke="#71dcc6"/>
      <path d={["M62 23h16m-8-8v16","M62 23l8-8 8 8-8 8z","M64 23l4 4 8-9"][i]} fill="none" stroke="#b8f6e2" strokeWidth="2" strokeLinecap="round"/>
      <text x="70" y="58" textAnchor="middle" fontSize="11.5" fill="#f0e3c7">{label}</text>
      {i<2&&<path d="M142 40h12m-4-4 4 4-4 4" stroke="#e4bd76" fill="none" strokeWidth="2"/>}
    </g>)}
   </svg>
   <figcaption>Field diagram · {labels.join(" → ")}</figcaption>
 </figure>;
}
