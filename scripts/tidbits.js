const MODULE_ID = "sigs-dnd-items";

export async function tidbit() {
    try {

        if (!game.settings.get(MODULE_ID, "tidbits")) {
            return;
        }

        const responce = await fetch (`modules/${MODULE_ID}/scripts/data/tidbits.json`);
        if (!responce.ok) {
        throw new Error("Failed to load tidbits.json");
        }

        const tidbits = await responce.json();

        if (!Array.isArray(tidbits) || tidbits.length === 0) {
            console.warn(`${MODULE_ID} | No tidbits available.`);
            return;
        }
          
        const tidbit = tidbits[ Math.floor(Math.random() * tidbits.length) ];

        await ChatMessage.create({
            content: `
            <div class="sigs-tidbit">
            <h3>Did you know?</h3>
            <p>${foundry.utils.escapeHTML(tidbit)}</p>
            </div>
            `,
            speaker: { alias: "Tidbits" },
            whisper: [game.user.id]
        });

    } catch (error) {
        console.error (`${MODULE_ID} | Error displaying tidbit: `, error);
    }
}