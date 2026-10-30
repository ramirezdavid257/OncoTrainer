import http from 'node:http';
import crypto from 'node:crypto';

const POSTGREST_PORT = 3001;
const PROXY_PORT = 54321;
const JWT_SECRET = 'super-secret-jwt-token-with-at-least-32-characters-long';

const KNOWN_USERS = {
  'coordinador-ia@oncotrainer.local': {
    id: '00000000-0000-0000-0000-0000000000ea',
    email: 'coordinador-ia@oncotrainer.local',
    full_name: 'Coordinador Clínico IA',
    role: 'editor'
  },
  'ramirezdavid257+editor@gmail.com': {
    id: '00000000-0000-0000-0000-0000000000e1',
    email: 'ramirezdavid257+editor@gmail.com',
    full_name: 'Dr. David Ramírez (Editor)',
    role: 'editor'
  },
  'ramirezdavid257+resident@gmail.com': {
    id: '00000000-0000-0000-0000-0000000000a1',
    email: 'ramirezdavid257+resident@gmail.com',
    full_name: 'Residente Uno',
    role: 'resident'
  },
  'ramirezdavid257@gmail.com': {
    id: '00000000-0000-0000-0000-0000000000e1',
    email: 'ramirezdavid257@gmail.com',
    full_name: 'Dr. David Ramírez',
    role: 'editor'
  },
  'editor@test': {
    id: '00000000-0000-0000-0000-0000000000e1',
    email: 'editor@test',
    full_name: 'Editor Local',
    role: 'editor'
  },
  'resident@test': {
    id: '00000000-0000-0000-0000-0000000000a1',
    email: 'resident@test',
    full_name: 'Residente Local',
    role: 'resident'
  }
};

function signJwt(payload, secret) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto.createHmac('sha256', secret).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${signature}`;
}

function verifyAndDecodeJwt(token, secret) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, body, sig] = parts;
    const expectedSig = crypto.createHmac('sha256', secret).update(`${header}.${body}`).digest('base64url');
    if (sig !== expectedSig) return null;
    return JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', req.headers['access-control-request-headers'] || '*');
  res.setHeader('Access-Control-Expose-Headers', '*');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => {
    const rawBody = Buffer.concat(chunks);
    const url = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
    const pathname = url.pathname;

    // 1. Manejo de Auth de Supabase (/auth/v1/*)
    if (pathname.startsWith('/auth/v1')) {
      if (pathname === '/auth/v1/token') {
        let parsed = {};
        try {
          parsed = JSON.parse(rawBody.toString('utf8') || '{}');
        } catch {}

        const email = (parsed.email || '').trim().toLowerCase();
        const userConfig = KNOWN_USERS[email] || {
          id: '00000000-0000-0000-0000-0000000000e2',
          email: email || 'ramirezdavid257+editor@gmail.com',
          full_name: 'Dr. David Ramírez (Editor)',
          role: 'editor'
        };

        const now = Math.floor(Date.now() / 1000);
        const jwtPayload = {
          role: 'authenticated',
          sub: userConfig.id,
          email: userConfig.email,
          aud: 'authenticated',
          iat: now,
          exp: now + 365 * 24 * 3600,
          app_metadata: { provider: 'email', providers: ['email'] },
          user_metadata: { full_name: userConfig.full_name }
        };

        const token = signJwt(jwtPayload, JWT_SECRET);

        const responseObj = {
          access_token: token,
          token_type: 'bearer',
          expires_in: 365 * 24 * 3600,
          refresh_token: token,
          user: {
            id: userConfig.id,
            email: userConfig.email,
            role: 'authenticated',
            aud: 'authenticated',
            app_metadata: { provider: 'email', providers: ['email'] },
            user_metadata: { full_name: userConfig.full_name },
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(responseObj));
        return;
      }

      if (pathname === '/auth/v1/user') {
        const authHeader = req.headers.authorization || '';
        const token = authHeader.replace(/^Bearer\s+/i, '');
        const decoded = verifyAndDecodeJwt(token, JWT_SECRET);

        if (!decoded) {
          res.writeHead(401, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'invalid token' }));
          return;
        }

        const userObj = {
          id: decoded.sub,
          email: decoded.email,
          role: decoded.role || 'authenticated',
          aud: 'authenticated',
          app_metadata: decoded.app_metadata || { provider: 'email', providers: ['email'] },
          user_metadata: decoded.user_metadata || { full_name: 'Dr. David Ramírez' },
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(userObj));
        return;
      }

      if (pathname === '/auth/v1/logout') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({}));
        return;
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    // 2. Manejo de REST (/rest/v1/*) -> PostgREST
    let targetPath = req.url || '/';
    if (targetPath.startsWith('/rest/v1')) {
      targetPath = targetPath.slice('/rest/v1'.length) || '/';
    }

    const forwardHeaders = { ...req.headers, host: `127.0.0.1:${POSTGREST_PORT}` };

    const authHeader = req.headers.authorization || '';
    if (!authHeader || authHeader.includes('mock-local-service-key') || authHeader.includes('sb_publishable')) {
      const serviceToken = signJwt(
        {
          role: 'service_role',
          email: 'service_role@supabase.local'
        },
        JWT_SECRET
      );
      forwardHeaders.authorization = `Bearer ${serviceToken}`;
    }

    if (rawBody.length > 0) {
      forwardHeaders['content-length'] = String(rawBody.length);
    } else {
      delete forwardHeaders['content-length'];
    }

    const options = {
      hostname: '127.0.0.1',
      port: POSTGREST_PORT,
      path: targetPath,
      method: req.method,
      headers: forwardHeaders
    };

    req.on('error', (err) => {
      console.error('[local-supabase-server] req error:', err.message);
    });

    res.on('error', (err) => {
      console.error('[local-supabase-server] res error:', err.message);
    });

    const proxyReq = http.request(options, (proxyRes) => {
      proxyRes.on('error', (err) => {
        console.error('[local-supabase-server] proxyRes error:', err.message);
      });
      res.writeHead(proxyRes.statusCode || 200, proxyRes.headers);
      proxyRes.pipe(res, { end: true });
    });

    proxyReq.on('error', (err) => {
      if (!res.headersSent) {
        res.writeHead(502, { 'Content-Type': 'application/json' });
      }
      res.end(JSON.stringify({ error: `PostgREST error: ${err.message}` }));
    });

    if (rawBody.length > 0) {
      proxyReq.write(rawBody);
    }
    proxyReq.end();
  });
});

process.on('uncaughtException', (err) => {
  console.error('[local-supabase-server] Uncaught exception:', err);
});

process.on('unhandledRejection', (err) => {
  console.error('[local-supabase-server] Unhandled rejection:', err);
});

server.listen(PROXY_PORT, '127.0.0.1', () => {
  console.log(`[local-supabase-server] Escuchando en http://127.0.0.1:${PROXY_PORT}`);
});
