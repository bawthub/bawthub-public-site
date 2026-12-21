# r2 screenshot set

These screenshots show the current app UI. They were taken on 2026-12-21 against the dev build, using the dark theme and a throwaway bot named Juno, so no personal chats appear. The bot has since been deleted. Every r2 entry uses only these files for UI imagery. Do not use the older files in `images/` or `videos/`.

Where an internal host address appeared on screen, it is blurred. The files are WebP. Each view comes in two widths: 1440 px is desktop (1440×900) and 390 px is phone (390×844).

| File | What it shows | Width |
|---|---|---|
| `chat-tools-1440.webp` | Chat with live tool boxes. The bot runs ToolSearch, WebFetch to python.org and a Bash command that writes and runs `hello.py`. The Bash box is expanded to show the command and its output, then the reply. The footer shows duration, context, provider and model. | 1440 |
| `chat-tools-390.webp` | The same chat on a phone, with the Bash box expanded. | 390 |
| `recall-1440.webp` | A recall answer with citations. The bot calls `context_recall` ("3 findings"), and the box shows the question and the quoted source. The reply cites the exact message IDs it came from. | 1440 |
| `recall-390.webp` | The same recall answer on a phone. | 390 |
| `voice-call-1440.webp` | A voice call in progress. The composer reads "Listening. Talk or type…" and shows the call timer, Mute and End. The chat stays visible. | 1440 |
| `voice-call-390.webp` | The same voice call on a phone. | 390 |
| `relay-1440.webp` | The Relay grid, showing six bots' latest turns side by side over the last 24 hours. Each tile has the prompt, the response, tool count, duration, context use and model. | 1440 |
| `relay-390.webp` | The Relay on a phone, showing two bots working live. | 390 |
| `board-1440.webp` | The task board filtered to "voice". The fleet strip at the top shows each bot's status and how many cards it owns, above the Review, Doing, Waiting (Decision, Restart, Release, External), To do and Done lanes. | 1440 |
| `board-390.webp` | The same board on a phone: the fleet strip plus lane tabs. | 390 |
| `card-1440.webp` | Card detail for the site bake-off card: status, focus, priority and owner, the "Where to look" links into Playground, and result attachments. | 1440 |
| `card-390.webp` | The same card detail on a phone. | 390 |
| `playground-1440.webp` | The Playground inbox, where bots deliver web pages and other artifacts with a one-line note each. | 1440 |
| `playground-390.webp` | The Playground inbox on a phone. | 390 |
| `settings-1440.webp` | The Settings index: You, Guidance, Appearance, Navigation, Integrations, MCP servers, Host access, Models, Context, Updates, Users, Voices and more (107 settings). | 1440 |
| `settings-390.webp` | Settings on a phone. | 390 |

Not included:
- **Avatar.** The only avatar set up on this install is an imported third-party model, which isn't ours to publish.
- **Installer.** It isn't part of the app UI, so use the install command text instead.

Times shown are UTC in the voice-call shots and Eastern in the rest.
