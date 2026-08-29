// Initialize Vercel Web Analytics
import { inject } from 'https://esm.sh/@vercel/analytics@2.0.1';

// Inject analytics with production mode
inject({
  mode: 'production'
});
