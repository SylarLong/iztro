<div align="center">

![banner2](https://github.com/SylarLong/iztro/assets/6510425/e8457a88-e52e-435e-8f93-e3f375486d70)

# A lightweight astrolabe generator of The Purple Star Astrology (Zi Wei Dou Shu)

[简体中文](./README.md) 🔸 [繁體中文](./README-zh_TW.md) 🔸 English

[![Join our Discord](https://img.shields.io/badge/JOIN%20OUR%20DISCORD-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/xvmu6gww6B)

</div>

<div align="center">
  
  [![NPM Version](https://img.shields.io/npm/v/iztro?logo=npm&logoColor=%23959DA5)](https://www.npmjs.com/package/iztro)
  [![Bundle Size](https://edge.bundlejs.com/?q=iztro&badge=detailed)](https://bundlejs.com/?q=iztro)
  [![NPM Downloads](https://img.shields.io/npm/dt/iztro.svg?logo=npm&logoColor=%23959DA5)](https://www.npmjs.com/package/iztro)
  [![jsDelivr Hits](https://data.jsdelivr.com/v1/package/npm/iztro/badge)](https://www.jsdelivr.com/package/npm/iztro)

  [![GitHub Stars](https://img.shields.io/github/stars/SylarLong/iztro?style=flat&logo=github)](https://github.com/SylarLong/iztro/stargazers)
  [![Contributors](https://img.shields.io/github/contributors/SylarLong/iztro?logo=github)](https://github.com/SylarLong/iztro/graphs/contributors)
  [![TypeScript Types](https://img.shields.io/npm/types/iztro?logo=typescript)](https://www.npmjs.com/package/iztro)
  [![i18n](https://img.shields.io/badge/i18n-multilingual-blue?logo=googletranslate&logoColor=white)](https://github.com/SylarLong/iztro/tree/main/src/i18n/locales)

  [![GitHub Code Size in Bytes](https://img.shields.io/github/languages/code-size/SylarLong/iztro?logo=github&logoColor=%23959DA5)](https://github.com/SylarLong/iztro)
  [![Codecov Coverage](https://img.shields.io/codecov/c/github/SylarLong/iztro?logo=codecov&logoColor=%23959DA5)](https://github.com/SylarLong/iztro/actions/workflows/Codecov.yaml)
  [![Codecov Status](https://github.com/SylarLong/iztro/actions/workflows/Codecov.yaml/badge.svg)](https://github.com/SylarLong/iztro/actions/workflows/Codecov.yaml)

  [![Maintainability](https://qlty.sh/gh/SylarLong/projects/iztro/maintainability.svg)](https://qlty.sh/gh/SylarLong/projects/iztro)
  [![Package Quality](https://packagequality.com/shield/iztro.svg?logo=github)](https://packagequality.com/#?package=iztro)

  [![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2FSylarLong%2Fiztro.svg?type=shield)](https://app.fossa.com/projects/git%2Bgithub.com%2FSylarLong%2Fiztro?ref=badge_shield)
  
  [![License](https://img.shields.io/github/license/sylarlong/iztro?logo=github)](https://www.npmjs.com/package/iztro)
  
</div>

## iztro AI · Ziwei, Bazi and Qimen models

Beyond the open-source charting library, `iztro` provides six public hosted specialist AI models. They call the server-side astrology tools automatically and are available through the Chat API or Iztro Agents SDK, so you do not have to maintain chart prompts or ask a general model to guess chart facts.

| Model | Best for | Required input |
| --- | --- | --- |
| **`iztro-ziwei-v3`** | Natal personality, life pattern, compatibility, and longer-range decade, annual, monthly, or daily trends | Birth date, birth time, gender, and the topic to analyze |
| **`iztro-ziwei-v3-fast`** | Faster single-person Ziwei analysis with lower token usage and lower per-request cost; the public response matches `iztro-ziwei-v3` | Birth date, birth time, gender, and the topic to analyze |
| **`iztro-bazi-v3`** | Four Pillars consultations and follow-up questions about ten-year luck cycles, specific years, or months | Gregorian birth date, birth time, gender, and the topic to analyze |
| **`iztro-bazi-fast-v3`** | One-off Bazi reports covering the natal Four Pillars, ten-year luck cycles and selected years | Gregorian birth date, birth time, gender, and the topic to analyze |
| **`iztro-qimen-v3`** | The decision, development, obstacles, and timing of one current matter, such as a partnership, negotiation, interview, launch, trip, or specific relationship step | The situation, one clear question, and the question time; **no birth details** |
| **`iztro-qimen-v3-fast`** | Faster Qimen decisions and timing with lower token usage and lower per-request cost; the public response matches `iztro-qimen-v3` | The situation, one clear question, and the question time; **no birth details** |

### `iztro-ziwei-v3`: charts and longer-term trends

- Calls the `iztro` charting tools automatically and reads only the natal and timing layers needed for the question.
- Uses Ziwei-specific prompting and reasoning, and can retain birth details and prior context in a session.

### `iztro-bazi-v3`: Four Pillars and ten-year luck cycles

Use the Gregorian birth date, birth time and gender to read the natal Four Pillars. Explore a year in the context of its ten-year luck cycle, then ask about specific months or days in the same session.

### `iztro-qimen-v3`: one matter, one chart, with optional timing

- Analyzes **one concrete matter** from the question time and returns a conclusion, supporting evidence, obstacles, and practical guidance.
- When the user asks **when**, or timing is essential, returns candidate trigger windows on the real calendar.
- Keep unrelated matters in separate requests. Yingqi dates are triggers to interpret with the whole chart, not guarantees that an outcome must occur on a particular day.

A strong Qimen request is: “We have discussed a distribution partnership twice, but the revenue split and launch date are still open. Should I push now, continue negotiating, or pause? If it can move forward, give me the nearest action windows and evidence.”

### Fast models

- `iztro-ziwei-v3-fast` responds faster, uses fewer tokens, and costs less per request.
- `iztro-bazi-fast-v3` generates a Four Pillars report for the requested periods in one response.
- `iztro-qimen-v3-fast` responds faster, uses fewer tokens, and costs less per request.

All three Fast variants preserve the response shape and user-visible information of the corresponding v3 model.

> [!NOTE]
> The `iztro` NPM package remains an open-source **Zi Wei Dou Shu charting library**. The AI models above are accessed through the API or Agents SDK; their Qimen capability is not a local Qimen module in this package.

All six public models are available through these integration paths:

[Explore all six models on the Iztro platform](https://platform.iztro.com/)

### 1. iztro Chat API — call our HTTP API

For conversational Ziwei, Bazi or Qimen analysis, use the iztro Chat API. It requires an API key; see the [developer documentation](https://api-doc.iztro.com) and compare the six models in the [Models guide](https://api-doc.iztro.com/sdk/models).

The examples below assume the console key is stored in the server-side `ZIWEI_API_KEY` environment variable. Never put it in browser code.

The recommended integration is the Multi-turn Conversation API: create a conversation first, then send user messages to that conversation so the API can preserve context for you.

```shell
curl https://chat-api.iztro.com/v2/platform/sessions \
  -H "Authorization: Bearer $ZIWEI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "external_user_id": "user_123",
    "model": "iztro-ziwei-v3",
    "system_prompt_override": "Answer in concise English markdown and suggest possible follow-up questions."
  }'

curl https://chat-api.iztro.com/v2/platform/sessions/{session_id}/messages \
  -H "Authorization: Bearer $ZIWEI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Analyze my 2026 career trend. My birthday is 1995-02-23, birth hour is 17, gender is female.",
    "title": "2026 Career Reading",
    "language": "en",
    "enable_iztro_call": true
  }'
```

Select `iztro-qimen-v3` when creating a Qimen session. The service uses the request time by default; pass an ISO 8601 `current_datetime` with a UTC offset when the user's timezone differs or the chart must be reproducible:

```shell
curl https://chat-api.iztro.com/v2/platform/sessions \
  -H "Authorization: Bearer $ZIWEI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "external_user_id": "user_123",
    "model": "iztro-qimen-v3"
  }'

curl https://chat-api.iztro.com/v2/platform/sessions/{session_id}/messages \
  -H "Authorization: Bearer $ZIWEI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "We have discussed a distribution partnership twice, but the revenue split and launch date are still open. Should I push now, keep negotiating, or pause? If it can move forward, give me the nearest action windows.",
    "current_datetime": "2026-07-20T14:30:00+08:00",
    "language": "en",
    "enable_iztro_call": true
  }'
```

See [`examples/chat-api`](./examples/chat-api) for JavaScript and Python examples. A full-stack streaming chatbot with edit and resend support is available in [`examples/fullstack-demo`](./examples/fullstack-demo).

### 2. iztro Agents SDK — build your own agent

Build your own agent on any public hosted Iztro model with your own tools, MCP servers, and human-in-the-loop. It is a thin layer over the [OpenAI Agents SDK](https://github.com/openai/openai-agents-python), available for both Python and TypeScript:

- **Python** — `pip install openai-iztro-agents` · [github.com/SylarLong/openai-iztro-agents-python](https://github.com/SylarLong/openai-iztro-agents-python)
- **TypeScript / JavaScript** — `npm install openai-iztro-agents` · [github.com/SylarLong/openai-iztro-agents-js](https://github.com/SylarLong/openai-iztro-agents-js)

Get an API key from the [Iztro Console](https://platform.iztro.com/console) and set the server-side environment variable `ZIWEI_API_KEY`. Both examples ask a Bazi agent the same question.

**Python** (`example.py`)

```python
from agents import Runner
from iztro_agents import iztro_bazi_agent

agent = iztro_bazi_agent()
result = Runner.run_sync(agent, "Gregorian birth date: [date], birth time: [time], gender: [gender]. How does my ten-year luck cycle shape my career outlook for 2027?")
print(result.final_output)
```

**JavaScript** (Node.js, `example.mjs`)

```js
import { iztroBaziAgent, run } from "openai-iztro-agents";

const agent = iztroBaziAgent();
const result = await run(agent, "Gregorian birth date: [date], birth time: [time], gender: [gender]. How does my ten-year luck cycle shape my career outlook for 2027?");
console.log(result.finalOutput);
```

Both SDKs provide factories for all six public models, including `iztro_ziwei_fast_agent(...)` / `iztroZiweiFastAgent({...})` and `iztro_qimen_fast_agent(...)` / `iztroQimenFastAgent({...})`. See the [Models guide](https://api-doc.iztro.com/sdk/models) for the public calculation names returned by the API.

Since SDK 0.3.0, the Python Bazi factories are `iztro_bazi_agent()` / `iztro_bazi_fast_agent()`; in JavaScript, use `iztroBaziAgent()` / `iztroBaziFastAgent()`.

### Full-stack demos

| Integration | Complete example | Included capabilities |
| --- | --- | --- |
| iztro Chat API | [`examples/fullstack-demo`](./examples/fullstack-demo) | Node/Python backends, streaming, message editing, regeneration, and a server-only API key |
| Python Agents SDK | [ChatSession full-stack demo](https://github.com/SylarLong/openai-iztro-agents-python/tree/main/examples/fullstack-demo) | Session list, create/delete/rename, app-level edit branches and forks, chart-call history, and Markdown rendering |
| TypeScript / JavaScript Agents SDK | [ChatSession full-stack demo](https://github.com/SylarLong/openai-iztro-agents-js/tree/master/examples/fullstack-demo) | The same session workbench and streaming experience as the Python demo |

<img src="./examples/fullstack-demo/assets/chat-session-workbench.png" alt="iztro Agents SDK ChatSession full-stack demo" width="1200" />

## Introduction

It's used to obtain the data of `The Purple Star Astrology (Zi Wei Dou Shu)`.

- Input

  - birthday（support solar date and lunar date）
  - birth time
  - gender

- Feature list

  - get `12 palaces` data of Zi Wei Dou Shu.
  - get Chinese `zodiac`
  - get `sign`
  - get birth time by Chinese date
  - get `horoscope`(`decadal`, `turnly`, `yearly`, `monthly`, `daily`, `timely`)
  - get horoscope `stars` (`dacadal` and `yearly`)
  - check if one `palace` includes specific `stars`
  - check if `surrounded palaces` of specific `palace` include specific `stars`
  - check if `surrounded palaces` of specific `palace` include specific `mutagen`
  - check if spedific star is `mutaged`
  - check if `surrounded palaces` of specific `star` include specific `mutagen`
  - check star `brightness`
  - get `mutagen` by `heavenly stem`
  - get `palace` by `star`
  - get `surrounded palaces` by `palace`
  - get `surrounded palaces` by `star`
  - get `opposite` palace by `star`

- Other

  - Multilingual input/output

    you can mix multiple languages when passing parameters and specify output language. we support Simplified Chinese, Traditional Chinese, English, Japanese, Korean and Vietnamese. however, English translation is not stardand. so I just translate them by meaning. if you're good at English and well known about Zi Wei Dou Shu, welcome to PR. any language is welcome.

  - Chain invoking

    if you want to check if the `surrounded palaces` of  `emperor` is `focused`, you can do it like this:

    ```ts
    import { astro } from 'iztro';

    const astrolabe = astro.bySolar('2000-8-16', 2, 'male', true, 'en-US');

    astrolabe.star('emperor').surroundedPalaces().haveMutagen('focused');
    ```

  - Configuration and plugins

     There are many `Zi wei Dou Shu` genres, and the mutagens and star brightness of different genres will be slightly different. In order to meet the needs of different genres and function expansion, iztro has added global configuration and third-party plug-in functions in version `v2.3.0`. For details, see [Configuration Document](https://ziwei.pro/posts/config-n-plugin.html)

## Quick Links

- [Document](https://docs.iztro.com)
- [Discussions](https://github.com/SylarLong/iztro/discussions)
- [Issues](https://github.com/SylarLong/iztro/issues)
- [Demo](https://ziwei.pub)

## Online Demo

To instantly access iztro's astrolabe with no development required, go directly to https://ziwei.pub for online demo.

## Installation

You can choose any package manager to install `iztro`.

```shell
# npm
npm install iztro -S

# yarn
yarn add iztro

# pnpm
pnpm install iztro -S
```

## Simple Example

This is a very simple example to show how to use `iztro` to get the astrolabe data. please visit [develop document](https://docs.iztro.com) for details.

- ES6 Module

  ```ts
  import { astro } from 'iztro';

  // get astrolabe data by solar date
  const astrolabe = astro.bySolar('2000-8-16', 2, 'male', true, 'en-US');

  // get astrolabe data by lunar date
  const astrolabe = astro.byLunar('2000-7-17', 2, 'male', false, true, 'en-US');
  ```

- CommonJS

  ```ts
  var iztro = require('iztro');

  // get astrolabe data by solar date
  var astrolabe = iztro.astro.bySolar('2000-8-16', 2, 'male', true, 'en-US');

  // get astrolabe data by lunar date
  var astrolabe = iztro.astro.byLunar('2000-7-17', 2, 'male', false, true, 'en-US');
  ```

## Read the version

Use `version` to read the version of iztro currently loaded. It comes from the package’s `package.json`; standalone UMD files also include the version and MIT license information in their header. This API will be available in the next release.

```ts
import { version } from 'iztro';
console.log(version);
```

```js
const iztro = require('iztro');
console.log(iztro.version);
```

```html
<script src="./iztro.min.js"></script>
<script>
  console.log(iztro.version);
</script>
```

## Contributing

If you're interested in `iztro` and wish to join us,it's very welcome. You can contribute by:

- create an issue [here](https://github.com/SylarLong/iztro/issues/new?assignees=SylarLong&labels=%E5%8A%9F%E8%83%BD%EF%BD%9Cfeature&projects=&template=new-feature.md&title=%7B%E6%A0%87%E9%A2%98%7D%EF%BD%9C%7Btitle%7D) if you have any good ideas or suggestions.
- report a bug [here](https://github.com/SylarLong/iztro/issues/new?assignees=SylarLong&labels=%E6%BC%8F%E6%B4%9E%EF%BD%9Cbug&projects=&template=bug-report.md&title=%7Bversion%7D%3A%7Bfunction%7D-) if you found any bugs.
- you can also `fork` this code to your repository and create PRs for your changes.
- also, you can contribute the `localization` files. please refer to [locales](https://github.com/SylarLong/iztro/tree/main/src/i18n/locales) and create the localization files for your lanuage.
- additionally, buy me a coffee is another great way to support me [![Static Badge](https://img.shields.io/badge/PaypalMe-8A2BE2?logo=paypal&link=https%3A%2F%2Fwww.paypal.com%2Fsylarlong)](https://PayPal.Me/sylarlong)

> [!NOTE]
> Please read the [Contributing Guide](https://github.com/SylarLong/iztro/blob/main/CONTRIBUTING.md) before starting.

## Summary

You can generate an astrolabe by using the returned data. Of course it's just an example. You can focus on astrolabe design or data analyzation. This program solves the most tedious work for you, so that you can put more energy on the things you need to pay attention to.

![](docs/assets/astrolabe@2x.5039cc7c-en_US.png)

## Star History

<a href="https://www.star-history.com/?repos=sylarlong%2Fiztro&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=sylarlong/iztro&type=date&theme=dark&legend=top-left&sealed_token=uTaBgMSSccISPgduGiG1mzXHRjyQcwvMHCqQnEspLy_iZECAVyai-XU2WDj1znko5NJPavNbiKTttvEBeE85324vgxCna8hxKGwZUTENSNvnJ0Qv47uwqg" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=sylarlong/iztro&type=date&legend=top-left&sealed_token=uTaBgMSSccISPgduGiG1mzXHRjyQcwvMHCqQnEspLy_iZECAVyai-XU2WDj1znko5NJPavNbiKTttvEBeE85324vgxCna8hxKGwZUTENSNvnJ0Qv47uwqg" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=sylarlong/iztro&type=date&legend=top-left&sealed_token=uTaBgMSSccISPgduGiG1mzXHRjyQcwvMHCqQnEspLy_iZECAVyai-XU2WDj1znko5NJPavNbiKTttvEBeE85324vgxCna8hxKGwZUTENSNvnJ0Qv47uwqg" />
 </picture>
</a>

## License

[MIT License](https://github.com/SylarLong/iztro/blob/main/LICENSE)

Copyright &copy; 2023 All Contributors.

[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2FSylarLong%2Fiztro.svg?type=large)](https://app.fossa.com/projects/git%2Bgithub.com%2FSylarLong%2Fiztro?ref=badge_large)

### Chart configuration and input validation

`astro.config()` changes defaults for future charts. `astro.withOptions({ config })` overrides only the current chart. Existing charts retain their configuration and language for horoscope queries and mutagen analysis. To migrate code that used `withOptions({ config })` to change global defaults, call `astro.config()` explicitly.

Use `astro.config({ language: 'en-US' })` to set the default output language for future charts, date helpers and standalone utilities; the initial value is `zh-CN`. `withOptions({ config: { language } })` overrides only the current chart, and an explicit `language` parameter takes precedence. Existing charts retain their language. `astro.setLanguage()` updates the same global language as `config()`. `astro.getLanguage()` returns the currently effective language, `astro.getConfig().language` returns the configured language, and `astro.resetConfig()` restores the global language to `zh-CN`. Supported values are `zh-CN`, `zh-TW`, `en-US`, `ja-JP`, `ko-KR`, and `vi-VN`.

`Option.type` is optional and defaults to `solar`. Chart and date helper calls use the configured language (initially `zh-CN`) when no language is supplied; an explicit language does not change the global language. `astro.getConfig()` returns a deep copy. `astro.resetConfig()` restores factory defaults and clears custom mutagen and brightness tables without changing existing charts.

Dates accept years 1–9999 and must exist in the underlying calendar; historical solar dates follow its Julian/Gregorian transition. Time indices must be integers from 0 to 12. Invalid dates, genders, languages, and time indices throw errors. Lunar dates are validated against the actual month length. A leap-month flag is still ignored when the requested month is not a leap month. Supported date formats use hyphens, slashes, or dots, with optional ` HH:mm:ss`; `horoscope()` also accepts valid `Date` objects.
