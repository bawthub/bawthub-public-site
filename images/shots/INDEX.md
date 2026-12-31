# Screenshot guide

These 44 screenshots were captured on 2026-12-21 for the site. `full/` holds full-size images; `view/` holds desktop copies up to 1600 px and 800 px wide. The five iPhone screenshots use the supplied 721 × 1568 WebP files directly, including the status bar.

- `iphone-tools`: Edit cards showing changes to this site.

- `iphone-call`: a voice call, with the words being spoken shown in the chat, Send now, mute and hang up.
- `iphone-chat`: a browser tool running in chat with changes underneath.
- `iphone-changes`: fourteen changed files grouped by folder, with additions and deletions.
- `iphone-diff`: the saved diff for an added file.

`chat-timeline` and `scheduled-wake` were taken with an example bot. A few account details and status labels are hidden in them.

One line is covered in each of `regex-approvals`, `bot-profiles` and `turn-logs`. Private names are covered in `models-admin`, `moshi-voice-mixer`, `renders-at-many-widths` and `tags-define-roles`. The other files in `full/` are unedited.

## Top of the page

### Home, the main picture (`home-now`)

- **Where:** Home
- **Why and what:** The first thing on the page: the real Home screen, full width.
- **On screen:** Captured December 30, 2026, from the installation this site is built on: twelve bots, eight of them working, recent tasks, three of 20 things to look at, plan limits and API credit. The development labels are removed, the buttons at the top moved into that space, and the last characters of the API keys are covered. On phones the page shows `home-now-phone` and `home-now-phone-2` instead: the same screen on an iPhone minutes later, at the top and scrolled down, with the development labels removed.

### Home (`homepage`)

- **Where:** Home
- **Why and what:** Home: who is working, what just finished and how close you are to a plan’s limit.
- **On screen:** Fifteen bots across the top, one of them working. Below are the shortcuts chosen for this setup, then recent task activity. The right side shows how much of each subscription’s weekly limit is used and when it resets, and how much API credit is left. When a bot needs an answer from you, it shows up here and you can answer on the spot. Each section can be turned on or off; task activity is off to begin with.

## At your desk and on your phone

### Watch two chats side by side on desktop (`renders-at-many-widths`)

- **Where:** Chat
- **Why and what:** Keep up to four bots side by side on a wide screen, then pick up the same chats on a phone.
- **On screen:** Left window: one chat pinned beside another, both in the middle of a job. The narrow desktop browser window on the right shows the first chat again, where the menu turns into icons and tool cards stack their text. Both windows update live. Panes can be columns or rows, and a pinned chat stays beside the Tasks or Settings pages too. Phones stack chats instead of putting them side by side. You can add BawtHub to a phone’s home screen, and there is an Android app that takes voice calls like a normal phone call. There is no iPhone app.

## See what the agent is doing

### Check exactly what it ran (`bash-tools`)

- **Where:** Chat
- **Why and what:** You don’t have to take the bot’s word for it. Each card has the reason, the exact command, what came back and how long it took.
- **On screen:** Tool calls from one reply. The open Bash cards have the command on the left and its output on the right; the others are folded to a line. A card also shows when a command is queued, still running or failed. The token count is the size of the result the model had to read. Raw opens the untouched request and result. You choose how much of a card opens by default.

### See the page it just tested (`chat-shows-playwright-instant-review`)

- **Where:** Chat
- **Why and what:** Catch a bad layout without opening the page yourself. When a bot checks its work in the browser, its screenshots land in the chat.
- **On screen:** The bot takes a desktop screenshot, resizes to 390 × 844 and takes a phone one. These are still pictures, not live video; click one to enlarge it. The browser runs on the computer BawtHub is installed on and is part of the normal install. The bar at the bottom shows the bot is still working, with a Stop button.

### Find out why it answered that way (`turn-logs`)

- **Where:** Chat › Turn logs
- **Why and what:** When an answer looks wrong, open that turn and read what the model was given.
- **On screen:** Recent turns for one chat bot, which you can filter by tools used or errors. The selected turn sent 54 messages: the system prompt, summaries of earlier days and recent messages, each with its date and length. That message list is for chat bots. Turns from coding agents mostly show your prompt, the reply and the tool calls. You can also wipe a turn, which deletes its messages and anything remembered from it. One preview line is covered because it held personal details.

