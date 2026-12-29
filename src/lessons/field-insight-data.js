export const fieldInsights = {
  1: [
    ["A digital payment can still be controlled by a bank. Ask who keeps the ledger and who can authorize changes.", "电子支付仍可能由银行控制。可以先问谁维护账本、谁能批准更改。"],
    ["A token can represent access or ownership claims. Its name and price alone do not establish what rights it provides.", "代币可能代表访问权限或某种权利。名称和价格无法证明它实际赋予哪些权利。"]],
  2: [
    ["A block links to its predecessor through a hash. Changing old data changes its fingerprint and breaks the expected link.", "区块通过哈希连接前一区块。修改旧数据会改变其指纹，破坏预期的连接。"],
    ["A transaction can be included before it reaches the finality level a recipient wants. Check the network's own rules.", "交易被打包后，可能仍未达到收款方要求的最终性。应查看该网络的规则。"]],
  3: [
    ["A wallet controls keys; the blockchain records asset state. A missing balance can be a network or address mismatch.", "钱包管理密钥，资产状态记录在链上。余额不显示可能是网络或地址不匹配。"],
    ["A token approval can remain active after a site closes. Review the spender and allowance before signing.", "关闭网站后代币授权仍可能有效。签名前检查被授权方和额度。"]],
  4: [
    ["At $2 and 10 million circulating units, market cap is $20 million. It does not measure the cash invested.", "价格为 2 美元、流通量为一千万时，市值为两千万美元。市值不等于投入资金。"],
    ["If total supply is 100 million and circulating supply is 10 million, compare the unlock schedule before interpreting valuation.", "总供应量一亿、流通量一千万时，比较解锁计划有助于理解估值。"]],
  5: [
    ["Bitcoin miners propose blocks using proof of work. Full nodes independently check whether the block follows consensus rules.", "比特币矿工通过工作量证明提出区块。全节点独立验证区块是否符合共识规则。"],
    ["A higher fee rate can improve the chance of inclusion during congestion, but it cannot guarantee a confirmation time.", "网络拥堵时较高费率可能增加打包机会，但无法保证确认时间。"]],
  6: [
    ["Ethereum contracts execute when called by a transaction. Their results depend on code, inputs and current state.", "以太坊合约在交易调用时执行。结果取决于代码、输入和当前状态。"],
    ["An ERC-20 approval grants a spender an allowance. Check the spender address and limit before approving.", "ERC-20 授权允许指定地址在额度内花费代币。授权前检查地址和额度。"]],
  7: [
    ["A candle summarizes open, high, low and close for a chosen period. A different time frame changes that summary.", "蜡烛图汇总所选周期的开高低收。周期变化会改变这些数据。"],
    ["With $500 exposure, a 4% adverse move costs about $20 before fees. Leverage magnifies losses relative to margin.", "持仓敞口为 500 美元时，价格不利变动 4% 约亏损 20 美元，未计费用。杠杆会放大相对保证金的亏损。"]],
  8: [
    ["Solana can process transactions in parallel when their account access does not conflict. Compare design trade-offs, not just speed.", "Solana 可并行处理账户访问不冲突的交易。比较设计取舍时不能只看速度。"],
    ["A bridge introduces separate verification and custody assumptions. Check those assumptions alongside destination fees.", "跨链桥有独立的验证和托管假设。除了目标链费用，也要检查这些假设。"]],
  9: [
    ["Bitcoin spends existing transaction outputs. A change output can return the unspent remainder to the sender's wallet.", "比特币交易花费已有的交易输出。找零输出可将剩余金额返回发送方钱包。"],
    ["A mempool entry is unconfirmed. Additional confirmations can reduce the risk of a recent block being replaced.", "内存池中的交易尚未确认。更多确认可降低近期区块被替换的风险。"]],
  10: [
    ["A contract call can revert if a condition fails. Gas already used can still be charged even when state changes roll back.", "条件不满足时合约调用可能回滚。状态更改撤销后，已消耗的 Gas 仍可能收费。"],
    ["An unlimited token allowance can outlive the session. Review permissions using trusted tools and the correct network.", "无限代币授权可能在会话结束后继续有效。使用可信工具并核对网络来检查授权。"]],
  11: [
    ["A hardware wallet protects keys on a dedicated device. Verify the destination on its screen before signing.", "硬件钱包在专用设备上保护密钥。签名前在设备屏幕核对收款地址。"],
    ["If a recovery phrase leaks, changing an app password cannot make the phrase secret again. Follow trusted recovery guidance.", "助记词泄露后，修改应用密码无法恢复其保密性。应遵循可信的恢复指引。"]],
  12: [
    ["FDV uses a specified fully diluted supply. Compare the supply assumption with circulating market cap before drawing conclusions.", "完全稀释估值使用指定的完全稀释供应量。结论形成前应与流通市值的供应量假设比较。"],
    ["An unlock makes units available but does not guarantee selling. Liquidity and demand influence the potential price impact.", "解锁使代币可用，并不保证持有人卖出。流动性和需求会影响潜在价格冲击。"]],
  13: [
    ["A limit order sets a maximum buy price or minimum sell price. It can remain unfilled if no matching liquidity exists.", "限价单设置最高买价或最低卖价。没有匹配的流动性时，订单可能无法成交。"],
    ["A backtest can overfit historical noise. Test on unseen data and account for fees and slippage before judging a strategy.", "回测可能过度拟合历史噪声。评估策略前应使用未见数据，并计入费用和滑点。"]],
  14: [
    ["A wrapped token represents an asset on another network. Its value can depend on the redemption mechanism.", "封装代币在另一网络代表某项资产，其价值可能依赖赎回机制。"],
    ["Bridge withdrawals may have delays or additional checks. Verify the official bridge and its trust assumptions.", "跨链提现可能存在延迟或额外检查。核实官方桥及其信任假设。"]],
  15: [
    ["A public address can receive assets, while a private key can authorize spending. Never share a recovery phrase with support.", "公开地址可用于收款，私钥可授权支出。不要向客服提供助记词。"],
    ["Before sending, verify asset, network, destination and any required memo. A matching ticker is insufficient.", "发送前核对资产、网络、地址和必要的备注。代币简称相同仍不足以确认兼容。"]],
  16: [
    ["Consensus rules determine which histories nodes accept. Different networks use different methods to propose and validate blocks.", "共识规则决定节点接受哪些历史记录。不同网络采用不同的区块提议和验证方式。"],
    ["On Ethereum, gas usage and effective gas price both affect the fee. A failed execution may still consume gas.", "以太坊费用受 Gas 用量和实际 Gas 价格影响。执行失败仍可能消耗 Gas。"]],
  17: [
    ["Market cap equals price times circulating supply. It is a valuation estimate, not a pool of money available to sellers.", "市值等于价格乘以流通量。它是估值指标，不能视为卖方可提取的资金池。"],
    ["Issuance and burns affect supply differently. One million issued minus 400,000 burned gives a net increase of 600,000.", "发行和销毁以不同方式影响供应量。发行一百万、销毁四十万，净增加六十万。"]],
  18: [
    ["A decentralized exchange may use a liquidity pool to quote swaps. Larger trades relative to reserves can move the price more.", "去中心化交易所可通过流动性池报价。交易相对储备越大，价格影响可能越明显。"],
    ["A swap may fail if its minimum output is no longer met. Check contract permissions and network fees before signing.", "最低收取量无法满足时，兑换可能失败。签名前检查合约授权和网络费用。"]],
  19: [
    ["A lending position depends on collateral value, debt and protocol rules. Falling collateral can bring it closer to liquidation.", "借贷仓位取决于抵押品价值、债务和协议规则。抵押品下跌可能使仓位接近清算线。"],
    ["A high displayed yield can reflect incentives or risk. Check the source of returns and whether rates can change.", "较高的展示收益可能来自激励或风险。应检查收益来源及利率是否会变化。"]]
};
