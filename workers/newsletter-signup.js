// Cloudflare Worker: Newsletter Signup Handler
// Handles "Stay in the Loop" form submissions

const EMAIL_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>You're in. Here's where to start.</title>
</head>
<body style="margin: 0; padding: 0; font-family: Georgia, 'Times New Roman', serif; background-color: #F5F3EE;">
<table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #F5F3EE;">
<tr><td style="padding: 32px 20px;">
<table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 4px; overflow: hidden;">

    <!-- Header bar -->
    <tr>
        <td style="background-color: #fffafa; padding: 24px 36px; text-align: center;">
            <img src="https://indigopalm.co/email-images/logo-full.png" alt="Indigo Palm Collective" width="160" style="display: inline-block; width: 160px; height: auto;" />
        </td>
    </tr>

    <!-- Hero image -->
    <tr>
        <td style="padding: 0; line-height: 0;">
            <img src="https://indigopalm.co/email-images/terra-luz-hero.jpg" alt="Terra Luz backyard with putting green and covered patio, Indio CA" width="580" style="display: block; width: 100%; max-width: 580px; height: 260px; object-fit: cover;" />
        </td>
    </tr>

    <!-- Intro -->
    <tr>
        <td style="padding: 40px 36px 0;">
            <h1 style="margin: 0 0 18px; font-family: Georgia, 'Times New Roman', serif; font-size: 26px; font-weight: 400; line-height: 1.35; color: #2C2C2C;">You're in. Welcome to our little corner of the desert.</h1>
            <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 15px; line-height: 1.7; color: #555;">My name is Eann, your neighborhood host of the Coachella Valley. Expect to hear from me a few times a year: property news, last-minute deals, a restaurant worth the drive, a festival rental about to sell out. The Indigo Palm Newsletter is your direct line and access point to exclusive content and deals. We can't wait to share all the goods with you! In the meantime, check out our <a href="https://indigopalm.co/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome&utm_content=intro-portfolio#properties" style="color: #B67550; text-decoration: none;">portfolio of vacation homes in the desert</a>.</p>
        </td>
    </tr>

    <!-- Property grid -->
    <tr>
        <td style="padding: 28px 36px 0;">
            <p style="margin: 0 0 14px; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: #B67550;">The homes</p>
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                    <td width="49%" style="padding-right: 6px; vertical-align: top;">
                        <a href="https://indigopalm.co/cozy-cactus/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome&utm_content=grid-cozy-cactus" style="text-decoration: none; display: block;">
                            <img src="https://indigopalm.co/email-images/cozy-cactus.webp" alt="The Cozy Cactus" width="100%" style="display: block; width: 100%; height: 140px; object-fit: cover; border-radius: 3px;" />
                            <p style="margin: 8px 0 2px; font-family: Georgia, serif; font-size: 14px; color: #2C2C2C;">The Cozy Cactus</p>
                            <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 12px; color: #999;">3 bed &middot; Indio</p>
                        </a>
                    </td>
                    <td width="2%"></td>
                    <td width="49%" style="padding-left: 6px; vertical-align: top;">
                        <a href="https://indigopalm.co/terra-luz/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome&utm_content=grid-terra-luz" style="text-decoration: none; display: block;">
                            <img src="https://indigopalm.co/email-images/terra-luz.jpg" alt="Terra Luz" width="100%" style="display: block; width: 100%; height: 140px; object-fit: cover; border-radius: 3px;" />
                            <p style="margin: 8px 0 2px; font-family: Georgia, serif; font-size: 14px; color: #2C2C2C;">Terra Luz</p>
                            <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 12px; color: #999;">3 bed &middot; Indio</p>
                        </a>
                    </td>
                </tr>
                <tr><td colspan="3" style="padding-top: 12px;"></td></tr>
                <tr>
                    <td width="49%" style="padding-right: 6px; vertical-align: top;">
                        <a href="https://indigopalm.co/the-sundune/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome&utm_content=grid-sundune" style="text-decoration: none; display: block;">
                            <img src="https://indigopalm.co/email-images/sundune.jpg" alt="The Sundune" width="100%" style="display: block; width: 100%; height: 140px; object-fit: cover; border-radius: 3px;" />
                            <p style="margin: 8px 0 2px; font-family: Georgia, serif; font-size: 14px; color: #2C2C2C;">The Sundune</p>
                            <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 12px; color: #999;">2 bed &middot; Palm Springs</p>
                        </a>
                    </td>
                    <td width="2%"></td>
                    <td width="49%" style="padding-left: 6px; vertical-align: top;">
                        <a href="https://indigopalm.co/the-well/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome&utm_content=grid-the-well" style="text-decoration: none; display: block;">
                            <img src="https://indigopalm.co/email-images/the-well.jpg" alt="The Well" width="100%" style="display: block; width: 100%; height: 140px; object-fit: cover; border-radius: 3px;" />
                            <p style="margin: 8px 0 2px; font-family: Georgia, serif; font-size: 14px; color: #2C2C2C;">The Well</p>
                            <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 12px; color: #999;">1 bed &middot; Palm Springs</p>
                        </a>
                    </td>
                </tr>
            </table>
        </td>
    </tr>

    <!-- Divider -->
    <tr><td style="padding: 32px 36px 0;"><hr style="border: none; border-top: 1px solid #EDE8E0; margin: 0;" /></td></tr>

    <!-- Blog links -->
    <tr>
        <td style="padding: 28px 36px 0;">
            <p style="margin: 0 0 18px; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: #B67550;">Before you book, start here</p>

            <!-- Blog link 1 -->
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 14px;">
                <tr>
                    <td style="border-radius: 3px; overflow: hidden; border: 1px solid #EDE8E0;">
                        <a href="https://indigopalm.co/blog/indio-local-gems/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome&utm_content=blog-indio-gems" style="text-decoration: none; display: block;">
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                                <tr>
                                    <td width="100" style="vertical-align: top; padding: 0; line-height: 0;">
                                        <img src="https://indigopalm.co/blog/images/indio-sign-miles-ave.webp" alt="Indio local gems" width="100" style="display: block; width: 100px; height: 90px; object-fit: cover;" />
                                    </td>
                                    <td style="padding: 14px 16px; vertical-align: top;">
                                        <p style="margin: 0 0 4px; font-family: Georgia, serif; font-size: 15px; color: #2C2C2C; line-height: 1.3;">10 Indio Spots Most Visitors Never Find</p>
                                        <p style="margin: 0 0 8px; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 12px; color: #999; line-height: 1.5;">The taco stand by the date farm. The swim spot without the line.</p>
                                        <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 11px; font-weight: 700; color: #B67550; letter-spacing: 0.06em;">READ &rarr;</p>
                                    </td>
                                </tr>
                            </table>
                        </a>
                    </td>
                </tr>
            </table>

            <!-- Blog link 2 -->
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 14px;">
                <tr>
                    <td style="border-radius: 3px; overflow: hidden; border: 1px solid #EDE8E0;">
                        <a href="https://indigopalm.co/blog/palm-springs-vs-indio/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome&utm_content=blog-ps-vs-indio" style="text-decoration: none; display: block;">
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                                <tr>
                                    <td width="100" style="vertical-align: top; padding: 0; line-height: 0;">
                                        <img src="https://indigopalm.co/blog/images/ps-boulevard-palms-mountains.webp" alt="Palm Springs vs Indio" width="100" style="display: block; width: 100px; height: 90px; object-fit: cover;" />
                                    </td>
                                    <td style="padding: 14px 16px; vertical-align: top;">
                                        <p style="margin: 0 0 4px; font-family: Georgia, serif; font-size: 15px; color: #2C2C2C; line-height: 1.3;">Palm Springs vs Indio: Which Base Is Right for You?</p>
                                        <p style="margin: 0 0 8px; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 12px; color: #999; line-height: 1.5;">25 miles apart, 30-40% price difference, very different vibes.</p>
                                        <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 11px; font-weight: 700; color: #B67550; letter-spacing: 0.06em;">READ &rarr;</p>
                                    </td>
                                </tr>
                            </table>
                        </a>
                    </td>
                </tr>
            </table>

            <!-- Blog link 3 -->
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                    <td style="border-radius: 3px; overflow: hidden; border: 1px solid #EDE8E0;">
                        <a href="https://indigopalm.co/blog/beyond-coachella-desert-escape/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome&utm_content=blog-beyond-coachella" style="text-decoration: none; display: block;">
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                                <tr>
                                    <td width="100" style="vertical-align: top; padding: 0; line-height: 0;">
                                        <img src="https://indigopalm.co/blog/images/cozy-cactus-pool.webp" alt="Coachella Valley beyond festival season" width="100" style="display: block; width: 100px; height: 90px; object-fit: cover;" />
                                    </td>
                                    <td style="padding: 14px 16px; vertical-align: top;">
                                        <p style="margin: 0 0 4px; font-family: Georgia, serif; font-size: 15px; color: #2C2C2C; line-height: 1.3;">The Coachella Valley Outside Festival Season</p>
                                        <p style="margin: 0 0 8px; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 12px; color: #999; line-height: 1.5;">Hot springs, date shakes, Joshua Tree day trips.</p>
                                        <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 11px; font-weight: 700; color: #B67550; letter-spacing: 0.06em;">READ &rarr;</p>
                                    </td>
                                </tr>
                            </table>
                        </a>
                    </td>
                </tr>
            </table>
        </td>
    </tr>


    <!-- CTA -->
    <tr>
        <td style="padding: 24px 36px 0; text-align: center;">
            <a href="https://indigopalm.co/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome&utm_content=cta-see-homes" style="display: inline-block; padding: 14px 40px; background-color: #B67550; color: #ffffff; text-decoration: none; border-radius: 3px; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 14px; font-weight: 600; letter-spacing: 0.06em;">See the homes</a>
        </td>
    </tr>

    <!-- Sign off -->
    <tr>
        <td style="padding: 32px 36px 36px;">
            <img src="https://indigopalm.co/images/eann-portrait.webp" alt="Eann Tuan, host and founder of Indigo Palm Collective" width="72" height="72" style="width: 72px; height: 72px; border-radius: 50%; object-fit: cover; object-position: center 12%; display: block; margin-bottom: 14px;">
            <p style="margin: 0 0 4px; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 15px; line-height: 1.7; color: #555;">See you in the desert.</p>
            <p style="margin: 0; font-family: Georgia, 'Times New Roman', serif; font-size: 18px; color: #2C2C2C;">Eann</p>
        </td>
    </tr>

    <!-- Footer -->
    <tr>
        <td style="padding: 18px 36px; background-color: #F5F3EE; border-top: 2px solid #B67550;">
            <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; font-size: 11px; color: #aaa; line-height: 1.7; text-align: center;">
                Indigo Palm Collective &nbsp;&middot;&nbsp; Coachella Valley, CA<br>
                <a href="https://indigopalm.co" style="color: #B67550; text-decoration: none;">indigopalm.co</a> &nbsp;&middot;&nbsp; <a href="https://instagram.com/indigopalmco" style="color: #B67550; text-decoration: none;">@indigopalmco</a>
            </p>
        </td>
    </tr>