### Open the raw record (`turn-logs-show-everything`)

- **Where:** Chat › Turn logs › View raw
- **Why and what:** When the tidy view isn’t enough, search or copy everything saved about a turn.
- **On screen:** One turn as 289 KB of JSON: model, status, time taken, prompt, response, reasoning and every tool call with its arguments. Read it as a tree, as text or as 81 tool cards. The search opens the branch each match is in. It is read-only.

## One ongoing chat per bot

### Jump back to an earlier conversation (`chat-timeline`)

- **Where:** Chat › Timeline
- **Why and what:** Use the timeline to find an earlier exchange without scrolling through the whole chat.
- **On screen:** The dots on the left mark earlier activity. The highlighted entry shows the time and what the conversation was about. Choose an entry to jump to that point in the same chat, even after the agent has started a new session.

### Decide what a fresh session remembers (`bots-context-control`)

- **Where:** Bots › Context
- **Why and what:** Choose how much of the past a bot rereads, and see the token cost first.
- **On screen:** Context settings for one bot. History is on and summaries are off, so its next session starts with 24 recent messages: 4,422 tokens, 2% of the room it has. Tool results are not carried over. Each limit says whether it is a default, a global setting or set just for this bot. Preview /new shows the exact messages before you start over. On the left is working memory, a to-do list the bot keeps for itself so it can pick up where it was. It is off until you turn it on, and you can edit or delete what’s in it.

### Find something you half remember (`spotlight-search-everything`)

- **Where:** Search, from any page
- **Why and what:** Press Ctrl+K or ⌘K anywhere to search pages, sessions, tasks, projects and messages.
- **On screen:** The search window before anything is typed, showing places to go and recent sessions from the last seven days. A task opens right there, without leaving the page you’re on. For messages, from: and in: narrow it to one person or bot. “Continues an earlier session” marks a session that took over when an older one was reset.

### Change it where you’re using it (`chat-settings-customize-to-preference`)

- **Where:** Chat › ⋯ › Settings
- **Why and what:** Switch the model, the voice or how much detail you see without leaving the chat.
- **On screen:** Some settings belong to this bot: voice, model, effort, prompt cache time, and what carries into a new session. The display settings apply to all your chats: bubble size, whether reasoning shows, and how tool cards open and wrap. Effort and cache time appear for bots running on Claude Code.

## Run local models in Claude Code

### Move a bot when a plan runs out (`models-admin`)

- **Where:** Settings › Models
- **Why and what:** Drag a bot onto another model and it uses it from the next turn. Between models running in Claude Code, including GPT, Grok and local ones, it keeps the session and its tool results.
- **On screen:** Sixteen bots across Anthropic, OpenAI, OpenRouter and xAI. Two Claude subscriptions sit side by side, seven bots on one and four on the other, with an API key next to them marked Pay per use. Codex and Nyx share a ChatGPT subscription: one runs in Codex, the other runs a GPT model inside Claude Code. A move between Claude Code, Codex and plain chat starts a new session with recent messages instead. On a phone, hold a bot to drag it or tap to pick a model. You can also give an agent a second model for when the first hits its limit.

### Download a model from Ollama’s library (`models-ollama`)

- **Where:** Add model › Local › Ollama
- **Why and what:** Compare versions by download size, context window and whether they take images as well as text.
- **On screen:** The selected version is 52% downloaded. The other downloads are disabled while it runs, and you can cancel it from the progress bar.

## Set up each bot your way

### Say who it is and how it should act (`bot-profiles`)

- **Where:** Bots › Profile
- **Why and what:** Write it in plain words. It applies everywhere you talk to that bot.
- **On screen:** One bot’s name, description, message color and system prompt: who she is, how she talks and her hard rules. Other bots see the description when they need to pick someone for a job. Preview formats the text for reading, and Snapshot keeps a copy in your browser. A running agent gets a changed prompt at its next session. One line of the prompt is covered.

### Change a whole team in one place (`tags-define-roles`)

