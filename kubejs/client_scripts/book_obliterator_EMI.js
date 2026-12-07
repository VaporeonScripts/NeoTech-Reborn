RecipeViewerEvents.removeEntriesCompletely('item', event => {
    event.remove(stack =>
    stack.id === 'minecraft:enchanted_book' &&
    stack.hasEnchantment('enhanced_enchanting:curse_of_lagging', 1)
    )
})