</table>
</td></tr>
</table>
</body>
</html>`;

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': 'https://indigopalm.co',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
    }

    const path = new URL(request.url).pathname;

    if (request.method === 'GET') {
      if (path !== '/confirm') return Response.redirect('https://indigopalm.co/', 301);
      // GET only shows a button; a mail scanner pre-fetching the link cannot confirm anyone.
      const t = new URL(request.url).searchParams.get('t') || '';
      return page('One more tap', 'Confirm your email to join the Indigo Palm newsletter.',
        `<form method="POST" action="/confirm"><input type="hidden" name="t" value="${t.replace(/[^\w.-]/g, '')}"><button>Yes, sign me up</button></form>`);
    }

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }

    if (path === '/confirm') {
      const t = (await request.formData()).get('t');
      const p = await readToken(t, env);
      if (!p) return page('Link expired', 'This link is invalid or older than 48 hours. Sign up again at indigopalm.co and we will send a fresh one.');
      ctx.waitUntil(saveToGoogleSheets({ email: p.e, form: p.f, page: p.pg, landingPage: p.l, source: p.s, medium: p.m, campaign: p.c, country: p.co }, env).catch(err => console.error('Sheets save failed:', err)));
      await sendWelcomeEmail(p.e, env);
      const src = [`Form: ${p.f} (${p.pg})`, `First touch: ${p.s} / ${p.m || '-'} / ${p.c || '-'}`, `Landing page: ${p.l || '?'}`, `Country: ${p.co || '?'}`, 'Confirmed by clicking the email link'].join('\n');
      ctx.waitUntil(sendOwnerNotification(p.e, src, env).catch(err => console.error('Owner notification failed:', err)));
      return page("You're in", "Welcome email is on its way. See you in the desert.");
    }

    try {
      const body = await request.json();
      const { email } = body;
      const origin = request.headers.get('Origin') || '';
      const fromSite = /^https:\/\/(www\.)?indigopalm\.co$/.test(origin);
      // Bots get a fake success so they don't retry; nothing is sent or saved.
      if (!fromSite || body.hp || !(body.elapsed >= 2000)) {
        console.warn('Signup rejected', JSON.stringify({ fromSite, hp: !!body.hp, elapsed: body.elapsed, form: body.form }));
        return new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': 'https://indigopalm.co' },
        });
      }

      if (typeof email !== 'string' || email.length > 254 || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email)) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Invalid email address'
        }), {
          status: 400,
          headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': 'https://indigopalm.co' },
        });
      }

      const a = body.attribution || {};
      const token = await makeToken({ e: email, ts: Date.now(), f: body.form, pg: body.page, l: a.landingPage, s: a.utmSource || a.referrer || 'direct', m: a.utmMedium, c: a.utmCampaign, co: request.cf?.country }, env);
      await sendConfirmEmail(email, `https://newsletter.indigopalm.co/confirm?t=${token}`, env);

      return new Response(JSON.stringify({
        success: true,
        message: 'Check your inbox to confirm.'
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': 'https://indigopalm.co' },
      });

    } catch (error) {
      console.error('Newsletter signup error:', error.message, error.stack);
      return new Response(JSON.stringify({
        success: false,
        error: 'Signup failed. Please try again.',
        debug: error.message,
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': 'https://indigopalm.co' },
      });
    }
  },
};