- **Where:** Bots › Tags
- **Why and what:** Tag bots as coders, reviewers or coordinators. Edit the tag’s instructions once and every bot with that tag gets them.
- **On screen:** Built-in tags are at the top, such as Private, which hides a bot from the others, and Ops approver, which lets a bot approve other bots’ server requests. Your own tags are below. Here seven bots are coders and two are coordinators. Coordinators get new tasks by default; a coder or reviewer tag tells the other bots who to ask. New instructions apply from a bot’s next session. You add and remove bots on the row.

### Teach your bots once (`dynamic-skill-injection`)

- **Where:** Bots › Skills
- **Why and what:** Write a how-to, keep it in your own Git repo and choose which bots get it. Each one shows its token cost.
- **On screen:** Thirty-nine skills from one Git repo. Off hides a skill, On lets the bot load it when it needs it, and Injected puts it in the instructions at the start of every session. The three gold ones are injected into 12 to 14 bots and cost about 1,000 to 3,000 tokens each. You can set this per bot, per tag or for all of them. Skills are for Claude Code and Codex bots, not plain chat bots.

### Read and change the built-in prompts (`dynamic-context-prompts`)

- **Where:** Bots › Prompts
- **Why and what:** See what BawtHub tells your bots behind the scenes, and reword what you don’t like.
- **On screen:** A searchable list of 124 prompts, such as the notice a bot gets when you switch its model. Green is the default that ships with BawtHub; amber was changed on this install. Older versions are kept, you can go back to the default, and an update doesn’t overwrite your wording.

## Hand out work and check the result

### See what needs you (`tasks-board`)

- **Where:** Tasks › Board
- **Why and what:** One look tells you what is waiting on you and what is moving without you.
- **On screen:** Review is the column that needs you, oldest first. Doing is work in progress. Waiting is never on you: it is grouped by what it waits for, such as a restart, a release or something outside. To do can be dragged into the order you want, with a mouse or a finger. The strip on top shows each bot and its open tasks; click one to see only its work. The board updates live.

### Look up old work (`tasks-for-everything`)

- **Where:** Tasks › All Tasks
- **Why and what:** Months later you can still find what was asked for, who did it and how it ended.
- **On screen:** 3,637 tasks since March, open and closed, most of them from building BawtHub. Search by name, number, project or bot, filter and sort any column, and choose which columns to show. The page opens on unfinished tasks; this view has all of them. On a phone it becomes a list of cards.

### See what a task really changed (`tasks-track-every-change`)

- **Where:** Tasks › a task › Changed files
- **Why and what:** Check what a bot did for a request without digging through Git.
- **On screen:** One task with nine commits across 28 files, grouped by folder with the lines added and removed. It finds commits whose message starts with the task number, so the repo has to be one BawtHub tracks. Work that isn’t committed or pushed yet shows up too. A file that other work also touched is marked.

### Read the diff anywhere (`tasks-commits`)

- **Where:** Tasks › a task › Changed files
- **Why and what:** Go through every changed file in one scroll, on a big screen or on your phone.
- **On screen:** The same task: 28 files, 1,307 lines added, 606 removed. Filter the file list on the left. Removed lines are red, added lines are green, and the exact words that changed are highlighted. Unchanged parts are folded. View it side by side or as one column, or open a single commit. It is for reading; you can’t comment on lines here.

### Have it done at a set time (`scheduled-wake`)

- **Where:** Ops › Schedules
- **Why and what:** Regular work and reminders run without you starting them. Bots can also set wake-ups for themselves.
- **On screen:** A garden plan set for every Saturday at 8 in the morning, ready to save. The prompt, the bot and an optional model are on the left. The timing is on the right: once, every so often, or on a calendar, with a time zone. You see the next runs before you save. A schedule waits until the bot is free. Agents start each run with a clean context, and the result shows in that bot’s chat history. Schedules work with chat bots and bots running on Claude Code, not Codex.

## See where the tokens go

### Find what’s filling the context (`chat-context-breakdown`)

