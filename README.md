# Dotfiles

My local development dotfiles and configuration.

Initial configuration based on [thoughtbot/dotfiles].

## System requirements

- `bash`
- `curl`

## Installation

1. Clone the repository into `.dotfiles`
1. Execute `./setup`

## Glow: iA Writer and Koda themes

Two Glamour styles live in `config/glow/`: `ia-writer-light.json` for light
terminals and `ia-writer-dark.json` for dark terminals. They use neutral text,
bold headings without Markdown prefixes, muted quotes, blue links, and restrained
code highlighting. The palette is an interpretation, not an official iA theme.

`koda-light.json` and `koda-dark.json` use the same restrained formatting with
colors from the matching Ghostty themes in `config/ghostty/themes/`. Koda Light
uses near-black text, gray secondary text, teal links, and pale gray inline code;
Koda Dark uses white text, gray secondary text, teal links, and charcoal inline
code. Match the style to your terminal's current background.

Try either style directly:

```sh
glow -s "$HOME/.dotfiles/config/glow/ia-writer-light.json" -w 72 README.md
glow -s "$HOME/.dotfiles/config/glow/ia-writer-dark.json" -w 72 README.md
glow -s "$HOME/.dotfiles/config/glow/koda-light.json" -w 72 README.md
glow -s "$HOME/.dotfiles/config/glow/koda-dark.json" -w 72 README.md
```

To make one the default, run `glow config` and set `style` to its absolute JSON
path and `width` to `72`. Your existing Glow configuration is not changed by
adding these files. `rcup` links the styles under `~/.config/glow/` as well.

Glamour styles control document formatting, not the terminal's font or full
background. For a closer match, select iA Writer Mono or Duo in your terminal
and use a pale gray (`#F5F5F5`) or charcoal (`#1E1E1E`) terminal background.
Glow's `auto` style selects its built-in themes, not these custom variants.

References: [Glow custom styles](https://github.com/charmbracelet/glow#styles),
[Glamour styles](https://github.com/charmbracelet/glamour/tree/master/styles),
and [iA Writer settings](https://ia.net/writer/support/basics/settings?tab=settings-mac).

[rcm]: https://github.com/thoughtbot/rcm
[Rust]: https://www.rust-lang.org/tools/install
[Homebrew]: https://brew.sh
[thoughtbot/dotfiles]: https://github.com/thoughtbot/dotfiles
