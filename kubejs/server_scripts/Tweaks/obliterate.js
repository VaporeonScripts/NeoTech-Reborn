const obliterateItems = [
    'tide:stone_fishing_rod',
'tide:iron_fishing_rod',
'tide:golden_fishing_rod',
'tide:crystal_fishing_rod',
'tide:diamond_fishing_rod',
'tide:netherite_fishing_rod',
'tide:echo_fishing_rod',
'tide:prismarine_fishing_rod',
'tide:sunflower_fishing_rod',
'tide:village_fishing_rod',
'tide:blazing_fishing_rod',
'tide:honeycomb_fishing_rod',
'tide:midas_fishing_rod'
]

const obliterateEnchantments = [
    'enhanced_enchanting:curse_of_lagging'
]

function ObliterateCheck(item) {
    if (!item) return false

        const itemID = typeof item === 'string' ? item : item.id

        if (obliterateItems.includes(itemID)) return true

            if (typeof item === 'string' || itemID !== 'minecraft:enchanted_book') {
                return false
            }

            if (item.hasEnchantment('enhanced_enchanting:curse_of_lagging', 1)) {
                return true
            }

            return item.getName().string === 'All Enchantments'
}

// Remove recipes
ServerEvents.recipes(event => {
    event.remove({ input: obliterateItems })
    event.remove({ output: obliterateItems })
})

// Remove item tags
ServerEvents.tags('item', event => {
    event.removeAllTagsFrom(obliterateItems)
})

// Add disabled tooltip
ItemEvents.modifyTooltips(event => {
    event.add(obliterateItems, Text.red('Disabled'))
})

// Remove disabled items from recipe viewers
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    event.remove(obliterateItems)
})

// Remove disabled items from loot tables
LootJS.lootTables(event => {
    event.modifyLootTables(/.*/).removeItem(obliterateItems)
})

// Destroy disabled blocks on interaction
BlockEvents.rightClicked(event => {
    if (ObliterateCheck(event.block.id)) {
        event.block.set('minecraft:air')
    }
})

// Destroy disabled blocks on placement
BlockEvents.placed(event => {
    if (ObliterateCheck(event.block.id)) {
        event.block.set('minecraft:air')
    }
})

// Prevent disabled items from being picked up
ItemEvents.canPickUp(event => {
    if (ObliterateCheck(event.item)) {
        event.cancel()
    }
})

// Prevent disabled items from being dropped
ItemEvents.dropped(event => {
    if (ObliterateCheck(event.item)) {
        event.cancel()
    }
})

// Remove disabled items from player inventories
PlayerEvents.inventoryChanged(event => {
    if (ObliterateCheck(event.item)) {
        event.player.inventory.clear(event.item)
    }
})
