rcli
=================

A new CLI generated with oclif


[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/rcli.svg)](https://npmjs.org/package/rcli)
[![Downloads/week](https://img.shields.io/npm/dw/rcli.svg)](https://npmjs.org/package/rcli)


<!-- toc -->
* [Usage](#usage)
* [Commands](#commands)
<!-- tocstop -->
# Usage
<!-- usage -->
```sh-session
$ npm install -g rcli
$ rcli COMMAND
running command...
$ rcli (--version)
rcli/0.0.0 linux-x64 node-v23.4.0
$ rcli --help [COMMAND]
USAGE
  $ rcli COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`rcli hello PERSON`](#rcli-hello-person)
* [`rcli hello world`](#rcli-hello-world)
* [`rcli help [COMMAND]`](#rcli-help-command)
* [`rcli plugins`](#rcli-plugins)
* [`rcli plugins add PLUGIN`](#rcli-plugins-add-plugin)
* [`rcli plugins:inspect PLUGIN...`](#rcli-pluginsinspect-plugin)
* [`rcli plugins install PLUGIN`](#rcli-plugins-install-plugin)
* [`rcli plugins link PATH`](#rcli-plugins-link-path)
* [`rcli plugins remove [PLUGIN]`](#rcli-plugins-remove-plugin)
* [`rcli plugins reset`](#rcli-plugins-reset)
* [`rcli plugins uninstall [PLUGIN]`](#rcli-plugins-uninstall-plugin)
* [`rcli plugins unlink [PLUGIN]`](#rcli-plugins-unlink-plugin)
* [`rcli plugins update`](#rcli-plugins-update)

## `rcli hello PERSON`

Say hello

```
USAGE
  $ rcli hello PERSON -f <value>

ARGUMENTS
  PERSON  Person to say hello to

FLAGS
  -f, --from=<value>  (required) Who is saying hello

DESCRIPTION
  Say hello

EXAMPLES
  $ rcli hello friend --from oclif
  hello friend from oclif! (./src/commands/hello/index.ts)
```

_See code: [src/commands/hello/index.ts](https://github.com/rafael-g-depaulo/rcli/blob/v0.0.0/src/commands/hello/index.ts)_

## `rcli hello world`

Say hello world

```
USAGE
  $ rcli hello world

DESCRIPTION
  Say hello world

EXAMPLES
  $ rcli hello world
  hello world! (./src/commands/hello/world.ts)
```

_See code: [src/commands/hello/world.ts](https://github.com/rafael-g-depaulo/rcli/blob/v0.0.0/src/commands/hello/world.ts)_

## `rcli help [COMMAND]`

Display help for rcli.

```
USAGE
  $ rcli help [COMMAND...] [-n]

ARGUMENTS
  [COMMAND...]  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for rcli.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/v6.2.34/src/commands/help.ts)_

## `rcli plugins`

List installed plugins.

```
USAGE
  $ rcli plugins [--json] [--core]

FLAGS
  --core  Show core plugins.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  List installed plugins.

EXAMPLES
  $ rcli plugins
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.52/src/commands/plugins/index.ts)_

## `rcli plugins add PLUGIN`

Installs a plugin into rcli.

```
USAGE
  $ rcli plugins add PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into rcli.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the RCLI_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the RCLI_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ rcli plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ rcli plugins add myplugin

  Install a plugin from a github url.

    $ rcli plugins add https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ rcli plugins add someuser/someplugin
```

## `rcli plugins:inspect PLUGIN...`

Displays installation properties of a plugin.

```
USAGE
  $ rcli plugins inspect PLUGIN...

ARGUMENTS
  PLUGIN...  [default: .] Plugin to inspect.

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Displays installation properties of a plugin.

EXAMPLES
  $ rcli plugins inspect myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.52/src/commands/plugins/inspect.ts)_

## `rcli plugins install PLUGIN`

Installs a plugin into rcli.

```
USAGE
  $ rcli plugins install PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into rcli.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the RCLI_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the RCLI_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ rcli plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ rcli plugins install myplugin

  Install a plugin from a github url.

    $ rcli plugins install https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ rcli plugins install someuser/someplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.52/src/commands/plugins/install.ts)_

## `rcli plugins link PATH`

Links a plugin into the CLI for development.

```
USAGE
  $ rcli plugins link PATH [-h] [--install] [-v]

ARGUMENTS
  PATH  [default: .] path to plugin

FLAGS
  -h, --help          Show CLI help.
  -v, --verbose
      --[no-]install  Install dependencies after linking the plugin.

DESCRIPTION
  Links a plugin into the CLI for development.

  Installation of a linked plugin will override a user-installed or core plugin.

  e.g. If you have a user-installed or core plugin that has a 'hello' command, installing a linked plugin with a 'hello'
  command will override the user-installed or core plugin implementation. This is useful for development work.


EXAMPLES
  $ rcli plugins link myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.52/src/commands/plugins/link.ts)_

## `rcli plugins remove [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ rcli plugins remove [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ rcli plugins unlink
  $ rcli plugins remove

EXAMPLES
  $ rcli plugins remove myplugin
```

## `rcli plugins reset`

Remove all user-installed and linked plugins.

```
USAGE
  $ rcli plugins reset [--hard] [--reinstall]

FLAGS
  --hard       Delete node_modules and package manager related files in addition to uninstalling plugins.
  --reinstall  Reinstall all plugins after uninstalling.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.52/src/commands/plugins/reset.ts)_

## `rcli plugins uninstall [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ rcli plugins uninstall [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ rcli plugins unlink
  $ rcli plugins remove

EXAMPLES
  $ rcli plugins uninstall myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.52/src/commands/plugins/uninstall.ts)_

## `rcli plugins unlink [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ rcli plugins unlink [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ rcli plugins unlink
  $ rcli plugins remove

EXAMPLES
  $ rcli plugins unlink myplugin
```

## `rcli plugins update`

Update installed plugins.

```
USAGE
  $ rcli plugins update [-h] [-v]

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Update installed plugins.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.52/src/commands/plugins/update.ts)_
<!-- commandsstop -->
