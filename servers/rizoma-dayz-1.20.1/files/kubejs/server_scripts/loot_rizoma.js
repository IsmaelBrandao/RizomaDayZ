// Evento para registrar Loot Tables de baús
ServerEvents.chestLootTables(event => {
    
    // Cria uma tabela com o ID "rizoma:loot_especial"
    event.addChest('rizoma:loot_especial', table => {
        table.addPool(pool => {
            pool.rolls = 1 // Quantos itens o baú vai sortear dessa lista por vez
            
            // --- COMUNS (Peso Alto: 40) ---
            
            // 64x Maçãs
            pool.addItem('minecraft:apple', 40, 64)

            // Munição 5.45x39 (60 unidades)
            pool.addItem('tacz:ammo', 40, 60).addFunction({
                function: 'minecraft:set_nbt',
                tag: '{AmmoId:"ea:545x39"}'
            })

            // --- INCOMUNS (Peso Médio: 15) ---

            // Machado de Incêndio
            pool.addItem('lrtactical:melee', 15).addFunction({
                function: 'minecraft:set_nbt',
                tag: '{MeleeWeaponId:"lrtactical:fire_axe"}'
            })

            // Adaga
            pool.addItem('lrtactical:melee', 15).addFunction({
                function: 'minecraft:set_nbt',
                tag: '{MeleeWeaponId:"lrtactical:dagger"}'
            })
            
            // --- RAROS (Armas de Fogo - Peso Baixo: 5) ---

            // UMP45
            pool.addItem('tacz:modern_kinetic_gun', 5).addFunction({
                function: 'minecraft:set_nbt',
                tag: '{GunCurrentAmmoCount:25,GunFireMode:"AUTO",GunId:"tacz:ump45",HasBulletInBarrel:1b}'
            })

            // Vector45
            pool.addItem('tacz:modern_kinetic_gun', 5).addFunction({
                function: 'minecraft:set_nbt',
                tag: '{GunCurrentAmmoCount:20,GunFireMode:"AUTO",GunId:"tacz:vector45",HasBulletInBarrel:1b}'
            })

            // MP5A5
            pool.addItem('tacz:modern_kinetic_gun', 5).addFunction({
                function: 'minecraft:set_nbt',
                tag: '{GunCurrentAmmoCount:30,GunFireMode:"AUTO",GunId:"tacz:hk_mp5a5",HasBulletInBarrel:1b}'
            })

            // AK74
            pool.addItem('tacz:modern_kinetic_gun', 5).addFunction({
                function: 'minecraft:set_nbt',
                tag: '{GunCurrentAmmoCount:25,GunFireMode:"AUTO",GunId:"maxstuff:ak74",HasBulletInBarrel:1b}'
            })

            // AK15
            pool.addItem('tacz:modern_kinetic_gun', 5).addFunction({
                function: 'minecraft:set_nbt',
                tag: '{GunCurrentAmmoCount:25,GunFireMode:"AUTO",GunId:"maxstuff:ak15",HasBulletInBarrel:1b}'
            })
        })
    })
})
