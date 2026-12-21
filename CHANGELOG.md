# Changelog

## [2.0.2](https://github.com/diplodoc-platform/translation/compare/v2.0.1...v2.0.2) (2026-12-21)


### Bug Fixes

* **deps:** update @diplodoc/ajv to 0.16.0 ([5b6f747](https://github.com/diplodoc-platform/translation/commit/5b6f747d909ee4a573b886a84ceae1c52d945ea1))
* **deps:** update fast-uri to 3.1.9 ([5376be5](https://github.com/diplodoc-platform/translation/commit/5376be5e6ca01dd7f06ef3b80f5e7a4eb6d3ceb7))

## [2.0.1](https://github.com/diplodoc-platform/translation/compare/v2.0.0...v2.0.1) (2026-12-04)


### Bug Fixes

* markdown comments ([#316](https://github.com/diplodoc-platform/translation/issues/316)) ([1d2f09c](https://github.com/diplodoc-platform/translation/commit/1d2f09c3de35ad4ac295271031848728016c0107))

## [2.0.0](https://github.com/diplodoc-platform/translation/compare/v1.10.5...v2.0.0) (2026-12-01)


### ⚠ BREAKING CHANGES

* **translation:** Translation requires Markdown-it 15 and uses Transform 5. Existing supported Markdown syntax continues to round-trip through XLIFF.

### Features

* **translation:** adopt Transform 5 and Markdown-it 15 ([d31320f](https://github.com/diplodoc-platform/translation/commit/d31320f0fc222331fadbf6a9063be48d127a74f6))


### Bug Fixes

* **deps:** keep the Markdown-it development range aligned with its peer ([404f293](https://github.com/diplodoc-platform/translation/commit/404f2933626c1574d532d34150aa7acf90903bb4))

## [1.10.5](https://github.com/diplodoc-platform/translation/compare/v1.10.4...v1.10.5) (2026-11-24)


### Bug Fixes

* **deps:** Update @diplodoc/file-extension@0.2.8 ([3bbb0ad](https://github.com/diplodoc-platform/translation/commit/3bbb0ada805ac5c2e1ed0d937b4dc1c53471edba))
* preserve file name quotes and multiline Markdown containers ([060a075](https://github.com/diplodoc-platform/translation/commit/060a075f2f8d9a54a656e35f05c03ef9963f5816))
* preserve Liquid variables in translated file names ([b168c24](https://github.com/diplodoc-platform/translation/commit/b168c2430f462256262644802f815f1d640db3bd))
* preserve text after file names ending in whitespace ([9863a3e](https://github.com/diplodoc-platform/translation/commit/9863a3e8e0128de0c1fc290ab8f1587e1b27b16a))

## [1.10.4](https://github.com/diplodoc-platform/translation/compare/v1.10.3...v1.10.4) (2026-11-23)


### Bug Fixes

* **deps:** Update @diplodoc/transform@4.78.14 ([a839e8d](https://github.com/diplodoc-platform/translation/commit/a839e8d3b8691ce72737b3f7cb23d4a04f2f8119))

## [1.10.3](https://github.com/diplodoc-platform/translation/compare/v1.10.2...v1.10.3) (2026-11-09)


### Bug Fixes

* **deps:** align patched transitive dependencies and pin policy ([7ca7223](https://github.com/diplodoc-platform/translation/commit/7ca72239d1e65a35c6ce2e2c43df128129f99c3c))
* **deps:** pin a consistent runtime baseline for candidate train ([f121a96](https://github.com/diplodoc-platform/translation/commit/f121a96c097ab6bc1a788587c60746d5bd8d35ab))

## [1.10.2](https://github.com/diplodoc-platform/translation/compare/v1.10.1...v1.10.2) (2026-10-28)


### Bug Fixes

* **deps:** Update @diplodoc/ajv@0.11.0, @diplodoc/transform@4.78.11 ([e6e586a](https://github.com/diplodoc-platform/translation/commit/e6e586a2fa89833e4557336b8d04c50f55e4f7f8))

## [1.10.1](https://github.com/diplodoc-platform/translation/compare/v1.10.0...v1.10.1) (2026-09-29)


### Bug Fixes

* extract and safely compose wide-table titles ([53ac464](https://github.com/diplodoc-platform/translation/commit/53ac4644f7b1d24cfe541ada2d2004eebd5d9353))
* validate wide-table titles against YFM attribute syntax ([8582c84](https://github.com/diplodoc-platform/translation/commit/8582c842acde633d998b5600797f46c69812fe8e))

## [1.10.0](https://github.com/diplodoc-platform/translation/compare/v1.9.1...v1.10.0) (2026-09-25)


### Features

* report page-constructor blocks left untranslated in extract warnings DOCSTOOLS-6834 ([1301890](https://github.com/diplodoc-platform/translation/commit/1301890ebc096e4ee500c199b4da5a9940f685be))


### Bug Fixes

* extract page-constructor blocks with liquid conditions between items DOCSTOOLS-6834 ([5e181f0](https://github.com/diplodoc-platform/translation/commit/5e181f031dafe52fc7cb71ea6717ee52fb4d99de))
* type page-constructor condition test options as literals ([9f92d92](https://github.com/diplodoc-platform/translation/commit/9f92d927ec488bf09398c86df6d15b47c8e7e7e3))

## [1.9.1](https://github.com/diplodoc-platform/translation/compare/v1.9.0...v1.9.1) (2026-09-24)


### Bug Fixes

* ask the sentenizer about abbreviations before inline code DOCSTOOLS-6830 ([41c307f](https://github.com/diplodoc-platform/translation/commit/41c307fc72815a12bc54eb4a1172aa9c556bbbe0))
* cover markup and sentence breaks around inline code in compact mode with tests DOCSTOOLS-6830 ([e164aa5](https://github.com/diplodoc-platform/translation/commit/e164aa5d449fe191794954a3531e98f0f833fa29))
* keep edge markup inside compact units and split before inline code DOCSTOOLS-6830 ([5968959](https://github.com/diplodoc-platform/translation/commit/5968959959e9cc40cf087b36932b83bfc1e07d1b))
* keep non-compact output unchanged and treat etc. as an abbreviation DOCSTOOLS-6830 ([6dd50d7](https://github.com/diplodoc-platform/translation/commit/6dd50d7236c73abde842a9a23db90a7b52365a1d))
* keep title links in the skeleton and tighten sentence breaks before code DOCSTOOLS-6830 ([321f792](https://github.com/diplodoc-platform/translation/commit/321f792d1475ec73b46799fd2c8e4dc8214d0f94))
* unescape variables in inline include markup ([d2c2ed0](https://github.com/diplodoc-platform/translation/commit/d2c2ed0b5d43a13921ec052992fad907a1e3edb8))

## [1.9.0](https://github.com/diplodoc-platform/translation/compare/v1.8.0...v1.9.0) (2026-09-22)


### Features

* adaptive code mode with comments of any language and mermaid labels DOCSTOOLS-6809 ([b803077](https://github.com/diplodoc-platform/translation/commit/b803077ffcf57d977f978af38a95b965f25e5225))


### Bug Fixes

* drop the per-document id reset now covered by the per-unit one ([a756652](https://github.com/diplodoc-platform/translation/commit/a7566524d07aa632d0191adc76b6cf276727f8d2))
* make unit-local placeholder ids an extract option ([aa82131](https://github.com/diplodoc-platform/translation/commit/aa82131e22500ced1e62f9e6c425ca84f48be534))
* restart placeholder ids for every unit ([df69603](https://github.com/diplodoc-platform/translation/commit/df69603b48968747b8f394d347d3055256c09cd5))

## [1.8.0](https://github.com/diplodoc-platform/translation/compare/v1.7.32...v1.8.0) (2026-09-15)


### Features

* preserve audience visibility blocks DOCSTOOLS-6553 ([fd98759](https://github.com/diplodoc-platform/translation/commit/fd9875934afb6ae4afde8854ca00dce4b9a86033))


### Bug Fixes

* **translation:** preserve invalid visibility content DOCSTOOLS-6553 ([f1bd976](https://github.com/diplodoc-platform/translation/commit/f1bd976a4b5dba62c3e60c2ab9f2676532e827f0))

## [1.7.32](https://github.com/diplodoc-platform/translation/compare/v1.7.31...v1.7.32) (2026-08-27)


### Bug Fixes

* **deps:** Update @diplodoc/transform@4.77.15 ([f3dbcbb](https://github.com/diplodoc-platform/translation/commit/f3dbcbb13eae49aa7faa7c58a28b82fe67c68b4d))

## [1.7.31](https://github.com/diplodoc-platform/translation/compare/v1.7.30...v1.7.31) (2026-08-25)


### Bug Fixes

* reset placeholder id sequences per extracted document ([b8131c1](https://github.com/diplodoc-platform/translation/commit/b8131c12f2b3347dcf626b2db22d2c979481911f))
* satisfy import/order in api/index.ts ([d69b930](https://github.com/diplodoc-platform/translation/commit/d69b9305d004410f1ad91778f99f508500c536c5))

## [1.7.30](https://github.com/diplodoc-platform/translation/compare/v1.7.29...v1.7.30) (2026-08-07)


### Bug Fixes

* address sonar findings in page-constructor rule ([653050f](https://github.com/diplodoc-platform/translation/commit/653050fac5e0fb6238e15236a4307f27539cdfe5))
* anchor page-constructor values by exact node positions ([cc15bd7](https://github.com/diplodoc-platform/translation/commit/cc15bd7a6c2cfb45087413807a6e6d7011a80d13))
* anchor page-constructor values to their own occurrences ([0b6a041](https://github.com/diplodoc-platform/translation/commit/0b6a04142ed74877ec0fabd4628f57d50f8f42ac))
* extract page-constructor blocks schema-aware instead of as raw markdown ([12266fb](https://github.com/diplodoc-platform/translation/commit/12266fbdcef0669200fc81c2ba4e0c775c675b64))


### Performance Improvements

* compile the page-constructor schema without codegen optimization ([21a0aff](https://github.com/diplodoc-platform/translation/commit/21a0aff612fb1dc1571ce872c4ffb3ddb002e3b5))

## [1.7.29](https://github.com/diplodoc-platform/translation/compare/v1.7.28...v1.7.29) (2026-08-07)


### Bug Fixes

* Upgrade typescript to 5.9.3 DOCSTOOLS-6357 ([8a18120](https://github.com/diplodoc-platform/translation/commit/8a1812061e999ba280aa293362e2c631bacb656a))
* Upgrade typescript to 6.0.3 DOCSTOOLS-6359 ([f1edead](https://github.com/diplodoc-platform/translation/commit/f1edead16816064481f0626334f90af698cecae6))

## [1.7.28](https://github.com/diplodoc-platform/translation/compare/v1.7.27...v1.7.28) (2026-07-24)


### Bug Fixes

* **deps:** Update @diplodoc/transform@4.77.5 ([#268](https://github.com/diplodoc-platform/translation/issues/268)) ([96937fa](https://github.com/diplodoc-platform/translation/commit/96937fa683fdf0ff1cabc107987787648b51c0e5))

## [1.7.27](https://github.com/diplodoc-platform/translation/compare/v1.7.26...v1.7.27) (2026-07-22)


### Bug Fixes

* **deps:** Update @diplodoc/transform@4.77.3 ([#266](https://github.com/diplodoc-platform/translation/issues/266)) ([db2ff0c](https://github.com/diplodoc-platform/translation/commit/db2ff0cc27038d6cf3ea8872ef47a15b37975447))

## [1.7.26](https://github.com/diplodoc-platform/translation/compare/v1.7.25...v1.7.26) (2026-07-02)


### Bug Fixes

* README.MD ([eea159e](https://github.com/diplodoc-platform/translation/commit/eea159e7a3d42380a0ffa59fe67f377786e66e5d))

## [1.7.25](https://github.com/diplodoc-platform/translation/compare/v1.7.24...v1.7.25) (2026-06-26)


### Bug Fixes

* code block spaces ([4821132](https://github.com/diplodoc-platform/translation/commit/482113249783d014e79385e7939370319a655c52))

## [1.7.24](https://github.com/diplodoc-platform/translation/compare/v1.7.23...v1.7.24) (2026-05-28)


### Bug Fixes

* **deps:** Update @diplodoc/directive@0.3.4 ([#249](https://github.com/diplodoc-platform/translation/issues/249)) ([6b3b621](https://github.com/diplodoc-platform/translation/commit/6b3b6211bea29557ee5744664f993e5159ee8c23))
* **deps:** Update @diplodoc/sentenizer@0.0.10 ([#250](https://github.com/diplodoc-platform/translation/issues/250)) ([9ca446a](https://github.com/diplodoc-platform/translation/commit/9ca446ab9c0921b13b586cd87bf0a747fbaf8910))
* **deps:** Update @diplodoc/transform@4.75.4 ([#252](https://github.com/diplodoc-platform/translation/issues/252)) ([9df48d8](https://github.com/diplodoc-platform/translation/commit/9df48d8def8c85fd9537afddda3407c22c457d18))

## [1.7.23](https://github.com/diplodoc-platform/translation/compare/v1.7.22...v1.7.23) (2026-05-28)


### Bug Fixes

* **deps:** updated node to 24 ([#247](https://github.com/diplodoc-platform/translation/issues/247)) ([8308fef](https://github.com/diplodoc-platform/translation/commit/8308fef65005207c9b32920453141c5b8c06bba4))

## [1.7.22](https://github.com/diplodoc-platform/translation/compare/v1.7.21...v1.7.22) (2026-05-21)


### Bug Fixes

* translate=no for nested code blocks ([24dd656](https://github.com/diplodoc-platform/translation/commit/24dd6563bbc8cdc77bb3e053b17da26ff59f27cb))

## [1.7.21](https://github.com/diplodoc-platform/translation/compare/v1.7.20...v1.7.21) (2026-04-06)


### Bug Fixes

* bump node ([a7f7601](https://github.com/diplodoc-platform/translation/commit/a7f76019009108160d5f97857a0ae5e027e5c12e))

## [1.7.20](https://github.com/diplodoc-platform/translation/compare/v1.7.19...v1.7.20) (2026-04-06)


### Bug Fixes

* img md attributes parsing ([45e065b](https://github.com/diplodoc-platform/translation/commit/45e065b4cf3c3bc7fb2e1dec27f6d635d9a1d25f))
* **translation:** add json-schema types for typecheck ([64df582](https://github.com/diplodoc-platform/translation/commit/64df58272e45cf2bcd74d27c20afae0a6689ffec))
* update hooks ([2606585](https://github.com/diplodoc-platform/translation/commit/26065858cc96a39f1f48ee16b0ee01f22ed3b640))

## [1.7.19](https://github.com/diplodoc-platform/translation/compare/v1.7.18...v1.7.19) (2025-11-14)


### Bug Fixes

* json compose ([7e17382](https://github.com/diplodoc-platform/translation/commit/7e17382aeb2b4f3da6846807f755d20f9ab3268b))

## [1.7.18](https://github.com/diplodoc-platform/translation/compare/v1.7.17...v1.7.18) (2025-09-12)


### Bug Fixes

* update version actions, node 22 ([4bef86a](https://github.com/diplodoc-platform/translation/commit/4bef86ad704ad8e2fb60623e8ac52561783446e8))

## [1.7.17](https://github.com/diplodoc-platform/translation/compare/v1.7.16...v1.7.17) (2025-07-02)


### Bug Fixes

* change regexp for search list xliff tokens ([874c9e6](https://github.com/diplodoc-platform/translation/commit/874c9e680734799a28ef40408dd8fa94ef2c8070))

## [1.7.16](https://github.com/diplodoc-platform/translation/compare/v1.7.15...v1.7.16) (2025-07-02)


### Bug Fixes

* add no-translate directive, rules ([4ab6913](https://github.com/diplodoc-platform/translation/commit/4ab6913577ad65ee0044489a18383b9237979434))
* escape linebreak in xliff attribute ([1ae2893](https://github.com/diplodoc-platform/translation/commit/1ae2893a451f843a427033a000998a4a6d46e668))

## [1.7.15](https://github.com/diplodoc-platform/translation/compare/v1.7.14...v1.7.15) (2025-06-19)


### Bug Fixes

* add sourcemap in build config ([23220fc](https://github.com/diplodoc-platform/translation/commit/23220fc9b1155b376d85f8c279e90d239474b5ed))
* trim by all types spaces ([b60d418](https://github.com/diplodoc-platform/translation/commit/b60d418212e9c0fefa71bab09cc474cfc47cc567))

## [1.7.14](https://github.com/diplodoc-platform/translation/compare/v1.7.13...v1.7.14) (2025-06-18)


### Bug Fixes

* support vars in include title ([caebc10](https://github.com/diplodoc-platform/translation/commit/caebc1061d10293f1f0a85ca07d7f87331174e93))

## [1.7.13](https://github.com/diplodoc-platform/translation/compare/v1.7.12...v1.7.13) (2025-06-17)


### Bug Fixes

* ignore sentense in inline codeblock ([4fa7966](https://github.com/diplodoc-platform/translation/commit/4fa7966d1d668b959873a6218bdc6156352d3634))

## [1.7.12](https://github.com/diplodoc-platform/translation/compare/v1.7.11...v1.7.12) (2025-06-16)


### Bug Fixes

* another solve ([2ffbbd2](https://github.com/diplodoc-platform/translation/commit/2ffbbd2289eec69e4724cd51664ba37e794b7444))
* set search window for code block ([2ffbbd2](https://github.com/diplodoc-platform/translation/commit/2ffbbd2289eec69e4724cd51664ba37e794b7444))

## [1.7.11](https://github.com/diplodoc-platform/translation/compare/v1.7.10...v1.7.11) (2025-05-16)


### Bug Fixes

* fix code block translation ([5327496](https://github.com/diplodoc-platform/translation/commit/53274963d248efb5de83b37e1edeb73b65d98fd9))

## [1.7.10](https://github.com/diplodoc-platform/translation/compare/v1.7.9...v1.7.10) (2025-05-14)


### Bug Fixes

* link with nested braces ([2fa54f9](https://github.com/diplodoc-platform/translation/commit/2fa54f98d4a43186020c4e74b51308f17659b210))

## [1.7.9](https://github.com/diplodoc-platform/translation/compare/v1.7.8...v1.7.9) (2025-05-07)


### Bug Fixes

* translate html insertion inside code_block ([d36e717](https://github.com/diplodoc-platform/translation/commit/d36e7171575cf591b1256895b73e885f85cb57f1))

## [1.7.8](https://github.com/diplodoc-platform/translation/compare/v1.7.7...v1.7.8) (2025-04-18)


### Bug Fixes

* segmentation inside links ([f016add](https://github.com/diplodoc-platform/translation/commit/f016addf6a68cd9118a87e7c783b6836ec5cab5a))

## [1.7.7](https://github.com/diplodoc-platform/translation/compare/v1.7.6...v1.7.7) (2025-04-17)


### Bug Fixes

* temp ([0ddf340](https://github.com/diplodoc-platform/translation/commit/0ddf340df212da3d2814ad3f789d2dc7cc88bc02))

## [1.7.6](https://github.com/diplodoc-platform/translation/compare/v1.7.5...v1.7.6) (2025-03-31)


### Bug Fixes

* fix auto translate compose error ([67d0ce1](https://github.com/diplodoc-platform/translation/commit/67d0ce13d96ab24907db7679899d262fe73ad546))

## [1.7.5](https://github.com/diplodoc-platform/translation/compare/v1.7.4...v1.7.5) (2025-03-17)


### Bug Fixes

* fix nbsp case with empty image link ([f32b8cc](https://github.com/diplodoc-platform/translation/commit/f32b8cc3156e0cb68e1d5eff8fb7447379520c84))

## [1.7.4](https://github.com/diplodoc-platform/translation/compare/v1.7.3...v1.7.4) (2025-03-03)


### Bug Fixes

* Move diplodoc/lint to dev deps ([d451d58](https://github.com/diplodoc-platform/translation/commit/d451d58c3b463ee3ed17b6f1d4abf8b8a839bb51))

## [1.7.3](https://github.com/diplodoc-platform/translation/compare/v1.7.2...v1.7.3) (2025-03-03)


### Bug Fixes

* fix link breaks between sentences ([703a132](https://github.com/diplodoc-platform/translation/commit/703a132ded5cf23bc43a285fa8811fa96a7755eb))

## [1.7.2](https://github.com/diplodoc-platform/translation/compare/v1.7.1...v1.7.2) (2025-02-27)


### Bug Fixes

* add code block to xliff ([ca0b07b](https://github.com/diplodoc-platform/translation/commit/ca0b07b3de6bf9553900861204d636c70250f9f9))

## [1.7.1](https://github.com/diplodoc-platform/translation/compare/v1.7.0...v1.7.1) (2025-02-20)


### Bug Fixes

* parents without attribs ([2b415d7](https://github.com/diplodoc-platform/translation/commit/2b415d7050a60ac2e5847f438f29dea0106e455b))

## [1.7.0](https://github.com/diplodoc-platform/translation/compare/v1.6.0...v1.7.0) (2025-01-31)


### Features

* add verbose error text on token not found exception ([9b98a03](https://github.com/diplodoc-platform/translation/commit/9b98a030aae58dba424a69f845cf1326c38cf425))
* make trans-unit id mapping ([00ce500](https://github.com/diplodoc-platform/translation/commit/00ce50064ecfbdb92157c4dcd46fc538c4d9de1d))

## [1.6.0](https://github.com/diplodoc-platform/translation/compare/v1.5.1...v1.6.0) (2025-01-29)


### Features

* add optional schema list param ([e77bf49](https://github.com/diplodoc-platform/translation/commit/e77bf4920280f4ab82534d3c1501587c5503aaa3))

## [1.5.1](https://github.com/diplodoc-platform/translation/compare/v1.5.0...v1.5.1) (2024-12-02)


### Bug Fixes

* fix code translation ([0378772](https://github.com/diplodoc-platform/translation/commit/0378772b1a41cd35c06395e9d48e9244198d07fb))
* fix window close after error ([5c3978d](https://github.com/diplodoc-platform/translation/commit/5c3978db2134641460c8d97cd91927aeae399c07))
* Handle multiple segments in paired markup ([0faf216](https://github.com/diplodoc-platform/translation/commit/0faf2164e3a95f51276c5e8412aaa3b40cfe9d84))
* Handle unclosed paired markup ([1979afe](https://github.com/diplodoc-platform/translation/commit/1979afeaec10549e501a65ceef94e0a653ea4591))

## [1.5.0](https://github.com/diplodoc-platform/translation/compare/v1.4.4...v1.5.0) (2024-11-13)


### Features

* extend setupAjv options ([8044163](https://github.com/diplodoc-platform/translation/commit/8044163c8ff9d541cf7d0388d5b96c692d231969))

## [1.4.4](https://github.com/diplodoc-platform/translation/compare/v1.4.3...v1.4.4) (2024-09-03)


### Bug Fixes

* Fix heading anchors handling ([ef064de](https://github.com/diplodoc-platform/translation/commit/ef064de97a703cbda9542a6175cd3921690b6610))

## [1.4.3](https://github.com/diplodoc-platform/translation/compare/v1.4.2...v1.4.3) (2024-09-02)


### Bug Fixes

* Add xml:space="preserve" ([e5cca65](https://github.com/diplodoc-platform/translation/commit/e5cca6526a6a81fde26d9b2c857a4a8534d2c5af))
* Extends `tabs` markup regexp ([9a624c1](https://github.com/diplodoc-platform/translation/commit/9a624c164e276111a132c7f5efc9dcb924613b08))
* Handle linebreaks on &lt;br&gt; ([5797c0b](https://github.com/diplodoc-platform/translation/commit/5797c0b99117d08b91e654ef533eeedaf0601e01))
* Handle nbsp in lists ([72a5861](https://github.com/diplodoc-platform/translation/commit/72a58619aecbf9be5df605f8cc806358b85cb155))
* Improve error reporting ([56572eb](https://github.com/diplodoc-platform/translation/commit/56572eb05a8baf0b03320d990ce59d521764c472))

## [1.4.2](https://github.com/diplodoc-platform/translation/compare/v1.4.1...v1.4.2) (2024-08-14)


### Bug Fixes

* Fix html translation bugs ([b59a105](https://github.com/diplodoc-platform/translation/commit/b59a1057fab70dd96830fb0e2b19bd7c74c17e95))

## [1.4.1](https://github.com/diplodoc-platform/translation/compare/v1.4.0...v1.4.1) (2024-07-12)


### Bug Fixes

* Handle deflist ([1d1af38](https://github.com/diplodoc-platform/translation/commit/1d1af38b316493528eaa409d6cb3e4cdb0017ebb))
* Handle liquid elsif ([25420b7](https://github.com/diplodoc-platform/translation/commit/25420b7d34f5f6a3815886c1c89c68f2d6ba24c1))
* Handle liquid inside html ([a7db697](https://github.com/diplodoc-platform/translation/commit/a7db69739bd3b41f1a0abedf536023220a2425fa))

## [1.4.0](https://github.com/diplodoc-platform/translation/compare/v1.3.4...v1.4.0) (2024-07-09)


### Features

* Expose CriticalProcessingError ([d5d5780](https://github.com/diplodoc-platform/translation/commit/d5d5780d02c919f91c548e222d07ce0d9d8d154a))

## [1.3.4](https://github.com/diplodoc-platform/translation/compare/v1.3.3...v1.3.4) (2024-07-08)


### Bug Fixes

* Fix autoclosing html tags ([6752993](https://github.com/diplodoc-platform/translation/commit/67529930603985e465767040bc7e3196f253f2d3))
* Fix inline includes handling ([90781fc](https://github.com/diplodoc-platform/translation/commit/90781fc59be6311ec4570242200c45c5e94f3b30))
* Fix sparsed variables handling in links ([978c77d](https://github.com/diplodoc-platform/translation/commit/978c77dd8b511517a39621a657016c55a4bb4dbc))
* Handle empty images in lists ([fbba2b1](https://github.com/diplodoc-platform/translation/commit/fbba2b166b881a5a3f096467edcf52d218b03d8d))
* Handle terms ([3fca249](https://github.com/diplodoc-platform/translation/commit/3fca249f2dcae1f6abb82d00c396f444261ea01a))
* Handle variables in link and image titles ([04ff589](https://github.com/diplodoc-platform/translation/commit/04ff5894551f36c1830f2883475ab76669489556))
* Improve error messaging ([bc919a0](https://github.com/diplodoc-platform/translation/commit/bc919a0fae67245fcb0d0e3c90ffd9c53e9f3dbf))
* Remove useless composite units from json translation ([806b3a1](https://github.com/diplodoc-platform/translation/commit/806b3a1c51608568311b878c87548e2fc440a7d7))

## [1.3.3](https://github.com/diplodoc-platform/translation/compare/v1.3.2...v1.3.3) (2024-06-24)


### Bug Fixes

* Fix tests ([ff2a66e](https://github.com/diplodoc-platform/translation/commit/ff2a66eafeb0e71cdc8861aacab4befd8ada9faa))

## [1.3.2](https://github.com/diplodoc-platform/translation/compare/v1.3.1...v1.3.2) (2024-06-24)


### Bug Fixes

* Fix some segmentation errors ([09979dd](https://github.com/diplodoc-platform/translation/commit/09979dd237e3a7e3c7d9eb6d2db032ba73c53241))
* Fix tests ([696011c](https://github.com/diplodoc-platform/translation/commit/696011cd96b82975f54d958e6d2370746303e36e))

## [1.3.1](https://github.com/diplodoc-platform/translation/compare/v1.3.0...v1.3.1) (2024-06-20)


### Bug Fixes

* Fix circular refs for ajv ([0f86389](https://github.com/diplodoc-platform/translation/commit/0f86389efa7627513f234e377594c0268290e6c4))

## [1.3.0](https://github.com/diplodoc-platform/translation/compare/v1.2.1...v1.3.0) (2024-06-19)


### Features

* Reimplement json circular refs resolving ([ca6d481](https://github.com/diplodoc-platform/translation/commit/ca6d481345cf8e06e96f3580cace80f0e4528cc1))


### Bug Fixes

* Add required id param to xliff g and x elements ([211b5ce](https://github.com/diplodoc-platform/translation/commit/211b5ce7b8f7439b30d7c847e3370c5f6c32c9b1))
* Fix circular refs processing ([c7bd3e7](https://github.com/diplodoc-platform/translation/commit/c7bd3e7631946632a45ae78d023268435143a25e))
* Rename equivText to equiv-text for xliff g element ([e9d2272](https://github.com/diplodoc-platform/translation/commit/e9d227266a6a82415102fd2a4f70d7f8323c952f))
* Unlink hidden circular refs ([a1c13da](https://github.com/diplodoc-platform/translation/commit/a1c13da42044bea8669b37dd1649d89dd7fe14ce))

## [1.2.1](https://github.com/diplodoc-platform/translation/compare/v1.2.0...v1.2.1) (2024-04-09)


### Bug Fixes

* Fix code block processing ([4349c49](https://github.com/diplodoc-platform/translation/commit/4349c49849626db7dd64ecaa963f82b0e824676d))