- **Where:** Chat, the ring by the message box
- **Why and what:** When a bot gets slow or expensive, see what is taking up the room: tools, skills, messages or tool results.
- **On screen:** This bot has used 117k of its 250k limit. The bar splits it by type; tool results are the biggest part at about 48%. The rest lists the turn’s tokens; 96% of the input came from cache. It also shows when older messages will be summarized and how long the prompt cache has left. The split by type is an estimate and comes from bots running on Claude Code. Other bots show the totals.

### See what a task used (`tasks-correlate-cost`)

- **Where:** Tasks › a task › Cost & process retro
- **Why and what:** Know which bot used the tokens on one piece of work.
- **On screen:** Forty-seven turns and 434 model requests by several bots, split by bot and by role. The $17.97 is what the measured turns would cost at API prices. It is a comparison, not a bill, and four turns could not be priced. The page marks what it couldn’t measure instead of showing zero.

### See where the usage went (`usage-month`)

- **Where:** Tasks › Usage
- **Why and what:** See what each model, account and bot used, with real API charges apart from subscription estimates.
- **On screen:** November 24 to December 23, 2026: $254.05 in API charges, and $13,780.16 of subscription work priced at API rates, which is an estimate and not a bill. Real figures, checked against the database, shown in the live page. Not every bot is included, and turns with no recorded price are not counted. The picture ends partway down the list of bots. Phones get the top of the model list (`usage-month-phone`).

## Decide what needs your OK

### Stop the commands you’re worried about (`regex-approvals`)

- **Where:** Ops › Approvals › Rules
- **Why and what:** Match a shell command with a pattern, then allow it, block it or make the bot ask first.
- **On screen:** Five shell rules, checked in order; the first match wins and anything without a match runs. Two block a command outright and three ask first; two of those are switched off. A new install starts with rules that ask before things like recursive deletes, sudo and force-pushes to main. The rules cover the shell of bots running on Claude Code. They do not cover Codex’s own shell, and they are not a sandbox. One rule is covered because it names a private server.

### Let bots do server chores, not anything they like (`ops-approvals`)

- **Where:** Ops › Approvals › Operations
- **Why and what:** You save a script with its options. A bot can ask to run it by name but can’t change it without you.
- **On screen:** Forty-seven operations built up on this install, such as restarts, deploys and test runs, each with a risk level and its own approval setting. A new install starts with a few restarts, and you add your own. The bot gets the result when the job ends. System freeze stops bots from starting new work for a set time while anything already running finishes.

### See who did it, and who agreed (`ops-audit`)

- **Where:** Ops › Approvals › Audit
- **Why and what:** When something restarts or fails, see which bot asked, what happened and any approval it needed.
- **On screen:** Recent operations with the bot that asked, the options it used and the result. Failed runs show the error. The gold box is an approval by a bot that was given that right, with its reason. A bot can never approve its own request. Search and filters cover the entries loaded on the page.

### Know what broke (`system-health-moniitoring`)

- **Where:** Ops › System
- **Why and what:** When something stops working, one page says which part, in plain words.
- **On screen:** Forty-six checks on this install, all passing. Programs BawtHub runs are on the left with how long each has been up; model accounts are on the right. The server checks every minute, moves problems to the top and shows them in the bell. You can add your own checks for a web address, a container or a script that reports in.

## Talk to it, and hear it answer

### Listen while you do something else (`chat-speak-response`)

- **Where:** Chat
- **Why and what:** Turn on the speaker and the bot starts talking while it is still writing. Any reply can be played again.
- **On screen:** A reply being written with speech on. The play button, the microphone and the call button are in the message bar, next to Stop. If several bots answer at once, they speak one after another. If a bot asks you a question, that is read out too. The microphone needs HTTPS or localhost.

### Give each bot its own voice (`speak-response-built-into-chat`)

- **Where:** Chat › ⋯ › Voice
- **Why and what:** Tell your bots apart by ear, and change a voice without leaving the chat.
- **On screen:** The Voice tab of the chat menu, with a switch for spoken replies, a volume slider and the voices added on this install. Search them, or filter by engine, female or male, or favorites. Add voice lets you hear new ones and use them right away.

### Find a voice you like, or clone one (`voice-admin`)

