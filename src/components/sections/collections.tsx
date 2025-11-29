import CharacterCard from '@/components/character-card';

const characters = [
  {
    name: 'Momentum Master Pro',
    description: 'An evolved trend-following agent that thrives on sustained market momentum.',
    alphaInsights: 'This agent fuses exponential moving averages (EMAs), MACD, and multi-timeframe RSI divergence to pinpoint high-probability entries. It excels in trending markets by using a proprietary volatility filter to sidestep choppy conditions. The latest version integrates a dynamic trailing stop-loss mechanism and a profit-taking algorithm to maximize gains on every trade.',
  },
  {
    name: 'Galactic Yield Sentinel',
    description: 'A vigilant multi-chain agent dedicated to harvesting the highest risk-adjusted yields in DeFi.',
    alphaInsights: 'Continuously scans, analyzes, and rebalances assets across a vast array of lending protocols and liquidity pools on Solana, Ethereum, and Arbitrum. It uses predictive on-chain analytics to anticipate yield fluctuations and preemptively moves capital to optimize for APY, while meticulously calculating gas fees and impermanent loss risk. Includes an integrated smart contract risk scanner to avoid vulnerabilities.',
  },
  {
    name: 'Volatility Eater',
    description: 'A specialized agent engineered to capture alpha from extreme market volatility via options.',
    alphaInsights: 'Executes sophisticated, delta-neutral strategies such as straddles, strangles, and calendar spreads by exploiting discrepancies between implied and realized volatility. Its primary strength lies in capitalizing on major market events and news-driven price shocks. This is an advanced, high-risk agent for discerning investors aiming to profit from market chaos.',
  },
  {
    name: 'Cross-Chain Arbitrageur',
    description: 'A high-frequency agent that captures near-instantaneous profits from price inefficiencies across DEXs.',
    alphaInsights: 'Monitors thousands of trading pairs across Serum, Raydium, and Orca, executing atomic transactions to seize fleeting arbitrage windows. Optimized for ultra-low-latency execution and constantly updated to incorporate new exchanges and liquidity routing paths. It represents a pure alpha strategy with minimal directional exposure, ideal for market-neutral portfolios.',
  },
];

export default function Collections() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium shadow-md">
            AI Agent Collections
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline" style={{ textShadow: '0 3px 12px hsl(var(--primary) / 0.2)' }}>Assemble Your Elite Squad of AI Traders</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Enter our curated marketplace of battle-hardened AI agents. Each represents a unique, verifiable on-chain strategy, forged by our quant team and the Maiga.ai community. Deploy your selected agents with a few clicks and command your capital with autonomous precision, 24/7.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 lg:max-w-4xl mt-12 perspective">
          {characters.map((char, i) => (
            <div key={char.name} className="transform-style-3d transform transition-transform duration-700 hover:scale-110" style={{ transform: `rotateY(${(i % 2) === 0 ? '-20deg' : '20deg'}) rotateX(10deg)` }}>
              <CharacterCard {...char} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
