import { fetchRequestHandler } from '@vercel/fetch/server';

export const config = {
  runtime: 'nodejs'
};

async function handler(req) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const { token, owner, repo } = await req.json();

    if (!token) {
      return new Response(JSON.stringify({ error: 'No token provided' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!owner || !repo) {
      return new Response(JSON.stringify({ error: 'Owner and repo are required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const starRes = await fetch(`https://api.github.com/user/starred/${owner}/${repo}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/vnd.github+json'
      }
    });

    if (starRes.status === 204) {
      return new Response(JSON.stringify({ success: true, message: 'Starred!' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    } else if (starRes.status === 304) {
      return new Response(JSON.stringify({ success: true, message: 'Already starred' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    } else {
      const error = await starRes.json();
      return new Response(JSON.stringify({ error: error.message || 'Failed to star' }), {
        status: starRes.status,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export default (req, res) => fetchRequestHandler({
  endpoint: handler,
  req,
  res
});