async function sendWelcomeEmail(email, env) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Indigo Palm Collective <hello@indigopalm.co>',
      to: [email],
      subject: "You're in. Here's where to start.",
      html: EMAIL_TEMPLATE,
    }),
  });
  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Resend welcome failed: ${err}`);
  }
}

async function sendOwnerNotification(email, source, env) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Indigo Palm Collective <hello@indigopalm.co>',
      to: ['indigopalmco@gmail.com'],
      subject: `New newsletter subscriber: ${email}`,
      text: `New newsletter subscriber: ${email}\n${source}\nTime: ${new Date().toISOString()}`,
    }),
  });
  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Resend owner notification failed: ${err}`);
  }
}

async function saveToGoogleSheets(row, env) {
  const response = await fetch(env.SHEETS_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(row),
  });
  if (!response.ok) throw new Error('Failed to save to Google Sheets');
  return response.json();
}

const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function sign(data, env) {
  const key = await crypto.subtle.importKey('raw', enc.encode(env.CONFIRM_SECRET || env.RESEND_API_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}
async function makeToken(p, env) {
  const body = b64u(enc.encode(JSON.stringify(p)));
  return `${body}.${await sign(body, env)}`;
}
async function readToken(t, env) {
  try {
    const [body, sig] = String(t || '').split('.');
    if (!body || sig !== await sign(body, env)) return null;
    const p = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(body.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))));
    return Date.now() - p.ts < 48 * 3600e3 ? p : null;
  } catch { return null; }
}

