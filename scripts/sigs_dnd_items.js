import activityIcons from "./activity_icon_defaults.js";
import valdasCustomization from "./valdas_customization.js";
import customize5e from "./customizing_5e.js";
import { registerSettings } from "./settings.js";


Hooks.once("init", () => {
  const moduleID = 'sigs-dnd-items';
  
  registerSettings();
  customize5e();

  // Game Settings Registered to be able to toggle parts of this module
  
  if(game.settings.get(moduleID,'chatLogTimer') === true){
     dnd5e.applications.ChatLog5e.NOTIFY_DURATION = 10000; //increases the duration of the chat card popup
  }

  if (game.settings.get(moduleID, 'customIcons') === true){
    activityIcons();
  }

  if (game.settings.get(moduleID, 'valdas') === true) {
    valdasCustomization();
  }

});


/*
Hooks.once("init", () => {
  game.settings.register("myModuleName", "mySettingName", {
    name: "My Custom Setting",
    hint: "A description of what this setting does.",
    scope: "world",   // "world" (syncs to DB) or "client" (local storage)
    config: true,     // true to show in the Configure Settings menu
    type: Number,     // Primitive class (Number, String, Boolean, Object)
    default: 42,      // Default value
    range: {          // Optional: for slider inputs if type is Number
      min: 0,
      max: 100,
      step: 1
    },
    onChange: (value) => {
      console.log("New setting value:", value);
    }
  });
});

// just wrap whatever script you're running in an
if(game.settings.get('your-module','your-setting') === true){do the script}
*/

