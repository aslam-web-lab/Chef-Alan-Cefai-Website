# Website edit korar guide

## 1. Prothom bar chalano
1. [nodejs.org](https://nodejs.org) theke **Node.js 24 LTS** install korun.
2. `chef-alan-website` folder ta Antigravity-te open korun.
3. Agent-ke bolun: `Install the packages and start the website.`
   Nije korte chaile terminal-e `npm install`, tarpor `npm run dev`. Browser-e `http://localhost:4321` khulun.

`AGENTS.md` file delete korben na. Antigravity oi file pore bujhe kon jinish kothay ache.

## 2. Antigravity-te copy-paste korar prompt

**Phone ba email**
> Change the phone and WhatsApp number to [number]. Check every page.

**Photo bodlano**
> I put a new photo in src/assets/photos named [name].jpg. Use it for [place on the site] and write a short alt text.

**Notun dish**
> Add a new dish: [name], category [category], ingredients [list], photo [name].jpg. Do not add facts that I did not give you.

**Service hide kora**
> Hide the service "[name]" from the whole website.

**Notun review**
> Add this review word for word: "[text]" by [name], [month year], link [URL].

**Rong bodlano**
> Change the main green to [colour] in light and dark mode. Keep the text easy to read.

**Home page-er order**
> On the home page, move [section] above [section]. Change nothing else.

**Notun article**
> Write a journal article answering "[question]". Follow AGENTS.md. Use only true facts and link your sources. Set draft: true so I can read it first.

**Ireland move hoye gele**
> Chef Alan now lives in [town], West Cork. Update the availability, the base town and every "January 2027" sentence.

Kono change pochondo na hole likhun: `Undo your last change.`

## 3. GitHub-e upload (ekbar-i korte hobe)
Antigravity-te ei folder khule ei prompt ta din:

> Read AGENTS.md. Put this project on GitHub for the first time: run git init with branch main, use my own Git name and GitHub email (ask me if they are not set), check that .env, node_modules, dist and CLIENT-TODO.md are not included, commit, add the remote https://github.com/aslam-web-lab/Chef-Alan-Cefai-Website.git and push to main. If GitHub asks me to sign in, wait for me.

Nije korte chaile folder-er terminal-e:

```
git init -b main
git add .
git commit -m "Chef Alan website"
git remote add origin https://github.com/aslam-web-lab/Chef-Alan-Cefai-Website.git
git push -u origin main
```

GitHub-er website-e drag kore upload korben na. Okhane ekbare 100 ta file jay, ei project-e tar beshi ache.

## 4. Vercel-e live kora (ekbar-i korte hobe)
1. [vercel.com/new](https://vercel.com/new) khulun, GitHub diye login korun, `Chef-Alan-Cefai-Website` **Import** korun.
2. Kono setting bodlate hobe na. **Deploy** chapun.
3. Nijer domain kinle Vercel-er **Settings > Domains**-e add korun. Tarpor **Settings > Environment Variables**-e `SITE_URL` = `https://apnar-domain.com` din, ar **Redeploy** korun.
4. **Form email-e pete chaile:** [web3forms.com](https://web3forms.com)-e chef-er email diye free key nin, Vercel-e `PUBLIC_WEB3FORMS_KEY` naame add kore Redeploy korun. Key na dile form WhatsApp ba email app khule message ready kore dey.
5. Google Tag Manager lagle `PUBLIC_GTM_ID` add korun. Tokhon cookie banner nije theke ashbe.
6. Live howar por Google Search Console-e `sitemap-index.xml` submit korun.

Er por theke Antigravity-ke shudhu change ta bolun. Se edit korbe, build check korbe, GitHub-e push korbe, ar Vercel nije theke website update kore debe. Live korte na chaile prompt-er sheshe likhun: `Do not publish.`

Live change ferot nite chaile bolun: `Undo the last published change with git revert and push.`

## 5. Client-er kach theke ja lagbe
`CLIENT-TODO.md` dekhun. Ei file shudhu apnar computer-e thake, GitHub-e jay na.
