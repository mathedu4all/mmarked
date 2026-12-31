## [3.3.3](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.3.2...v3.3.3) (2026-12-31)


### Bug Fixes

* **markdown:** parse block-level markdown inside alert fences ([b11ed08](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/b11ed08606462055434d9d32d2aad60b471312a7))

## [3.3.2](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.3.1...v3.3.2) (2026-12-31)


### Features

* **markdown:** support :::problem{hashid} embed, lint, snapshot helper, and skill docs ([#30](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/30)) ([2fc7f39](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/2fc7f39ef070da45fafc3f5223ddadea0b51cc84))

## [3.3.1](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.3.0...v3.3.1) (2026-12-29)


### Bug Fixes

* **lint:** sync mmarkedSkill, fix eslint/prettier and citation/math/alert edge cases ([#28](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/28)) ([582701a](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/582701a7741e18aad3735333ea85aa1802064748))
* **markdown:** add empty-ref/alert-theorem/unparsed-bold lint rules and CJK bold flanking ([#29](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/29)) ([edd6c5e](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/edd6c5e9af519a908c43b82594104a6eaff1622f))


### Features

* **lint:** add proposition type and dangling-citation/manual-number/fullwidth-alert/bare-aligned rules ([#28](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/28)) ([7db6107](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/7db6107ff63ed33b6fda9923176a1809fd270160))

# [3.3.0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.2.5...v3.3.0) (2026-12-26)


### Features

* **lint:** export lintMmarked static syntax & reference linter ([#27](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/27)) ([165969d](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/165969d3527b7d794ce1a0a7af29c35a22fd9e57))

## [3.2.5](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.2.4...v3.2.5) (2026-12-25)


### Bug Fixes

* **parser:** tolerate mismatched fence lengths and protect display math in inline contexts ([995c8ee](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/995c8eecec5e7a8d16232183ff017097f3cd0a63))

## [3.2.4](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.2.3...v3.2.4) (2026-12-25)


### Features

* **skill:** export mmarkedSkill single source of truth, update docs, allow iframe[title] in sanitize ([#26](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/26)) ([bd76699](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/bd76699ffeb9504423f8d7acad0f4a5b31fe9b58))

## [3.2.3](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.2.2...v3.2.3) (2026-12-25)


### Bug Fixes

* **parser:** relax theorem/solution/alert block syntax tolerances ([#25](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/25)) ([ea5098c](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/ea5098c058da07e8ec4cf9037337aa9c3e9d6aa1))


### Features

* **widget:** add :::artifact{token=...} embed widget syntax ([#24](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/24)) ([477b1d8](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/477b1d8d01812c15c525834629c09e8e6002d7df))

## [3.2.2](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.2.1...v3.2.2) (2026-12-07)

## [3.2.1](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.2.0...v3.2.1) (2026-12-07)


### Bug Fixes

* **ci:** trigger-update looks the downstream project up by exact path and fails loudly ([502ec62](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/502ec6201a033f3692f9651f2a7bfbf360f2c289))


### Features

* 新增 sanitize 子入口，链接限定协议并转义属性 ([c0708af](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/c0708af545d00ef6ba3558d6aaf9338f0e688a1c))


### Performance Improvements

* **highlight:** 改用 highlight.js/lib/core 按需注册常用语言，移除全量语言包 ([d8b453a](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/d8b453aeeaa0a3473c287b8d22ecf818c6a6ec39))

## [3.1.10](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.1.9...v3.1.10) (2026-09-02)


### Bug Fixes

* **markdown:** add footnoteOffset parameter to renderMarkdown ([252af0f](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/252af0fcadda0a8e4f6dd7c1e8484c874aed9f8e)), closes [#22](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/22)

## [3.1.9](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.1.8...v3.1.9) (2026-08-24)


### Bug Fixes

* **mathjax:** skip MathJax entirely when html has no TeX expressions ([d1f8875](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/d1f88752ec1b9bcabd608290f3f3bf74c54e77db))

## [3.1.8](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.1.7...v3.1.8) (2026-08-13)


### Bug Fixes

* **license:** 网络错误不再被当成「密钥无效」缓存，付费客户不会因抖动看到非商业警告（issue [#21](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/21)） ([f1b0181](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/f1b0181f205aa1dccf4739ff40751630c70b18ea)), closes [wxmp-api#7](https://cloud.mathcrowd.cn:2444/wxmp-api/issues/7) [wxmp-api#8](https://cloud.mathcrowd.cn:2444/wxmp-api/issues/8) [#9](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/9)

## [3.1.7](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.1.6...v3.1.7) (2026-08-12)


* refactor(license)!: 公共 API 只保留配置与查询，移除可一行关掉授权执行的导出（issue #20） ([a7fd43c](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/a7fd43cf5447fb0e1be306171932d9ec1dab6258)), closes [#20](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/20)


### Bug Fixes

* restore missing demo/index.html ([02c9ef5](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/02c9ef502545e2ddab84da954b736f1f1a704ba9))


### BREAKING CHANGES

* 包根不再导出 setUnlicensedWarningInterval、
UNLICENSED_WARNING_INTERVAL、trackFunctionCall、getWarningIfNeeded、
resetUsageStats、stopUsageTracking、clearValidationCache。

`export * from './license'` 把内部机制整体抬到了公共 API 面上。检查公开发布的
@mathcrowd/mmarked@3.1.6 产物确认这些符号确实在导出列表里，于是：

    import { setUnlicensedWarningInterval } from '@mathcrowd/mmarked'
    setUnlicensedWarningInterval(Number.MAX_SAFE_INTEGER)   // 警告永不触发

一行即可关掉授权执行，stopUsageTracking() 同理关掉用量上报，**都不需要任何
key**。也就是说偷 key 反而是更麻烦、更容易留痕的路径，直接关掉才是理性选择。

保留的公共 API：configureLicense / getLicenseConfig / isLicensed /
validateLicense，以及 LicenseConfig / LicenseValidationResult / UsageStats
三个类型。后两个查询函数是只读的，不构成绕过入口。

被移除的函数注释本就写着 "for testing/debugging"，且 license.test.ts 一直是从
'./license' 内部导入，不依赖包根再导出——测试无需改动，15 例全绿。

影响面：已确认 mathcrowd-h5 / mathedu4all-site / omath.fun / mathcrowd-rst-lib /
landing-components 均未使用这些符号，下游升级无需改代码。

这只是抬高绕过成本、让内部机制不再是公开契约，并不能"防住"——服务端库的代码在
对方机器上跑，理论上防不住。让绕过留下痕迹的方案（许可证状态与渲染结果耦合）

## [3.1.6](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.1.5...v3.1.6) (2026-04-29)


### Features

* add agent skills for project automation ([1f0d8a0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/1f0d8a0f9e0a08e687f0c3b9f3b8bf6ab1121f9b))

## [3.1.5](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.1.4...v3.1.5) (2026-04-29)


### Features

* add title/aria options to tex2svg for SEO and accessibility ([ec00910](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/ec00910bec13a886b90a7b24057c30a1845bc4e6))

## [3.1.4](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.1.3...v3.1.4) (2026-04-10)


### Bug Fixes

* exclude .map files from npm package ([69a9436](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/69a9436b8742972cd10a8f9314092590b3fdddb8))
* prevent trigger-update race condition by fetching existing update-dependencies branch ([e3f0826](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/e3f0826f7a03e7ac2bc5af0a6e370beebb1a7f6f))
* rebase update-dependencies branch on main before updating ([a6709bb](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/a6709bbbd90362b6e8be302edf48aefcd4a359e5))
* upgrade trigger-update to semver-aware strategy and add release script ([3c0a5b2](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/3c0a5b257c354969040f5e07b995195a77d2ec07))


### Features

* add i18n locale support for built-in labels (zh/en) ([4bb0bf9](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/4bb0bf99f647ced1e6340a9c7ba672df412a0d2f))

## [3.1.3](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.1.2...v3.1.3) (2026-03-27)


### Bug Fixes

* **test:** 修复 Jest 测试无法正常退出的问题 ([922d5ec](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/922d5ecf32e710ecaa8063e8769dada613d0fee5))
* 修复 MathJax 内存泄漏问题 ([e7ad29d](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/e7ad29df760f69d0ebe6e1f312c1812d3fbbb856))


### Features

* **tooltip:** 重构 tooltip 扩展，图片链接改为可选项 ([fc33c0b](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/fc33c0bb1bccfdb0948b0806f9431b89e5b9aecf))

# [3.1.0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.0.1...v3.1.0) (2025-12-26)


### Performance Improvements

* optimize performance with singleton pattern and auto license config ([8a1f46c](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/8a1f46c69a75205f9498f3674df96bbbd4905d0d))

## [3.0.1](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v3.0.0...v3.0.1) (2025-12-26)


### Features

* **license:** add validation caching to improve performance ([220d21b](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/220d21b3937210752930c236b29731f13163190b))

# [3.0.0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v2.0.3...v3.0.0) (2025-12-25)


### Bug Fixes

* **build:** correct TypeScript declaration file bundling path ([cf98c84](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/cf98c84ffb811bda6de14b233664374ecfc08aba))
* **ci:** add contents write permission to release workflow ([9f4d3cc](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/9f4d3cc60d410a93f015796f3e6023f7098b982f))
* **ci:** remove tags-only restriction from github sync job ([5e54dd2](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/5e54dd2114cc67eab5d6bc019ad161052dbc1484))


### Features

* add Node.js-only license validation with browser exemption ([e767164](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/e767164129faedb29f32af9bd9aafa1da5c559a3))

## [2.0.3](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v2.0.2...v2.0.3) (2025-10-12)


### Bug Fixes

* **build:** preserve .gitignore in docs directory ([f9c1e79](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/f9c1e792c8d79311fa98c30eb6cb794cfaa870c6))
* **ci:** remove build steps from GitHub release workflow ([d3d74c6](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/d3d74c63706546c848d6a64f71dc4281cec76414))

## [2.0.2](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v2.0.1...v2.0.2) (2025-10-12)


### Bug Fixes

* fix demo missing demo.esm.js. ([5785ce0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/5785ce0270d9c2d1047e3e71bcb25ff9407352f2))

## [2.0.1](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.8.8...v2.0.1) (2025-10-04)

## [1.8.8](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.8.7...v1.8.8) (2025-09-10)

## [1.8.7](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.8.6...v1.8.7) (2025-07-23)


### Bug Fixes

* [#18](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/18) footnotes in table bug fixed. ([ec0e561](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/ec0e5610224b27362dcf9c7fce2751c8b332bd49))
* eslint timeout fixed. ([8d180e6](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/8d180e6061809c71d5604053b6f1a02151e8e25e))

## [1.8.6](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.8.5...v1.8.6) (2025-03-27)


### Bug Fixes

* rollup config. ([806e7d5](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/806e7d5e8f97d5ddb317e98ebdd0ca4817f6aa30))

## [1.8.5](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.8.4...v1.8.5) (2025-03-06)

## [1.8.4](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.8.3...v1.8.4) (2024-12-19)

## [1.8.3](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.8.2...v1.8.3) (2024-12-19)


### Features

* eslint upgraded to v9. ([806c4c1](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/806c4c15b02e8f18a09b8032be6c2d57e596ba0a))

## [1.8.2](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.8.1...v1.8.2) (2024-10-29)


### Features

* use span instead of div for tooltip. ([5373666](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/5373666707603b335384e57efa7257722dc42afb))

## [1.8.1](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.8.0...v1.8.1) (2024-10-29)


### Bug Fixes

* tooltips rule fixed. ([e663ad3](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/e663ad3493e3cc23b64a878fe4665c2fe5cfe3a5))


### Features

* tooltip trigger by click using checkbox. ([783f758](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/783f758fd61f9677ac9ba192c143aac1747f6bb7))

# [1.8.0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.7.11...v1.8.0) (2024-10-28)


### Features

* exts reorganized & tooltip supported. ([9a2f6c6](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/9a2f6c620220a25f4cbd29571e8f82e59c28662c))
* tokenizer/renderer/rules config reorgnized. ([7aa58d3](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/7aa58d38d2a93d52efe1657aeb19b22680b5346a))

## [1.7.11](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.7.10...v1.7.11) (2024-10-25)

## [1.7.10](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.7.9...v1.7.10) (2024-10-25)

## [1.7.9](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.7.8...v1.7.9) (2024-10-23)


### Features

* gallery extension added. ([c578412](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/c578412cc4ffab4226bfc068165e99f1dc631219))

## [1.7.8](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.7.7...v1.7.8) (2024-10-22)


### Features

* pacakge.json updated. ([356e1b0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/356e1b0b22b5307d09bc6ba977485caa835e5dd3))

## [1.7.7](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.7.6...v1.7.7) (2024-10-22)


### Bug Fixes

* [#10](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/10) do not show link when footnote not referenced. ([8ea8008](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/8ea80087c85f572cd9099eee227adb77143b2de9))

## [1.7.6](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.7.5...v1.7.6) (2024-10-22)


### Features

* add caption support to table. ([aca91fa](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/aca91fabb81fee9164fbbcca80ecc0683794e93d))
* add checkbox in list support. ([7d65c80](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/7d65c808f24a1415c0414e717de4bf240599860a))

## [1.7.5](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.7.3...v1.7.5) (2024-10-16)


### Bug Fixes

* render markdown in alert. ([75aae69](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/75aae69e42c2ca6927eb02baff8be074debcd087))


### Features

* alert icon updated. ([b674540](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/b674540f3b57fa96ef3e4827ee57bdd5cad75e45))

## [1.7.3](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.7.2...v1.7.3) (2024-09-26)


### Features

* alert syntax added. ([b52c5be](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/b52c5be2d5a1e5c9af7a63f39a08a74ff078fad2))

## [1.7.2](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.7.1...v1.7.2) (2024-09-25)


### Features

* classname added/updated. ([e51de90](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/e51de90064ed641a9b229c00e7695ce77df7f4e6))

## [1.7.1](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.7.0...v1.7.1) (2024-09-24)

# [1.7.0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.6.3...v1.7.0) (2024-09-24)

## [1.6.3](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.6.1...v1.6.3) (2024-09-24)


### Bug Fixes

* npm install command fixed. ([b0bea6d](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/b0bea6d48eafa1dcd361fc6b01ad8db84c24b2ff))

## [1.6.1](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.6.0...v1.6.1) (2024-09-20)


### Bug Fixes

* demo page links fixed. ([9b40d38](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/9b40d38a572ac1dd3c3dfdd70ed28d8072ab54c0))

# [1.6.0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.5.5...v1.6.0) (2024-09-20)


### Features

* web integration supported. ([487f2cc](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/487f2cccc4489c13329ca7181408818f107b3eda))

## [1.5.5](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.5.0...v1.5.5) (2024-09-18)


### Bug Fixes

* github ci updated. ([7481f32](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/7481f32b5b1f4fe64cf4ffa95f1ac2dd5a0109ca))


### Features

* support unnumbered theorem block. ([32cf3a0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/32cf3a0f44dfa0cf3797a16b2f7bc9104775f413))

# [1.5.0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.3.3...v1.5.0) (2024-09-04)

## [1.3.3](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.3.2...v1.3.3) (2024-08-14)


### Bug Fixes

* image size. [#7](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/7) ([4bf2f68](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/4bf2f680d61cf8084a2be66e5709d46509b3a1a0))

## [1.3.2](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.3.1...v1.3.2) (2024-08-08)


### Bug Fixes

* add 'px' to image size. ([7aacb77](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/7aacb77512d418652e5e6b194fbb7278ce447c1d))

## [1.3.1](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.2.2...v1.3.1) (2024-08-06)


### Features

* image resizable. ([986e236](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/986e2362e404e03f1358ad9da2892493111c70f3))
* project reorgnized. ([2d4b437](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/2d4b4374e9451e0236e8d609c26f19ebcdf09872))
* rollup livereload / highlight added. ([4b893bf](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/4b893bf535165a61821d89c0e341d5820473710d))

## [1.2.2](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.2.1...v1.2.2) (2024-08-01)

## [1.2.1](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/v1.2.0...v1.2.1) (2024-08-01)


### Bug Fixes

* ts error https://github.com/markedjs/marked/issues/3101 ([1991650](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/1991650e64c513adb97bb4d31b12f3d0ae10a352))

# [1.2.0](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/compare/3d84e4de2829de5ae4f03efc51eadc9b279eb775...v1.2.0) (2024-08-01)


### Bug Fixes

* demo page rollup ([4b52589](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/4b5258944d35b5dd962ead3c5fa3a129c897c0c8))
* footnote bug [#2](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/issues/2). ([6be6c7a](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/6be6c7a8b70be0dc75f9b342647ed99110655827))
* renderMarkdown/renderMarkdownCompact return value reorgnized. ([4a2df5f](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/4a2df5fa8fd092212cf0572a24f658f1d6147e77))
* use crypto and buffer in browser for demo. ([42fe470](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/42fe470f926049c88be5da33451a6eacd12b159d))


### Features

* br rules ignored. ([f57bf7e](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/f57bf7e86fc67f277343ad9a9e11a5e3fff58359))
* demo added. ([6bb7b4e](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/6bb7b4ecd8339169c3c8d6ed8dd20bb2f87fe3a2))
* fig caption supported. ([325c093](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/325c093ade1036addc9dd2435b52e0e8ed11ed68))
* generate theorem/solution block classname. ([1a9ddac](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/1a9ddac0be4fa84f9a653362aada5cc6b66d4e51))
* handle error for tex2svg ([6a43864](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/6a43864a5b93a628da0e20352db27679702909a9))
* theorem rewrited. ([c7190d9](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/c7190d90329bfabe133eb467fd62f436e005c8ac))
* trigger updating dependencies. ([a0d167b](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/a0d167b6de42fdfd5f3eb712d24bf926af3ce650))
* upgrade marked.js to v13 ([af45a2f](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/af45a2f90f207069df23f0da65ff7dab31155e24))
* use section instead of div. ([3d84e4d](https://cloud.mathcrowd.cn:2444/agile/frontend/mathcrowd-marked-lib/commits/3d84e4de2829de5ae4f03efc51eadc9b279eb775))
