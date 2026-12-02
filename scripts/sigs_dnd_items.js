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

// Thank you Tyler for your help on this, couldnt survive without you
  Hooks.once("setup", () => {
    const exoticTypes = new Set(["exoticLight", "exoticMedium", "exoticHeavy"]);
    const EquipmentData = CONFIG.Item.dataModels.equipment;
    const getSheetData = EquipmentData.prototype.getSheetData;
    EquipmentData.prototype.getSheetData = async function(context) {
      await getSheetData.call(this, context);
      for ( const option of context.equipmentTypeOptions ) {
        if ( exoticTypes.has(option.value) ) option.group = "Exotic Armor";
      }
    };
  });

  Hooks.on("tidy5e-sheet.prepareSheetContext", (document, app, context) => {
    const exoticTypes = new Set(["exoticLight", "exoticMedium", "exoticHeavy"]);
    for ( const option of context.equipmentTypes ?? [] ) {
      if ( exoticTypes.has(option.value) ) option.group = "Exotic Armor";
    }
  });