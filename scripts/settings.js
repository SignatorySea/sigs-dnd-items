export function registerSettings(){

const moduleID = "sigs-dnd-items";

game.settings.register(moduleID, 'chatLogTimer', {
    name: 'Chat Log Timer',
    hint: 'Increases the duration of the chat timout to 10,000 seconds.',
    scope: 'world',
    config: true,
    type: new foundry.data.fields.BooleanField({initial: true}),
    requiresReload: true
  });

game.settings.register(moduleID, "customIcons", {
    name: 'Default Activity Icons',
    hint: 'Sets a default for the activity icons.',
    scope: 'world',
    config: true,
    type: new foundry.data.fields.BooleanField({initial: true}),
    requiresReload: true
});

game.settings.register(moduleID, 'valdas', {
  name: 'Valdas Settings',
  hint: 'Turn off world customizations for Valdas Spire of Secrets',
  scope: 'world',
  config: true,
  type: new foundry.data.fields.BooleanField({initial: true}),
  requiresReload: true
});


}