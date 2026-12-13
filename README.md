# AustinBelville.github.io

Public website for my apps, served by GitHub Pages at https://austinbelville.github.io/.
The app code lives in separate private repositories.

| App | Home | Support | Privacy |
|---|---|---|---|
| Nestling: Baby Tracker | [/nestling/](https://austinbelville.github.io/nestling/) | [/nestling/support/](https://austinbelville.github.io/nestling/support/) | [/nestling/privacy/](https://austinbelville.github.io/nestling/privacy/) |
| Daybook | [/daybook/](https://austinbelville.github.io/daybook/) | [/daybook/support/](https://austinbelville.github.io/daybook/support/) | [/daybook/privacy/](https://austinbelville.github.io/daybook/privacy/) |
| Pantry Pal | [/pantrypal/](https://austinbelville.github.io/pantrypal/) | [/pantrypal/support/](https://austinbelville.github.io/pantrypal/support/) | [/pantrypal/privacy/](https://austinbelville.github.io/pantrypal/privacy/) |
| Privacy Agent | [/privacy-agent/](https://austinbelville.github.io/privacy-agent/) | [/privacy-agent/support/](https://austinbelville.github.io/privacy-agent/support/) | [/privacy-agent/privacy/](https://austinbelville.github.io/privacy-agent/privacy/) |
| Restaurant Roulette | [/restaurant-roulette/](https://austinbelville.github.io/restaurant-roulette/) | [/restaurant-roulette/support/](https://austinbelville.github.io/restaurant-roulette/support/) | [/restaurant-roulette/privacy/](https://austinbelville.github.io/restaurant-roulette/privacy/) |
| Floor Plan | Listed on the home page; no pages yet | | |
| Claude Notes | Listed on the home page; no pages yet | | |

To add another app, copy an existing app folder (for example `daybook/`) with its `index.html`, `style.css`, `assets/`, `support/` and `privacy/`, change the colors at the top of `style.css`, and add the app to the list on the home page and to the table above.

App home pages show screenshots when a `<div class="shots">` block is present in the hero. Every app page has screenshots now. For a new app, keep the block commented out until its screenshots are in its `assets/` folder.

The App Store and "Join the TestFlight Beta" buttons on each app page, the App Store and TestFlight pills on the home page, and the version and date of each build all come from `releases.js`. When you ship a build, update that app's entry there. Anything left as `null` stays hidden, so an app with no TestFlight link shows no beta button.
