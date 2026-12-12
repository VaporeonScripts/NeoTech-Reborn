RecipeViewerEvents.removeEntries('item', event => {
    event.remove(stack => {
        if (stack.id !== 'minecraft:enchanted_book') return false

            return stack.hasEnchantment('enhanced_enchanting:curse_of_lagging', 1)
    })
})
