export const lessonLabs = {
  2: [
    ["A signed transaction was just submitted.", "Check whether it was included.", "Submission alone does not confirm a transaction."],
    ["Several transactions are ready for a block.", "Check the block against network rules.", "Nodes validate blocks before accepting them."],
    ["A block's old data changes.", "Compare its new hash with the next link.", "A changed hash breaks the expected link."],
    ["Two blocks arrive near the same time.", "Apply the network's consensus rules.", "Consensus resolves competing histories."],
    ["A validator proposes an invalid block.", "Reject it under the rules.", "Stake does not make invalid data valid."],
    ["A contract action uses more gas.", "Review the estimated fee.", "More work can increase the cost."],
    ["An explorer shows a pending transfer.", "Wait for the required settlement state.", "Pending and finalized describe different stages."],
    ["An explorer displays a transaction ID.", "Inspect its status and destination.", "An identifier alone does not prove success."]
  ],
  15: [
    ["A wallet shows no balance after switching networks.", "Check the network and address.", "The same wallet can display different network states."],
    ["A website asks for a recovery phrase.", "Keep the phrase private.", "A recovery phrase may restore control of the wallet."],
    ["A hardware wallet shows a different destination.", "Stop and check the device display.", "A mismatch needs investigation before signing."],
    ["An exchange requires a deposit memo.", "Check and include the required memo.", "Some services use memos to identify deposits."],
    ["A support message threatens to close your wallet.", "Verify through official channels.", "Urgency is a common phishing clue."],
    ["A swap requests an unlimited allowance.", "Review the spender and amount.", "An allowance may remain after closing the tab."]
  ],
  16: [
    ["A transaction is submitted to the network.", "Check for inclusion.", "A submitted transaction may remain pending."],
    ["A block's contents change.", "Recalculate the hash.", "Hashes change when the input changes."],
    ["A miner proposes a block with an invalid transaction.", "Have nodes reject the block.", "Proof of work does not override validation rules."],
    ["A validator violates protocol rules.", "Check the protocol's penalty rules.", "Proof-of-stake penalties depend on the protocol."],
    ["An Ethereum execution reverts.", "Check the gas consumed.", "Reverted execution can still cost gas."],
    ["A payment appears in the newest block.", "Check the required finality policy.", "Inclusion and finality can be different stages."]
  ],
  17: [
    ["A token costs $2 and has 10 million circulating units.", "Calculate a $20 million market cap.", "Multiply price by circulating supply."],
    ["Some existing tokens remain locked.", "Compare total and circulating supply.", "Total supply can include locked units."],
    ["A token costs $2 with 100 million assumed units.", "Calculate a $200 million FDV.", "FDV uses a broader supply assumption."],
    ["A large allocation unlocks next month.", "Review demand and the unlock schedule.", "An unlock does not guarantee a price decline."],
    ["A large order meets a shallow market.", "Estimate the possible price impact.", "Thin liquidity can increase slippage."],
    ["Two tokens have the same unit price.", "Compare supply and liquidity too.", "Unit price alone cannot establish valuation."]
  ],
  18: [
    ["A DEX interface requests a swap.", "Verify the app and contract.", "A familiar logo does not verify a contract."],
    ["An AMM pool has limited reserves.", "Compare the trade with pool size.", "A larger relative trade can move the price."],
    ["A constant-product pool changes reserves.", "Review the new reserve ratio.", "A swap moves along the pricing curve."],
    ["A quote changes before execution.", "Review the minimum output and fees.", "A minimum output can cause a worse swap to revert."],
    ["A CEX and DEX show similar prices.", "Compare full costs and custody risks.", "Execution routes have different operational risks."],
    ["A liquidity provider earns trading fees.", "Compare the position with holding.", "Fees may not offset impermanent loss and costs."]
  ],
  19: [
    ["A lending pool has high utilization.", "Review the variable borrowing rate.", "Rates can change with borrowing demand."],
    ["Collateral falls while debt stays constant.", "Review the collateral safety margin.", "A falling margin can increase liquidation risk."],
    ["A position breaches its liquidation threshold.", "Check the protocol's liquidation rules.", "A liquidator may repay debt and receive collateral."],
    ["A yield is paid in a reward token.", "Check the source and value of rewards.", "Incentive value and rates can change."],
    ["A price oracle stops updating.", "Investigate the feed's freshness.", "Stale prices can affect collateral checks."],
    ["A protocol claims its audit makes it safe.", "Review controls and remaining risks.", "An audit cannot guarantee safety."]
  ]
};
