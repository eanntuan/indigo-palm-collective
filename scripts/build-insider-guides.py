import sys, os
out = sys.argv[1]; base = sys.argv[2] if len(sys.argv) > 2 else ''
os.makedirs(out, exist_ok=True)
img = lambda f: (base.rstrip('/') + '/' + f) if base else f
TERRA, INK, GREY = '#B67550', '#2C2C2C', '#555555'
SERIF = "Georgia, 'Times New Roman', serif"
SANS = "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif"
S = 'https://indigopalm.co'
def utm(c): return f'?utm_source=newsletter&utm_medium=email&utm_campaign={c}'
def a(h, t): return f'<a href="{h}" style="color: {TERRA}; text-decoration: underline;">{t}</a>'
def p(t, mb=16): return f'<p class="body-text" style="margin: 0 0 {mb}px; font-family: {SANS}; font-size: 15px; line-height: 1.7; color: {GREY}; text-align: center;">{t}</p>'

HOMES = {
 'terra-luz': dict(name='Terra Luz', page='terra-luz', slug='spring-insider-terra-luz', alt='Saltwater pool with a blue and white striped umbrella and two white lounge chairs at dusk',
   subject='Three spring day trips from Terra Luz', pre='Dates, Joshua Tree and a few Indio favorites.',
   head=('Spring in the valley,', 'from Terra Luz'),
   intro="Spring is my favorite stretch in the valley. The mornings are cool, the days are long, and a weekend goes a long way. Thank you again for staying at Terra Luz. Here are three of my favorite ways to spend a day when you come back.",
   picks=[('Joshua Tree Day Trip from Indio', 'Entry, tips and a full itinerary for a day in the park.', 'joshua-tree-day-trip-from-indio'),
          ('Date Farms Near Indio', "Shield's, Hadley's and more.", 'date-farms-indio-coachella-valley'),
          ('10 Indio Hidden Gems', 'Food, drinks and local spots most visitors miss.', 'indio-local-gems')]),
 'cozy-cactus': dict(name='The Cozy Cactus', page='cozy-cactus', slug='spring-insider-cozy-cactus', alt='Backyard putting green with colorful walls and a covered patio',
   subject='Three easy family days near The Cozy Cactus', pre='Kid-friendly ideas, dates and ice cream.',
   head=('Spring in the valley,', 'from The Cozy Cactus'),
   intro="Spring is when the valley feels easiest with a family. Thank you again for staying at The Cozy Cactus. Here are three guides for the next time you come back, with the putting green and the hot tub waiting.",
   picks=[('Coachella Valley with Kids', 'Rentals, activities and tips that work for a family.', 'coachella-valley-with-kids'),
          ('Date Farms Near Indio', "Shield's, Hadley's and more.", 'date-farms-indio-coachella-valley'),
          ('Best Ice Cream in the Valley', 'Where to go when everyone needs a cold treat.', 'best-ice-cream-coachella-valley')]),
 'sundune': dict(name='The Sundune', page='the-sundune', slug='spring-insider-sundune', alt='Bedroom at The Sundune with a surfboard on the wall and a patterned rug',
   subject='Spring in Palm Springs, from The Sundune', pre='Modernism Week, Indian Canyons and the Tram.',
   head=('Spring in Palm Springs,', 'from The Sundune'),
   intro="Palm Springs is at its best from February through April. Thank you again for staying at The Sundune. Here are three guides for planning your next trip, including Modernism Week, which fills the city each February.",
   picks=[('Where to Stay for Modernism Week 2027', 'Eleven days each February, with 450+ events.', 'modernism-week-palm-springs'),
          ('Indian Canyons', 'Trails, fees and timing.', 'indian-canyons-palm-springs'),
          ('The Palm Springs Aerial Tram', 'Is it worth it? What to know before you go.', 'palm-springs-aerial-tram')]),
}