- **Where:** Settings › Voices
- **Why and what:** Hear a voice read your own line before you add it.
- **On screen:** A new install starts with three voices that need no graphics card. This one has 33, and a catalog of 1,045 more. What you can use depends on your setup: Moshi voices need an NVIDIA GPU, Azure and Grok need a key and send the text to that service, and the Pocket recordings need cloning turned on. Cloning runs on your computer from a WAV file, after an admin accepts the model’s terms on Hugging Face.

### Blend voices into a new one (`moshi-voice-mixer`)

- **Where:** Settings › Voice mixer
- **Why and what:** Mix two or three voices with sliders, listen, and save the result.
- **On screen:** Two voices mixed 60/40, with a line of text to try it on. Saved mixes are on the left with what went into each. The BawtHub Female and Male voices were made this way. The mixer works with Moshi voices, so it needs an NVIDIA GPU here or on another machine you run.

### Put a face to the voice (`3d-avatar-chat`)

- **Where:** Chat, with Avatar
- **Why and what:** Talk to a 3D character whose mouth follows the speech, with the real chat beside it.
- **On screen:** This avatar comes with BawtHub, and you can use your own too. Switch between a full-body view, an upper-body view and a close-up of the face. You can also mute the sound, pose the avatar or open it in a separate window during a voice call.

### Use your own character (`3d-vrm-models-add-your-own`)

- **Where:** Avatar
- **Why and what:** Three models come with BawtHub. You can add your own VRM or GLB files.
- **On screen:** The model picker is open with Crimson Rose selected, a character we added. The first three come with BawtHub and the other three were added here. To add your own, copy a VRM or GLB file into BawtHub’s avatar folder. There’s no upload button yet.

## Get more than text back

### Ask for something you can open (`playground-fully-custom-content-delivery`)

- **Where:** Bots › Playground
- **Why and what:** A mockup, a report or a small app arrives in an inbox. Try it, then reply with what to change.
- **On screen:** Pages from different bots, mostly working mockups, each with a note on what to try. Video, PDFs and other files arrive here too. When a bot revises a page it updates while you have it open, and the older versions stay. Reply from the page, or in chat with the page already named.

### Make pictures and short clips (`image-and-video-creation`)

- **Where:** Studio › Video
- **Why and what:** Describe it or start from an image. Bots can make pictures for you in chat, too.
- **On screen:** Four five-second clips made from text. One is from Grok, whose settings are open: 480p or 720p, 3 to 15 seconds and five shapes. The other three came from a local video model set up on this install, which the installer doesn’t include. Video needs an xAI key and pictures need an xAI or OpenAI key; your prompt and any starting image go to that company.

### Find that file from weeks ago (`garage-s3-storage`)

- **Where:** Studio › Media
- **Why and what:** You don’t have to remember which chat it was in. Uploads, screenshots, audio and generated files are in one library.
- **On screen:** 13,236 files taking up 1.8 GB. Filter by type, source and date, search, copy a link, download or delete. Each one says where it came from: something you uploaded, something a bot attached or a spoken reply. On a normal install the files are on your own disk.

## Arrange it how you like

### Put what you use one tap away (`dynamic-homepage`)

- **Where:** Settings › Navigation › Home
- **Why and what:** Drag tiles for pages, bots and links onto the home page, and hide the rest.
- **On screen:** Pick pages, bots or links on the left and drag the tiles on the right into order. Set each row’s name, columns and tile size. Nothing changes until you save, and History brings back an earlier layout. An admin sets this one layout for everyone. Favorites and keyboard shortcuts are your own; a shortcut can open one bot’s chat.

### Make the important things stand out (`customize-everything`)

- **Where:** Settings › Appearance
- **Why and what:** Give each kind of tool a color, and choose which ones open and which stay folded.
- **On screen:** Colors for tool cards by type: memory, ops, agents and others, with a live sample that changes as you pick. Colors apply to everyone on the install. How far a card opens is your own setting, and you can set it for a single tool.

## Top of the home page

- `watch-work`: a bot's tool calls while it worked on this site. An internal address is blurred.
- `same-chat-desktop` and `same-chat-phone`: one chat on a desktop and on a phone, with the phone reading the reply aloud.
