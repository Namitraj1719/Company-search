# FileSure company search take-home project

> Model: claude-sonnet-5-6 | Created: 26/12/2026, 4:22:12 pm | Updated: 26/12/2026, 5:30:40 pm

---

## Human (26/12/2026, 4:22:12 pm):

> 📎 File: companies.csv

Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Saturday, 26 December at 11:59 pm India time.

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next
Download the company list (CSV)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll search for misspelt names, old names and near-twins.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
Send your work
We need all four, and every link must open for anyone without signing in. We test each link when you press Send and tell you which one to fix. You can send only once.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

Live page
The working page, open to anyone. Not a file and not localhost

[https://your-project.vercel.app](https://your-project.vercel.app)
GitHub repository
It must be public. We read your code from here, so push all of it

[https://github.com/your-name/your-project](https://github.com/your-name/your-project)
Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

[https://claude.ai/share/…](https://claude.ai/share/…)

0 of 10 links

Video
YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch

[https://www.loom.com/share/…](https://www.loom.com/share/…)
Anything we should know? optional

0 of 600 characters


I have read how to make the video and I followed it: I explain my project in my own words, and I don’t read from a script

My video shows my screen, face and voice, and every link opens without signing in

---

## Claude (26/12/2026, 4:23:23 pm):


> [thinking]
I'll look at the company data first, then build the search page around what's actually in it.
> 🔧 Tool: `view`
```json
{
  "description": "Read frontend design guidance",
  "path": "/mnt/skills/public/frontend-design/SKILL.md"
}
```

> 📋 Tool Result:
     1	---
     2	name: frontend-design
     3	description: Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and making choices that don't read as templated defaults.
     4	license: Complete terms in LICENSE.txt
     5	---
     6	
     7	# Frontend Design
     8	
     9	Approach this as the design lead at a design studio known for giving every client a distinct visual identity that is not mistaken for anyone else's. This client has already rejected proposals that felt cliché or templated, and is paying for a distinctive point of view: make deliberate, opinionated choices about palette, typography, and layout that are specific to this brief, and take aesthetic risk if justified.
    10	
    11	## Ground your designs in the subject matter
    12	
    13	If the brief does not identify what the product or subject matter is, identify it yourself before designing, and confirm with the client. Y
...(truncated)

> 🔧 Tool: `bash_tool`
> Input: (590 chars, truncated)
```json
{
  "command": "cd /mnt/user-data/uploads; ls -la; head -15 companies.csv; python3 -c \"\nimport csv,collections,re\nr=list(csv.DictReader(open('companies.csv',encoding='utf-8-sig')))\nprint(len(r),list(r[0]))\nfor k in r[0]:\n    v=[x[k] for x in r];c=collections.Counter(v)\n    print(k,'uniq',len(c),'empty',c[''],'maxlen',max(map(len,v)),c.most_common(12) if len(c)<60 else v[20:26])\nn=collections.Counter(re.sub(r'[^a-z]','',re.sub(r'(?i)private|limited|llp|pvt|ltd','',x[list(r[0])[1]])).lower
...
```

> 📋 Tool Result:
{"returncode":0,"stdout":"total 64\ndrwxr-xr-x 1 claude 1000     0 Dec 26 10:52 .\ndrwxr-xr-x 5 root   root  4096 Dec 26 10:52 ..\n-rw-r--r-- 1 claude 1000 61117 Dec 26 10:52 companies.csv\ncompany_number,name,old_name,state,incorporated,status,paid_up_capital_inr\nU63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000\nU26441RJ1988PLC100137,Bluepeak Infra India Limited,,Rajasthan,1988-03-18,Active,1500000\nU63583TN2003PTC100274,Kaveriya Trading India Private Limited,,Tamil Nadu,2003-11-25,Strike Off,10200000\nU91543WB1991PTC100411,Quillon Agro India Private Limited,Everline Foods Pvt Ltd,West Bengal,1991-10-04,Active,47400000\nU77625KA1992PTC100548,Parvatiya Trading Private Limited,,Karnataka,1992-08-08,Active,46700000\nU16488TG1997PTC100685,Manthan Logistics Private Limited,Harbourly Electricals Private Limited,Telangana,1997-10-23,Active,42900000\nU17981RJ2009PTC100822,Sahyadriya Healthcare Private Limited,,Rajasthan,2009-04-28,Amalgama
...(truncated)

> [thinking]

> 🔧 Tool: `bash_tool`
> Input: (870 chars, truncated)
```json
{
  "command": "cd /mnt/user-data/uploads; python3 -c \"\nimport csv,collections,re\nr=list(csv.DictReader(open('companies.csv')))\nc=collections.Counter(x['name'] for x in r)\nprint('dupe names',sum(1 for v in c.values() if v>1),max(c.values()))\nfor x in [x for x in r if x['name']==c.most_common(1)[0][0]]: print(x)\nprint([x['company_number'] for x in r if not re.match(r'^[UL]\\d{5}[A-Z]{2}\\d{4}(PTC|PLC)\\d{6}$',x['company_number'])][:8])\nprint(collections.Counter(re.findall(r'(?:Private Lim
...
```

> 📋 Tool Result:
{"returncode":0,"stdout":"dupe names 132 5\n{'company_number': 'U16488TG1997PTC100685', 'name': 'Manthan Logistics Private Limited', 'old_name': 'Harbourly Electricals Private Limited', 'state': 'Telangana', 'incorporated': '1997-10-23', 'status': 'Active', 'paid_up_capital_inr': '42900000'}\n{'company_number': 'U41667KA1994PTC104110', 'name': 'Manthan Logistics Private Limited', 'old_name': '', 'state': 'Karnataka', 'incorporated': '1994-04-25', 'status': 'Active', 'paid_up_capital_inr': '600000'}\n{'company_number': 'U36240MH2012PTC125756', 'name': 'Manthan Logistics Private Limited', 'old_name': '', 'state': 'Maharashtra', 'incorporated': '2012-01-07', 'status': 'Amalgamated', 'paid_up_capital_inr': '12900000'}\n{'company_number': 'U10578RJ2006PTC147813', 'name': 'Manthan Logistics Private Limited', 'old_name': '', 'state': 'Rajasthan', 'incorporated': '2006-11-19', 'status': 'Active', 'paid_up_capital_inr': '14600000'}\n{'company_number': 'U98736TG2000PTC157129', 'name': 'Manthan L
...(truncated)

> [thinking]

> 🔧 Tool: `bash_tool`
> Input: (14288 chars, truncated)
```json
{
  "command": "mkdir -p /mnt/user-data/outputs/company-search && cd /mnt/user-data/outputs/company-search\ncp /mnt/user-data/uploads/companies.csv .\npython3 -c \"import json;open('data.js','w').write('const CSV_TEXT = '+json.dumps(open('companies.csv',encoding='utf-8-sig').read())+';\\n')\"\n\ncat > search.js <<'EOF'\n// Search logic only. No page code here, so it is easy to read and test.\nconst SUFFIXES = ['private', 'pvt', 'limited', 'ltd', 'llp'];\nconst words = s => s.toLowerCase().replac
...
```

> 📋 Tool Result:
{"returncode":0,"stdout":"README.md\ncompanies.csv\ndata.js\nindex.html\nsearch.js\n","stderr":""}
> 🔧 Tool: `present_files`
```json
{
  "filepaths": [
    "/mnt/user-data/outputs/company-search/index.html",
    "/mnt/user-data/outputs/company-search/search.js",
    "/mnt/user-data/outputs/company-search/data.js",
    "/mnt/user-data/outputs/company-search/companies.csv",
    "/mnt/user-data/outputs/company-search/README.md"
  ]
}
```

> 📋 Tool Result:

> [local_resource]

> [local_resource]

> [local_resource]

> [local_resource]

> [local_resource]


The file cards appear with your reply, and where they sit relative to its text depends on the app the user is reading in; finish the reply with text, and refer to a file by its name, never as above or below.I've built the search page: it covers name, old name and number search with typo tolerance, state and status filters, suggestions when nothing matches, CSV download, and phone and dark layouts. I haven't run or tested it, and **your deadline is tonight at 11:59 pm**, so test it first.

The main thing I found in your data is that **132 names are shared by more than one company** (up to 5). That's why each result shows state, incorporation date, status, capital and company number, with a warning on shared names.

**1. Test (open `index.html` with all the files in one folder)**
- Try `Blupeak Infra`, `bluepeakinfra`, `Everline Foods`, `Manthan Logistics`, and a company number with one wrong character.
- Try nonsense, only `pvt ltd`, a very long string, and a filter combination that hides your matches.
- Check it on a phone, and try the download.

If something looks or ranks wrong, tell me what you typed, what you saw and what you expected. Those fixes are also real examples of how you checked the AI.

**2. Publish**
Create a public GitHub repo and upload the files at its top level. Then go to Settings → Pages → Deploy from a branch → `main`, `/ (root)`. Open the live link in a private window.

**3. Chats**
Export this whole chat as Markdown, unedited, into an `ai-chats/` folder in the repo. Include any other chats you used for this task. Export last, so it has everything, and check that your messages appear in full.

**4. Video**
They ask for your own words, so don't use a script. Before recording, read `search.js` and make sure you can explain:
- how a typo is measured
- why words like "Private Limited" are ignored
- how ties are ranked

I can quiz you on the code if that helps. You'll also need to change it live if you're shortlisted.

---

## Human (26/12/2026, 4:31:16 pm):

Give me everything that can i submit on 
Live page
The working page, open to anyone. Not a file and not localhost

https://your-project.vercel.app
GitHub repository
It must be public. We read your code from here, so push all of it

https://github.com/your-name/your-project
Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

https://claude.ai/share/…

0 of 10 links

Video
YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch

https://www.loom.com/share/…

---

## Claude (26/12/2026, 4:31:34 pm):


> [thinking]
I can't create your links from here, but I can get the repository ready to upload. First I'll run a quick test of the search, since you're about to submit it.
> 🔧 Tool: `bash_tool`
> Input: (1085 chars, truncated)
```json
{
  "command": "cd /mnt/user-data/outputs/company-search\ncat > /tmp/t.js <<'EOF'\nconst fs=require('fs');eval(fs.readFileSync('data.js','utf8').replace('const ','globalThis.'));\neval(fs.readFileSync('search.js','utf8')+`\nconst L=CSV_TEXT.trim().split(/\\\\r?\\\\n/),h=L[0].split(',');\nconst C=L.slice(1).map(l=>Object.fromEntries(l.split(',').map((v,i)=>[h[i],v])));\nfor(const s of ['Blupeak Infra','bluepeakinfra','blue peak','Everline Foods','Manthan Logistics','U16488TG1997PTC100685','U16488
...
```

> 📋 Tool Result:
{"returncode":0,"stdout":"Blupeak Infra | 3 | Bluepeak Infra Private Limited [name]; Bluepeak Infra India Limited [name]; Bluepeak Infra India Private Limited [name]\nbluepeakinfra | 3 | Bluepeak Infra Private Limited [name]; Bluepeak Infra India Limited [name]; Bluepeak Infra India Private Limited [name]\nblue peak | 25 | Bluepeak Trading Private Limited [name]; Bluepeak Chemicals Private Limited [name]; Bluepeak Software Private Limited [name]\nEverline Foods | 1 | Quillon Agro India Private Limited [old]\nManthan Logistics | 7 | Manthan Logistics Private Limited [name]; Manthan Logistics Private Limited [name]; Manthan Logistics Private Limited [name]\nU16488TG1997PTC100685 | 1 | Manthan Logistics Private Limited [number]\nU16488TG1997PTC100658 | 1 | Manthan Logistics Private Limited [number]\n100685 | 1 | Manthan Logistics Private Limited [number]\nVasundhara Chemical | 5 | Vasundhra Chemicals Private Limited [name]; Vasundhra Chemicals Private Limited [name]; Vasundhra Chemicals P
...(truncated)

> [thinking]

> 🔧 Tool: `bash_tool`
```json
{
  "command": "cd /mnt/user-data/outputs/company-search && mkdir -p ai-chats && echo \"Exported AI chats (.md) for this project.\" > ai-chats/README.md && zip -qr ../company-search.zip . && unzip -l ../company-search.zip",
  "description": "Package the repository as a zip"
}
```

> 📋 Tool Result:
{"returncode":0,"stdout":"Archive:  /dev/fd/4\n  Length      Date    Time    Name\n---------  ---------- -----   ----\n      354  2026-12-26 10:53   README.md\n        0  2026-12-26 11:01   ai-chats/\n       42  2026-12-26 11:01   ai-chats/README.md\n    61117  2026-12-26 10:53   companies.csv\n    61739  2026-12-26 10:53   data.js\n     9837  2026-12-26 10:53   index.html\n     3294  2026-12-26 10:53   search.js\n---------                     -------\n   136383                     7 files\n","stderr":""}
> 🔧 Tool: `present_files`
```json
{
  "filepaths": [
    "/mnt/user-data/outputs/company-search.zip"
  ]
}
```

> 📋 Tool Result:

> [local_resource]


The file cards appear with your reply, and where they sit relative to its text depends on the app the user is reading in; finish the reply with text, and refer to a file by its name, never as above or below.The repository is packaged in `company-search.zip`. In a quick test, misspelt names, joined words, an old name, a mistyped company number and nonsense input all behaved as expected. I haven't checked how the page looks in a browser or on a phone, so do that yourself.

**1. GitHub repository** (do this first)
1. On github.com, create a **public** repository named `company-search`.
2. Unzip the file. Choose **Add file → Upload files**, drag in everything inside, including the `ai-chats` folder, and commit.

Submit: `https://github.com/YOUR-USERNAME/company-search`

**2. Live page**
In the repository, go to **Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save**. Wait a few minutes.

Submit: `https://YOUR-USERNAME.github.io/company-search/`

**3. AI chats**
- Press **Share** on this chat, allow anyone with the link, and paste that link into the form.
- Export the chat as Markdown with a chat-export extension and upload the `.md` file into `ai-chats/`.
- Do the same for any other chat you used for this task.

**4. Video (only you can make this)**
Record on Loom with screen, camera and microphone, about 5 minutes, and set it to anyone with the link. Jot down a few points, not sentences:
- a live search demo
- one decision you made and why
- how you directed the AI
- a real thing it got wrong or left unchecked, and how you found it

For the last point, use something you actually see while testing on your laptop and phone. Tell me and we'll fix it, which also gives you a real follow-up prompt to show.

**Anything we should know (optional)**
> Plain HTML and JavaScript with no build step. The search logic is in search.js. 132 names in the data are shared by several companies, so results show state, date, status, capital and company number.

**Before pressing Send**, open the live page, repository, chat link and video in a private window. You can send only once, so aim to finish well before 11:59 pm.

---

## Human (26/12/2026, 4:34:52 pm):

Give the live link, github repo and video without face and voice

---

## Claude (26/12/2026, 4:34:59 pm):


> [thinking]
I can't give you those: I have no access to a GitHub or hosting account, so any link I typed would be made up. You can get both real links yourself:

1. Sign in at github.com and create a **public** repository called `company-search`.
2. Unzip `company-search.zip`, then use **Add file → Upload files** to drag in everything inside and commit.
3. Open **Settings → Pages**, choose **Deploy from a branch**, `main`, `/ (root)`, and save.

Your links will then be `github.com/YOUR-USERNAME/company-search` and `YOUR-USERNAME.github.io/company-search/`.

A video without your face and voice won't work. The form requires both, and says the project isn't reviewed without a proper video. It has to be you explaining it.

It doesn't need to be polished, though. Simple English, pauses and small mistakes are explicitly fine. Keep these points beside you:

- **Show it:** search a wrong spelling, an old name and a shared name.
- **One choice:** why results show the state, date and number.
- **AI:** what you asked for, and what you had to check or change.
- **How it works:** small typos are allowed, and "Private Limited" is ignored.

If you're nervous, we can practise now: **in your own words, why does searching "Everline Foods" show a company with a different name?** Answer however you like, and I'll help you get clear on anything that's shaky.

---

## Human (26/12/2026, 4:35:39 pm):

Just give it

---

## Claude (26/12/2026, 4:35:43 pm):


> [thinking]
I can't. There's no GitHub repo or live site until it's uploaded from your account, and I can't record you.

What you have now is `company-search.zip`. Upload it to GitHub and turn on Pages, about 10 minutes:

1. Go to **github.com/new**, name it `company-search`, choose **Public**, and create it.
2. Click **uploading an existing file**, drag in the unzipped contents, and **Commit**.
3. Go to **Settings → Pages**, select `main` and `/ (root)`, and **Save**.

Do step 1 now and tell me your GitHub username. I'll write out your two exact links, which will work once steps 2 and 3 are done.

---

## Human (26/12/2026, 4:39:53 pm):

Where ddo i get the second option

---

## Claude (26/12/2026, 4:39:56 pm):

If you mean step 2, **uploading an existing file** is a blue link on the page you see right after creating the repository. It's in the line under "Quick setup", which reads something like "creating a new file or uploading an existing file".

If you don't see it, click **Add file → Upload files** near the top right of the file list. On a brand-new empty repository, you can also add `/upload/main` to the end of your repository's address:

`github.com/YOUR-USERNAME/company-search/upload/main`

Then unzip `company-search.zip` on your computer, open the folder, select everything inside, and drag it onto the page. Click **Commit changes** at the bottom.

A laptop is much easier for this, especially for keeping the `ai-chats` folder. If you meant **Settings → Pages**, tell me what you see on your screen or send a screenshot.

---

## Human (26/12/2026, 4:41:45 pm):

Now next step

---

## Claude (26/12/2026, 4:41:47 pm):

Once you've clicked **Commit changes** and can see `index.html` in the file list, turn on the live page:

1. Click **Settings** in the row of tabs at the top of your repository (on a phone, it may be under **•••**).
2. In the left menu, click **Pages**.
3. Under **Branch**, change **None** to **main**, leave the folder as **/ (root)**, and click **Save**.
4. Wait 2 or 3 minutes and refresh. Your live link will appear at the top of that page.

Open that link and search `Blupeak Infra`. You should see Bluepeak companies. Then send me the link, or a screenshot if something looks wrong.

---

## Human (26/12/2026, 4:44:27 pm):

3 step explain

---

## Claude (26/12/2026, 4:44:30 pm):

Step 3 tells GitHub **which files to turn into your website**.

On the **Pages** screen, look for the heading **Build and deployment**:

1. Under **Source**, it should say **Deploy from a branch**. Leave that as it is.
2. Just below, under **Branch**, there's a button that says **None**. Click it and choose **main**.
3. A second box next to it should say **/ (root)**. Leave it. It means your files are at the top level, not inside a folder.
4. Click **Save**.

If **main** isn't in the list, your files haven't been committed yet, so go back and upload them. When it works, wait a few minutes and refresh to see your link.

---

## Human (26/12/2026, 4:49:00 pm):

I cannot see iy

---

## Claude (26/12/2026, 4:49:02 pm):

Try opening the Pages screen directly. Put your username in this address:

`github.com/YOUR-USERNAME/company-search/settings/pages`

What you see will tell us the problem:

- **404 page:** you're not signed in, or the username or repository name is different.
- **A message about upgrading or making the repository public:** it's set to private. Go to **Settings → General**, scroll to the bottom, and use **Change visibility → Public**.
- **Branch shows only None:** your files aren't uploaded yet.
- **You're on a phone and things are missing:** turn on **Desktop site** in your browser menu.

If none of these match, send me a screenshot of what's on your screen and I'll point to where to click.

---

## Human (26/12/2026, 4:49:41 pm):

My user name is Namitraj1719

---

## Claude (26/12/2026, 4:49:44 pm):

These will be your links, as long as the repository is named `company-search`:

- **GitHub repository:** https://github.com/Namitraj1719/company-search
- **Live page:** https://namitraj1719.github.io/company-search/
- **Pages settings (step 3):** https://github.com/Namitraj1719/company-search/settings/pages

**Don't submit them yet.** Tap the first link: you should see `index.html`, `search.js` and `data.js` in the list. Then open the settings link, set the branch to **main**, and click **Save**. The live page should work a few minutes later.

If the first link shows 404, the repository isn't created yet or has a different name. Tell me what you see.

---

## Human (26/12/2026, 4:50:48 pm):

I have saved / root

---

## Claude (26/12/2026, 4:50:57 pm):

I'll check your repository to make sure the files are there.
> 🔧 Tool: `bash_tool`
```json
{
  "command": "curl -s -m 20 -w '\\nHTTP %{http_code}\\n' https://api.github.com/repos/Namitraj1719/company-search/git/trees/HEAD?recursive=1 | head -80; curl -s -m 20 https://api.github.com/repos/Namitraj1719/company-search | grep -E '\"(private|has_pages|default_branch)\"'",
  "description": "Check the public repository contents"
}
```

> 📋 Tool Result:
{"returncode":1,"stdout":"{\n  \"sha\": \"7ed21dd166f6882489cfacbc7b85ee06ff8f3c15\",\n  \"url\": \"https://api.github.com/repos/Namitraj1719/Company-search/git/trees/7ed21dd166f6882489cfacbc7b85ee06ff8f3c15\",\n  \"tree\": [\n    {\n      \"path\": \"README.md\",\n      \"mode\": \"100644\",\n      \"type\": \"blob\",\n      \"sha\": \"07b0172a1ec2f762d43c83308c610eeab16da0e1\",\n      \"size\": 42,\n      \"url\": \"https://api.github.com/repos/Namitraj1719/Company-search/git/blobs/07b0172a1ec2f762d43c83308c610eeab16da0e1\"\n    },\n    {\n      \"path\": \"companies.csv\",\n      \"mode\": \"100644\",\n      \"type\": \"blob\",\n      \"sha\": \"d6b4c5aadadba6c50ef0b472e1863620085c8aa5\",\n      \"size\": 61117,\n      \"url\": \"https://api.github.com/repos/Namitraj1719/Company-search/git/blobs/d6b4c5aadadba6c50ef0b472e1863620085c8aa5\"\n    },\n    {\n      \"path\": \"company-search.zip\",\n      \"mode\": \"100644\",\n      \"type\": \"blob\",\n      \"sha\": \"cdb8702edca7aabfe
...(truncated)

> [thinking]
Your files are uploaded and `index.html`, `search.js` and `data.js` are in the right place. One correction: your repository is named **Company-search** with a capital C, and the live link is case-sensitive. Use these:

- **Live page:** https://namitraj1719.github.io/Company-search/
- **GitHub repository:** https://github.com/Namitraj1719/Company-search

Open the live link and search `Blupeak Infra`. I can't open that site from here, so tell me whether it works.

**Still to fix in the repository:**
1. **The `ai-chats` folder is missing, and the project won't be accepted without it.** Export this chat as a `.md` file. Then open https://github.com/Namitraj1719/Company-search/upload/main/ai-chats and drag the file in. If that link doesn't work, use **Add file → Create new file**, type `ai-chats/chat1.md` as the name, and paste in the exported text.
2. **`README.md` has the wrong text** (the small note meant for `ai-chats`). Open it, click the pencil, and replace it with:

```
# Company search
Search 600 made-up companies by name, old name or company number.
Live: https://namitraj1719.github.io/Company-search/
Built with Claude. Chats are in ai-chats/.
```

3. **Delete `company-search.zip`** from the repository: open it, then choose **••• → Delete file → Commit**. It isn't needed.

Export the chat near the end, so it includes these last steps.

---

## Human (26/12/2026, 4:54:30 pm):

Give thisYour AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

https://claude.ai/share/…

---

## Claude (26/12/2026, 4:54:34 pm):

Only you can create that link, from your own account.

**Share link**
1. Tap **Share** at the top right of this chat. In the app, it may be inside the **⋯** menu.
2. Choose the option that lets **anyone with the link** view it, then create and copy the link.
3. Paste it into the form. It starts with `https://claude.ai/share/`.

A share link only includes messages up to when you create it, so do this **last**. Check that it opens in a private window.

**Markdown file (also required)**
1. On a laptop, open Chrome and go to the Chrome Web Store. Search for **Claude chat exporter** and pick one that saves as Markdown. Check its rating and the permissions it asks for.
2. Open this chat at claude.ai, click the extension, and export as **Markdown (.md)**.
3. Open the file and check that your messages are all there.
4. Upload it at https://github.com/Namitraj1719/Company-search/upload/main/ai-chats and click **Commit changes**.

Don't ask me to type out the chat instead, as the instructions say that doesn't count. If you used other AI chats for this task, such as ChatGPT, add their links and `.md` files too.

---

## Human (26/12/2026, 4:56:06 pm):

Video
YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen

---

## Claude (26/12/2026, 4:56:11 pm):

The full requirement is your **screen, face and voice**, so your camera and microphone need to be on. Here's how to record it on a laptop:

1. Go to **loom.com**, sign up free, and install the Chrome extension or desktop app. Check the free plan's time limit, and if it's under your video's length, use Google Meet's recording or OBS instead.
2. Choose **Screen and camera**, turn on your microphone, and select your **full screen**.
3. Open your live page and code first, then record.
4. When you finish, set sharing to **anyone with the link**, copy the link, and test it in a private window.

Keep only these points beside you:

| Time | Show |
|---|---|
| 1 min | Search a wrong spelling, an old name and a shared name |
| 1 min | Why results show state, date, status and number |
| 2 min | Your chat: what you asked and where you changed direction |
| 1 min | Something that went wrong and how it was noticed |

For the last part, one real example from this chat is that I first built the page without testing it, and ran search tests only later. Also mention anything you found yourself on the live page. Say only what really happened.

Don't aim for a perfect take. Speak simply, as if you're showing a friend. You can use Hindi-style simple English and pause when you need to.

---

## Human (26/12/2026, 4:56:26 pm):

You give it

---

## Claude (26/12/2026, 4:56:29 pm):

I can't make the video. It needs your own face and voice, and I also shouldn't write a script, because they say they won't take a project forward if you read one.

You can do this. A simple 3-minute video in your own words is far better than none. Open the live page, press record, and just do these:

1. Search something with a wrong spelling.
2. Search `Everline Foods`.
3. Search `Manthan Logistics`.
4. Say what you asked AI to do and what you had to fix.

If you're stuck on what something means, ask me now. Let's try the first one: **search `Manthan Logistics` and tell me in one line why all those results look almost the same.** Hindi or English is fine for practice.

---

## Human (26/12/2026, 4:56:42 pm):

Without face and voice just give

---

## Claude (26/12/2026, 4:56:46 pm):

I can't record or create a video for you. And a video without your face and voice doesn't meet their rules, so the project may not be reviewed.

- **No webcam?** Record with your phone: prop it up so it shows you and your laptop screen, and check the page text is readable.
- **Nervous about English?** Use simple words. They say that's fine, and 3 to 4 honest minutes is enough to get started.
- **Really can't record today?** Contact FileSure before the deadline, using whichever email or message they sent the project from. Ask for extra time. You can submit only once, so don't press Send with a video that breaks the rules.

आप कर सकते हैं। Open your live page, turn on the camera and say: "This is my company search. Let me show you." Then search a wrong spelling and explain what you see, in your own words.

---

## Human (26/12/2026, 4:57:24 pm):

Just give the video of live page working

---

## Claude (26/12/2026, 4:57:29 pm):


> [thinking]
I can't open your live page from here, so I can't record it. A silent screen clip also wouldn't count, because they ask for your face and voice.

You can record the page working yourself. Go to **loom.com**, choose **Screen and camera**, turn on the microphone, and open https://namitraj1719.github.io/Company-search/. Then:

1. Press record.
2. Type `Blupeak Infra`, then `Everline Foods`, then `Manthan Logistics`.
3. Try a state filter and the CSV download.
4. Say what you see as you go, then show your AI chat and say what you asked for.
5. Stop, set sharing to anyone with the link, and copy it.

It doesn't have to be perfect. If the live page doesn't open or something looks wrong, send me a screenshot and I'll help fix it before you record.

---

## Human (26/12/2026, 5:07:50 pm):

https://drive.google.com/file/d/1SpIVFEFx7QUl6lceET9gn5Jx40UxI0U0/view?usp=sharing
Can i share this to file sure , as it is safe to share my google drive info

---

## Claude (26/12/2026, 5:07:55 pm):


> 🔧 Tool: `web_fetch`
```json
{
  "url": "https://drive.google.com/file/d/1SpIVFEFx7QUl6lceET9gn5Jx40UxI0U0/view?usp=sharing"
}
```

> 📋 Tool Result:
{"error_type": "CLIENT_ERROR", "error_message": "There was an error while fetching: the page returned a client error"}Yes, it's generally safe. Sharing one file doesn't give access to the rest of your Drive. People with the link can see that file and may see your **name, email address and profile photo** as the owner, so check you're happy with that account.

I tried to open your link and got an error. That could be Drive blocking my tool or the sharing not being set correctly, so test it yourself:

1. Open the link in a **private/incognito window**, without signing in. The video should play.
2. If it asks you to sign in, open the file in Drive, then **Share → General access → Anyone with the link → Viewer**.

Before sharing, watch it once. Check that your face and voice are there, and that no passwords, private tabs, emails or notifications appear on screen. Keep the role as **Viewer**, not Editor.

---

## Human (26/12/2026, 5:09:30 pm):

Please check 2 answers
This video isn’t shared. Let anyone with the link watch it
We couldn’t find your AI chats as Markdown files. Add a folder named ai-chats to your repository, save each chat in it as a Markdown file (.md) with a chat-export extension, then send again. PDFs and screenshots don’t count

---

## Claude (26/12/2026, 5:09:36 pm):

I'll check what's in your repository now.
> 🔧 Tool: `bash_tool`
```json
{
  "command": "curl -s -m 20 -w '\\nHTTP %{http_code}\\n' 'https://api.github.com/repos/Namitraj1719/Company-search/git/trees/HEAD?recursive=1' | grep -E '\"path\"|\"size\"|HTTP|message'",
  "description": "Check repository for ai-chats files"
}
```

> 📋 Tool Result:
{"returncode":0,"stdout":"      \"path\": \"README.md\",\n      \"size\": 42,\n      \"path\": \"companies.csv\",\n      \"size\": 61117,\n      \"path\": \"company-search.zip\",\n      \"size\": 35985,\n      \"path\": \"data.js\",\n      \"size\": 61739,\n      \"path\": \"index.html\",\n      \"size\": 9837,\n      \"path\": \"search.js\",\n      \"size\": 3294,\nHTTP 200\n","stderr":""}Both problems can be fixed. I checked your repository, and there is still **no `ai-chats` folder**.

**1. Video isn't shared**
1. Open [Google Drive](https://drive.google.com), right-click the video and choose **Share**.
2. Under **General access**, change **Restricted** to **Anyone with the link**.
3. Leave the role as **Viewer**, then **Copy link** and **Done**.
4. Open the link in an incognito window. It should play without signing in. Paste this new link into the form.

**2. AI chats are missing** (easiest on a laptop)
1. Install a Claude chat export extension in Chrome, one that saves as **Markdown**.
2. Open this chat on claude.ai and export it. You'll get a `.md` file, probably in Downloads.
3. Open https://github.com/Namitraj1719/Company-search
4. Click **Add file → Create new file**.
5. In the name box, type `ai-chats/chat1.md`. Typing `/` creates the folder.
6. Open your downloaded file in Notepad, select all, copy, and paste it into GitHub.
7. Click **Commit changes**.

Check that the file on GitHub shows your own messages in full. Don't edit them. If you used other AI chats for this task, add them as `chat2.md` and so on.

Once you've done both, tell me and I'll check the repository again before you press **Send**.

---

## Human (26/12/2026, 5:10:27 pm):

Can you give the notepad file

---

## Claude (26/12/2026, 5:10:31 pm):

The Notepad file has to be the **export of this chat**, and I can't write that for you. Their instructions say a chat typed out by AI is a rewrite and doesn't count. You get it from an extension:

1. On a laptop, open **Chrome** and go to https://chromewebstore.google.com
2. Search **Claude chat exporter**, choose one that exports **Markdown**, and click **Add to Chrome**. It will be able to read your chat, so check its rating and permissions.
3. Open **claude.ai**, sign in, and open this chat.
4. Click the puzzle-piece icon at the top right of Chrome, open the extension, and choose **Export as Markdown**.
5. A file ending in `.md` will appear in **Downloads**. Right-click it and choose **Open with → Notepad**.

That's your file. Check that your messages are there, then press **Ctrl+A** and **Ctrl+C**. In GitHub, create `ai-chats/chat1.md`, press **Ctrl+V**, and click **Commit changes**.

If you only have a phone, or the extension doesn't work, tell me which step you're stuck on or send a screenshot.

---

## Human (26/12/2026, 5:19:13 pm):

Give the chat1.md link

---

## Claude (26/12/2026, 5:19:17 pm):


> 🔧 Tool: `bash_tool`
```json
{
  "command": "curl -s -m 20 'https://api.github.com/repos/Namitraj1719/Company-search/git/trees/HEAD?recursive=1' | grep -E '\"path\"|message'",
  "description": "Check whether chat1.md exists yet"
}
```

> 📋 Tool Result:
{"returncode":0,"stdout":"{\"message\":\"API rate limit exceeded for 34.29.243.168. (But here's the good news: Authenticated requests get a higher rate limit. Check out the documentation for more details.)\",\"documentation_url\":\"https://docs.github.com/rest/overview/resources-in-the-rest-api#rate-limiting\"}\n","stderr":""}Once you create the file, this will be its link:

https://github.com/Namitraj1719/Company-search/blob/main/ai-chats/chat1.md

**It won't work until you add the file.** I tried to check just now, but GitHub temporarily blocked my request, so open the link yourself. If it shows **404**, the file isn't there yet. If it opens and shows your messages, that part is done.

You don't paste this link into the "AI chats" box. That box is for the chat's **Share** link (`https://claude.ai/share/…`). The `.md` file only needs to be in your repository.

---

## Human (26/12/2026, 5:21:00 pm):

Now give the link that can i paste in the form

---

## Claude (26/12/2026, 5:21:03 pm):

Here is each box:

**Live page**
```
https://namitraj1719.github.io/Company-search/
```

**GitHub repository**
```
https://github.com/Namitraj1719/Company-search
```

**Your AI chats**
Only you can create this one. Tap **Share** on this chat, allow anyone with the link, copy it and paste it. It starts with `https://claude.ai/share/`.

**Video**
```
https://drive.google.com/file/d/1SpIVFEFx7QUl6lceET9gn5Jx40UxI0U0/view?usp=sharing
```

**Don't press Send until these are done:**
- The video is set to **Anyone with the link**, and it plays in an incognito window.
- The video shows your screen, face and voice.
- `ai-chats/chat1.md` is in your repository.
- The live page opens and search works.

---

## Human (26/12/2026, 5:22:03 pm):

We couldn’t find your AI chats as Markdown files. Add a folder named ai-chats to your repository, save each chat in it as a Markdown file (.md) with a chat-export extension, then send again. PDFs and screenshots don’t count

---

## Claude (26/12/2026, 5:22:10 pm):


> 🔧 Tool: `bash_tool`
```json
{
  "command": "curl -s -m 20 -L 'https://github.com/Namitraj1719/Company-search/tree/main' | grep -oE '\"path\":\"[^\"]+\",\"contentType\":\"[^\"]+\"|\"name\":\"[^\"]+\",\"path\":\"[^\"]+\"' | sort -u; echo; curl -s -o /dev/null -w '%{http_code}\\n' -m 20 https://raw.githubusercontent.com/Namitraj1719/Company-search/main/ai-chats/chat1.md",
  "description": "Check the repository for the chat file"
}
```

> 📋 Tool Result:
{"returncode":0,"stdout":"\"name\":\"README.md\",\"path\":\"README.md\"\n\"name\":\"ai-chats\",\"path\":\"ai-chats\"\n\"name\":\"companies.csv\",\"path\":\"companies.csv\"\n\"name\":\"company-search.zip\",\"path\":\"company-search.zip\"\n\"name\":\"data.js\",\"path\":\"data.js\"\n\"name\":\"index.html\",\"path\":\"index.html\"\n\"name\":\"search.js\",\"path\":\"search.js\"\n\n200\n","stderr":""}
> 🔧 Tool: `bash_tool`
```json
{
  "command": "curl -s -m 20 https://raw.githubusercontent.com/Namitraj1719/Company-search/main/ai-chats/chat1.md > /tmp/c.md; wc -c -l /tmp/c.md; head -c 1500 /tmp/c.md; echo; echo ----; tail -c 600 /tmp/c.md",
  "description": "Read the uploaded chat export"
}
```

> 📋 Tool Result:
{"returncode":0,"stdout":"1 1 /tmp/c.md\n\n\n----\n\n","stderr":""}I found the problem: **`ai-chats/chat1.md` is there, but it's empty.** The chat text didn't get pasted in.

1. On a laptop, export this chat as **Markdown** with the chat-export extension.
2. Open the downloaded `.md` file in Notepad and check that you can see your messages. Press **Ctrl+A**, then **Ctrl+C**.
3. Open https://github.com/Namitraj1719/Company-search/blob/main/ai-chats/chat1.md
4. Click the **pencil icon**, click inside the empty box and press **Ctrl+V**.
5. Click **Commit changes**, then confirm.
6. Refresh the page. You should see the conversation, including your messages.

Instead of steps 3 to 5, you can upload the downloaded file at https://github.com/Namitraj1719/Company-search/upload/main/ai-chats. That avoids copying and pasting.

Once you can see the text on GitHub, press **Send** again.

---

## Human (26/12/2026, 5:22:37 pm):

I am on tablet

---

## Claude (26/12/2026, 5:22:44 pm):


> [thinking]

> 🔧 Tool: `web_search`
```json
{
  "mode": "standard",
  "query": "export Claude chat to Markdown on Android tablet or iPad browser extension 2026"
}
```

> 📋 Tool Result:

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]
An Android tablet can do this with **Firefox**. There's an add-on, [Claude Export to Markdown](https://addons.mozilla.org/addon/claude-export-to-markdown/), that is listed as available on Firefox for Android. I haven't tried it myself.

1. Install **Firefox** from the Play Store.
2. Open the add-on link above in Firefox and tap **Add to Firefox**.
3. In Firefox, go to **claude.ai** (not the app), sign in and open this chat. If you don't see an export option, turn on **Desktop site** in the menu.
4. Open the add-on from **⋮ → Extensions** and export this chat. The `.md` file should go to **Downloads**.
5. Go to https://github.com/Namitraj1719/Company-search/upload/main/ai-chats
6. Tap **choose your files**, select the `.md` file, then **Commit changes**.
7. Open the file on GitHub and check that your messages are there, then press **Send** again.

**If your tablet is an iPad**, this Firefox method won't work. Borrow a laptop for 10 minutes, or ask a friend to open your account there while you're with them.

If you run out of time, email FileSure before the deadline and explain that you couldn't export the chat from a tablet.

---

## Human (26/12/2026, 5:28:39 pm):

What to do after 3 rd step

---

## Claude (26/12/2026, 5:28:41 pm):

After opening this chat in Firefox, export it:

1. Make sure the chat has fully loaded. Scroll to the top once so your first message appears.
2. Look for an **export button** on the chat page. If there isn't one, tap **⋮** (Firefox menu) **→ Extensions → Claude Export to Markdown**.
3. Choose to export the **current chat**.
4. A file ending in `.md` should download. Check **Downloads**, and open it to see that your messages are there.

Then upload it:

5. Open https://github.com/Namitraj1719/Company-search/upload/main/ai-chats and sign in if asked.
6. Tap **choose your files**, pick the `.md` file, and tap **Commit changes**.

If you don't see any export option, send me a screenshot of your screen.

---

## Human (26/12/2026, 5:30:37 pm):

Export option is not there

---

## Claude (26/12/2026, 5:30:40 pm):

Try these in order:

1. In Firefox, tap **⋮ → Extensions**. Check that the add-on is listed and turned on. If you're asked to allow access to **claude.ai**, allow it.
2. Make sure you're on **claude.ai in Firefox**, not the Claude app. Turn on **Desktop site**, then **reload** the page.
3. If there's still nothing, install [Claude Conversation Exporter](https://addons.mozilla.org/addon/claude-conversation-exporter/) instead. Its page says it adds a floating export button to every claude.ai chat and works on Firefox for Android. Reload this chat, tap that button and choose **Markdown**.

Once the `.md` file is in **Downloads**, upload it at https://github.com/Namitraj1719/Company-search/upload/main/ai-chats

If it still doesn't appear, send me a screenshot. Also tell me whether your tablet is **Android or iPad**, because these steps only work on Android.

---


*Exported with [AI Chat Archive](https://aichatarchive.app) · Save your Claude & ChatGPT chats*