def build(k, h):
    u = utm(h['slug'])
    cards = ''.join(
        f'<tr><td style="padding: 0 0 18px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>'
        f'<td width="42%" valign="middle" style="width: 42%; padding-right: 14px;"><a href="{S}/blog/{s}/{u}" style="text-decoration: none;"><img src="{img("guide-pick-" + s + ".jpg")}" alt="{t}" width="200" '
        f'style="display: block; width: 100%; height: auto; border-radius: 12px;"></a></td>'
        f'<td valign="middle" style="text-align: left;"><p style="margin: 0 0 4px; font-family: {SERIF}; font-size: 18px; line-height: 1.3; color: {INK};">{a(f"{S}/blog/{s}/{u}", t)}</p>'
        f'<p style="margin: 0; font-family: {SANS}; font-size: 13px; line-height: 1.55; color: {GREY};">{d}</p></td></tr></table></td></tr>'
        for t, d, s in h['picks'])
    cta = (f'<a href="{S}/{h["page"]}/{u}" style="display: inline-block; padding: 14px 40px; background-color: {TERRA}; color: #ffffff; text-decoration: none; border-radius: 999px; '
           f'font-family: {SANS}; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;">See {h["name"]} dates &rarr;</a>')
    html = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{h["subject"]}</title>
<style>@media only screen and (max-width: 600px) {{ .pad {{ padding-left: 20px !important; padding-right: 20px !important; }} .big {{ font-size: 27px !important; }} }}</style>
</head>
<body style="margin: 0; padding: 0; font-family: {SERIF}; background-color: #ffffff;">
<p style="margin: 10px 0; text-align: center; font-family: {SANS}; font-size: 11px; color: #aaa;"><webversion style="color: #999999; text-decoration: underline;">View in browser</webversion></p>
<table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #ffffff;"><tr><td style="padding: 24px 16px;">
<table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border: 1px solid #EBEBEB; border-radius: 28px; overflow: hidden;">
<tr><td class="pad" style="padding: 24px 36px; text-align: center;"><img src="{S}/images/logo-full.png" alt="Indigo Palm Collective" width="120" style="display: inline-block; width: 120px; height: auto;"></td></tr>
<tr><td class="pad" style="padding: 8px 36px 18px; text-align: center;"><p style="margin: 0 0 12px; font-family: {SANS}; font-size: 11px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: {TERRA};">An insider guide</p>
<h1 class="big" style="margin: 0; font-family: {SERIF}; font-size: 30px; font-weight: 400; line-height: 1.2; color: {INK};"><singleline label="Headline line 1">{h["head"][0]}</singleline><br><singleline label="Headline line 2">{h["head"][1]}</singleline></h1></td></tr>
<tr><td class="pad" style="padding: 0 36px;"><img src="{img("guide-" + k + ".jpg")}" alt="{h["alt"]}" width="508" style="display: block; width: 100%; max-width: 508px; height: auto; border-radius: 20px;"></td></tr>
<tr><td class="pad" style="padding: 28px 36px 0;"><multiline label="Intro">{p("Hi [firstname,fallback=],", 10)}{p(h["intro"], 0)}</multiline></td></tr>
<tr><td class="pad" style="padding: 26px 36px 0;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">{cards}</table></td></tr>
<tr><td align="center" class="pad" style="padding: 28px 36px 0;"><multiline label="Closing">{p("Whenever you are ready to come back, the calendar is open.", 18)}</multiline>{cta}</td></tr>
<tr><td class="pad" style="padding: 32px 36px 36px; text-align: center;"><img src="{S}/images/eann-portrait.webp" alt="Eann, host at Indigo Palm Collective" width="72" height="72" style="width: 72px; height: 72px; border-radius: 50%; object-fit: cover; object-position: center 12%; display: block; margin: 0 auto 14px;">
<p style="margin: 0 0 4px; font-family: {SANS}; font-size: 15px; line-height: 1.7; color: {GREY};">See you in the desert.</p><p style="margin: 0; font-family: {SERIF}; font-size: 18px; color: {INK};">Eann</p></td></tr>
<tr><td class="pad" style="padding: 18px 36px; border-top: 1px solid #EBEBEB;"><p style="margin: 0; font-family: {SANS}; font-size: 11px; color: #aaa; line-height: 1.7; text-align: center;">Indigo Palm Collective &nbsp;&middot;&nbsp; Coachella Valley, CA<br><a href="{S}" style="color: {TERRA}; text-decoration: none;">indigopalm.co</a><br><br>
<span style="font-size: 10px; color: #aaa;"><preferences>Update preferences</preferences></span> &nbsp;&middot;&nbsp; <span style="font-size: 10px; color: #aaa;"><unsubscribe>Unsubscribe</unsubscribe></span></p></td></tr>
</table></td></tr></table></body></html>'''
    open(f'{out}/insider-guide-{k}.html', 'w').write(html)

for k, h in HOMES.items(): build(k, h)
print('built')
