BEST IN PACK
============

Shows which food, armor, weapon, tool and fuel is the best in your modpack.


CONTROLS
--------

    B                    open / close the screen
    B over an item       jump to that item (inventory, chest, JEI, REI, EMI)
    R / U over a row     recipe / uses (the JEI, REI or EMI keys)
    Shift over an item   tooltip shows "Best in Pack: #3 of 54 chestplates"
    Click a column       sort, click again to reverse
    Click a row          show its recipe (needs JEI, REI or EMI)
    Right-click a row    show what it is used for
    Search box           type a name, @mod to show one mod, -word to hide
    Have                 only items in your inventory
    Details              show all columns
    Enchanted            the same with the best enchantments on every piece (armor, weapons)
    Gear button          open the settings folder
    Mouse wheel          scroll, Shift + wheel scrolls sideways

B does nothing? Another mod uses the same key (big modpacks often do).
Change "Open Best in Pack" in Options > Controls > Key Binds.


SETTINGS
--------

Open the settings folder with the gear button and edit bestinpack.json.
Changes apply the next time you open the screen.

    SCREEN
    style               DARK, VANILLA, LIST, COMPACT or BOOK             default DARK
    detailsByDefault    true = start with all columns                    default false
    collapseIdentical   true = same items share one row (Oak Boat +19)   default true
    rememberTab         true = open the last used tab                    default true

    TOOLTIPS
    tooltipRank         SHIFT, ALWAYS or OFF                             default SHIFT
    tooltipFood         true / false                                     default true
    tooltipArmor        true / false                                     default true
    tooltipWeapons      true / false                                     default true
    tooltipTools        true / false                                     default true
    tooltipFuel         true / false                                     default false

    HIDING
    hiddenMods          mods to hide, e.g. ["modid"]                     default []
    hiddenItems         items to hide, e.g. ["minecraft:apple"]          default []
                        (press F3+H in game to see item ids)
    respectJeiHiding    true = items hidden in JEI/REI/EMI are hidden here too  default true
    onlyCreativeItems   true = only items in the creative inventory      default true
                        (false also ranks debug items without a recipe)
    onlyDiscovered      true = items you never had show as ???           default false

    KEY AND BUTTON
    openKey             default key that opens Best in Pack              default "key.keyboard.b"
                        e.g. "key.keyboard.n" or just "N", "none" = no key
                        (for modpacks: only new installs and "Reset" in Controls
                        use it – players change their key in Controls)
    openKeyInMenus      true = B also works in inventories and JEI/REI/EMI   default true
    inventoryButton     true = BiP button above the inventory            default true
    inventoryButtonX    move the button left/right, + = right            default 0
    inventoryButtonY    move the button up/down, + = down                default 0

    CHAT MESSAGES (set both to false for none)
    welcomeMessage      true = "Press B to see the best…" once per world  default true
    keyConflictWarning  true = say in chat when another mod uses B too   default true

A wrong value goes back to its default. Delete bestinpack.json to reset everything.


FOR MODPACK AUTHORS: overrides.json
-----------------------------------

The rankings come from the numbers on the items. Where those do not tell the whole
story (special abilities, combos, late-game gear), set them yourself in overrides.json
and ship the file with your pack. Changes apply the next time the screen opens.

    {
      "showMarks": true,
      "values": {
        "somemod:moon_blade":       { "dps": 60 },
        "somemod:storm_axe":        { "damage": "+4", "speed": "x1.5" },
        "minecraft:golden_carrot":  { "saturation": "+20%" }
      },
      "top": {
        "weapons":     ["somemod:final_sword", "somemod:moon_blade"],
        "chestplates": ["somemod:dragon_chestplate"]
      }
    }

    values      numbers of single items. 60 sets the number, "+4" adds, "x1.5" multiplies,
                "+20%" / "-20%" changes it by a percentage. The item is then ranked by it.
                DPS follows a changed damage or speed, Total a changed hunger or saturation.
                Columns:  hunger  saturation  total  eat_time  hunger_per_sec
                          armor  toughness  knockback  durability  enchantability
                          damage  speed  dps  mining  score
                          burn_time  smelts  smelts_stack
    top         items that lead a ranking, best first: #1, #2, #3… whatever their numbers.
                Everything else follows by its stats.
                Rankings: food  helmets  chestplates  leggings  boots
                          weapons  pickaxes  axes  shovels  hoes  fuels
    showMarks   true = players see what you set: another colour, a line in the tooltip
                false = it looks like every other number                  default true

Item ids are the ones F3+H shows ("minecraft:apple"). Items of mods that are not
installed are skipped. Mistakes are named in the log (search for "overrides.json").
