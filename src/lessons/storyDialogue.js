const lines={
 bitcoin:[
 "Sean|Can this toaster mine Bitcoin?|Mr. B|Only if breakfast meets the hash target.",
 "Wendy|Change the header and the hash changes.|Sean|Even my toast has a new identity?",
 "Mr. B|A lower target is harder to hit.|Nori|So your lucky hat is not a strategy.",
 "Sean|The reward is all those coins?|Mr. B|Subsidy plus fees. Please put the coins down.",
 "Nori|The payment has one confirmation.|Sean|Can we stop staring at the screen now?",
 "Wendy|Nodes check the rules independently.|Mr. B|A miner's confidence is not a validation rule.",
 "Sean|Where did my change go?|Mr. B|Into a new output. Bitcoin has better manners than you.",
 "Nori|The mempool is getting crowded.|Wendy|Fee rate and transaction weight both matter.",
 "Sean|It has a transaction ID. Done?|Mr. B|An ID is a receipt number, not a victory parade.",
 "Wendy|Two recent blocks competed.|Nori|More confirmations reduce reversal risk.",
 "Sean|Pools share the rewards?|Mr. B|Yes. Your toaster still owes me breakfast.",
 "Nori|Mining has real energy costs.|Mr. B|Now you understand why I switched off Sean's toaster."
 ],
 ethereum:[
 "Sean|Is every glowing scroll a contract?|Mr. B|Only if it executes as code. Your diary is safe.",
 "Wendy|The EVM runs the instructions.|Sean|And updates the network state?",
 "Sean|Why did the failed swap cost gas?|Mr. B|Computing happened. The network does not offer sympathy discounts.",
 "Nori|Validators attest to blocks.|Wendy|Their stake is subject to protocol rules.",
 "Sean|This approval says unlimited.|Mr. B|A very generous gift to a stranger. Think again.",
 "Wendy|Layer 2 designs differ.|Nori|Check the bridge before taking the scenic route.",
 "Sean|The button says 'Claim Prize'.|Mr. B|Read the actual contract action first, treasure hunter.",
 "Wendy|This allowance can persist.|Sean|Closing the tab does not close the permission?",
 "Nori|The swap reverted.|Mr. B|State changes reverted. The gas bill survived.",
 "Sean|It was audited. Safe forever?|Wendy|An audit is useful evidence, with limits.",
 "Nori|The bridge has withdrawal rules.|Mr. B|Read them before declaring a shortcut.",
 "Sean|I shall read every permission.|Mr. B|A historic day for tiny buttons."
 ],
 wallets:[
 "Sean|My wallet holds all my coins, right?|Mr. B|The keys authorize spending. The chain records assets.",
 "Wendy|An address can be shared carefully.|Sean|And the private key stays private. Got it!",
 "Sean|A recovery phrase is a backup?|Mr. B|A powerful secret. No photos for your scrapbook.",
 "Nori|A cold wallet keeps keys offline.|Wendy|Hot and cold storage have different trade-offs.",
 "Sean|Who controls custodial keys?|Wendy|The provider does. Check the custody arrangement.",
 "Nori|This address looks familiar.|Mr. B|Check the network too. Familiarity is not a checksum.",
 "Sean|Support wants my recovery phrase.|Wendy|That is a red flag. Verify through official channels.",
 "Mr. B|Before sending, check the destination.|Sean|My checklist is longer than my shopping list.",
 "Wendy|Keep a secure recovery plan.|Mr. B|A cloud screenshot is an exciting way to lose sleep.",
 "Nori|Does this network match?|Sean|Yes. Same ticker alone was not enough.",
 "Sean|The device shows a different address.|Wendy|Reject it and investigate before signing.",
 "Mr. B|Urgent support messages deserve a pause.|Nori|I have already closed the fake link.",
 "Sean|Changing the app password fixes a leak?|Wendy|Exposed keys need a new secure wallet plan."
 ],
 tokenomics:[
 "Sean|All these tokens are circulating?|Mr. B|Some are still locked. Even coins have a guest list.",
 "Wendy|Circulating supply estimates available units.|Sean|So the reserve is not automatically included.",
 "Nori|Total and maximum supply differ.|Mr. B|Check the definitions before doing heroic math.",
 "Sean|Price times maximum supply?|Wendy|That is an FDV example when max supply is the assumption.",
 "Nori|An unlock adds available tokens.|Mr. B|It does not force everyone to sell at once.",
 "Sean|Big market cap means easy selling?|Wendy|Liquidity depends on actual market depth.",
 "Mr. B|Who receives the new supply?|Nori|Distribution and incentives matter to the analysis.",
 "Sean|Can we compare the clues now?|Mr. B|Yes. The calculator has finally recovered from your enthusiasm.",
 "Wendy|Twenty million at three dollars.|Sean|That is sixty million market cap.",
 "Sean|One hundred million max at three?|Mr. B|Example FDV: three hundred million.",
 "Nori|The unlock is next week.|Wendy|Watch the schedule and demand; price is uncertain.",
 "Sean|Burns always shrink supply?|Mr. B|Compare issuance with burns. Arithmetic strikes again.",
 "Wendy|The book is thin despite a big cap.|Mr. B|Valuation and executable liquidity are different."
 ],
 trading:[
 "Sean|The chart is green. Victory?|Mr. B|Which time frame, champion?",
 "Wendy|A candle has open, high, low, close.|Sean|The wick shows the extremes.",
 "Nori|The daily chart looks different.|Mr. B|Five minutes and one day tell different stories.",
 "Sean|Volume is high. Liquidity too?|Wendy|Check depth. Historical activity cannot promise a good fill.",
 "Nori|That market order crossed levels.|Mr. B|The average execution can slip from the best ask.",
 "Sean|Leverage makes the chart faster?|Wendy|It increases exposure and the risk of liquidation.",
 "Mr. B|Size the position before trading.|Sean|My risk plan now fits on more than a napkin.",
 "Wendy|Stops can fill worse than expected.|Nori|Gaps and thin books can make that happen.",
 "Sean|Five times exposure, four percent down?|Mr. B|About twenty percent of collateral before fees.",
 "Nori|Perpetual funding changes costs.|Wendy|Read the venue's funding rules.",
 "Sean|My backtest looks perfect.|Mr. B|Test unseen data. Historical noise loves a flattering outfit.",
 "Wendy|A chart is evidence, not prophecy.|Sean|I will retire my crystal-ball indicator."
 ],
 networks:[
 "Sean|Every chain works the same way?|Mr. B|Only if every city has the same roads.",
 "Wendy|Solana can process nonconflicting work in parallel.|Nori|Account access still matters.",
 "Nori|Avalanche networks can have distinct rules.|Sean|The name alone does not tell me the route.",
 "Mr. B|Rollups settle with different mechanisms.|Wendy|Check proof, data and withdrawal conditions.",
 "Sean|Which ecosystem wins?|Mr. B|Compare security, tools, fees and liquidity first.",
 "Nori|A bridge verifies a message here.|Wendy|Its trust assumptions are part of the risk.",
 "Sean|Wrapped BTC is native BTC?|Mr. B|Check custody and redemption of the representation.",
 "Wendy|The first transfer is cheap.|Nori|Add bridge and destination fees to the estimate.",
 "Sean|Why does the app still say pending?|Mr. B|Finality rules vary. Wait for the required confirmation.",
 "Nori|Check the contract and wallet support.|Sean|My new checklist is gaining levels.",
 "Wendy|Verify official documentation.|Mr. B|And never trust a map drawn entirely from price hype.",
 "Sean|Ready for the next island?|Mr. B|After you check the network. Again."
 ]
};
lines.wallets.push("Sean|The old password cannot secure stolen keys?|Wendy|Correct. Move to newly secured keys using trusted guidance.");
lines.tokenomics.push("Wendy|Market cap is not cash in the order book.|Mr. B|A large number cannot make a thin market deep.");

export function getStoryDialogue(path,index){return lines[path]?.[index]||null;}

