# Imsight installation

The [parent skill](../../../SKILL.md#bundled-runtime) owns the runtime and all sixteen subskills. Keep the entire `imsight-obsidian-wiki/` folder together, including hidden vault templates. Only its root `SKILL.md` is discoverable. The agent opens a selected `subskills/<name>/SKILL-MAIN.md` through that router. No Claude plugin, marketplace registration, hooks, or separate skill installation is needed.

## Separate user vault

Follow [Set up a vault](../SKILL-MAIN.md#set-up-a-vault) for `init` or `adopt`. Keep the vault outside the skill installation. Both commands preview changes before applying them and leave Git remotes alone.

For a requested browser preview, follow [Deploy the Quartz viewer](../../deploy-viewer/SKILL-MAIN.md). Keep its checkout and generated site in the user's separate viewer directory. Vault setup alone never installs Quartz.
