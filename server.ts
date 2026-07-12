import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { createAliExpressOrder } from './server/aliexpress.ts';

// Load environmental configuration
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = 3000;

  // Middleware for body parsing
  app.use(express.json());

  // Logging utility for API calls
  app.use((req, res, next) => {
    if (req.url.startsWith('/api')) {
      console.log(`[API Log] ${req.method} ${req.url}`);
    }
    next();
  });

  // Config Checker API
  app.get('/api/config', (req, res) => {
    const appKey = process.env.ALIEXPRESS_APP_KEY;
    const appSecret = process.env.ALIEXPRESS_APP_SECRET;
    const accessToken = process.env.ALIEXPRESS_ACCESS_TOKEN;

    const isConfigured = !!(
      appKey && appSecret && accessToken &&
      appKey !== 'MY_ALIEXPRESS_APP_KEY' &&
      appSecret !== 'MY_ALIEXPRESS_APP_SECRET'
    );

    res.json({
      aliExpressConfigured: isConfigured,
      appKey: isConfigured ? appKey : 'SIMULATED_KEY_ACTIVE',
      trackingCode: process.env.ALIEXPRESS_TRACKING_CODE || 'DROPCART_DS',
      appUrl: process.env.APP_URL || 'http://localhost:3000'
    });
  });

  // AliExpress Order Proxy
  app.post('/api/aliexpress/order', async (req, res) => {
    try {
      const { outOrderId, address, items } = req.body;

      if (!outOrderId || !address || !items || !Array.isArray(items)) {
        return res.status(400).json({
          success: false,
          errorMessage: 'Missing parameter specs: outOrderId, address, and items are required.',
          isSimulated: true
        });
      }

      console.log(`[AliExpress API Proxy] Dispatching purchase request for store order ${outOrderId}`);
      const result = await createAliExpressOrder({ outOrderId, address, items });

      if (result.success) {
        res.json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (err: any) {
      console.error('[API Proxy Error]', err);
      res.status(500).json({
        success: false,
        errorMessage: err.message || 'Internal server anomaly in AliExpress order processor',
        isSimulated: true
      });
    }
  });

  // Setup Hot-reloading Vite dev-server or Serve Static files depending on ENV
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    console.log('[Dev Mode] Bundling frontend assets with Vite middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('[Production Mode] Mounting built assets from dist/ directory...');
    app.use(express.static(path.join(__dirname, 'dist')));

    // Redirect any frontend route requests back to Single Page App index
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`[API Engine] Running securely on port ${port}`);
    console.log(`[Gateway Proxy] Directing traffic: http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('[Fatal Bootstrap Exception]', err);
});
