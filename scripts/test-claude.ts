import { config } from 'dotenv';
config({ path: '.env.local' });
import { analyzeMarket } from '../lib/ai/claude';

async function test() {
  console.log('🔍 Testing Claude AI analysis...\n');

  // Mock data
  const mockMarket = {
    condition_id: 'test-123',
    question: 'Will Bitcoin reach $100,000 by end of 2025?',
    description: 'Resolves YES if BTC hits $100K on any major exchange',
    volume: 250000,
    liquidity: 50000,
    active: true
  };

  const mockWhaleTrades = [
    {
      id: 'whale1',
      market: 'test-123',
      asset_id: 'btc-yes',
      side: 'BUY' as const,
      size: '20000',
      price: '0.65',
      timestamp: new Date().toISOString(),
      maker_address: 'fixture-maker',
      taker_address: 'fixture-taker'
    }
  ];

  const mockNews = [
    {
      title: 'Bitcoin ETF sees record inflows of $1B',
      source: { id: null, name: 'Bloomberg' },
      author: null, description: null, urlToImage: null, content: null,
      publishedAt: new Date().toISOString(),
      url: 'https://example.com/news1'
    },
    {
      title: 'Major institutions increasing BTC holdings',
      source: { id: null, name: 'Reuters' },
      author: null, description: null, urlToImage: null, content: null,
      publishedAt: new Date().toISOString(),
      url: 'https://example.com/news2'
    }
  ];

  const mockReddit = [
    {
      title: 'Bitcoin momentum building - technical analysis',
      upvote_ratio: 0.95,
      num_comments: 45,
      id: 'fixture', author: 'test', subreddit: 'test', selftext: '',
      created_utc: Math.floor(Date.now() / 1000), score: 20, permalink: '/r/test',
      url: 'https://reddit.com/r/test'
    }
  ];

  console.log('Analyzing market with Claude...\n');
  
  const analysis = await analyzeMarket(
    mockMarket,
    mockWhaleTrades,
    mockNews,
    mockReddit
  );

  console.log('✅ Analysis complete!\n');
  console.log('SIGNAL SCORE:', analysis.score, '/100\n');
  console.log('REASONING:', analysis.reasoning);
  console.log('- Action:', analysis.action);
  console.log('- Entry Price:', analysis.entry_price ?? 'N/A');

  console.log('\n🎉 Claude AI working!');
}

test().catch(error => { console.error(error); process.exitCode = 1; });
