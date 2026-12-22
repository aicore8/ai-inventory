# Changelog

## [0.8.2](https://github.com/aicore8/ai-inventory/compare/v0.8.1...v0.8.2) (2026-12-22)


### Documentation

* menus, prompts and progress come from ai-lib ([d0f5a2e](https://github.com/aicore8/ai-inventory/commit/d0f5a2e3b7d05952fc00dadc708ce630ab8b8c78))
* **rules:** match the rules and notes to the current code ([3c70397](https://github.com/aicore8/ai-inventory/commit/3c703972a536d0f638fb60ffff5df1d3822c9287))

## [0.8.1](https://github.com/aicore8/ai-inventory/compare/v0.8.0...v0.8.1) (2026-12-16)


### Bug Fixes

* **stash:** RegisterStash reads Lua vector3 coords through lib readVec3, such stashes open at their place ([be9a79c](https://github.com/aicore8/ai-inventory/commit/be9a79cf10a7debfe812e6b687198d9edabf1b9e))


### Performance

* **ui:** ship the variable Inter and Unbounded fonts, 11 font files instead of 64 ([33ee936](https://github.com/aicore8/ai-inventory/commit/33ee936b3eae64983320885cf39f895c9c594e67))

## [0.8.0](https://github.com/aicore8/ai-inventory/compare/v0.7.0...v0.8.0) (2026-12-08)


### New Features

* **data:** tgiann-phone items (sim, invoice, pos_terminal), stores sell the phone item ([e1586f5](https://github.com/aicore8/ai-inventory/commit/e1586f5c72d06dedf538d4ad1a0e54160728fa97))

## [0.7.0](https://github.com/aicore8/ai-inventory/compare/v0.6.3...v0.7.0) (2026-11-28)


### New Features

* advanced lockpick item ([567872e](https://github.com/aicore8/ai-inventory/commit/567872e67b3a147cf4e037544cdd85064dd8116a))
* **inventory:** report players' item total changes to ai-core ([25c1f26](https://github.com/aicore8/ai-inventory/commit/25c1f2630fe2679199b642bd7bb3e7f703e436bc))
* **items:** handcuffs (ai-police soft cuffs), alias zipties ([c27a159](https://github.com/aicore8/ai-inventory/commit/c27a159947c338ce68306c59182bedb90df44e05))
* **items:** jerrycan (ai-fuel fuel can) ([d9e5c95](https://github.com/aicore8/ai-inventory/commit/d9e5c956218736b91c035c2391373fb4e486649e))
* megaphone item (picture from WHIP whip_voice) ([f216eca](https://github.com/aicore8/ai-inventory/commit/f216eca4a1995822fd402c021bfa5efc854ff90d))
* SavePlayerInventory writes one player's inventory now ([ea1bbd5](https://github.com/aicore8/ai-inventory/commit/ea1bbd5210e8b78d67f35ea1fdb6b6644cfd19ba))
* usable radio item ([b2b0560](https://github.com/aicore8/ai-inventory/commit/b2b0560ea337d735fac245b720967fd04c8c48cb))


### Bug Fixes

* a cuffed or downed player cannot open the inventory, move, drop, give, use or craft ([9f004a6](https://github.com/aicore8/ai-inventory/commit/9f004a62f91f608344197c37f8a56a687dd956ba))
* **crafting:** take the ingredients when the recipe finishes, not when it starts ([9f6ff5d](https://github.com/aicore8/ai-inventory/commit/9f6ff5d9ff03d54820ea34d8ac4fd280f089693c))
* hands check for buy, reload, detach and at the end of a use; bench access at the end of crafting ([d45b330](https://github.com/aicore8/ai-inventory/commit/d45b330eb821225a10bcfd67c0ec320d2aa3a748))
* inventory saves run one after another, SavePlayerInventory waits for the write in flight ([3f1e367](https://github.com/aicore8/ai-inventory/commit/3f1e36731923248d47016397fcdc3a1b620b5324))


### Documentation

* put the hands check note on the crafting line ([b944357](https://github.com/aicore8/ai-inventory/commit/b9443578ee06d6f8984e9fdb2b788e50adfb9ed3))

## [0.6.3](https://github.com/aicore8/ai-inventory/compare/v0.6.2...v0.6.3) (2026-11-18)


### Miscellaneous Chores

* rename aifivem to aicore8 (aicore8.com, github.com/aicore8, [@aicore8](https://github.com/aicore8) npm scope) ([a0c2bb9](https://github.com/aicore8/ai-inventory/commit/a0c2bb99e7aa68779bb5d558292608d0bad530d1))

## [0.6.2](https://github.com/aicore8/ai-inventory/compare/v0.6.1...v0.6.2) (2026-11-16)


### Bug Fixes

* **inventory:** no drop prop when the player left its range while the model loaded ([662f7b6](https://github.com/aicore8/ai-inventory/commit/662f7b623e2455de06288dd85cabb7eccb5fb282))

## [0.6.1](https://github.com/aicore8/ai-inventory/compare/v0.6.0...v0.6.1) (2026-11-15)


### Bug Fixes

* **web:** presses ease again, transition lists name the scale property the split utilities animate ([59d75d5](https://github.com/aicore8/ai-inventory/commit/59d75d590bb3e0df6afbab41b086cb93d6be7475))


### Code Refactoring

* **web:** individual translate / scale / rotate utilities instead of arbitrary transforms (CEF 144) ([6861a69](https://github.com/aicore8/ai-inventory/commit/6861a6993c7f794d07c00ec3d27642e9688d0ae4))

## [0.6.0](https://github.com/aicore8/ai-inventory/compare/v0.5.0...v0.6.0) (2026-11-05)


### New Features

* **data:** the eight sd-phone phone items, sold where a phone was sold ([16815c0](https://github.com/aicore8/ai-inventory/commit/16815c050dbc8bf365c9a789a8bcb9dea1d0a347))

## [0.5.0](https://github.com/aicore8/ai-inventory/compare/v0.4.2...v0.5.0) (2026-11-02)


### New Features

* **shops:** report wanted suspects to ai-police on a purchase ([1900dda](https://github.com/aicore8/ai-inventory/commit/1900dda43e54b092bfa75e5222e5074c394da571))
* **weapons:** add weapon durability and the weapon repair kit ([e5cd9e3](https://github.com/aicore8/ai-inventory/commit/e5cd9e39521b4b16ccd514bc09b2a2eb73205a57))


### Miscellaneous Chores

* **data:** write the new settings defaults and panel schemas ([a108199](https://github.com/aicore8/ai-inventory/commit/a108199175bccd67e17b2395bf502de23be0b153))

## [0.4.2](https://github.com/aicore8/ai-inventory/compare/v0.4.1...v0.4.2) (2026-11-02)


### Documentation

* install from the release zip ([47e6482](https://github.com/aicore8/ai-inventory/commit/47e64826593a5b80eda7a572c773ef880379d712))


### Miscellaneous Chores

* build files are no longer in git, the release zip carries them ([947ad2a](https://github.com/aicore8/ai-inventory/commit/947ad2a52f0fe34cc84fd214e32ebadec38c7245))

## [0.4.1](https://github.com/aicore8/ai-inventory/compare/v0.4.0...v0.4.1) (2026-11-02)


### Bug Fixes

* **build:** keep the web build in dist/ so release zips have the NUI ([32eb734](https://github.com/aicore8/ai-inventory/commit/32eb7343ea22c3e42e05c4a741211a3dc3eabbd9))


### Code Refactoring

* import the shared packages from [@aicore8](https://github.com/aicore8) ([21fb881](https://github.com/aicore8/ai-inventory/commit/21fb88181bb967d76c75b63434e5affe5d6a4332))

## [0.4.0](https://github.com/aicore8/ai-inventory/compare/v0.3.0...v0.4.0) (2026-11-01)


### New Features

* **inventory:** CanCarryItems export, several items checked together ([b5a13b0](https://github.com/aicore8/ai-inventory/commit/b5a13b0c5f0ab6bca36a7ec40ba1c43ec3ebf13c))
* **inventory:** report the player's item total changes as ox_inventory:itemCount ([fba45be](https://github.com/aicore8/ai-inventory/commit/fba45be7ac2b3b5e6c49195abac248e66cbbff13))

## [0.3.0](https://github.com/aicore8/ai-inventory/compare/v0.2.1...v0.3.0) (2026-11-01)


### New Features

* **inventory:** SetMetadata and SetMaxWeight exports; open screens follow a new weight limit ([4eefd74](https://github.com/aicore8/ai-inventory/commit/4eefd7457079afd5ad5d8d6e254712902f1135fc))


### Code Refactoring

* feature folders, side entries that only import, panel schema per tab ([d38c744](https://github.com/aicore8/ai-inventory/commit/d38c744e4f721c9e8faff2f9a9fc6becf939742f))

## [0.2.1](https://github.com/aicore8/ai-inventory/compare/v0.2.0...v0.2.1) (2026-10-31)


### Miscellaneous Chores

* rebuild with the current lib ([26a7f09](https://github.com/aicore8/ai-inventory/commit/26a7f09e96d404819c05bc78019bee17cbecba71))

## [0.2.0](https://github.com/aicore8/ai-inventory/compare/v0.1.0...v0.2.0) (2026-10-31)


### New Features

* script shops for the shop layer ([43307a3](https://github.com/aicore8/ai-inventory/commit/43307a3acc070578a9804c6176f35d5ea88e8102))


### Bug Fixes

* fixed NUI layer (notifications on top, police alerts over the HUD) ([6d30db9](https://github.com/aicore8/ai-inventory/commit/6d30db9afe6fbd81cfa4bc21133c5359070bcb9e))


### Miscellaneous Chores

* rebuild with the current lib ([c38d3b7](https://github.com/aicore8/ai-inventory/commit/c38d3b729ce28dbfbbb70b5c275664451911370c))
* rebuild with the current lib ([b58cae1](https://github.com/aicore8/ai-inventory/commit/b58cae14b8d1d1da09ab80f18adb4b47d7add825))
* rebuild with the current lib ([8980a26](https://github.com/aicore8/ai-inventory/commit/8980a264ac8540da2d9fdbb2404ef89a55368b4f))
* rebuild with the current lib ([26891e4](https://github.com/aicore8/ai-inventory/commit/26891e42a37cb563eb627ffcb989475527d237c7))
