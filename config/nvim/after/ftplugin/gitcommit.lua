vim.bo.textwidth = 80
vim.wo.number = false
vim.wo.spell = true
vim.bo.expandtab = true
vim.bo.tabstop = 4
vim.bo.shiftwidth = 4
vim.bo.softtabstop = -1

require("coauthors").attach()

-- Render markdown gitcommit content
vim.treesitter.language.register("markdown", "gitcommit")