function page(title, msg, extra = '') {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head><body style="margin:0;font-family:Georgia,serif;background:#faf7f2;color:#3a3a3a;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:24px"><main><h1 style="font-weight:400">${title}</h1><p style="max-width:420px;line-height:1.6">${msg}</p>${extra}<p><a href="https://indigopalm.co/" style="color:#B67550">indigopalm.co</a></p></main></body></html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

async function sendConfirmEmail(email, link, env) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Indigo Palm Collective <hello@indigopalm.co>',
      to: [email],
      subject: 'Confirm your email for Indigo Palm',
      html: `<div style="font-family:Georgia,serif;max-width:480px;margin:0 auto;padding:32px 24px;color:#3a3a3a;line-height:1.6"><p>Hi, it's Eann from Indigo Palm Collective. Tap below to confirm you want our newsletter, a few emails a year about our desert homes, local spots and open dates.</p><p style="margin:28px 0"><a href="${link}" style="background:#B67550;color:#fff;text-decoration:none;padding:14px 28px;border-radius:999px;display:inline-block">Confirm my email</a></p><p style="font-size:13px;color:#777">The link works for 48 hours. If you didn't sign up, ignore this and nothing will be sent to you.</p></div>`,
    }),
  });
  if (!response.ok) throw new Error(`Resend confirm failed: ${await response.text()}`);
}
