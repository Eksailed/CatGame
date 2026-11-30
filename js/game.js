// Core Phaser 3 Game Logic: Cat Survivor (Dynamic Battle Arena Edition)

class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        const V = '?v=3.8';
        // Environment & Map Elements
        this.load.image('tile_floor', 'assets/tile_floor.png' + V);
        this.load.image('map_plaza', 'assets/map_plaza.png' + V);
        this.load.image('boundary_wall', 'assets/boundary_wall.png' + V);
        this.load.image('decal_flowers', 'assets/decal_flowers.png' + V);
        this.load.image('decal_manhole', 'assets/decal_manhole.png' + V);
        this.load.image('shadow_char', 'assets/shadow_char.png' + V);
        this.load.image('enemy_threat_ring', 'assets/enemy_threat_ring.png' + V);
        this.load.image('helipad_zone', 'assets/helipad_zone.png' + V);
        this.load.image('cat_chopper', 'assets/cat_chopper.png' + V);
        this.load.image('chopper_rotor', 'assets/chopper_rotor.png' + V);
        this.load.spritesheet('cat_chopper_fly', 'assets/cat_chopper_fly.png' + V, { frameWidth: 128, frameHeight: 104 });
        this.load.spritesheet('fx_chopper_downwash', 'assets/fx_chopper_downwash.png' + V, { frameWidth: 96, frameHeight: 96 });
        this.load.image('cat_barsik', 'assets/cat_barsik.png' + V);
        this.load.image('cat_murzik', 'assets/cat_murzik.png' + V);
        this.load.image('cat_pukhlyash', 'assets/cat_pukhlyash.png' + V);
        this.load.image('cat_ramzes', 'assets/cat_ramzes.png' + V);

        // Animated Heroes Spritesheets
        this.load.spritesheet('cat_barsik_run', 'assets/cat_barsik_run.png' + V, { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('cat_barsik_idle', 'assets/cat_barsik_idle.png' + V, { frameWidth: 64, frameHeight: 64 });
        this.load.image('cat_barsik_hurt', 'assets/cat_barsik_hurt.png' + V);

        this.load.spritesheet('cat_murzik_run', 'assets/cat_murzik_run.png' + V, { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('cat_murzik_idle', 'assets/cat_murzik_idle.png' + V, { frameWidth: 64, frameHeight: 64 });
        this.load.image('cat_murzik_hurt', 'assets/cat_murzik_hurt.png' + V);

        this.load.spritesheet('cat_pukhlyash_run', 'assets/cat_pukhlyash_run.png' + V, { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('cat_pukhlyash_idle', 'assets/cat_pukhlyash_idle.png' + V, { frameWidth: 64, frameHeight: 64 });
        this.load.image('cat_pukhlyash_hurt', 'assets/cat_pukhlyash_hurt.png' + V);

        this.load.spritesheet('cat_ramzes_run', 'assets/cat_ramzes_run.png' + V, { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('cat_ramzes_idle', 'assets/cat_ramzes_idle.png' + V, { frameWidth: 64, frameHeight: 64 });
        this.load.image('cat_ramzes_hurt', 'assets/cat_ramzes_hurt.png' + V);
        
        // Obstacles & Interactive World Objects
        this.load.image('obstacle_crate', 'assets/obstacle_crate.png' + V);
        this.load.image('obstacle_rock', 'assets/obstacle_rock.png' + V);
        this.load.image('obstacle_bush', 'assets/obstacle_bush.png' + V);
        this.load.image('obstacle_barrel', 'assets/obstacle_barrel.png' + V);
        this.load.image('obstacle_tnt_barrel', 'assets/obstacle_tnt_barrel.png' + V);
        this.load.image('obstacle_wall_h', 'assets/obstacle_wall_h.png' + V);
        this.load.image('obstacle_wall_v', 'assets/obstacle_wall_v.png' + V);
        this.load.image('obstacle_fence', 'assets/obstacle_fence.png' + V);
        this.load.image('obstacle_monument', 'assets/obstacle_monument.png' + V);

        // Enemies & Bosses (Static fallback + Animated Spritesheets)
        this.load.image('enemy_mouse', 'assets/enemy_mouse.png' + V);
        this.load.image('enemy_dog', 'assets/enemy_dog.png' + V);
        this.load.image('enemy_cucumber', 'assets/enemy_cucumber.png' + V);
        this.load.image('enemy_pigeon', 'assets/enemy_pigeon.png' + V);
        this.load.image('enemy_spitter', 'assets/enemy_spitter.png' + V);
        this.load.image('enemy_kamikaze', 'assets/enemy_kamikaze.png' + V);
        this.load.image('boss_vacuum', 'assets/boss_vacuum.png' + V);
        this.load.image('boss_bulldozer', 'assets/boss_bulldozer.png' + V);

        this.load.spritesheet('enemy_mouse_walk', 'assets/enemy_mouse_walk.png' + V, { frameWidth: 48, frameHeight: 48 });
        this.load.spritesheet('enemy_dog_run', 'assets/enemy_dog_run.png' + V, { frameWidth: 56, frameHeight: 56 });
        this.load.spritesheet('enemy_cucumber_hop', 'assets/enemy_cucumber_hop.png' + V, { frameWidth: 48, frameHeight: 48 });
        this.load.spritesheet('enemy_pigeon_fly', 'assets/enemy_pigeon_fly.png' + V, { frameWidth: 48, frameHeight: 48 });
        this.load.spritesheet('enemy_spitter_walk', 'assets/enemy_spitter_walk.png' + V, { frameWidth: 48, frameHeight: 48 });
        this.load.spritesheet('enemy_kamikaze_walk', 'assets/enemy_kamikaze_walk.png' + V, { frameWidth: 48, frameHeight: 48 });
        this.load.spritesheet('boss_vacuum_move', 'assets/boss_vacuum_move.png' + V, { frameWidth: 80, frameHeight: 80 });
        this.load.spritesheet('boss_bulldozer_move', 'assets/boss_bulldozer_move.png' + V, { frameWidth: 96, frameHeight: 96 });

        // Projectiles
        this.load.image('proj_fish', 'assets/proj_fish.png' + V);
        this.load.image('proj_yarn', 'assets/proj_yarn.png' + V);
        this.load.image('proj_slipper', 'assets/proj_slipper.png' + V);
        this.load.image('proj_laser', 'assets/proj_laser.png' + V);
        this.load.image('proj_enemy_acid', 'assets/proj_enemy_acid.png' + V);
        this.load.image('aura_wave', 'assets/aura_wave.png' + V);

        // New Weapons & Skills Projectiles
        this.load.image('proj_claw_slash', 'assets/proj_claw_slash.png' + V);
        this.load.image('proj_valerian', 'assets/proj_valerian.png' + V);
        this.load.image('proj_mine', 'assets/proj_mine.png' + V);
        this.load.image('skill_static', 'assets/skill_static.png' + V);

        // Animated Valerian & Mine Spritesheets
        this.load.spritesheet('proj_valerian_spin', 'assets/proj_valerian_spin.png' + V, { frameWidth: 56, frameHeight: 56 });
        this.load.spritesheet('evo_valerian_spin', 'assets/evo_valerian_spin.png' + V, { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('fx_valerian_splash', 'assets/fx_valerian_splash.png' + V, { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('fx_valerian_puddle_loop', 'assets/fx_valerian_puddle_loop.png' + V, { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('fx_valerian_vortex_loop', 'assets/fx_valerian_vortex_loop.png' + V, { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('proj_mine_sheet', 'assets/proj_mine_sheet.png' + V, { frameWidth: 48, frameHeight: 48 });
        this.load.spritesheet('fx_mine_explosion', 'assets/fx_mine_explosion.png' + V, { frameWidth: 96, frameHeight: 96 });

        // Evolutions
        this.load.image('evo_shark', 'assets/evo_shark.png' + V);
        this.load.image('evo_web', 'assets/evo_web.png' + V);
        this.load.image('evo_dome', 'assets/evo_dome.png' + V);
        this.load.image('evo_beam', 'assets/evo_beam.png' + V);
        this.load.image('evo_barrage', 'assets/evo_barrage.png' + V);
        this.load.image('evo_wolverine', 'assets/evo_wolverine.png' + V);
        this.load.image('evo_valerian_storm', 'assets/evo_valerian_storm.png' + V);
        this.load.image('evo_cluster_bomb', 'assets/evo_cluster_bomb.png' + V);

        // Drops & FX
        this.load.image('drop_xp', 'assets/drop_xp.png' + V);
        this.load.image('drop_coin', 'assets/drop_coin.png' + V);
        this.load.image('drop_heal', 'assets/drop_heal.png' + V);
        this.load.image('drop_bomb', 'assets/drop_bomb.png' + V);
        this.load.image('drop_clock', 'assets/drop_clock.png' + V);
        this.load.image('drop_chest', 'assets/drop_chest.png' + V);
        this.load.image('drop_magnet_all', 'assets/drop_magnet_all.png' + V);
        this.load.image('fx_dust', 'assets/fx_dust.png' + V);
    }

    create() {
        console.log('[Game] Pre-caching assets and registering animations in background...');
        this.registerAllAnimations();
        this.assetsReady = true;

        if (window.gameStarted) {
            this.scene.start('GameScene');
        } else {
            this.scene.sleep();
        }
    }

    registerAllAnimations() {
        const safeCreateAnim = (key, frames, frameRate, repeat) => {
            if (!frames || frames.length === 0) return;
            if (this.anims.exists(key)) {
                if (this.anims.get(key).frames.length > 0) return;
                this.anims.remove(key);
            }
            this.anims.create({ key, frames, frameRate, repeat });
        };

        ['barsik', 'murzik', 'pukhlyash', 'ramzes'].forEach(heroId => {
            safeCreateAnim(`${heroId}_run`, this.anims.generateFrameNumbers(`cat_${heroId}_run`, { start: 0, end: 3 }), 10, -1);
            safeCreateAnim(`${heroId}_idle`, this.anims.generateFrameNumbers(`cat_${heroId}_idle`, { start: 0, end: 1 }), 3, -1);
        });

        const list = [
            { key: 'mouse_walk', sheet: 'enemy_mouse_walk', start: 0, end: 3, rate: 10, repeat: -1 },
            { key: 'dog_run', sheet: 'enemy_dog_run', start: 0, end: 3, rate: 12, repeat: -1 },
            { key: 'cucumber_hop', sheet: 'enemy_cucumber_hop', start: 0, end: 3, rate: 8, repeat: -1 },
            { key: 'pigeon_fly', sheet: 'enemy_pigeon_fly', start: 0, end: 3, rate: 10, repeat: -1 },
            { key: 'spitter_walk', sheet: 'enemy_spitter_walk', start: 0, end: 3, rate: 8, repeat: -1 },
            { key: 'kamikaze_walk', sheet: 'enemy_kamikaze_walk', start: 0, end: 3, rate: 14, repeat: -1 },
            { key: 'vacuum_move', sheet: 'boss_vacuum_move', start: 0, end: 3, rate: 8, repeat: -1 },
            { key: 'bulldozer_move', sheet: 'boss_bulldozer_move', start: 0, end: 3, rate: 8, repeat: -1 },
            { key: 'valerian_spin', sheet: 'proj_valerian_spin', start: 0, end: 7, rate: 18, repeat: -1 },
            { key: 'valerian_storm_spin', sheet: 'evo_valerian_spin', start: 0, end: 7, rate: 20, repeat: -1 },
            { key: 'valerian_splash', sheet: 'fx_valerian_splash', start: 0, end: 7, rate: 18, repeat: 0 },
            { key: 'valerian_puddle_anim', sheet: 'fx_valerian_puddle_loop', start: 0, end: 5, rate: 8, repeat: -1 },
            { key: 'valerian_vortex_anim', sheet: 'fx_valerian_vortex_loop', start: 0, end: 5, rate: 10, repeat: -1 },
            { key: 'mine_arm_pulse', sheet: 'proj_mine_sheet', start: 1, end: 3, rate: 6, repeat: -1 },
            { key: 'mine_explosion', sheet: 'fx_mine_explosion', start: 0, end: 4, rate: 16, repeat: 0 },
            { key: 'chopper_flight', sheet: 'cat_chopper_fly', start: 0, end: 7, rate: 14, repeat: -1 },
            { key: 'chopper_downwash_anim', sheet: 'fx_chopper_downwash', start: 0, end: 7, rate: 14, repeat: -1 }
        ];

        list.forEach(a => {
            safeCreateAnim(a.key, this.anims.generateFrameNumbers(a.sheet, { start: a.start, end: a.end }), a.rate, a.repeat);
        });
    }
}

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    init() {
        this.arenaSize = 2800;
        this.player = null;
        this.selectedHeroId = window.selectedHeroId || 'barsik';
        this.heroConfig = CHARACTERS.find(c => c.id === this.selectedHeroId) || CHARACTERS[0];
        this.selectedModeId = window.selectedModeId || 'park';
        this.modeConfig = (typeof GAME_MODES !== 'undefined' && GAME_MODES.find(m => m.id === this.selectedModeId)) || {
            id: 'park', evacSeconds: 300, coinMult: 1.0, hpMult: 1.0, speedMult: 1.0, floorTint: 0xffffff, bgColor: '#27ae60'
        };
        this.isHardcoreHero = Boolean(window.isHardcoreMode);
        
        // Meta-upgrades & Stats
        this.metaTalents = window.metaTalents || { hp: 0, dmg: 0, speed: 0, greed: 0, magnet: 0 };
        this.maxHp = this.heroConfig.maxHp + (this.metaTalents.hp * 20);
        this.hp = this.maxHp;
        this.baseSpeed = this.heroConfig.speed * (1 + this.metaTalents.speed * 0.08);
        this.speed = this.baseSpeed;
        this.damageMultiplier = 1 + (this.metaTalents.dmg * 0.1);
        this.greedMultiplier = (1 + (this.metaTalents.greed * 0.2)) * (this.modeConfig.coinMult || 1.0) * (this.isHardcoreHero ? 1.5 : 1.0);
        this.pickupRadius = 130 * (1 + this.metaTalents.magnet * 0.25);
        this.attackSpeedMultiplier = 1.0;
        this.damageReduction = 0;

        // Run progression & Relics / Crits / Skins
        this.level = 1;
        this.xp = 0;
        this.xpNeeded = 25;
        this.kills = 0;
        this.coins = 0;
        this.survivalTime = 0;
        this.isGameOver = false;
        this.isPaused = false;
        this.invulnerableTimer = 0;
        this.freezeTimer = 0;
        this.activeBoss = null;
        this.damageStats = {};
        this.runKillsByType = {};
        this.comboCount = 0;
        this.comboTimer = 0;
        this.bestCombo = 0;
        this.activeRelics = [];
        this.critChance = 0.08;
        this.critMultiplier = 1.85;
        this.lastCritSoundAt = 0;
        this.valerianFrenzyTimer = 0;
        this.selectedSkinId = window.selectedSkinId || 'none';
        this.activeBoosters = window.activeBoosters || {};
        this.boosterMagnetTimer = this.activeBoosters.start_magnet ? 60000 : 0;

        // Dash & Ultimate Abilities
        this.dashCooldownTime = 2600;
        this.dashMaxCharges = 1;
        this.dashCharges = 1;
        this.dashRechargeTimer = 0;
        this.lastDashTime = -3000;
        this.isDashing = false;
        this.dashDuration = 220;
        this.dashSpeedMultiplier = 3.2;
        this.perfectDodgeCooldown = 0;

        this.ultCooldownTime = 18000;
        this.ultRemainingCd = 0;
        this.lastUltTime = -20000;
        this.ultHasteTimer = 0;

        // Arena special features (Fountain, Manholes, Factory Traps, Shrine Event)
        this.manholePositions = [];
        this.fountainRing = null;
        this.fountainCooldown = 0;
        this.factoryTraps = [];
        this.shrineEvent = null;

        // Active Skills & Evolutions
        this.activeSkills = {};
        this.weaponTimers = {};
        this.orbitingSharks = [];
        this.orbitingBeams = [];
        this.valerianPuddles = [];

        // Anti-AFK / Standing still Enrage Tracker
        this.lastPlayerPos = { x: this.arenaSize / 2, y: this.arenaSize / 2 };
        this.afkTimer = 0;
        this.isAfkEnraged = false;
        this.afkWarningCooldown = 0;

        // Starting weapon
        this.addOrUpgradeSkill(this.heroConfig.startingWeapon);

        // Evacuation & Victory Progression
        this.evacTargetTime = this.modeConfig.evacSeconds || 300;
        this.evacTriggered = false;
        this.evacCompleted = false;
        this.isEndlessMode = false;
        this.evacCountdown = 30;
        this.helipad = null;
        this.chopper = null;
        this.chopperRotor = null;
        this.chopperShadow = null;
        this.chopperDownwash = null;
        this.evacIndicator = null;
        this.poiIndicator = null;
        this.spawnedBossTimes = new Set();
        this.dozerDefeatedInRun = false;

        // Joystick
        this.joystick = { active: false, startX: 0, startY: 0, currentX: 0, currentY: 0, moveX: 0, moveY: 0 };
    }

    create() {
        // Ensure animations are ready
        const boot = this.scene.get('BootScene');
        if (boot && typeof boot.registerAllAnimations === 'function') {
            boot.registerAllAnimations();
        }

        // 1. Arena Bounds & Background
        this.physics.world.setBounds(0, 0, this.arenaSize, this.arenaSize);
        if (this.modeConfig.bgColor) {
            this.cameras.main.setBackgroundColor(this.modeConfig.bgColor);
        }
        const tile = this.add.tileSprite(this.arenaSize / 2, this.arenaSize / 2, this.arenaSize, this.arenaSize, 'tile_floor');
        tile.setDepth(0);
        if (this.modeConfig.floorTint && this.modeConfig.floorTint !== 0xffffff) {
            tile.setTint(this.modeConfig.floorTint);
        }

        // Central Royal Cat Sanctuary Plaza
        const plaza = this.add.image(this.arenaSize / 2, this.arenaSize / 2, 'map_plaza');
        plaza.setDepth(1);
        if (this.modeConfig.floorTint && this.modeConfig.floorTint !== 0xffffff) {
            plaza.setTint(this.modeConfig.floorTint);
        }

        // Ground Decals (Flower patches, ancient stone manholes)
        this.setupMapDecals();

        // Fortress Boundary Walls along the perimeter
        this.setupBoundaryWalls();

        // 2. Physics Groups
        this.enemies = this.physics.add.group();
        this.projectiles = this.physics.add.group();
        this.enemyProjectiles = this.physics.add.group();
        this.meowMines = this.physics.add.group();
        this.drops = this.physics.add.group();
        this.obstacles = this.physics.add.staticGroup();
        this.bushes = this.physics.add.staticGroup();

        // 3. Generate Procedural Obstacles & Landmarks
        this.generateMapObstacles();

        // 4. Player Creation (Spawned in front of the Cat Guardian Monument)
        const startX = this.arenaSize / 2;
        const startY = this.arenaSize / 2 + 75;
        this.playerShadow = this.add.image(startX, startY + 18, 'shadow_char');
        this.playerShadow.setDepth(7);
        this.playerShadow.setAlpha(0.65);
        this.player = this.physics.add.sprite(startX, startY, `cat_${this.selectedHeroId}_idle`);
        this.player.play(`${this.selectedHeroId}_idle`);
        this.player.hurtTimer = 0;
        this.player.setCollideWorldBounds(true);
        this.player.setDepth(10);
        this.player.body.setSize(34, 40);
        this.player.body.setOffset(15, 17);

        // Aura visual sprite attached to player
        this.auraVisual = this.add.sprite(startX, startY, 'aura_wave');
        this.auraVisual.setDepth(9);
        this.auraVisual.setAlpha(0);

        // Skin Cosmetic Hat on Player
        this.playerHat = null;
        if (this.selectedSkinId && this.selectedSkinId !== 'none' && typeof SKINS !== 'undefined') {
            const skinObj = SKINS.find(s => s.id === this.selectedSkinId);
            if (skinObj) {
                this.playerHat = this.add.text(startX, startY - 26, skinObj.icon, { fontSize: '20px' }).setOrigin(0.5).setDepth(12);
            }
        }

        // Arena-Specific Environment Features
        this.setupArenaModeFeatures();

        // 5. Camera Follow
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
        this.cameras.main.setBounds(0, 0, this.arenaSize, this.arenaSize);

        // 6. Controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = {
            up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
            left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
            down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
            right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
            dash: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
            ult: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            esc: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC)
        };

        this.wasd.dash.on('down', () => this.tryDash());
        this.wasd.ult.on('down', () => this.tryUltimate());
        this.setupVirtualJoystick();

        // 7. Collisions & Overlaps
        this.physics.add.collider(this.player, this.obstacles);
        this.physics.add.collider(this.enemies, this.obstacles);
        this.physics.add.collider(this.enemies, this.enemies);
        this.physics.add.overlap(this.player, this.bushes, this.handleBushSlow, null, this);
        this.physics.add.overlap(this.player, this.enemies, this.handlePlayerEnemyCollision, null, this);
        this.physics.add.overlap(this.projectiles, this.enemies, this.handleProjectileEnemyHit, null, this);
        this.physics.add.overlap(this.projectiles, this.obstacles, this.handleProjectileObstacleHit, null, this);
        this.physics.add.overlap(this.meowMines, this.enemies, this.handleMineHit, null, this);
        this.physics.add.overlap(this.enemyProjectiles, this.player, this.handleEnemyProjectilePlayerHit, null, this);
        this.physics.add.overlap(this.enemyProjectiles, this.obstacles, (p, o) => p.destroy(), null, this);
        this.physics.add.overlap(this.player, this.drops, (p, d) => this.collectDrop(d), null, this);

        // 8. Timers
        this.spawnTimer = this.time.addEvent({
            delay: this.isHardcoreHero ? 1100 : 1500,
            callback: this.spawnEnemyWave,
            callbackScope: this,
            loop: true
        });

        this.secondTimer = this.time.addEvent({
            delay: 1000,
            callback: this.onSecondTick,
            callbackScope: this,
            loop: true
        });

        this.dustTimer = this.time.addEvent({
            delay: 140,
            callback: this.emitFootstepDust,
            callbackScope: this,
            loop: true
        });

        // Start BGM
        if (window.soundManager) {
            window.soundManager.startMusic();
        }

        const vig = document.getElementById('damage-vignette');
        if (vig) vig.classList.remove('active', 'low-hp-pulse');

        if (window.uiManager) {
            window.uiManager.onGameStart(this);
            window.uiManager.updateHUD();
        }

        if (this.isHardcoreHero) {
            this.time.delayedCall(800, () => {
                this.showDamageText(this.player.x, this.player.y - 50, '💀 РЕЖИМ ХАРДКОР (+50% МОНЕТ) 💀', '#ff3333');
            });
        }

        if (this.activeBoosters && this.activeBoosters.start_lvl2) {
            this.time.delayedCall(450, () => {
                if (!this.isGameOver) this.addXp(this.xpNeeded);
            });
        }
        if (this.boosterMagnetTimer > 0) {
            this.recalculateStats();
            this.time.delayedCall(900, () => {
                this.showDamageText(this.player.x, this.player.y - 68, '🧲 БУСТЕР: МЕГА-МАГНИТ (60с)!', '#00e5ff');
            });
        }

        if (window.soundManager) window.soundManager.playMeow();
    }

    setupArenaModeFeatures() {
        const darkness = document.getElementById('night-darkness-overlay');
        if (darkness) {
            if (this.selectedModeId === 'night_city') darkness.classList.remove('hidden');
            else darkness.classList.add('hidden');
        }

        const c = this.arenaSize / 2;
        if (this.selectedModeId === 'park') {
            this.fountainRing = this.add.circle(c, c - 10, 145, 0x2ecc71, 0.14).setDepth(2);
            this.fountainRing.setStrokeStyle(3, 0x2ecc71, 0.65);
        } else if (this.selectedModeId === 'factory') {
            const offsets = [[-360, -360], [360, -360], [-360, 360], [360, 360]];
            offsets.forEach(([ox, oy], idx) => {
                const tx = c + ox;
                const ty = c + oy;
                const gfx = this.add.circle(tx, ty, 85, 0x555555, 0.25).setDepth(2);
                gfx.setStrokeStyle(3, 0xf39c12, 0.65);
                this.factoryTraps.push({
                    x: tx, y: ty, radius: 85, gfx,
                    timer: idx * 2500, state: 'idle' // idle -> warn -> active
                });
            });
        }
    }

    setupBoundaryWalls() {
        const sz = this.arenaSize;
        const wallThickness = 18;

        // Top & Bottom fortress walls (tileSprites for high performance, no stutter)
        this.add.tileSprite(sz / 2, wallThickness, sz, 36, 'boundary_wall').setDepth(2);
        this.add.tileSprite(sz / 2, sz - wallThickness, sz, 36, 'boundary_wall').setDepth(2);

        // Left & Right fortress walls
        const leftW = this.add.tileSprite(wallThickness, sz / 2, sz, 36, 'boundary_wall').setDepth(2);
        leftW.setAngle(90);
        const rightW = this.add.tileSprite(sz - wallThickness, sz / 2, sz, 36, 'boundary_wall').setDepth(2);
        rightW.setAngle(90);

        // Decorative stone boundary line
        const boundsGraphics = this.add.graphics();
        boundsGraphics.lineStyle(6, 0x8a7258, 0.9);
        boundsGraphics.strokeRect(36, 36, sz - 72, sz - 72);
        boundsGraphics.setDepth(3);
    }

    setupMapDecals() {
        const sz = this.arenaSize;
        const center = sz / 2;

        // Spread flower patches
        for (let i = 0; i < 28; i++) {
            const fx = Phaser.Math.Between(80, sz - 80);
            const fy = Phaser.Math.Between(80, sz - 80);
            if (Phaser.Math.Distance.Between(fx, fy, center, center) < 230) continue;
            const decal = this.add.image(fx, fy, 'decal_flowers');
            decal.setDepth(1);
            decal.setAlpha(0.85);
            decal.setRotation(Phaser.Math.FloatBetween(0, Math.PI * 2));
        }

        // Spread manholes
        for (let i = 0; i < 16; i++) {
            const mx = Phaser.Math.Between(100, sz - 100);
            const my = Phaser.Math.Between(100, sz - 100);
            if (Phaser.Math.Distance.Between(mx, my, center, center) < 230) continue;
            const decal = this.add.image(mx, my, 'decal_manhole');
            decal.setDepth(1);
            decal.setAlpha(0.9);
            this.manholePositions.push({ x: mx, y: my });
        }
    }

    generateMapObstacles() {
        const center = this.arenaSize / 2;
        const sz = this.arenaSize;

        // 1. Central Sanctuary Monument (Grand Cat Guardian Fountain)
        const monument = this.obstacles.create(center, center - 10, 'obstacle_monument');
        monument.setDepth(4);
        monument.isMonument = true;
        monument.body.setSize(58, 58);
        monument.refreshBody();

        // Helper to add obstacle
        const addObs = (x, y, key, opts = {}) => {
            if (Phaser.Math.Distance.Between(x, y, center, center) < 230) return null;
            if (x < 90 || x > sz - 90 || y < 90 || y > sz - 90) return null;

            const obs = (opts.isBush ? this.bushes : this.obstacles).create(x, y, key);
            obs.setDepth(opts.isBush ? 3 : 4);
            if (opts.isCrate) {
                obs.isCrate = true;
                obs.hp = 30;
                obs.body.setSize(40, 40);
            } else if (opts.isTntBarrel) {
                obs.isTntBarrel = true;
                obs.hp = 18;
                obs.body.setSize(38, 38);
            } else if (opts.isBarrel) {
                obs.isBarrel = true;
                obs.hp = 35;
                obs.body.setSize(38, 38);
            } else if (opts.isWallH) {
                obs.isWall = true;
                obs.body.setSize(76, 28);
            } else if (opts.isWallV) {
                obs.isWall = true;
                obs.body.setSize(28, 76);
            } else if (opts.isFence) {
                obs.isFence = true;
                obs.body.setSize(60, 20);
            } else if (opts.isRock) {
                obs.isRock = true;
                obs.body.setSize(38, 38);
            } else if (opts.isBush) {
                obs.body.setSize(42, 42);
            }
            obs.refreshBody();
            return obs;
        };

        // 2. Structured Themed Quadrants
        // NW Quadrant: "The Royal Gardens" (Hedges, garden stone walls, rocks)
        for (let i = 0; i < 7; i++) {
            const cx = Phaser.Math.Between(180, center - 240);
            const cy = Phaser.Math.Between(180, center - 240);
            addObs(cx, cy, 'obstacle_bush', { isBush: true });
            addObs(cx + 44, cy, 'obstacle_bush', { isBush: true });
            if (Math.random() < 0.6) {
                addObs(cx + 88, cy, 'obstacle_bush', { isBush: true });
            }
            if (Math.random() < 0.5) {
                addObs(cx, cy + 60, 'obstacle_wall_h', { isWallH: true });
            } else {
                addObs(cx - 30, cy + 50, 'obstacle_rock', { isRock: true });
            }
        }

        // NE Quadrant: "Fish Port & Warehouse" (Brick walls, fish barrels, crates)
        for (let i = 0; i < 7; i++) {
            const cx = Phaser.Math.Between(center + 240, sz - 180);
            const cy = Phaser.Math.Between(180, center - 240);
            if (Math.random() < 0.5) {
                addObs(cx, cy, 'obstacle_wall_h', { isWallH: true });
                addObs(cx - 30, cy + 36, 'obstacle_barrel', { isBarrel: true });
                addObs(cx + 30, cy + 36, 'obstacle_crate', { isCrate: true });
            } else {
                addObs(cx, cy, 'obstacle_wall_v', { isWallV: true });
                addObs(cx + 34, cy - 20, 'obstacle_barrel', { isBarrel: true });
                addObs(cx + 34, cy + 24, 'obstacle_barrel', { isBarrel: true });
            }
        }

        // SW Quadrant: "Ancient Catacombs" (Brick walls, boulders, secret caches)
        for (let i = 0; i < 7; i++) {
            const cx = Phaser.Math.Between(180, center - 240);
            const cy = Phaser.Math.Between(center + 240, sz - 180);
            if (Math.random() < 0.5) {
                addObs(cx, cy, 'obstacle_wall_v', { isWallV: true });
                addObs(cx + 48, cy, 'obstacle_rock', { isRock: true });
            } else {
                addObs(cx, cy, 'obstacle_wall_h', { isWallH: true });
                addObs(cx, cy + 44, 'obstacle_rock', { isRock: true });
                addObs(cx + 44, cy + 44, 'obstacle_crate', { isCrate: true });
            }
        }

        // SE Quadrant: "Village Farmstead" (Wooden fences, hay/supply crates, barrels)
        for (let i = 0; i < 7; i++) {
            const cx = Phaser.Math.Between(center + 240, sz - 180);
            const cy = Phaser.Math.Between(center + 240, sz - 180);
            addObs(cx, cy, 'obstacle_fence', { isFence: true });
            if (Math.random() < 0.6) {
                addObs(cx + 56, cy, 'obstacle_fence', { isFence: true });
            }
            if (Math.random() < 0.5) {
                addObs(cx + 20, cy + 38, 'obstacle_crate', { isCrate: true });
            } else {
                addObs(cx + 20, cy + 38, 'obstacle_barrel', { isBarrel: true });
            }
            if (Math.random() < 0.4) {
                addObs(cx - 36, cy + 30, 'obstacle_bush', { isBush: true });
            }
        }

        // 3. Random Scattered Points of Interest across the map
        for (let i = 0; i < 24; i++) {
            const rx = Phaser.Math.Between(150, sz - 150);
            const ry = Phaser.Math.Between(150, sz - 150);
            const roll = Math.random();
            if (roll < 0.22) {
                addObs(rx, ry, 'obstacle_tnt_barrel', { isTntBarrel: true });
            } else if (roll < 0.42) {
                addObs(rx, ry, 'obstacle_barrel', { isBarrel: true });
            } else if (roll < 0.64) {
                addObs(rx, ry, 'obstacle_crate', { isCrate: true });
            } else if (roll < 0.82) {
                addObs(rx, ry, 'obstacle_rock', { isRock: true });
            } else {
                addObs(rx, ry, 'obstacle_bush', { isBush: true });
            }
        }
    }

    handleBushSlow(player, bush) {
        // Slow down slightly while moving inside bushes
        player.inBush = true;
    }

    handleProjectileObstacleHit(proj, obstacle) {
        if (!proj.active || !obstacle.active) return;

        if (obstacle.isCrate || obstacle.isBarrel || obstacle.isTntBarrel) {
            obstacle.hp -= (proj.damage || 20);
            // Splinter shake & hit tint
            obstacle.setTint(obstacle.isTntBarrel ? 0xff4422 : obstacle.isBarrel ? 0x88ddff : 0xff9944);
            this.time.delayedCall(80, () => {
                if (obstacle && obstacle.active) obstacle.clearTint();
            });

            if (obstacle.hp <= 0) {
                if (obstacle.isTntBarrel) {
                    this.detonateTntBarrel(obstacle.x, obstacle.y);
                } else {
                    if (window.soundManager) window.soundManager.playWoodBreak();
                    if (obstacle.isBarrel) {
                        const barrelRoll = Math.random();
                        if (barrelRoll < 0.40) {
                            this.spawnDrop(obstacle.x, obstacle.y, true); // Fish heal drop
                        } else if (barrelRoll < 0.75) {
                            const coin = this.drops.create(obstacle.x, obstacle.y, 'drop_coin');
                            coin.setDepth(5);
                            coin.dropType = 'drop_coin';
                            coin.body.setSize(20, 20);
                        } else {
                            const gem = this.drops.create(obstacle.x, obstacle.y, 'drop_xp');
                            gem.setDepth(5);
                            gem.dropType = 'drop_xp';
                            gem.body.setSize(20, 20);
                        }
                    } else {
                        const dropRoll = Math.random();
                        if (dropRoll < 0.35) {
                            this.spawnDrop(obstacle.x, obstacle.y, false);
                        } else {
                            const gem = this.drops.create(obstacle.x, obstacle.y, 'drop_xp');
                            gem.setDepth(5);
                            gem.dropType = 'drop_xp';
                            gem.body.setSize(20, 20);
                        }
                    }
                }
                obstacle.destroy();
            }
        }

        if (!proj.pierce && !proj.isFish) {
            proj.destroy();
        }
    }

    handleEnemyProjectilePlayerHit(player, proj) {
        if (!proj.active || this.isGameOver) return;
        if (this.invulnerableTimer > 0) {
            if (this.isDashing) {
                proj.destroy();
                this.triggerPerfectDodge();
            }
            return;
        }
        const px = proj.x;
        const py = proj.y;
        const rawDmg = proj.damage || 22;
        proj.destroy();

        this.applyPlayerDamage(rawDmg, px, py, true, false);
    }

    triggerPerfectDodge() {
        if (this.perfectDodgeCooldown > 0) return;
        this.perfectDodgeCooldown = 1500;
        if (this.dashCharges < this.dashMaxCharges) {
            this.dashCharges++;
        } else {
            this.dashRechargeTimer = Math.max(0, this.dashRechargeTimer - this.dashCooldownTime * 0.5);
        }
        this.ultRemainingCd = Math.max(0, this.ultRemainingCd - 3000);
        this.cameras.main.flash(110, 255, 225, 90, false);
        if (window.soundManager && typeof window.soundManager.playPerfectDodge === 'function') {
            window.soundManager.playPerfectDodge();
        }
        this.showDamageText(this.player.x, this.player.y - 52, '✨ ИДЕАЛЬНЫЙ УКЛОН! ✨', '#ffd700');
    }

    applyPlayerDamage(rawDmg, sourceX, sourceY, isAcid = false, isBoss = false) {
        if (this.invulnerableTimer > 0 || this.isGameOver) return;

        const actualDmg = Math.max(2, Math.round(rawDmg * (1 - this.damageReduction)));
        this.hp -= actualDmg;
        this.invulnerableTimer = isBoss ? 800 : 650; // Generous grace period against crowd burst

        // 1. Cat Visual Reactions: Brief Red Flash, Hurt Frame & Squish
        this.player.setTint(0xff3333);
        this.player.hurtTimer = 200;
        this.player.anims.stop();
        this.player.setTexture(`cat_${this.selectedHeroId}_hurt`);
        this.time.delayedCall(210, () => {
            if (this.player && this.player.active && this.player.hurtTimer <= 0) {
                this.player.clearTint();
            }
        });
        this.tweens.add({
            targets: this.player,
            scaleX: 1.4,
            scaleY: 0.65,
            duration: 70,
            yoyo: true
        });

        // 2. Physical Knockback Impulse away from attack source
        if (sourceX !== undefined && sourceY !== undefined) {
            const angle = Phaser.Math.Angle.Between(sourceX, sourceY, this.player.x, this.player.y);
            const pushDist = isBoss ? 80 : (isAcid ? 35 : 55);
            const targetX = Phaser.Math.Clamp(this.player.x + Math.cos(angle) * pushDist, 40, this.arenaSize - 40);
            const targetY = Phaser.Math.Clamp(this.player.y + Math.sin(angle) * pushDist, 40, this.arenaSize - 40);
            this.tweens.add({
                targets: this.player,
                x: targetX,
                y: targetY,
                duration: 90,
                ease: 'Cubic.out'
            });
        }

        // 3. Screen Shake & Red Flash
        const shakeDuration = isBoss ? 280 : (isAcid ? 220 : 180);
        const shakeIntensity = isBoss ? 0.038 : (isAcid ? 0.026 : 0.022);
        this.cameras.main.shake(shakeDuration, shakeIntensity);
        this.cameras.main.flash(isBoss ? 130 : 90, 240, 20, 20, false);

        // 4. Full-screen Red Damage Vignette Flash
        const vig = document.getElementById('damage-vignette');
        if (vig) {
            vig.classList.add('active');
            clearTimeout(this.vignetteTimeout);
            this.vignetteTimeout = setTimeout(() => {
                if (vig) vig.classList.remove('active');
            }, 140);

            // Pulsating danger vignette if HP is critically low (<= 35%)
            if (this.hp / this.maxHp <= 0.35) {
                vig.classList.add('low-hp-pulse');
            } else {
                vig.classList.remove('low-hp-pulse');
            }
        }

        // 5. Impact Splashes & Particles
        if (isAcid) {
            for (let i = 0; i < 8; i++) {
                const p = this.add.circle(this.player.x, this.player.y, Phaser.Math.Between(4, 7), 0x2ecc71);
                p.setDepth(16);
                const ang = Phaser.Math.FloatBetween(0, Math.PI * 2);
                const dist = Phaser.Math.Between(25, 55);
                this.tweens.add({
                    targets: p,
                    x: p.x + Math.cos(ang) * dist,
                    y: p.y + Math.sin(ang) * dist,
                    alpha: 0,
                    scale: 0.2,
                    duration: 280,
                    onComplete: () => p.destroy()
                });
            }
        } else {
            const slash = this.add.graphics();
            slash.setDepth(16);
            slash.lineStyle(3, 0xff2222, 1.0);
            slash.lineBetween(this.player.x - 20, this.player.y - 20, this.player.x + 20, this.player.y + 20);
            slash.lineBetween(this.player.x - 25, this.player.y - 10, this.player.x + 15, this.player.y + 30);
            this.tweens.add({
                targets: slash,
                alpha: 0,
                duration: 160,
                onComplete: () => slash.destroy()
            });
        }

        // 6. Audio Feedback
        if (window.soundManager) window.soundManager.playPlayerHurt(isAcid, isBoss);

        // 7. Floating Damage Text
        this.showPlayerDamageText(this.player.x, this.player.y - 32, isAcid ? `-${actualDmg} 🧪` : `-${actualDmg} HP`, isAcid ? '#2ecc71' : '#ff2233');

        // 8. Update HUD & Check Death
        if (window.uiManager) window.uiManager.updateHUD();

        if (this.hp <= 0) {
            this.triggerGameOver();
        }
    }

    showPlayerDamageText(x, y, text, color = '#ff2233') {
        const dmgText = this.add.text(x, y, text, {
            fontSize: '24px',
            fontFamily: 'Impact, Arial, sans-serif',
            fontStyle: 'bold',
            fill: color,
            stroke: '#000000',
            strokeThickness: 5
        });
        dmgText.setOrigin(0.5);
        dmgText.setDepth(25);
        dmgText.setScale(1.4);

        this.tweens.add({
            targets: dmgText,
            scale: 1.0,
            y: y - 40,
            duration: 500,
            ease: 'Back.out',
            onComplete: () => {
                this.tweens.add({
                    targets: dmgText,
                    alpha: 0,
                    duration: 250,
                    onComplete: () => dmgText.destroy()
                });
            }
        });
    }

    setupVirtualJoystick() {
        this.input.on('pointerdown', (pointer) => {
            if (this.isGameOver || this.isPaused) return;
            this.joystick.active = true;
            this.joystick.startX = pointer.x;
            this.joystick.startY = pointer.y;
            this.joystick.currentX = pointer.x;
            this.joystick.currentY = pointer.y;
            this.joystick.moveX = 0;
            this.joystick.moveY = 0;
            if (window.uiManager) window.uiManager.showJoystick(pointer.x, pointer.y);
        });

        this.input.on('pointermove', (pointer) => {
            if (!this.joystick.active) return;
            this.joystick.currentX = pointer.x;
            this.joystick.currentY = pointer.y;
            
            const dx = pointer.x - this.joystick.startX;
            const dy = pointer.y - this.joystick.startY;
            const dist = Math.hypot(dx, dy);
            const maxDist = 55;

            if (dist > 0) {
                const angle = Math.atan2(dy, dx);
                const cappedDist = Math.min(dist, maxDist);
                this.joystick.moveX = Math.cos(angle) * (cappedDist / maxDist);
                this.joystick.moveY = Math.sin(angle) * (cappedDist / maxDist);
                if (window.uiManager) window.uiManager.updateJoystickKnob(Math.cos(angle) * cappedDist, Math.sin(angle) * cappedDist);
            }
        });

        const stopJoystick = () => {
            this.joystick.active = false;
            this.joystick.moveX = 0;
            this.joystick.moveY = 0;
            if (window.uiManager) window.uiManager.hideJoystick();
        };

        this.input.on('pointerup', stopJoystick);
        this.input.on('pointerupoutside', stopJoystick);
    }

    tryDash() {
        if (this.isGameOver || this.isPaused || this.isDashing) return;
        if (this.dashCharges <= 0) return;

        this.dashCharges--;
        this.lastDashTime = this.time.now;
        this.isDashing = true;
        this.invulnerableTimer = Math.max(this.invulnerableTimer, this.dashDuration + 100);

        if (window.soundManager) window.soundManager.playDash();

        for (let i = 0; i < 5; i++) {
            this.spawnDust(this.player.x + Phaser.Math.Between(-15, 15), this.player.y + Phaser.Math.Between(-10, 15), 1.3);
        }

        this.cameras.main.shake(80, 0.005);

        this.time.delayedCall(this.dashDuration, () => {
            this.isDashing = false;
        });
    }

    detonateTntBarrel(bx, by) {
        if (window.soundManager) window.soundManager.playMineExplosion();
        this.cameras.main.shake(200, 0.018);

        const exp = this.add.sprite(bx, by, 'fx_mine_explosion');
        exp.setDepth(16);
        exp.setScale(2.1);
        exp.play('mine_explosion');
        exp.on('animationcomplete', () => exp.destroy());

        const blastRadius = 175;
        const dmg = Math.round((140 + this.survivalTime * 0.8) * this.damageMultiplier);
        this.enemies.getChildren().forEach(e => {
            if (!e || !e.active) return;
            const d = Phaser.Math.Distance.Between(bx, by, e.x, e.y);
            if (d <= blastRadius) {
                const ang = Phaser.Math.Angle.Between(bx, by, e.x, e.y);
                e.x += Math.cos(ang) * 55;
                e.y += Math.sin(ang) * 55;
                this.damageEnemy(e, dmg, 'tnt_barrel');
            }
        });
        this.showDamageText(bx, by - 24, '💥 БАБАХ! 💥', '#ff6b35');
    }

    tryUltimate() {
        if (this.isGameOver || this.isPaused) return;
        if (this.ultRemainingCd > 0) return;

        const batteryMult = this.activeRelics.includes('ult_battery') ? 0.70 : 1.0;
        this.ultRemainingCd = Math.round(this.ultCooldownTime * batteryMult);
        this.lastUltTime = this.time.now;
        if (window.soundManager && typeof window.soundManager.playUlt === 'function') {
            window.soundManager.playUlt();
        }
        this.cameras.main.shake(180, 0.014);

        const px = this.player.x;
        const py = this.player.y;

        if (this.selectedHeroId === 'barsik') {
            // Barsik Ult: 12-Fish 360° Nova
            this.showDamageText(px, py - 50, '🐟 РЫБНЫЙ ШКВАЛ! 🐟', '#3498db');
            const dmg = Math.round(55 * this.damageMultiplier * (1 + (this.level - 1) * 0.08));
            for (let i = 0; i < 12; i++) {
                const ang = (Math.PI * 2 / 12) * i;
                const fish = this.projectiles.create(px, py, 'proj_fish');
                fish.setDepth(12);
                fish.setScale(1.25);
                fish.setTint(0xffd700);
                fish.damage = dmg;
                fish.pierce = 6;
                fish.hitEnemies = new Set();
                fish.sourceId = 'ult_hero';
                fish.isFish = true;
                fish.returning = false;
                fish.setVelocity(Math.cos(ang) * 440, Math.sin(ang) * 440);
                fish.rotation = ang;
                this.time.delayedCall(600, () => {
                    if (fish && fish.active) fish.returning = true;
                });
            }
        } else if (this.selectedHeroId === 'murzik') {
            // Murzik Ult: Shadow Haste + Invulnerable + 8 Ricocheting Shurikens
            this.showDamageText(px, py - 50, '🌀 ТЕНЕВОЙ ШКВАЛ! 🌀', '#9b59b6');
            this.invulnerableTimer = Math.max(this.invulnerableTimer, 2400);
            this.ultHasteTimer = 2400;
            const dmg = Math.round(45 * this.damageMultiplier * (1 + (this.level - 1) * 0.08));
            for (let i = 0; i < 8; i++) {
                const ang = (Math.PI * 2 / 8) * i;
                const yarn = this.projectiles.create(px, py, 'proj_yarn');
                yarn.setDepth(12);
                yarn.setScale(1.2);
                yarn.setTint(0xc084fc);
                yarn.damage = dmg;
                yarn.bouncesLeft = 5;
                yarn.hitEnemies = new Set();
                yarn.isYarn = true;
                yarn.sourceId = 'ult_hero';
                yarn.setVelocity(Math.cos(ang) * 390, Math.sin(ang) * 390);
                this.time.delayedCall(2800, () => {
                    if (yarn && yarn.active) yarn.destroy();
                });
            }
        } else if (this.selectedHeroId === 'ramzes') {
            // Ramzes Ult: 6 Orbital Solar Laser Strikes on strongest nearby enemies
            this.showDamageText(px, py - 50, '☀️ СОЛНЕЧНЫЙ ГНЕВ! ☀️', '#ffd700');
            const enemies = this.enemies.getChildren().filter(e => e.active).sort((a, b) => b.hp - a.hp);
            const dmg = Math.round(135 * this.damageMultiplier * (1 + (this.level - 1) * 0.1));
            for (let i = 0; i < 6; i++) {
                this.time.delayedCall(i * 90, () => {
                    if (this.isGameOver || this.isPaused) return;
                    const t = enemies[i % Math.max(1, enemies.length)];
                    const tx = (t && t.active) ? t.x : px + Phaser.Math.Between(-260, 260);
                    const ty = (t && t.active) ? t.y : py + Phaser.Math.Between(-220, 220);

                    const beam = this.add.rectangle(tx, ty - 220, 34, 440, 0xffd700, 0.85).setDepth(16);
                    const ring = this.add.circle(tx, ty, 78, 0xff9f43, 0.5).setDepth(15);
                    if (window.soundManager) window.soundManager.playLaser();

                    this.enemies.getChildren().forEach(e => {
                        if (!e || !e.active) return;
                        if (Phaser.Math.Distance.Between(tx, ty, e.x, e.y) <= 95) {
                            this.damageEnemy(e, dmg, 'ult_hero', 0.25);
                        }
                    });
                    this.tweens.add({ targets: [beam, ring], alpha: 0, duration: 280, onComplete: () => { beam.destroy(); ring.destroy(); } });
                });
            }
        } else {
            // Pukhlyash Ult: Mega Belly Slam (AoE stun/knockback + 15% heal)
            this.showDamageText(px, py - 50, '💥 МЕГА-ТОПОТ! 💥', '#2ecc71');
            const radius = 250;
            const dmg = Math.round(95 * this.damageMultiplier * (1 + (this.level - 1) * 0.1));
            const ring = this.add.circle(px, py, 24, 0x2ecc71, 0.75);
            ring.setDepth(14);
            this.tweens.add({
                targets: ring,
                scale: radius / 24,
                alpha: 0,
                duration: 360,
                ease: 'Cubic.out',
                onComplete: () => ring.destroy()
            });
            this.enemies.getChildren().forEach(e => {
                if (!e || !e.active) return;
                if (Phaser.Math.Distance.Between(px, py, e.x, e.y) <= radius) {
                    const ang = Phaser.Math.Angle.Between(px, py, e.x, e.y);
                    e.x += Math.cos(ang) * (e.isBoss ? 30 : 95);
                    e.y += Math.sin(ang) * (e.isBoss ? 30 : 95);
                    this.damageEnemy(e, dmg, 'ult_hero');
                }
            });
            this.healPlayer(Math.max(15, Math.round(this.maxHp * 0.15)));
        }
    }

    emitFootstepDust() {
        if (this.isGameOver || this.isPaused) return;
        const v = this.player.body.velocity;
        if (Math.abs(v.x) > 20 || Math.abs(v.y) > 20) {
            this.spawnDust(this.player.x, this.player.y + 18, 0.8);
        }
    }

    spawnDust(x, y, scale = 1.0) {
        const d = this.add.sprite(x, y, 'fx_dust');
        d.setDepth(4);
        d.setScale(scale);
        d.setAlpha(0.6);
        this.tweens.add({
            targets: d,
            scale: scale * 1.5,
            alpha: 0,
            duration: 300,
            onComplete: () => d.destroy()
        });
    }

    onSecondTick() {
        if (this.isGameOver || this.isPaused) return;
        this.survivalTime++;
        if (window.uiManager) window.uiManager.updateHUD();

        // Milk passive regen
        if (this.activeSkills.milk && this.hp < this.maxHp) {
            const healVal = 4 * this.activeSkills.milk;
            this.healPlayer(healVal);
        }

        // Elite Enemy Spawn every 45s (starting at 45s)
        if (this.survivalTime >= 45 && this.survivalTime % 45 === 0) {
            this.spawnEliteEnemy();
        }

        // Pigeon Swarm Event every 75s (starting at 65s)
        if (this.survivalTime >= 65 && (this.survivalTime - 65) % 75 === 0) {
            this.spawnPigeonSwarmEvent();
        }

        // Shrine Capture Mini-Event every 90s
        if (this.survivalTime >= 90 && this.survivalTime % 90 === 0 && !this.shrineEvent) {
            this.startShrineEvent();
        }

        // Arena-specific second tick mechanics (Park fountain regen / Night City manhole spawns)
        this.updateArenaSecondTick();

        // Check Boss status
        if (this.activeBoss && (!this.activeBoss.active || this.activeBoss.hp <= 0)) {
            this.activeBoss = null;
            if (window.uiManager) window.uiManager.hideBossBar();
        }

        // Dynamic music intensity
        if (window.soundManager && typeof window.soundManager.setMusicIntensity === 'function') {
            const intensity = (this.evacTriggered && !this.evacCompleted && !this.isEndlessMode)
                ? 'evac'
                : (this.activeBoss && this.activeBoss.active ? 'boss' : 'normal');
            window.soundManager.setMusicIntensity(intensity);
        }

        // Evacuation Progression: Helicopter rescue triggers based on hero target time
        // Barsik: 10m (600s), Murzik: 15m (900s), Pukhlyash: 20m (1200s)
        const targetTime = this.evacTargetTime || 600;
        if (this.survivalTime >= targetTime && !this.evacTriggered && !this.isEndlessMode) {
            this.startEvacuationSequence();
        }

        if (this.evacTriggered && !this.evacCompleted && !this.isEndlessMode) {
            if (this.evacCountdown > 0) {
                this.evacCountdown--;
                const countEl = document.getElementById('evac-countdown');
                if (countEl) countEl.innerText = Math.max(0, this.evacCountdown);

                if (this.evacCountdown % 5 === 0 && this.evacCountdown > 0) {
                    if (window.soundManager && typeof window.soundManager.playEvacAlarm === 'function') {
                        window.soundManager.playEvacAlarm();
                    }
                }
            }

            if (this.evacCountdown <= 0) {
                const targetX = this.helipad ? this.helipad.x : (this.arenaSize / 2);
                const targetY = this.helipad ? this.helipad.y : (this.arenaSize / 2);
                const distToHelipad = Phaser.Math.Distance.Between(this.player.x, this.player.y, targetX, targetY);

                if (distToHelipad <= 85) {
                    this.executeHelicopterRescue();
                } else {
                    const banner = document.getElementById('evac-hud-banner');
                    if (banner) {
                        banner.innerHTML = `
                            <div class="evac-hud-badge" style="color: #ffd700;">🚁 ВЕРТОЛЁТ ЖДЁТ! 🚁</div>
                            <div class="evac-hud-timer" style="color: #2ecc71; font-size: 1.15rem;">⚡ ЗАЙДИ В КРУГ ПОСАДКИ! ⚡</div>
                            <div class="evac-hud-hint">Встань на вертолётную площадку со знаком «H»!</div>
                        `;
                    }
                    if (this.survivalTime % 2 === 0) {
                        this.showDamageText(this.player.x, this.player.y - 50, '🚁 ЗАЙДИ В КРУГ ПОСАДКИ! 🚁', '#f1c40f');
                        if (window.soundManager && typeof window.soundManager.playEvacAlarm === 'function') {
                            window.soundManager.playEvacAlarm();
                        }
                    }
                }
            }
        }
    }

    update(time, delta) {
        if (this.isGameOver || this.isPaused) return;

        // Invulnerability alpha blink
        if (this.invulnerableTimer > 0) {
            this.invulnerableTimer -= delta;
            this.player.setAlpha(Math.floor(time / 90) % 2 === 0 ? 0.35 : 1.0);
            if (this.invulnerableTimer <= 0) {
                this.player.setAlpha(1.0);
            }
        }

        // Freeze countdown & Ult haste
        if (this.freezeTimer > 0) {
            this.freezeTimer -= delta;
        }
        if (this.ultHasteTimer > 0) {
            this.ultHasteTimer -= delta;
        }
        if (this.perfectDodgeCooldown > 0) {
            this.perfectDodgeCooldown = Math.max(0, this.perfectDodgeCooldown - delta);
        }
        if (this.valerianFrenzyTimer > 0) {
            this.valerianFrenzyTimer = Math.max(0, this.valerianFrenzyTimer - delta);
            if (this.valerianFrenzyTimer <= 0) {
                this.recalculateStats();
            }
        }
        if (this.boosterMagnetTimer > 0) {
            this.boosterMagnetTimer = Math.max(0, this.boosterMagnetTimer - delta);
            if (this.boosterMagnetTimer <= 0) {
                this.recalculateStats();
            }
        }
        if (this.dashCharges < this.dashMaxCharges) {
            this.dashRechargeTimer -= delta;
            if (this.dashRechargeTimer <= 0) {
                this.dashCharges++;
                this.dashRechargeTimer = this.dashCharges < this.dashMaxCharges ? this.dashCooldownTime : 0;
            }
        }
        if (this.ultRemainingCd > 0) {
            this.ultRemainingCd = Math.max(0, this.ultRemainingCd - delta);
        }
        if (window.uiManager && typeof window.uiManager.updateAbilityButtons === 'function') {
            window.uiManager.updateAbilityButtons(this);
        }

        // Combo decay
        if (this.comboTimer > 0) {
            this.comboTimer -= delta;
            if (this.comboTimer <= 0 && this.comboCount > 0) {
                this.comboCount = 0;
                if (window.uiManager && typeof window.uiManager.updateCombo === 'function') {
                    window.uiManager.updateCombo(0);
                }
            }
        }

        // 1. Player Movement & Anti-AFK Tracker
        let vx = 0;
        let vy = 0;

        if (this.cursors.left.isDown || this.wasd.left.isDown) vx -= 1;
        if (this.cursors.right.isDown || this.wasd.right.isDown) vx += 1;
        if (this.cursors.up.isDown || this.wasd.up.isDown) vy -= 1;
        if (this.cursors.down.isDown || this.wasd.down.isDown) vy += 1;

        if (this.joystick.active) {
            vx = this.joystick.moveX;
            vy = this.joystick.moveY;
        }

        if (!this.joystick.active && (vx !== 0 || vy !== 0)) {
            const len = Math.hypot(vx, vy);
            vx /= len;
            vy /= len;
        }

        let curSpd = this.speed;
        if (this.player.inBush) {
            curSpd *= 0.65;
            this.player.inBush = false;
        }
        if (this.ultHasteTimer > 0) {
            curSpd *= 1.45;
        }
        if (this.isDashing) {
            curSpd *= this.dashSpeedMultiplier;
        }

        this.player.body.setVelocity(vx * curSpd, vy * curSpd);

        // Anti-AFK System: Detect if player is standing still
        const distFromLastPos = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.lastPlayerPos.x, this.lastPlayerPos.y);
        if (distFromLastPos < 25) {
            this.afkTimer += delta;
            if (this.afkTimer > 5500 && !this.isAfkEnraged) {
                this.isAfkEnraged = true;
                if (window.soundManager) window.soundManager.playEnrage();
                this.showDamageText(this.player.x, this.player.y - 45, '⚠️ НЕ СТОЙ! ВРАГИ В ЯРОСТИ! ⚠️', '#ff2222');
            }
        } else {
            this.lastPlayerPos.x = this.player.x;
            this.lastPlayerPos.y = this.player.y;
            this.afkTimer = 0;
            this.isAfkEnraged = false;
        }

        // Visual orientation & dynamic animations
        if (vx < 0) this.player.setFlipX(true);
        else if (vx > 0) this.player.setFlipX(false);

        // Frame-by-frame Cat Character Animations (Run vs Idle vs Hurt)
        if (this.player.hurtTimer > 0) {
            this.player.hurtTimer -= delta;
            if (this.player.hurtTimer <= 0) {
                this.player.clearTint();
                if (vx !== 0 || vy !== 0) {
                    this.player.play(`${this.selectedHeroId}_run`, true);
                } else {
                    this.player.play(`${this.selectedHeroId}_idle`, true);
                }
            }
        } else {
            if (vx !== 0 || vy !== 0) {
                if (!this.player.anims.isPlaying || this.player.anims.currentAnim.key !== `${this.selectedHeroId}_run`) {
                    this.player.play(`${this.selectedHeroId}_run`, true);
                }
                const runCycle = Math.sin(time / 80);
                this.player.setScale(1.0 + runCycle * 0.04, 1.0 - runCycle * 0.04);
                this.player.rotation = Math.sin(time / 75) * 0.08;
            } else {
                if (!this.player.anims.isPlaying || this.player.anims.currentAnim.key !== `${this.selectedHeroId}_idle`) {
                    this.player.play(`${this.selectedHeroId}_idle`, true);
                }
                const breathe = Math.sin(time / 300) * 0.03;
                this.player.setScale(1.0 - breathe * 0.3, 1.0 + breathe);
                this.player.rotation = 0;
            }
        }

        // Aura visual attachment
        if (this.activeSkills.aura || this.activeSkills.evo_dome) {
            this.auraVisual.setPosition(this.player.x, this.player.y);
            this.auraVisual.rotation += 0.025;
        }

        // Ground shadow & cosmetic hat follow player
        if (this.playerShadow && this.playerShadow.active) {
            this.playerShadow.setPosition(this.player.x, this.player.y + 18);
        }
        if (this.playerHat) {
            this.playerHat.x = this.player.x;
            this.playerHat.y = this.player.y - 24 + Math.sin(time / 180) * 1.5;
        }

        // Update ground puddles (Valerian), Factory Steam Traps & Shrine Mini-Event
        this.updateValerianPuddles(time, delta);
        this.updateArenaTraps(delta);
        this.updateShrineEvent(delta);

        // 2. Weapon firing loops
        this.updateWeapons(time);

        // 3. Orbiting items update (Evo Shark & Evo Beam)
        this.updateOrbitals(time);

        // 4. Enemies AI & Ranged Attacks
        this.updateEnemies(time, delta);

        // 5. Magnet & Drops
        this.updateDrops();

        // 6. Boss health bar update
        if (this.activeBoss && this.activeBoss.active) {
            if (window.uiManager) window.uiManager.updateBossBar(this.activeBoss.hp, this.activeBoss.maxHp);
        }

        // 7. Evacuation Navigation & Realtime Helipad Landing Circle Check
        if (this.evacTriggered && !this.evacCompleted && !this.isEndlessMode) {
            const targetX = this.helipad ? this.helipad.x : (this.arenaSize / 2);
            const targetY = this.helipad ? this.helipad.y : (this.arenaSize / 2);
            const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, targetX, targetY);

            // Radius of helipad circle zone is ~85px
            const insideLandingCircle = (dist <= 85);

            // Trigger rescue video ONLY when cat enters the landing circle!
            if (this.evacCountdown <= 0 && insideLandingCircle) {
                this.executeHelicopterRescue();
                return;
            }

            // Directional arrow navigation towards the helipad circle
            if (dist > 75) {
                if (!this.evacIndicator) {
                    this.evacIndicator = this.add.graphics().setDepth(20);
                }
                const g = this.evacIndicator;
                g.clear();
                const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, targetX, targetY);
                const ax = this.player.x + Math.cos(ang) * 55;
                const ay = this.player.y + Math.sin(ang) * 55;

                const pulse = Math.sin(time / 160) * 0.2 + 0.8;
                g.fillStyle(0x2ecc71, pulse);
                g.fillCircle(ax, ay, 7);
                g.lineStyle(3, 0xffffff, 0.95);
                g.lineBetween(ax, ay, ax + Math.cos(ang) * 18, ay + Math.sin(ang) * 18);
            } else if (this.evacIndicator) {
                this.evacIndicator.clear();
            }
        } else if (this.evacIndicator) {
            this.evacIndicator.clear();
        }

        // 8. Offscreen Chest / All-Magnet Pointer Indicator
        let nearestPoi = null;
        let nearestPoiDist = Infinity;
        this.drops.getChildren().forEach(d => {
            if (!d.active) return;
            if (d.dropType === 'drop_chest' || d.dropType === 'drop_magnet_all') {
                const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, d.x, d.y);
                if (dist > 340 && dist < nearestPoiDist) {
                    nearestPoiDist = dist;
                    nearestPoi = d;
                }
            }
        });
        if (nearestPoi) {
            if (!this.poiIndicator) {
                this.poiIndicator = this.add.graphics().setDepth(20);
            }
            const g = this.poiIndicator;
            g.clear();
            const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, nearestPoi.x, nearestPoi.y);
            const ax = this.player.x + Math.cos(ang) * 70;
            const ay = this.player.y + Math.sin(ang) * 70;
            const color = nearestPoi.dropType === 'drop_chest' ? 0xf1c40f : 0x00e5ff;
            g.fillStyle(color, 0.9);
            g.fillCircle(ax, ay, 6);
            g.lineStyle(3, color, 0.95);
            g.lineBetween(ax, ay, ax + Math.cos(ang) * 14, ay + Math.sin(ang) * 14);
        } else if (this.poiIndicator) {
            this.poiIndicator.clear();
        }

        // 9. Night City radial flashlight darkness overlay & Minimap Radar
        if (this.selectedModeId === 'night_city') {
            const darkness = document.getElementById('night-darkness-overlay');
            if (darkness && !darkness.classList.contains('hidden')) {
                const cam = this.cameras.main;
                const sx = ((this.player.x - cam.worldView.x) / Math.max(1, cam.worldView.width)) * 100;
                const sy = ((this.player.y - cam.worldView.y) / Math.max(1, cam.worldView.height)) * 100;
                darkness.style.setProperty('--light-x', `${sx.toFixed(1)}%`);
                darkness.style.setProperty('--light-y', `${sy.toFixed(1)}%`);
            }
        }
        if (window.uiManager && typeof window.uiManager.updateMinimap === 'function') {
            window.uiManager.updateMinimap(this);
        }
    }

    updateWeapons(time) {
        // Base weapons
        if (this.activeSkills.fish && !this.activeSkills.evo_shark) {
            const data = SKILLS_DATABASE.fish;
            const lvl = this.activeSkills.fish;
            const cd = Math.max(300, (data.cooldown - (lvl - 1) * data.cooldownReduction) / this.attackSpeedMultiplier);
            if (!this.weaponTimers.fish || time - this.weaponTimers.fish > cd) {
                this.weaponTimers.fish = time;
                this.fireFish(lvl);
            }
        }

        if (this.activeSkills.yarn && !this.activeSkills.evo_web) {
            const data = SKILLS_DATABASE.yarn;
            const lvl = this.activeSkills.yarn;
            const cd = Math.max(300, (data.cooldown - (lvl - 1) * data.cooldownReduction) / this.attackSpeedMultiplier);
            if (!this.weaponTimers.yarn || time - this.weaponTimers.yarn > cd) {
                this.weaponTimers.yarn = time;
                this.fireYarn(lvl);
            }
        }

        if (this.activeSkills.aura && !this.activeSkills.evo_dome) {
            const data = SKILLS_DATABASE.aura;
            const lvl = this.activeSkills.aura;
            const cd = Math.max(250, (data.cooldown - (lvl - 1) * data.cooldownReduction) / this.attackSpeedMultiplier);
            if (!this.weaponTimers.aura || time - this.weaponTimers.aura > cd) {
                this.weaponTimers.aura = time;
                this.triggerAuraPulse(lvl);
            }
        }

        if (this.activeSkills.laser && !this.activeSkills.evo_beam) {
            const data = SKILLS_DATABASE.laser;
            const lvl = this.activeSkills.laser;
            const cd = Math.max(400, (data.cooldown - (lvl - 1) * data.cooldownReduction) / this.attackSpeedMultiplier);
            if (!this.weaponTimers.laser || time - this.weaponTimers.laser > cd) {
                this.weaponTimers.laser = time;
                this.fireLaser(lvl);
            }
        }

        if (this.activeSkills.slipper && !this.activeSkills.evo_barrage) {
            const data = SKILLS_DATABASE.slipper;
            const lvl = this.activeSkills.slipper;
            const cd = Math.max(500, (data.cooldown - (lvl - 1) * data.cooldownReduction) / this.attackSpeedMultiplier);
            if (!this.weaponTimers.slipper || time - this.weaponTimers.slipper > cd) {
                this.weaponTimers.slipper = time;
                this.fireSlipper(lvl);
            }
        }

        // Evolutions
        if (this.activeSkills.evo_web) {
            const cd = SKILLS_DATABASE.evo_web.cooldown / this.attackSpeedMultiplier;
            if (!this.weaponTimers.evo_web || time - this.weaponTimers.evo_web > cd) {
                this.weaponTimers.evo_web = time;
                this.triggerPlasmaWeb();
            }
        }

        if (this.activeSkills.evo_dome) {
            const cd = SKILLS_DATABASE.evo_dome.cooldown / this.attackSpeedMultiplier;
            if (!this.weaponTimers.evo_dome || time - this.weaponTimers.evo_dome > cd) {
                this.weaponTimers.evo_dome = time;
                this.triggerHolyDomePulse();
            }
        }

        if (this.activeSkills.evo_barrage) {
            const cd = SKILLS_DATABASE.evo_barrage.cooldown / this.attackSpeedMultiplier;
            if (!this.weaponTimers.evo_barrage || time - this.weaponTimers.evo_barrage > cd) {
                this.weaponTimers.evo_barrage = time;
                this.triggerSlipperRain();
            }
        }

        // Claws Slash & Wolverine Evolution
        if (this.activeSkills.claws_slash && !this.activeSkills.evo_wolverine) {
            const data = SKILLS_DATABASE.claws_slash;
            const lvl = this.activeSkills.claws_slash;
            const cd = Math.max(250, (data.cooldown - (lvl - 1) * data.cooldownReduction) / this.attackSpeedMultiplier);
            if (!this.weaponTimers.claws_slash || time - this.weaponTimers.claws_slash > cd) {
                this.weaponTimers.claws_slash = time;
                this.fireClawsSlash(lvl, false);
            }
        }

        if (this.activeSkills.evo_wolverine) {
            const cd = SKILLS_DATABASE.evo_wolverine.cooldown / this.attackSpeedMultiplier;
            if (!this.weaponTimers.evo_wolverine || time - this.weaponTimers.evo_wolverine > cd) {
                this.weaponTimers.evo_wolverine = time;
                this.fireClawsSlash(1, true);
            }
        }

        // Valerian Flask & Storm Evolution
        if (this.activeSkills.valerian && !this.activeSkills.evo_valerian_storm) {
            const data = SKILLS_DATABASE.valerian;
            const lvl = this.activeSkills.valerian;
            const cd = Math.max(800, (data.cooldown - (lvl - 1) * data.cooldownReduction) / this.attackSpeedMultiplier);
            if (!this.weaponTimers.valerian || time - this.weaponTimers.valerian > cd) {
                this.weaponTimers.valerian = time;
                this.throwValerian(lvl, false);
            }
        }

        if (this.activeSkills.evo_valerian_storm) {
            const cd = SKILLS_DATABASE.evo_valerian_storm.cooldown / this.attackSpeedMultiplier;
            if (!this.weaponTimers.evo_valerian_storm || time - this.weaponTimers.evo_valerian_storm > cd) {
                this.weaponTimers.evo_valerian_storm = time;
                this.throwValerian(1, true);
            }
        }

        // Meow Mine & Cluster Bombs Evolution
        if (this.activeSkills.meow_mine && !this.activeSkills.evo_cluster_bomb) {
            const data = SKILLS_DATABASE.meow_mine;
            const lvl = this.activeSkills.meow_mine;
            const cd = Math.max(600, (data.cooldown - (lvl - 1) * data.cooldownReduction) / this.attackSpeedMultiplier);
            if (!this.weaponTimers.meow_mine || time - this.weaponTimers.meow_mine > cd) {
                this.weaponTimers.meow_mine = time;
                this.dropMeowMine(lvl);
            }
        }

        if (this.activeSkills.evo_cluster_bomb) {
            const cd = SKILLS_DATABASE.evo_cluster_bomb.cooldown / this.attackSpeedMultiplier;
            if (!this.weaponTimers.evo_cluster_bomb || time - this.weaponTimers.evo_cluster_bomb > cd) {
                this.weaponTimers.evo_cluster_bomb = time;
                this.fireClusterBombs();
            }
        }

        // Static Fur Passive Zap
        if (this.activeSkills.static_fur) {
            const data = SKILLS_DATABASE.static_fur;
            const lvl = this.activeSkills.static_fur;
            const cd = Math.max(500, (data.cooldown - (lvl - 1) * data.cooldownReduction) / this.attackSpeedMultiplier);
            if (!this.weaponTimers.static_fur || time - this.weaponTimers.static_fur > cd) {
                this.weaponTimers.static_fur = time;
                this.triggerStaticFur(lvl);
            }
        }
    }

    updateOrbitals(time) {
        const px = this.player.x;
        const py = this.player.y;

        if (this.activeSkills.evo_shark) {
            if (this.orbitingSharks.length === 0) {
                for (let i = 0; i < 2; i++) {
                    const shark = this.physics.add.sprite(px, py, 'evo_shark');
                    shark.setDepth(12);
                    shark.setScale(1.2);
                    shark.angleOffset = (Math.PI * 2 / 2) * i;
                    this.orbitingSharks.push(shark);
                }
            }

            const orbitRadius = 120;
            const orbitSpeed = 0.005;
            this.orbitingSharks.forEach(shark => {
                const ang = (time * orbitSpeed) + shark.angleOffset;
                shark.x = px + Math.cos(ang) * orbitRadius;
                shark.y = py + Math.sin(ang) * orbitRadius;
                shark.rotation = ang + Math.PI / 2;

                this.enemies.getChildren().forEach(e => {
                    if (!e.active) return;
                    if (Phaser.Math.Distance.Between(shark.x, shark.y, e.x, e.y) < 42) {
                        if (!e._sharkHitAt || time - e._sharkHitAt >= 280) {
                            e._sharkHitAt = time;
                            this.damageEnemy(e, SKILLS_DATABASE.evo_shark.baseDamage * this.damageMultiplier, 'evo_shark');
                        }
                    }
                });
            });
        }

        if (this.activeSkills.evo_beam) {
            if (this.orbitingBeams.length === 0) {
                for (let i = 0; i < 3; i++) {
                    const beamOrb = this.physics.add.sprite(px, py, 'evo_beam');
                    beamOrb.setDepth(12);
                    beamOrb.angleOffset = (Math.PI * 2 / 3) * i;
                    this.orbitingBeams.push(beamOrb);
                }
            }

            const orbitRadius = 150;
            const orbitSpeed = 0.006;
            this.orbitingBeams.forEach(orb => {
                const ang = (time * orbitSpeed) + orb.angleOffset;
                orb.x = px + Math.cos(ang) * orbitRadius;
                orb.y = py + Math.sin(ang) * orbitRadius;

                const gfx = this.add.graphics();
                gfx.setDepth(11);
                gfx.lineStyle(3, 0xff0055, 0.7);
                gfx.lineBetween(px, py, orb.x, orb.y);
                this.tweens.add({
                    targets: gfx,
                    alpha: 0,
                    duration: 50,
                    onComplete: () => gfx.destroy()
                });

                const target = this.getClosestEnemy(250, orb.x, orb.y);
                if (target && (!target._beamHitAt || time - target._beamHitAt >= 240)) {
                    target._beamHitAt = time;
                    this.damageEnemy(target, SKILLS_DATABASE.evo_beam.baseDamage * this.damageMultiplier, 'evo_beam');
                }
            });
        }
    }

    getClosestEnemy(maxDist = 600, fromX = null, fromY = null) {
        const ox = fromX !== null ? fromX : this.player.x;
        const oy = fromY !== null ? fromY : this.player.y;
        let closest = null;
        let minDist = maxDist;
        this.enemies.getChildren().slice().forEach(e => {
            if (!e.active) return;
            if (!Number.isFinite(e.hp) || e.hp <= 0) {
                this.killEnemy(e);
                return;
            }
            const d = Phaser.Math.Distance.Between(ox, oy, e.x, e.y);
            if (d < minDist) {
                minDist = d;
                closest = e;
            }
        });
        return closest;
    }

    fireFish(level) {
        const target = this.getClosestEnemy(450);
        let angle = target ? Phaser.Math.Angle.Between(this.player.x, this.player.y, target.x, target.y) : (this.player.flipX ? Math.PI : 0);

        const count = level >= 4 ? 2 : 1;
        for (let i = 0; i < count; i++) {
            const spread = (i - (count - 1) / 2) * 0.3;
            const fish = this.projectiles.create(this.player.x, this.player.y, 'proj_fish');
            fish.setDepth(11);
            fish.damage = (SKILLS_DATABASE.fish.baseDamage + (level - 1) * SKILLS_DATABASE.fish.damagePerLevel) * this.damageMultiplier;
            fish.pierce = 2 + level;
            fish.hitEnemies = new Set();
            fish.isFish = true;
            fish.sourceId = 'fish';
            fish.originX = this.player.x;
            fish.originY = this.player.y;
            fish.returning = false;

            const finalAngle = angle + spread;
            const spd = 360;
            fish.setVelocity(Math.cos(finalAngle) * spd, Math.sin(finalAngle) * spd);
            fish.rotation = finalAngle;

            this.time.delayedCall(450, () => {
                if (fish && fish.active) fish.returning = true;
            });
        }

        if (window.soundManager) window.soundManager.playFishThrow();
    }

    fireYarn(level) {
        const target = this.getClosestEnemy(400);
        if (!target) return;

        const yarn = this.projectiles.create(this.player.x, this.player.y, 'proj_yarn');
        yarn.setDepth(11);
        yarn.damage = (SKILLS_DATABASE.yarn.baseDamage + (level - 1) * SKILLS_DATABASE.yarn.damagePerLevel) * this.damageMultiplier;
        yarn.bouncesLeft = 3 + level;
        yarn.hitEnemies = new Set();
        yarn.isYarn = true;
        yarn.sourceId = 'yarn';

        const angle = Phaser.Math.Angle.Between(this.player.x, this.player.y, target.x, target.y);
        const spd = 300;
        yarn.setVelocity(Math.cos(angle) * spd, Math.sin(angle) * spd);

        this.time.delayedCall(3000, () => {
            if (yarn && yarn.active) yarn.destroy();
        });

        if (window.soundManager) window.soundManager.playYarnBounce();
    }

    triggerPlasmaWeb() {
        const enemies = this.enemies.getChildren().filter(e => e.active);
        if (enemies.length === 0) return;

        const count = Math.min(6, enemies.length);
        const shuffled = enemies.sort(() => 0.5 - Math.random()).slice(0, count);

        const gfx = this.add.graphics();
        gfx.setDepth(12);
        gfx.lineStyle(3, 0x00f0ff, 0.9);

        for (let i = 0; i < count; i++) {
            const e1 = shuffled[i];
            const e2 = shuffled[(i + 1) % count];
            gfx.lineBetween(e1.x, e1.y, e2.x, e2.y);
            this.damageEnemy(e1, 60 * this.damageMultiplier, 'evo_web');
        }

        this.tweens.add({
            targets: gfx,
            alpha: 0,
            duration: 250,
            onComplete: () => gfx.destroy()
        });

        if (window.soundManager) window.soundManager.playLaser();
    }

    triggerAuraPulse(level) {
        const radius = (SKILLS_DATABASE.aura.radius + (level - 1) * SKILLS_DATABASE.aura.radiusPerLevel);
        const dmg = (SKILLS_DATABASE.aura.baseDamage + (level - 1) * SKILLS_DATABASE.aura.damagePerLevel) * this.damageMultiplier;

        this.auraVisual.setAlpha(0.85);
        this.auraVisual.setScale((radius * 2) / 64);
        this.tweens.add({
            targets: this.auraVisual,
            alpha: 0.15,
            duration: 350,
            ease: 'Power1'
        });

        this.enemies.getChildren().slice().forEach(e => {
            if (!e.active) return;
            if (!Number.isFinite(e.hp) || e.hp <= 0) {
                this.killEnemy(e);
                return;
            }
            const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, e.x, e.y);
            if (dist <= radius) {
                this.damageEnemy(e, dmg, 'aura');
                const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, e.x, e.y);
                e.x += Math.cos(ang) * 18;
                e.y += Math.sin(ang) * 18;
            }
        });

        if (window.soundManager) window.soundManager.playPurr();
    }

    triggerHolyDomePulse() {
        const radius = 220;
        const dmg = 45 * this.damageMultiplier;

        this.auraVisual.setAlpha(1.0);
        this.auraVisual.setScale((radius * 2) / 64);
        this.auraVisual.setTint(0xffd700);

        this.tweens.add({
            targets: this.auraVisual,
            alpha: 0.3,
            duration: 300,
            ease: 'Power1'
        });

        this.enemies.getChildren().slice().forEach(e => {
            if (!e.active) return;
            if (!Number.isFinite(e.hp) || e.hp <= 0) {
                this.killEnemy(e);
                return;
            }
            const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, e.x, e.y);
            if (dist <= radius) {
                this.damageEnemy(e, dmg, 'evo_dome');
                const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, e.x, e.y);
                e.x += Math.cos(ang) * 50;
                e.y += Math.sin(ang) * 50;
            }
        });

        if (window.soundManager) window.soundManager.playPurr();
    }

    fireLaser(level) {
        const target = this.getClosestEnemy(SKILLS_DATABASE.laser.range);
        if (!target) return;

        const dmg = (SKILLS_DATABASE.laser.baseDamage + (level - 1) * SKILLS_DATABASE.laser.damagePerLevel) * this.damageMultiplier;
        
        const laserGfx = this.add.graphics();
        laserGfx.setDepth(12);
        laserGfx.lineStyle(4, 0xff0044, 1.0);
        laserGfx.lineBetween(this.player.x, this.player.y, target.x, target.y);
        laserGfx.lineStyle(2, 0xffffff, 1.0);
        laserGfx.lineBetween(this.player.x, this.player.y, target.x, target.y);

        this.tweens.add({
            targets: laserGfx,
            alpha: 0,
            duration: 160,
            onComplete: () => laserGfx.destroy()
        });

        const spark = this.add.sprite(target.x, target.y, 'proj_laser');
        spark.setDepth(13);
        spark.setScale(1.2);
        this.tweens.add({
            targets: spark,
            scale: 0.2,
            alpha: 0,
            duration: 200,
            onComplete: () => spark.destroy()
        });

        this.damageEnemy(target, dmg, 'laser');
        if (window.soundManager) window.soundManager.playLaser();
    }

    fireSlipper(level) {
        const target = this.getClosestEnemy(500);
        let angle = target ? Phaser.Math.Angle.Between(this.player.x, this.player.y, target.x, target.y) : Phaser.Math.FloatBetween(0, Math.PI * 2);

        const slipper = this.projectiles.create(this.player.x, this.player.y, 'proj_slipper');
        slipper.setDepth(11);
        slipper.damage = (SKILLS_DATABASE.slipper.baseDamage + (level - 1) * SKILLS_DATABASE.slipper.damagePerLevel) * this.damageMultiplier;
        slipper.pierce = 4;
        slipper.hitEnemies = new Set();
        slipper.isSlipper = true;
        slipper.bonusCrit = 0.15;
        slipper.sourceId = 'slipper';

        const spd = 400;
        slipper.setVelocity(Math.cos(angle) * spd, Math.sin(angle) * spd);

        this.tweens.add({
            targets: slipper,
            rotation: 12,
            duration: 1500
        });

        this.time.delayedCall(1600, () => {
            if (slipper && slipper.active) slipper.destroy();
        });

        if (window.soundManager) window.soundManager.playSlipper();
    }

    triggerSlipperRain() {
        for (let i = 0; i < 4; i++) {
            this.time.delayedCall(i * 120, () => {
                const bounds = this.cameras.main.worldView;
                const rx = Phaser.Math.Between(bounds.left + 50, bounds.right - 50);
                const ry = bounds.top - 60;
                const targetY = Phaser.Math.Between(bounds.top + 100, bounds.bottom - 50);

                const slipper = this.projectiles.create(rx, ry, 'evo_barrage');
                slipper.setDepth(14);
                slipper.setScale(1.4);
                slipper.damage = 90 * this.damageMultiplier;
                slipper.hitEnemies = new Set();

                this.tweens.add({
                    targets: slipper,
                    y: targetY,
                    rotation: 8,
                    duration: 400,
                    ease: 'Power2',
                    onComplete: () => {
                        this.cameras.main.shake(100, 0.008);
                        if (window.soundManager) window.soundManager.playSlipper();
                        this.enemies.getChildren().forEach(e => {
                            if (!e.active) return;
                            if (Phaser.Math.Distance.Between(slipper.x, targetY, e.x, e.y) < 120) {
                                this.damageEnemy(e, slipper.damage, 'evo_barrage');
                            }
                        });
                        slipper.destroy();
                    }
                });
            });
        }
    }

    // ==========================================
    // NEW WEAPONS & SKILLS IMPLEMENTATIONS
    // ==========================================

    fireClawsSlash(level, isEvo = false) {
        const px = this.player.x;
        const py = this.player.y;
        const dmg = (isEvo ? SKILLS_DATABASE.evo_wolverine.baseDamage : (SKILLS_DATABASE.claws_slash.baseDamage + (level - 1) * SKILLS_DATABASE.claws_slash.damagePerLevel)) * this.damageMultiplier;

        if (isEvo) {
            // Wolverine 360-degree Whirlwind of Slashes
            const bladeCount = 4;
            for (let i = 0; i < bladeCount; i++) {
                const ang = (Math.PI * 2 / bladeCount) * i;
                const slash = this.add.sprite(px + Math.cos(ang) * 45, py + Math.sin(ang) * 45, 'evo_wolverine');
                slash.setDepth(15);
                slash.setScale(1.4);
                slash.rotation = ang;
                this.tweens.add({
                    targets: slash,
                    rotation: ang + 3.5,
                    scale: 2.0,
                    alpha: 0,
                    duration: 240,
                    onComplete: () => slash.destroy()
                });
            }

            this.cameras.main.shake(90, 0.007);
            if (window.soundManager) window.soundManager.playClawSlash();

            const hitRadius = 160;
            this.enemies.getChildren().forEach(e => {
                if (!e.active) return;
                const d = Phaser.Math.Distance.Between(px, py, e.x, e.y);
                if (d <= hitRadius) {
                    this.damageEnemy(e, dmg, 'evo_wolverine');
                    const pushAng = Phaser.Math.Angle.Between(px, py, e.x, e.y);
                    e.x += Math.cos(pushAng) * 40;
                    e.y += Math.sin(pushAng) * 40;
                }
            });
        } else {
            // Frontal Whirlwind Claws Slash
            const slashX = px + (this.player.flipX ? -45 : 45);
            const slash = this.add.sprite(slashX, py, 'proj_claw_slash');
            slash.setDepth(14);
            slash.setScale(1.2);
            slash.setFlipX(this.player.flipX);
            slash.rotation = this.player.flipX ? 0.3 : -0.3;

            this.tweens.add({
                targets: slash,
                scaleX: 1.6,
                scaleY: 1.6,
                rotation: this.player.flipX ? -0.8 : 0.8,
                alpha: 0,
                duration: 180,
                onComplete: () => slash.destroy()
            });

            if (window.soundManager) window.soundManager.playClawSlash();

            const hitRange = 115;
            this.enemies.getChildren().forEach(e => {
                if (!e.active) return;
                const d = Phaser.Math.Distance.Between(slashX, py, e.x, e.y);
                if (d <= hitRange) {
                    this.damageEnemy(e, dmg, 'claws_slash');
                    const pushX = this.player.flipX ? -25 : 25;
                    e.x += pushX;
                }
            });
        }
    }

    throwValerian(level, isEvo = false) {
        const px = this.player.x;
        const py = this.player.y;
        const target = this.getClosestEnemy(380);
        let tx = target ? target.x : px + Phaser.Math.Between(-180, 180);
        let ty = target ? target.y : py + Phaser.Math.Between(-180, 180);

        tx = Phaser.Math.Clamp(tx, 60, this.arenaSize - 60);
        ty = Phaser.Math.Clamp(ty, 60, this.arenaSize - 60);

        const flaskKey = isEvo ? 'evo_valerian_spin' : 'proj_valerian_spin';
        const animKey = isEvo ? 'valerian_storm_spin' : 'valerian_spin';
        const flask = this.add.sprite(px, py, flaskKey);
        flask.setDepth(14);
        flask.setScale(isEvo ? 1.35 : 1.18);
        flask.play(animKey);

        const duration = 640;

        // Smooth physical tumble rotation end-over-end in flight
        this.tweens.add({
            targets: flask,
            angle: (tx >= px ? 360 : -360),
            duration: duration,
            ease: 'Linear'
        });

        // Dynamic ground shadow tracking flask flight
        const shadow = this.add.ellipse(px, py + 12, 26, 13, 0x000000, 0.45);
        shadow.setDepth(2);
        this.tweens.add({
            targets: shadow,
            x: tx,
            y: ty + 12,
            duration: duration,
            ease: 'Linear'
        });

        // Parabolic arc: X moves linearly
        this.tweens.add({
            targets: flask,
            x: tx,
            duration: duration,
            ease: 'Linear'
        });

        // Continuous streaming bubbles & sparkles trailing behind the flying vial
        const trailTimer = this.time.addEvent({
            delay: 35,
            repeat: Math.floor(duration / 35),
            callback: () => {
                if (!flask || !flask.active) return;
                const bubble = this.add.circle(
                    flask.x + Phaser.Math.Between(-5, 5),
                    flask.y + Phaser.Math.Between(-5, 5),
                    Phaser.Math.Between(3, 6),
                    isEvo ? 0xebdef0 : 0xa9dfbf,
                    0.85
                );
                bubble.setDepth(13);
                this.tweens.add({
                    targets: bubble,
                    y: bubble.y - Phaser.Math.Between(15, 28),
                    alpha: 0,
                    scale: 0.2,
                    duration: 320,
                    ease: 'Quad.easeOut',
                    onComplete: () => bubble.destroy()
                });
            }
        });

        // Y arcs upwards first then plummets down with impact
        const peakY = Math.min(py, ty) - 95;
        this.tweens.add({
            targets: flask,
            y: peakY,
            duration: duration * 0.45,
            ease: 'Quad.easeOut',
            onComplete: () => {
                if (!flask || !flask.active) {
                    if (shadow && shadow.active) shadow.destroy();
                    return;
                }
                this.tweens.add({
                    targets: flask,
                    y: ty,
                    duration: duration * 0.55,
                    ease: 'Quad.easeIn',
                    onComplete: () => {
                        if (shadow && shadow.active) shadow.destroy();
                        if (flask && flask.active) flask.destroy();

                        // Splendid animated shattering splash!
                        const splash = this.add.sprite(tx, ty, 'fx_valerian_splash');
                        splash.setDepth(14);
                        splash.setScale(isEvo ? 1.6 : 1.25);
                        if (isEvo) splash.setTint(0xd2b4de);
                        splash.play('valerian_splash');
                        splash.on('animationcomplete', () => splash.destroy());

                        this.createValerianPuddle(tx, ty, level, isEvo);
                    }
                });
            }
        });
    }

    createValerianPuddle(x, y, level, isEvo = false) {
        if (window.soundManager) window.soundManager.playFlaskBreak();

        const radius = isEvo ? 135 : 95;
        const duration = isEvo ? 6500 : 4200;
        const dmgPerTick = (isEvo ? SKILLS_DATABASE.evo_valerian_storm.baseDamage : (SKILLS_DATABASE.valerian.baseDamage + (level - 1) * SKILLS_DATABASE.valerian.damagePerLevel)) * this.damageMultiplier;

        // Animated looping ground puddle / vortex sprite
        const puddleSprite = this.add.sprite(x, y, isEvo ? 'fx_valerian_vortex_loop' : 'fx_valerian_puddle_loop');
        puddleSprite.setDepth(3);
        const targetScale = isEvo ? (radius * 2 / 128) : (radius * 2 / 96);
        puddleSprite.setScale(targetScale * 0.2);
        puddleSprite.setAlpha(0.95);
        puddleSprite.play(isEvo ? 'valerian_vortex_anim' : 'valerian_puddle_anim');

        this.tweens.add({
            targets: puddleSprite,
            scale: targetScale,
            duration: 280,
            ease: 'Back.out'
        });

        const puddle = {
            x,
            y,
            radius,
            damage: dmgPerTick,
            duration,
            maxDuration: duration,
            isEvo,
            sprite: puddleSprite,
            tickTimer: 0
        };

        this.valerianPuddles.push(puddle);

        // Animated bubbling droplets & herbal particles
        for (let i = 0; i < (isEvo ? 14 : 9); i++) {
            const part = this.add.circle(x, y, Phaser.Math.Between(3, 7), isEvo ? 0x9b59b6 : 0x2ecc71);
            part.setDepth(4);
            const ang = Phaser.Math.FloatBetween(0, Math.PI * 2);
            const dist = Phaser.Math.Between(20, radius * 0.85);
            this.tweens.add({
                targets: part,
                x: x + Math.cos(ang) * dist,
                y: y + Math.sin(ang) * dist,
                alpha: 0,
                scale: 0.2,
                duration: Phaser.Math.Between(350, 600),
                ease: 'Cubic.out',
                onComplete: () => part.destroy()
            });
        }
    }

    updateValerianPuddles(time, delta) {
        if (!this.valerianPuddles || this.valerianPuddles.length === 0) return;

        for (let i = this.valerianPuddles.length - 1; i >= 0; i--) {
            const p = this.valerianPuddles[i];
            p.duration -= delta;
            p.tickTimer += delta;

            // Smooth fade out when puddle is about to expire
            if (p.duration < 600 && p.sprite && p.sprite.active) {
                p.sprite.setAlpha((p.duration / 600) * 0.95);
            }

            if (p.duration <= 0) {
                if (p.sprite && p.sprite.active) p.sprite.destroy();
                this.valerianPuddles.splice(i, 1);
                continue;
            }

            // Gentle rising aromatic herbal bubbles/sparks drifting upward
            if (Math.random() < 0.28) {
                const bubble = this.add.circle(
                    p.x + Phaser.Math.Between(-p.radius * 0.55, p.radius * 0.55),
                    p.y + Phaser.Math.Between(-p.radius * 0.35, p.radius * 0.35),
                    Phaser.Math.Between(2, 4),
                    p.isEvo ? 0xebdef0 : 0xa9dfbf,
                    0.8
                );
                bubble.setDepth(5);
                this.tweens.add({
                    targets: bubble,
                    y: bubble.y - Phaser.Math.Between(18, 30),
                    alpha: 0,
                    scale: 0.2,
                    duration: 450,
                    ease: 'Quad.easeOut',
                    onComplete: () => bubble.destroy()
                });
            }

            // Tick damage & apply slow safely
            if (p.tickTimer >= 350) {
                p.tickTimer = 0;
                this.enemies.getChildren().forEach(e => {
                    if (!e || !e.active) return;
                    const d = Phaser.Math.Distance.Between(p.x, p.y, e.x, e.y);
                    if (d <= p.radius) {
                        e.valerianSlowTimer = 500;
                        this.damageEnemy(e, p.damage, p.isEvo ? 'evo_valerian_storm' : 'valerian');
                    }
                });

                // Valerian Frenzy: standing in the puddle empowers the cat (+22% speed, +20% attack speed, zero self-damage)
                if (this.player && this.player.active) {
                    const distToPlayer = Phaser.Math.Distance.Between(p.x, p.y, this.player.x, this.player.y);
                    if (distToPlayer <= p.radius) {
                        const wasFrenzied = this.valerianFrenzyTimer > 0;
                        this.valerianFrenzyTimer = 550;
                        if (!wasFrenzied) {
                            this.recalculateStats();
                            this.showDamageText(this.player.x, this.player.y - 38, '🌿 ФОРСАЖ!', '#2ecc71');
                        }
                    }
                }
            }
        }
    }

    dropMeowMine(level) {
        // Create with frame 0 (cute sleeping cat mine)
        const mine = this.meowMines.create(this.player.x, this.player.y, 'proj_mine_sheet', 0);
        mine.setDepth(6);
        mine.setScale(1.15);
        mine.armed = false;
        mine.damage = (SKILLS_DATABASE.meow_mine.baseDamage + (level - 1) * SKILLS_DATABASE.meow_mine.damagePerLevel) * this.damageMultiplier;
        mine.body.setSize(30, 30);

        // Cute drop hop tween
        this.tweens.add({
            targets: mine,
            y: mine.y - 12,
            duration: 120,
            yoyo: true,
            ease: 'Quad.easeOut'
        });

        // Arming delay: perk ears, glow angry red eyes, start ticking pulse animation!
        this.time.delayedCall(300, () => {
            if (mine && mine.active) {
                mine.armed = true;
                mine.play('mine_arm_pulse');
                this.spawnDust(mine.x, mine.y + 10, 0.9);
            }
        });

        // Cap total active mines to 8
        if (this.meowMines.getChildren().length > 8) {
            const oldest = this.meowMines.getChildren()[0];
            if (oldest && oldest !== mine) this.detonateMine(oldest);
        }
    }

    handleMineHit(mine, enemy) {
        if (!mine.active || !mine.armed || !enemy.active) return;
        this.detonateMine(mine);
    }

    detonateMine(mine) {
        if (!mine.active) return;
        const mx = mine.x;
        const my = mine.y;
        const dmg = mine.damage || 55;
        mine.destroy();

        if (window.soundManager) window.soundManager.playMineExplosion();
        this.cameras.main.shake(160, 0.015);

        // 1. Epic Cat-Paw Explosion Spritesheet Animation!
        const exp = this.add.sprite(mx, my, 'fx_mine_explosion');
        exp.setDepth(16);
        exp.setScale(1.4);
        exp.play('mine_explosion');
        exp.on('animationcomplete', () => exp.destroy());

        // 2. Glowing expanding shockwave circle
        const shock = this.add.circle(mx, my, 18, 0xf39c12, 0.9);
        shock.setDepth(15);
        this.tweens.add({
            targets: shock,
            scale: 6.5,
            alpha: 0,
            duration: 260,
            onComplete: () => shock.destroy()
        });

        const blastRadius = 115;
        this.enemies.getChildren().forEach(e => {
            if (!e || !e.active) return;
            const d = Phaser.Math.Distance.Between(mx, my, e.x, e.y);
            if (d <= blastRadius) {
                const pushAng = Phaser.Math.Angle.Between(mx, my, e.x, e.y);
                e.x += Math.cos(pushAng) * 38;
                e.y += Math.sin(pushAng) * 38;
                this.damageEnemy(e, dmg, 'meow_mine');
            }
        });
    }

    fireClusterBombs() {
        const enemies = this.enemies.getChildren().filter(e => e.active);
        const dmg = SKILLS_DATABASE.evo_cluster_bomb.baseDamage * this.damageMultiplier;
        const count = 3;

        for (let i = 0; i < count; i++) {
            this.time.delayedCall(i * 110, () => {
                if (this.isGameOver || this.isPaused) return;
                const px = this.player.x;
                const py = this.player.y;
                const target = enemies.length > 0 ? enemies[i % enemies.length] : null;
                const tx = (target && target.active) ? target.x : px + Phaser.Math.Between(-240, 240);
                const ty = (target && target.active) ? target.y : py + Phaser.Math.Between(-240, 240);

                const drone = this.add.sprite(px, py, 'evo_cluster_bomb');
                drone.setDepth(15);
                drone.setScale(0.95);
                this.tweens.add({
                    targets: drone,
                    x: tx,
                    y: ty,
                    angle: 360,
                    duration: 380,
                    ease: 'Cubic.out',
                    onComplete: () => {
                        if (drone && drone.active) drone.destroy();
                        if (window.soundManager) window.soundManager.playMineExplosion();
                        this.cameras.main.shake(110, 0.01);

                        const exp = this.add.sprite(tx, ty, 'fx_mine_explosion');
                        exp.setDepth(16);
                        exp.setScale(1.65);
                        exp.setTint(0xffd700);
                        exp.play('mine_explosion');
                        exp.on('animationcomplete', () => exp.destroy());

                        const blastRadius = 135;
                        this.enemies.getChildren().forEach(e => {
                            if (!e || !e.active) return;
                            if (Phaser.Math.Distance.Between(tx, ty, e.x, e.y) <= blastRadius) {
                                const ang = Phaser.Math.Angle.Between(tx, ty, e.x, e.y);
                                e.x += Math.cos(ang) * 42;
                                e.y += Math.sin(ang) * 42;
                                this.damageEnemy(e, dmg, 'evo_cluster_bomb');
                            }
                        });
                    }
                });
            });
        }
    }

    triggerStaticFur(level) {
        const px = this.player.x;
        const py = this.player.y;
        const zapRange = 260;
        const count = 2 + Math.min(3, level);
        const baseDmg = SKILLS_DATABASE.static_fur.baseDamage ?? SKILLS_DATABASE.static_fur.damage ?? 40;
        const dmg = (baseDmg + (level - 1) * (SKILLS_DATABASE.static_fur.damagePerLevel || 15)) * this.damageMultiplier;

        const candidates = [];
        this.enemies.getChildren().forEach(e => {
            if (!e || !e.active) return;
            const d = Phaser.Math.Distance.Between(px, py, e.x, e.y);
            if (d <= zapRange) candidates.push({ enemy: e, dist: d });
        });

        candidates.sort((a, b) => a.dist - b.dist);
        const targets = candidates.slice(0, count);

        if (targets.length === 0) return;

        const gfx = this.add.graphics();
        gfx.setDepth(15);
        gfx.lineStyle(3, 0x00ffff, 0.95);

        targets.forEach(t => {
            if (!t.enemy || !t.enemy.active) return;
            gfx.lineBetween(px, py, t.enemy.x, t.enemy.y);
            t.enemy.setTint(0x00ffff);
            if (t.enemy.body) t.enemy.body.setVelocity(0, 0);
            this.damageEnemy(t.enemy, dmg, 'static_fur');
            this.time.delayedCall(160, () => {
                if (t.enemy && t.enemy.active) t.enemy.clearTint();
            });
        });

        this.tweens.add({
            targets: gfx,
            alpha: 0,
            duration: 140,
            onComplete: () => gfx.destroy()
        });

        if (window.soundManager) window.soundManager.playStaticZap();
    }

    handleProjectileEnemyHit(proj, enemy) {
        if (!proj.active || !enemy.active) return;
        if (proj.hitEnemies && proj.hitEnemies.has(enemy)) return;

        if (proj.hitEnemies) proj.hitEnemies.add(enemy);
        this.damageEnemy(enemy, proj.damage, proj.sourceId || 'other', proj.bonusCrit || 0);

        if (proj.isYarn && proj.bouncesLeft > 0) {
            proj.bouncesLeft--;
            let nextTarget = null;
            let minDist = 300;
            this.enemies.getChildren().forEach(e => {
                if (!e.active || e === enemy) return;
                const d = Phaser.Math.Distance.Between(enemy.x, enemy.y, e.x, e.y);
                if (d < minDist) {
                    minDist = d;
                    nextTarget = e;
                }
            });

            if (nextTarget) {
                const ang = Phaser.Math.Angle.Between(enemy.x, enemy.y, nextTarget.x, nextTarget.y);
                const spd = 320;
                proj.setVelocity(Math.cos(ang) * spd, Math.sin(ang) * spd);
                if (window.soundManager) window.soundManager.playYarnBounce();
                return;
            }
        }

        if (proj.pierce) {
            proj.pierce--;
            if (proj.pierce <= 0) proj.destroy();
        } else if (!proj.isFish) {
            proj.destroy();
        }
    }

    handlePlayerEnemyCollision(player, enemy) {
        if (!enemy.active || this.isGameOver) return;
        if (this.isDashing) {
            this.triggerPerfectDodge();
            return;
        }
        if (this.invulnerableTimer > 0) return;

        const rawDmg = enemy.damage || 12;
        this.applyPlayerDamage(rawDmg, enemy.x, enemy.y, false, enemy.isBoss);

        // Enemy lunge bite animation!
        this.tweens.add({
            targets: enemy,
            scaleX: (enemy.isBoss ? 1.4 : 1.25),
            scaleY: (enemy.isBoss ? 1.4 : 1.25),
            duration: 80,
            yoyo: true
        });
    }

    damageEnemy(enemy, amount, sourceId = 'other', bonusCrit = 0) {
        if (!enemy || !enemy.active) return;
        if (!Number.isFinite(amount) || amount <= 0) return;
        if (!Number.isFinite(enemy.hp)) {
            this.killEnemy(enemy);
            return;
        }

        const totalCrit = Math.min(0.85, (this.critChance || 0) + bonusCrit);
        const isCrit = Math.random() < totalCrit;
        const finalAmount = isCrit ? amount * (this.critMultiplier || 1.75) : amount;

        const actualDmg = Math.min(enemy.hp, finalAmount);
        enemy.hp -= finalAmount;
        if (sourceId && actualDmg > 0) {
            this.damageStats[sourceId] = (this.damageStats[sourceId] || 0) + Math.round(actualDmg);
        }
        if (isCrit) {
            this.showDamageText(enemy.x, enemy.y - 24, `💥 ${Math.round(finalAmount)}!`, '#ffd700', '22px');
            if (window.soundManager && typeof window.soundManager.playCrit === 'function') {
                window.soundManager.playCrit();
            }
        } else {
            this.showDamageText(enemy.x, enemy.y - 20, Math.round(finalAmount), '#ffffff');
        }

        enemy.setTint(0xff5555);
        this.time.delayedCall(80, () => {
            if (enemy && enemy.active) {
                enemy.clearTint();
                if (this.freezeTimer > 0) enemy.setTint(0x77ccee);
                else if (this.isAfkEnraged) enemy.setTint(0xff3333);
                else if (enemy.isElite) enemy.setTint(0xffd700);
            }
        });

        // Show/update mini HP bar on hit
        this.showEnemyHpBar(enemy);

        if (window.soundManager) window.soundManager.playEnemyHit();

        if (!Number.isFinite(enemy.hp) || enemy.hp <= 0) {
            this.killEnemy(enemy);
        }
    }

    showEnemyHpBar(enemy) {
        if (enemy.isBoss) return;
        if (!enemy.hpBarGraphics) {
            enemy.hpBarGraphics = this.add.graphics();
            enemy.hpBarGraphics.setDepth(9);
        }
        this.updateEnemyHpBar(enemy);
    }

    updateEnemyHpBar(enemy) {
        if (!enemy.hpBarGraphics || !enemy.active) return;
        const g = enemy.hpBarGraphics;
        g.clear();
        if (enemy.hp <= 0) return;

        const w = 28;
        const h = 4;
        const bx = enemy.x - w / 2;
        const by = enemy.y - (enemy.enemyType === 'dog' ? 32 : 26);
        const pct = Phaser.Math.Clamp(enemy.hp / enemy.maxHp, 0, 1);

        // Dark background border
        g.fillStyle(0x0a0a0a, 0.85);
        g.fillRect(bx - 1, by - 1, w + 2, h + 2);
        // Depleted red
        g.fillStyle(0x441111, 0.9);
        g.fillRect(bx, by, w, h);
        // Active health fill (crimson/amber)
        g.fillStyle(pct > 0.4 ? 0xff2222 : 0xff9900, 0.95);
        g.fillRect(bx, by, Math.max(1, Math.round(w * pct)), h);
    }

    killEnemy(enemy) {
        if (!enemy.active) return;

        // Clean up attached visual elements
        if (enemy.shadow) {
            enemy.shadow.destroy();
            enemy.shadow = null;
        }
        if (enemy.threatRing) {
            enemy.threatRing.destroy();
            enemy.threatRing = null;
        }
        if (enemy.hpBarGraphics) {
            enemy.hpBarGraphics.destroy();
            enemy.hpBarGraphics = null;
        }
        if (enemy.detonationGfx) {
            enemy.detonationGfx.destroy();
            enemy.detonationGfx = null;
        }
        if (enemy.patternGfx) {
            enemy.patternGfx.destroy();
            enemy.patternGfx = null;
        }

        this.kills++;
        const eType = enemy.enemyType || 'mouse';
        if (this.runKillsByType) {
            this.runKillsByType[eType] = (this.runKillsByType[eType] || 0) + 1;
        }
        if (this.ultRemainingCd > 0) {
            this.ultRemainingCd = Math.max(0, this.ultRemainingCd - 180);
        }
        if (this.activeRelics && this.activeRelics.includes('vampire')) {
            this.vampireKillCounter = (this.vampireKillCounter || 0) + 1;
            if (this.vampireKillCounter >= 10) {
                this.vampireKillCounter = 0;
                this.healPlayer(2);
            }
        }
        this.comboCount++;
        this.comboTimer = 3200;
        if (this.comboCount > this.bestCombo) this.bestCombo = this.comboCount;

        if (window.uiManager && typeof window.uiManager.updateCombo === 'function') {
            window.uiManager.updateCombo(this.comboCount);
        }
        if (this.comboCount > 0 && this.comboCount % 25 === 0) {
            if (window.soundManager && typeof window.soundManager.playComboMilestone === 'function') {
                window.soundManager.playComboMilestone();
            }
            const bonusXp = Math.min(50, 10 + Math.floor(this.comboCount / 25) * 8);
            this.addXp(bonusXp);
            this.showDamageText(this.player.x, this.player.y - 62, `🔥 КОМБО x${this.comboCount}! +${bonusXp} XP`, '#ff9f43');
        }

        const ex = enemy.x;
        const ey = enemy.y;
        const isBoss = enemy.isBoss;
        const isElite = enemy.isElite;

        if (isBoss) {
            this.cameras.main.flash(450, 255, 255, 255);
            this.cameras.main.shake(350, 0.02);
            if (window.soundManager) window.soundManager.playExplosion();

            this.spawnChest(ex, ey);
            if (enemy.enemyType === 'boss_dozer') {
                this.dozerDefeatedInRun = true;
            }

            for (let i = 0; i < 8; i++) {
                this.spawnDrop(ex + Phaser.Math.Between(-50, 50), ey + Phaser.Math.Between(-50, 50), false);
            }

            if (window.uiManager) {
                window.uiManager.recordBossDefeat(enemy.enemyType === 'boss_dozer');
                window.uiManager.hideBossBar();
            }
            this.activeBoss = null;
        } else if (isElite) {
            this.cameras.main.shake(140, 0.01);
            if (Math.random() < 0.45) {
                this.spawnChest(ex, ey);
            } else {
                const mag = this.drops.create(ex, ey, 'drop_magnet_all');
                mag.setDepth(6);
                mag.dropType = 'drop_magnet_all';
                mag.body.setSize(28, 28);
            }
            for (let i = 0; i < 4; i++) {
                const coin = this.drops.create(ex + Phaser.Math.Between(-25, 25), ey + Phaser.Math.Between(-25, 25), 'drop_coin');
                coin.setDepth(5);
                coin.dropType = 'drop_coin';
                coin.coinBaseVal = 5;
                coin.body.setSize(20, 20);
            }
        } else {
            this.spawnDrop(ex, ey, false);
        }

        enemy.destroy();
        if (window.uiManager) window.uiManager.updateHUD();
    }

    spawnChest(x, y) {
        const chest = this.drops.create(x, y, 'drop_chest');
        chest.setDepth(6);
        chest.dropType = 'drop_chest';
        chest.body.setSize(32, 32);

        chest.setScale(0.3);
        this.tweens.add({
            targets: chest,
            scale: 1.2,
            duration: 350,
            ease: 'Back.out'
        });
    }

    spawnDrop(x, y, isBoss) {
        const roll = Math.random();
        let type = 'drop_xp';

        if (roll < 0.24) {
            type = 'drop_coin';
        } else if (roll < 0.35) {
            type = 'drop_heal';
        } else if (roll < 0.38) {
            type = 'drop_clock';
        } else if (roll < 0.43) {
            type = 'drop_bomb'; // 5% drop chance
        } else if (roll < 0.45) {
            type = 'drop_magnet_all'; // 2% arena-wide magnet
        }

        const drop = this.drops.create(x, y, type);
        drop.setDepth(5);
        drop.dropType = type;
        if (type === 'drop_coin') {
            drop.coinBaseVal = isBoss ? 5 : Phaser.Math.Between(2, 3);
        }
        drop.body.setSize(20, 20);

        drop.setScale(0.2);
        this.tweens.add({
            targets: drop,
            scale: 1.0,
            duration: 250,
            ease: 'Back.out'
        });
    }

    updateDrops() {
        const px = this.player.x;
        const py = this.player.y;
        const rad = this.pickupRadius;

        this.drops.getChildren().forEach(drop => {
            if (!drop.active) return;
            const dist = Phaser.Math.Distance.Between(px, py, drop.x, drop.y);

            if (drop.magnetPull || dist <= rad) {
                const ang = Phaser.Math.Angle.Between(drop.x, drop.y, px, py);
                const spd = drop.magnetPull ? 820 : 480;
                drop.x += Math.cos(ang) * spd * 0.016;
                drop.y += Math.sin(ang) * spd * 0.016;
            }
        });
    }

    collectDrop(drop) {
        if (!drop.active) return;

        const type = drop.dropType;
        const coinBaseVal = drop.coinBaseVal || Phaser.Math.Between(2, 3);
        drop.destroy();

        if (type === 'drop_chest') {
            if (window.soundManager) window.soundManager.playChestOpen();
            this.pauseGame();
            if (window.uiManager) window.uiManager.showChestModal();
            return;
        }

        if (type === 'drop_xp') {
            this.addXp(12);
            if (this.ultRemainingCd > 0) {
                this.ultRemainingCd = Math.max(0, this.ultRemainingCd - 80);
            }
            if (window.soundManager) window.soundManager.playXpPickup();
        } else if (type === 'drop_coin') {
            const coinVal = Math.max(1, Math.round(coinBaseVal * this.greedMultiplier));
            this.coins += coinVal;
            this.showDamageText(this.player.x, this.player.y - 25, `+${coinVal} ★`, '#f1c40f');
            if (window.soundManager) window.soundManager.playCoinPickup();
        } else if (type === 'drop_heal') {
            this.healPlayer(45);
            if (window.soundManager) window.soundManager.playCoinPickup();
        } else if (type === 'drop_clock') {
            this.triggerFreeze(4500);
        } else if (type === 'drop_bomb') {
            this.triggerScreenBomb(drop.x, drop.y);
        } else if (type === 'drop_magnet_all') {
            this.triggerAllArenaMagnet();
        }

        if (window.uiManager) window.uiManager.updateHUD();
    }

    healPlayer(amount) {
        this.hp = Math.min(this.maxHp, this.hp + amount);
        this.showDamageText(this.player.x, this.player.y - 30, `+${amount} HP`, '#2ecc71');
        if (this.hp / this.maxHp > 0.35) {
            const vig = document.getElementById('damage-vignette');
            if (vig) vig.classList.remove('low-hp-pulse');
        }
        if (window.uiManager) window.uiManager.updateHUD();
    }

    triggerFreeze(durationMs) {
        this.freezeTimer = durationMs;
        this.enemies.getChildren().forEach(e => {
            if (e.active) {
                e.setTint(0x77ccee);
                e.wasFrozen = true;
            }
        });
        if (window.soundManager) window.soundManager.playFreeze();
        this.showDamageText(this.player.x, this.player.y - 45, '❄️ ЗАМОРОЗКА! ❄️', '#3498db');
    }

    triggerAllArenaMagnet() {
        let pulled = 0;
        this.drops.getChildren().forEach(d => {
            if (!d.active) return;
            if (d.dropType === 'drop_xp' || d.dropType === 'drop_coin') {
                d.magnetPull = true;
                pulled++;
            }
        });
        if (window.soundManager && typeof window.soundManager.playMagnetAll === 'function') {
            window.soundManager.playMagnetAll();
        }
        this.cameras.main.flash(180, 0, 220, 255, false);
        this.showDamageText(this.player.x, this.player.y - 45, `🧲 МЕГА-МАГНИТ! (${pulled})`, '#00e5ff');
    }

    triggerScreenBomb(bx = null, by = null) {
        this.cameras.main.shake(250, 0.02);
        if (window.soundManager) window.soundManager.playExplosion();

        const blastRadius = 165;
        const centerX = (bx !== null) ? bx : this.player.x;
        const centerY = (by !== null) ? by : this.player.y;

        // Epicenter explosion FX and shockwave ring showing local area
        if (bx !== null && by !== null) {
            const exp = this.add.sprite(bx, by, 'fx_mine_explosion');
            exp.setDepth(16);
            exp.setScale(2.0);
            exp.play('mine_explosion');
            exp.on('animationcomplete', () => exp.destroy());

            const shock = this.add.graphics();
            shock.setDepth(15);
            shock.lineStyle(3, 0xff5722, 0.85);
            shock.strokeCircle(bx, by, blastRadius);
            this.tweens.add({
                targets: shock,
                alpha: 0,
                duration: 260,
                onComplete: () => shock.destroy()
            });
        }

        // Damage enemies in small blast area
        this.enemies.getChildren().slice().forEach(e => {
            if (!e.active) return;
            if (!Number.isFinite(e.hp) || e.hp <= 0) {
                this.killEnemy(e);
                return;
            }
            const dist = Phaser.Math.Distance.Between(centerX, centerY, e.x, e.y);
            if (dist <= blastRadius) {
                const pushAng = Phaser.Math.Angle.Between(centerX, centerY, e.x, e.y);
                e.x += Math.cos(pushAng) * 45;
                e.y += Math.sin(pushAng) * 45;
                this.damageEnemy(e, 500, 'drop_bomb');
            }
        });

        // Bomb self-damage in blast area
        if (this.player && this.player.active) {
            const distToPlayer = Phaser.Math.Distance.Between(centerX, centerY, this.player.x, this.player.y);
            if (distToPlayer <= blastRadius * 0.7) {
                this.applyPlayerDamage(15, centerX, centerY, false, true);
            }
        }

        this.showDamageText(this.player.x, this.player.y - 45, '💥 БОМБА! 💥', '#e74c3c');
    }

    addXp(amount) {
        this.xp += amount;
        if (this.xp >= this.xpNeeded) {
            this.xp -= this.xpNeeded;
            this.level++;
            this.xpNeeded = Math.round(this.xpNeeded * 1.30 + 15);
            this.onLevelUp();
        }
    }

    onLevelUp() {
        if (window.soundManager) window.soundManager.playLevelUp();
        this.pauseGame();
        if (window.uiManager) {
            if ((this.level === 3 || this.level === 10) && typeof window.uiManager.showRelicModal === 'function') {
                this.pendingLevelUpAfterRelic = true;
                window.uiManager.showRelicModal();
            } else {
                window.uiManager.showLevelUpModal();
            }
        }
    }

    applyRelic(relicId) {
        if (!Array.isArray(this.activeRelics)) this.activeRelics = [];
        if (!this.activeRelics.includes(relicId)) {
            this.activeRelics.push(relicId);
        }
        if (relicId === 'double_dash') {
            this.dashMaxCharges = 2;
            this.dashCharges = 2;
            this.dashRechargeTimer = 0;
        }
        this.recalculateStats();
        if (relicId === 'glass_cannon') {
            this.hp = Math.min(this.hp, this.maxHp);
        }
        if (window.soundManager && typeof window.soundManager.playRelicSelect === 'function') {
            window.soundManager.playRelicSelect();
        }
        if (window.uiManager) window.uiManager.updateHUD();
    }

    addOrUpgradeSkill(skillId) {
        const isEvolution = skillId.startsWith('evo_');

        if (isEvolution) {
            this.activeSkills[skillId] = 1;
            if (window.soundManager) window.soundManager.playEvolution();
            if (window.uiManager) window.uiManager.recordEvolutionCreated(skillId);
            this.showDamageText(this.player.x, this.player.y - 50, '✨ ЭВОЛЮЦИЯ! ✨', '#ffd700');
        } else {
            if (!this.activeSkills[skillId]) {
                this.activeSkills[skillId] = 1;
            } else {
                this.activeSkills[skillId]++;
            }
        }

        this.recalculateStats();

        if (skillId === 'aura' && this.auraVisual) {
            this.auraVisual.setAlpha(0.2);
        }

        if (window.uiManager) window.uiManager.updateHUD();
    }

    recalculateStats() {
        const relics = Array.isArray(this.activeRelics) ? this.activeRelics : [];
        const catnipLvl = this.activeSkills.catnip || 0;
        const valerianSpd = this.valerianFrenzyTimer > 0 ? 1.22 : 1.0;
        const valerianAtk = this.valerianFrenzyTimer > 0 ? 1.20 : 1.0;
        this.attackSpeedMultiplier = (1.0 + (catnipLvl * 0.15)) * valerianAtk;
        this.speed = (this.heroConfig.speed * (1 + this.metaTalents.speed * 0.08)) * (1.0 + catnipLvl * 0.10) * valerianSpd;

        const clawsLvl = this.activeSkills.claws || 0;
        const glassMult = relics.includes('glass_cannon') ? 1.40 : 1.0;
        this.damageMultiplier = (1 + (this.metaTalents.dmg * 0.1)) * (1.0 + clawsLvl * 0.20) * glassMult;

        this.critChance = 0.08 + (clawsLvl * 0.05) + (relics.includes('crit_frenzy') ? 0.18 : 0);
        this.critMultiplier = 1.85 + (relics.includes('crit_frenzy') ? 0.35 : 0);

        const goldRelicMult = relics.includes('gold_rush') ? 1.50 : 1.0;
        this.greedMultiplier = (1 + (this.metaTalents.greed * 0.2)) * (this.modeConfig.coinMult || 1.0) * (this.isHardcoreHero ? 1.5 : 1.0) * goldRelicMult;

        const magnetLvl = this.activeSkills.magnet || 0;
        const magRelicMult = relics.includes('gold_rush') ? 1.35 : 1.0;
        const boosterMagMult = this.boosterMagnetTimer > 0 ? 2.2 : 1.0;
        this.pickupRadius = (130 * (1 + this.metaTalents.magnet * 0.25)) * (1.0 + magnetLvl * 0.40) * magRelicMult * boosterMagMult;

        const armorLvl = this.activeSkills.armor || 0;
        this.damageReduction = Math.min(0.65, armorLvl * 0.12);
        const baseMaxHp = this.heroConfig.maxHp + (this.metaTalents.hp * 20) + (armorLvl * 25);
        this.maxHp = relics.includes('glass_cannon') ? Math.max(40, Math.round(baseMaxHp * 0.75)) : baseMaxHp;
    }

    spawnEnemyWave() {
        if (this.isGameOver || this.isPaused) return;

        // Cap max active enemies to 40
        if (this.enemies.countActive(true) >= 40) return;

        const t = this.survivalTime;
        // Gentle early scaling wave size
        let count = 2 + Math.floor(t / 30);
        if (count > 8) count = 8;

        let canSpawnDog = t >= 25;
        let canSpawnSpitter = t >= 45;
        let canSpawnPigeon = t >= 65;
        let canSpawnKamikaze = t >= 70;
        let canSpawnCucumber = t >= 90;
        
        // Boss Spawns: Scheduled checkpoints and periodic elite encounters
        if (!this.activeBoss) {
            const bossIntervals = [120, 270, 420, 570, 720, 870, 1020, 1170];
            for (let bTime of bossIntervals) {
                if (t >= bTime && t < bTime + 5 && (!this.spawnedBossTimes || !this.spawnedBossTimes.has(bTime))) {
                    if (!this.spawnedBossTimes) this.spawnedBossTimes = new Set();
                    this.spawnedBossTimes.add(bTime);
                    const bType = (bTime === 120 || bTime === 420 || bTime === 720 || bTime === 1020) ? 'boss_vacuum' : 'boss_dozer';
                    this.spawnSpecificEnemy(bType);
                    break;
                }
            }
        }

        for (let i = 0; i < count; i++) {
            let type = 'mouse';
            const roll = Math.random();
            if (canSpawnCucumber && roll < 0.16) {
                type = 'cucumber';
            } else if (canSpawnKamikaze && roll < 0.30) {
                type = 'kamikaze';
            } else if (canSpawnSpitter && roll < 0.48) {
                type = 'spitter'; // Ranged threat!
            } else if (canSpawnPigeon && roll < 0.68) {
                type = 'pigeon';
            } else if (canSpawnDog && roll < 0.86) {
                type = 'dog';
            }
            this.spawnSpecificEnemy(type);
        }
    }

    spawnEliteEnemy() {
        if (this.isGameOver || this.isPaused) return;
        const pool = ['dog', 'cucumber', 'spitter'];
        const pick = pool[Math.floor(Math.random() * pool.length)];
        this.spawnSpecificEnemy(pick, { isElite: true });
        this.showDamageText(this.player.x, this.player.y - 45, '👑 ПОЯВИЛСЯ ЭЛИТНЫЙ ВРАГ! 👑', '#ffd700');
    }

    spawnPigeonSwarmEvent() {
        if (this.isGameOver || this.isPaused) return;
        const side = Math.random() < 0.5 ? -1 : 1;
        const baseX = Phaser.Math.Clamp(this.player.x + side * 620, 70, this.arenaSize - 70);
        const baseY = this.player.y;
        this.showDamageText(this.player.x, this.player.y - 55, '🕊️ НАЛЁТ СТАИ ГОЛУБЕЙ! 🕊️', '#74b9ff');
        if (window.soundManager) window.soundManager.playEnrage();

        for (let i = -3; i <= 3; i++) {
            const sx = Phaser.Math.Clamp(baseX + Math.abs(i) * 35 * side, 70, this.arenaSize - 70);
            const sy = Phaser.Math.Clamp(baseY + i * 52, 70, this.arenaSize - 70);
            this.spawnSpecificEnemy('pigeon', { x: sx, y: sy, speedMult: 1.35 });
        }
    }

    spawnSpecificEnemy(type, options = {}) {
        const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
        const dist = Phaser.Math.Between(580, 720);
        const x = options.x !== undefined ? options.x : Phaser.Math.Clamp(this.player.x + Math.cos(angle) * dist, 70, this.arenaSize - 70);
        const y = options.y !== undefined ? options.y : Phaser.Math.Clamp(this.player.y + Math.sin(angle) * dist, 70, this.arenaSize - 70);

        const t = this.survivalTime;
        let spriteKey = 'enemy_mouse_walk';
        let animKey = 'mouse_walk';
        let hp = 20 + t * 0.4;
        let speed = 92;
        let damage = Math.round(7 + t * 0.035);
        let isBoss = false;
        let isRanged = false;
        const isElite = Boolean(options.isElite);

        if (type === 'dog') {
            spriteKey = 'enemy_dog_run';
            animKey = 'dog_run';
            hp = 36 + t * 0.55;
            speed = 120;
            damage = Math.round(11 + t * 0.05);
        } else if (type === 'pigeon') {
            spriteKey = 'enemy_pigeon_fly';
            animKey = 'pigeon_fly';
            hp = 24 + t * 0.4;
            speed = 130;
            damage = Math.round(9 + t * 0.04);
        } else if (type === 'spitter') {
            spriteKey = 'enemy_spitter_walk';
            animKey = 'spitter_walk';
            hp = 30 + t * 0.45;
            speed = 82;
            damage = Math.round(8 + t * 0.035);
            isRanged = true;
        } else if (type === 'kamikaze') {
            spriteKey = 'enemy_kamikaze_walk';
            animKey = 'kamikaze_walk';
            hp = 18 + t * 0.32;
            speed = 142;
            damage = Math.round(15 + t * 0.045);
        } else if (type === 'cucumber') {
            spriteKey = 'enemy_cucumber_hop';
            animKey = 'cucumber_hop';
            hp = 78 + t * 0.9;
            speed = 76;
            damage = Math.round(17 + t * 0.07);
        } else if (type === 'boss_vacuum') {
            spriteKey = 'boss_vacuum_move';
            animKey = 'vacuum_move';
            hp = 600 + t * 2.8;
            speed = 72;
            damage = Math.round(28 + t * 0.085);
            isBoss = true;
        } else if (type === 'boss_dozer') {
            spriteKey = 'boss_bulldozer_move';
            animKey = 'bulldozer_move';
            hp = 1250 + t * 4.5;
            speed = 78;
            damage = Math.round(40 + t * 0.12);
            isBoss = true;
        }

        // Apply Game Mode multipliers
        hp *= (this.modeConfig.hpMult || 1.0);
        speed *= (this.modeConfig.speedMult || 1.0) * (options.speedMult || 1.0);

        // Apply Elite buffs
        if (isElite && !isBoss) {
            hp *= 3.5;
            speed *= 1.12;
            damage = Math.round(damage * 1.35);
        }

        // Optional Hardcore mode buffs
        if (this.isHardcoreHero) {
            hp *= 1.25;
            speed *= 1.15;
            damage = Math.round(damage * 1.25);
        }

        const enemy = this.enemies.create(x, y, spriteKey);
        if (this.anims.exists(animKey) && this.anims.get(animKey).frames.length > 0) {
            enemy.play(animKey);
        }
        enemy.setDepth(8);
        enemy.hp = hp;
        enemy.maxHp = hp;
        enemy.baseSpeed = speed;
        enemy.damage = damage;
        enemy.isBoss = isBoss;
        enemy.isElite = isElite;
        enemy.isRanged = isRanged;
        enemy.enemyType = type;
        enemy.lastShootTime = this.time.now + Phaser.Math.Between(500, 2000);
        if (isBoss) {
            enemy.triggeredThresholds = new Set();
            enemy.lastPatternTime = this.time.now;
            enemy.patternState = 'chase';
            enemy.patternTimer = 0;
        }
        if (enemy.body && typeof enemy.setMass === 'function') {
            enemy.setMass(isBoss ? 25 : isElite ? 5 : 1);
        }

        // Ground Drop Shadow under enemy
        const shadow = this.add.image(x, y + 14, 'shadow_char');
        shadow.setDepth(6);
        shadow.setAlpha(0.65);
        if (isBoss) {
            shadow.setScale(type === 'boss_dozer' ? 2.5 : 2.0, 1.8);
        } else if (type === 'pigeon') {
            shadow.setScale(0.85, 0.6);
            shadow.setAlpha(0.45);
        } else if (type === 'dog') {
            shadow.setScale(1.2, 0.9);
        }
        enemy.shadow = shadow;

        // Subtle threat indicator ring under enemies
        const threatRing = this.add.image(x, y + 14, 'enemy_threat_ring');
        threatRing.setDepth(6);
        threatRing.setAlpha(isBoss ? 0.9 : 0.45);
        if (isBoss) {
            threatRing.setScale(type === 'boss_dozer' ? 2.4 : 1.9);
            this.tweens.add({
                targets: threatRing,
                scaleX: (type === 'boss_dozer' ? 2.7 : 2.2),
                scaleY: (type === 'boss_dozer' ? 2.7 : 2.2),
                alpha: 0.6,
                yoyo: true,
                repeat: -1,
                duration: 600
            });
        } else if (type === 'spitter') {
            threatRing.setTint(0x33ff66); // Neon toxic glow under ranged spitters
        } else if (type === 'kamikaze') {
            threatRing.setTint(0xff5500);
        }
        if (isElite && !isBoss) {
            threatRing.setTint(0xffd700);
            threatRing.setScale(1.45);
            threatRing.setAlpha(0.85);
            enemy.setTint(0xffd700);
            enemy.setScale(1.3);
        }
        enemy.threatRing = threatRing;

        if (isBoss) {
            this.activeBoss = enemy;
            if (window.soundManager) window.soundManager.playBossWarning();
            if (window.uiManager) {
                window.uiManager.showBossBar(type === 'boss_dozer' ? 'ГЕНЕРАЛ МЯСОРУБКА' : 'РОБОТ-ПЫЛЕСОС', hp);
            }
            this.cameras.main.flash(500, 255, 60, 60);
            if (type === 'boss_dozer') {
                enemy.body.setSize(80, 80);
            } else {
                enemy.setScale(1.2);
                enemy.body.setSize(60, 60);
            }
        } else {
            enemy.body.setSize(isElite ? 42 : 34, isElite ? 42 : 34);
        }
    }

    updateEnemies(time, delta) {
        const px = this.player.x;
        const py = this.player.y;
        const isFrozen = this.freezeTimer > 0;
        const enraged = this.isAfkEnraged;

        this.enemies.getChildren().slice().forEach(e => {
            if (!e.active) return;
            if (!Number.isFinite(e.hp) || e.hp <= 0) {
                this.killEnemy(e);
                return;
            }

            // Follow position for shadow & threat ring
            const shadowOffsetY = e.enemyType === 'pigeon' ? 22 : 14;
            if (e.shadow && e.shadow.active) {
                e.shadow.setPosition(e.x, e.y + shadowOffsetY);
            }
            if (e.threatRing && e.threatRing.active) {
                e.threatRing.setPosition(e.x, e.y + shadowOffsetY);
            }
            if (e.hpBarGraphics && e.hpBarGraphics.active) {
                this.updateEnemyHpBar(e);
            }

            if (isFrozen) {
                e.wasFrozen = true;
                e.body.setVelocity(0, 0);
                return;
            } else if (e.wasFrozen) {
                e.wasFrozen = false;
                e.clearTint();
                if (e.isElite) e.setTint(0xffd700);
            }

            const dist = Phaser.Math.Distance.Between(e.x, e.y, px, py);
            let spd = e.baseSpeed;
            if (e.valerianSlowTimer > 0) {
                e.valerianSlowTimer -= delta;
                spd *= 0.55;
            }

            if (enraged) {
                spd *= 1.45;
                e.setTint(0xff3333);
            } else if (!e.isBoss) {
                if (e.valerianSlowTimer > 0) {
                    e.setTint(0x76d7c4);
                } else if (e.isElite) {
                    e.setTint(0xffd700);
                } else {
                    e.clearTint();
                }
            }

            // Kamikaze Sapper Mouse detonation telegraph
            if (e.enemyType === 'kamikaze') {
                if (e.detonating) {
                    e.body.setVelocity(0, 0);
                    e.detonateTimer -= delta;
                    if (e.detonationGfx) {
                        e.detonationGfx.clear();
                        const pct = 1 - Math.max(0, e.detonateTimer) / 900;
                        e.detonationGfx.fillStyle(0xff3300, 0.22 + pct * 0.25);
                        e.detonationGfx.fillCircle(e.x, e.y, 95);
                        e.detonationGfx.lineStyle(3, 0xffd700, 0.9);
                        e.detonationGfx.strokeCircle(e.x, e.y, 95 * Math.max(0.15, pct));
                    }
                    if (e.detonateTimer <= 0) {
                        this.detonateKamikaze(e);
                    }
                    return;
                } else if (dist <= 82) {
                    e.detonating = true;
                    e.detonateTimer = 900;
                    e.body.setVelocity(0, 0);
                    e.setTint(0xff2200);
                    e.detonationGfx = this.add.graphics().setDepth(5);
                    return;
                }
            }

            // Boss Vacuum Patterns (25% HP radial bursts & periodic suction cone)
            if (e.enemyType === 'boss_vacuum') {
                const hpRatio = e.hp / Math.max(1, e.maxHp);
                [0.75, 0.50, 0.25].forEach(th => {
                    if (hpRatio <= th && e.triggeredThresholds && !e.triggeredThresholds.has(th)) {
                        e.triggeredThresholds.add(th);
                        this.triggerBossRadialBurst(e, 12);
                    }
                });

                if (e.patternState === 'suction') {
                    e.patternTimer -= delta;
                    e.body.setVelocity(0, 0);
                    if (!e.patternGfx) e.patternGfx = this.add.graphics().setDepth(5);
                    e.patternGfx.clear();
                    e.patternGfx.lineStyle(3, 0xbb66ff, 0.75);
                    const ringRad = Math.max(40, (e.patternTimer % 600) / 600 * 310);
                    e.patternGfx.strokeCircle(e.x, e.y, ringRad);
                    e.patternGfx.fillStyle(0x8e44ad, 0.14);
                    e.patternGfx.fillCircle(e.x, e.y, 310);
                    if (dist > 35 && dist <= 320 && !this.isDashing) {
                        const pullAng = Phaser.Math.Angle.Between(px, py, e.x, e.y);
                        this.player.x = Phaser.Math.Clamp(this.player.x + Math.cos(pullAng) * 95 * (delta / 1000), 40, this.arenaSize - 40);
                        this.player.y = Phaser.Math.Clamp(this.player.y + Math.sin(pullAng) * 95 * (delta / 1000), 40, this.arenaSize - 40);
                    }
                    if (e.patternTimer <= 0) {
                        e.patternState = 'chase';
                        e.lastPatternTime = time;
                        if (e.patternGfx) e.patternGfx.clear();
                    }
                    return;
                } else if (time - (e.lastPatternTime || 0) > 7000) {
                    e.patternState = 'suction';
                    e.patternTimer = 1800;
                    this.showDamageText(e.x, e.y - 45, '🌪️ ЗАСАСЫВАНИЕ!', '#c084fc');
                    return;
                }
            }

            // Boss Dozer Patterns (Telegraph dash + stun & minion reinforcement)
            if (e.enemyType === 'boss_dozer') {
                const hpRatio = e.hp / Math.max(1, e.maxHp);
                [0.75, 0.50, 0.25].forEach(th => {
                    if (hpRatio <= th && e.triggeredThresholds && !e.triggeredThresholds.has(th)) {
                        e.triggeredThresholds.add(th);
                        this.showDamageText(e.x, e.y - 52, '💣 ПОДКРЕПЛЕНИЕ!', '#ff9f43');
                        for (let s = 0; s < 2; s++) {
                            const sAng = Math.random() * Math.PI * 2;
                            this.spawnSpecificEnemy('kamikaze', {
                                x: Phaser.Math.Clamp(e.x + Math.cos(sAng) * 90, 70, this.arenaSize - 70),
                                y: Phaser.Math.Clamp(e.y + Math.sin(sAng) * 90, 70, this.arenaSize - 70)
                            });
                        }
                    }
                });

                if (e.patternState === 'telegraph') {
                    e.patternTimer -= delta;
                    e.body.setVelocity(0, 0);
                    if (!e.patternGfx) e.patternGfx = this.add.graphics().setDepth(5);
                    e.patternGfx.clear();
                    e.patternGfx.lineStyle(26, 0xff2222, 0.35);
                    e.patternGfx.lineBetween(e.x, e.y, e.x + Math.cos(e.chargeAngle) * 420, e.y + Math.sin(e.chargeAngle) * 420);
                    if (e.patternTimer <= 0) {
                        e.patternState = 'charge';
                        e.patternTimer = 750;
                        if (e.patternGfx) e.patternGfx.clear();
                        if (window.soundManager) window.soundManager.playEnrage();
                    }
                    return;
                } else if (e.patternState === 'charge') {
                    e.patternTimer -= delta;
                    const chargeSpd = spd * 3.4;
                    e.body.setVelocity(Math.cos(e.chargeAngle) * chargeSpd, Math.sin(e.chargeAngle) * chargeSpd);
                    if (e.patternTimer <= 0) {
                        e.patternState = 'stun';
                        e.patternTimer = 1100;
                        e.body.setVelocity(0, 0);
                        this.showDamageText(e.x, e.y - 45, '💫 ПЕРЕГРЕВ!', '#f1c40f');
                    }
                    return;
                } else if (e.patternState === 'stun') {
                    e.patternTimer -= delta;
                    e.body.setVelocity(0, 0);
                    if (e.patternTimer <= 0) {
                        e.patternState = 'chase';
                        e.lastPatternTime = time;
                    }
                    return;
                } else if (time - (e.lastPatternTime || 0) > 6500 && dist < 440) {
                    e.patternState = 'telegraph';
                    e.patternTimer = 850;
                    e.chargeAngle = Phaser.Math.Angle.Between(e.x, e.y, px, py);
                    this.showDamageText(e.x, e.y - 45, '⚠️ РЫВОК БОССА!', '#ff4444');
                    return;
                }
            }

            // Ranged spitter behavior
            if (e.isRanged) {
                const targetRange = 280;
                if (dist < targetRange - 40) {
                    // Back away if player gets too close
                    const ang = Phaser.Math.Angle.Between(px, py, e.x, e.y);
                    e.body.setVelocity(Math.cos(ang) * spd, Math.sin(ang) * spd);
                } else if (dist > targetRange + 60) {
                    // Approach player
                    const ang = Phaser.Math.Angle.Between(e.x, e.y, px, py);
                    e.body.setVelocity(Math.cos(ang) * spd, Math.sin(ang) * spd);
                } else {
                    // Circle around player
                    const ang = Phaser.Math.Angle.Between(e.x, e.y, px, py) + Math.PI / 2;
                    e.body.setVelocity(Math.cos(ang) * (spd * 0.7), Math.sin(ang) * (spd * 0.7));
                }

                // Shoot acid spitball
                if (time - e.lastShootTime > (enraged ? 1500 : 2500)) {
                    e.lastShootTime = time;
                    this.fireEnemyAcidSpit(e, px, py);
                }
            } else {
                // Direct pursuit
                const ang = Phaser.Math.Angle.Between(e.x, e.y, px, py);
                e.body.setVelocity(Math.cos(ang) * spd, Math.sin(ang) * spd);
            }

            // Flip orientation
            if (e.body.velocity.x < 0) e.setFlipX(true);
            else if (e.body.velocity.x > 0) e.setFlipX(false);
        });

        // Fish return update
        this.projectiles.getChildren().forEach(proj => {
            if (proj.active && proj.isFish && proj.returning) {
                const ang = Phaser.Math.Angle.Between(proj.x, proj.y, this.player.x, this.player.y);
                const spd = 420;
                proj.setVelocity(Math.cos(ang) * spd, Math.sin(ang) * spd);
                proj.rotation = ang;

                if (Phaser.Math.Distance.Between(proj.x, proj.y, this.player.x, this.player.y) < 32) {
                    proj.destroy();
                }
            }
        });
    }

    fireEnemyAcidSpit(enemy, px, py) {
        if (!enemy.active) return;

        const spit = this.enemyProjectiles.create(enemy.x, enemy.y, 'proj_enemy_acid');
        spit.setDepth(9);
        spit.damage = Math.round(13 + this.survivalTime * 0.06);
        spit.body.setSize(16, 16);

        const angle = Phaser.Math.Angle.Between(enemy.x, enemy.y, px, py);
        const spd = 260;
        spit.setVelocity(Math.cos(angle) * spd, Math.sin(angle) * spd);

        // Acid pulse & fade
        this.tweens.add({
            targets: spit,
            rotation: 6,
            duration: 1200
        });

        this.time.delayedCall(2200, () => {
            if (spit && spit.active) spit.destroy();
        });

        if (window.soundManager) window.soundManager.playSpit();
    }

    detonateKamikaze(enemy) {
        if (!enemy || !enemy.active) return;
        const ex = enemy.x;
        const ey = enemy.y;
        const playerDmg = enemy.damage || 22;
        const enemyAoEDmg = Math.round(45 + this.survivalTime * 0.6);

        if (enemy.detonationGfx) { enemy.detonationGfx.destroy(); enemy.detonationGfx = null; }
        if (enemy.shadow) { enemy.shadow.destroy(); enemy.shadow = null; }
        if (enemy.threatRing) { enemy.threatRing.destroy(); enemy.threatRing = null; }
        if (enemy.hpBarGraphics) { enemy.hpBarGraphics.destroy(); enemy.hpBarGraphics = null; }
        enemy.destroy();

        const shock = this.add.circle(ex, ey, 20, 0xff5500, 0.85).setDepth(15);
        this.tweens.add({ targets: shock, scale: 4.8, alpha: 0, duration: 240, onComplete: () => shock.destroy() });
        if (window.soundManager) window.soundManager.playMineExplosion();
        this.cameras.main.shake(110, 0.012);

        if (this.player && this.player.active) {
            const pDist = Phaser.Math.Distance.Between(ex, ey, this.player.x, this.player.y);
            if (pDist <= 95) {
                if (this.isDashing) {
                    this.triggerPerfectDodge();
                } else {
                    this.applyPlayerDamage(playerDmg, ex, ey, false, false);
                }
            }
        }
        this.enemies.getChildren().forEach(other => {
            if (!other || !other.active) return;
            if (Phaser.Math.Distance.Between(ex, ey, other.x, other.y) <= 95) {
                this.damageEnemy(other, enemyAoEDmg, 'other');
            }
        });
    }

    triggerBossRadialBurst(boss, count = 12) {
        if (!boss || !boss.active) return;
        if (window.soundManager) window.soundManager.playEnrage();
        this.showDamageText(boss.x, boss.y - 45, '💥 ЭНЕРГОВЫБРОС!', '#ff66ff');
        for (let i = 0; i < count; i++) {
            const ang = (Math.PI * 2 / count) * i;
            const proj = this.enemyProjectiles.create(boss.x, boss.y, 'proj_enemy_acid');
            proj.setDepth(10);
            proj.setTint(0xff66cc);
            proj.damage = Math.round(18 + this.survivalTime * 0.06);
            proj.body.setSize(16, 16);
            proj.setVelocity(Math.cos(ang) * 230, Math.sin(ang) * 230);
            this.time.delayedCall(2600, () => {
                if (proj && proj.active) proj.destroy();
            });
        }
    }

    updateArenaSecondTick() {
        const c = this.arenaSize / 2;
        if (this.selectedModeId === 'park') {
            if (this.fountainCooldown > 0) this.fountainCooldown--;
            const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, c, c - 10);
            if (this.fountainCooldown <= 0 && dist <= 145 && this.hp < this.maxHp) {
                this.fountainCooldown = 25;
                this.healPlayer(25);
                this.showDamageText(this.player.x, this.player.y - 44, '⛲ ФОНТАН: +25 HP', '#2ecc71');
                if (this.fountainRing) {
                    this.tweens.add({ targets: this.fountainRing, scale: 1.15, yoyo: true, duration: 220 });
                }
            }
        } else if (this.selectedModeId === 'night_city' && this.survivalTime % 20 === 0 && this.manholePositions.length > 0) {
            if (this.enemies.countActive(true) < 40) {
                const mh = this.manholePositions[Math.floor(Math.random() * this.manholePositions.length)];
                for (let i = 0; i < 2; i++) {
                    this.spawnSpecificEnemy('mouse', { x: mh.x + (i * 22 - 11), y: mh.y, speedMult: 1.25 });
                }
                const ring = this.add.circle(mh.x, mh.y, 18, 0x00e5ff, 0.5).setDepth(3);
                this.tweens.add({ targets: ring, scale: 2.2, alpha: 0, duration: 400, onComplete: () => ring.destroy() });
            }
        }
    }

    updateArenaTraps(delta) {
        if (this.selectedModeId !== 'factory' || !this.factoryTraps || !this.factoryTraps.length) return;
        for (const trap of this.factoryTraps) {
            trap.timer += delta;
            if (trap.state === 'idle' && trap.timer >= 6000) {
                trap.state = 'warn';
                trap.timer = 0;
                trap.gfx.setFillStyle(0xf39c12, 0.35);
                trap.gfx.setStrokeStyle(3, 0xff9f43, 0.95);
            } else if (trap.state === 'warn' && trap.timer >= 1500) {
                trap.state = 'active';
                trap.timer = 0;
                trap.tickAcc = 350;
                trap.gfx.setFillStyle(0xe74c3c, 0.45);
                trap.gfx.setStrokeStyle(4, 0xffffff, 0.95);
            } else if (trap.state === 'active') {
                trap.tickAcc = (trap.tickAcc || 0) + delta;
                if (trap.tickAcc >= 420) {
                    trap.tickAcc = 0;
                    if (Phaser.Math.Distance.Between(this.player.x, this.player.y, trap.x, trap.y) <= trap.radius) {
                        if (this.isDashing) {
                            this.triggerPerfectDodge();
                        } else {
                            this.applyPlayerDamage(14, trap.x, trap.y, true, false);
                        }
                    }
                    this.enemies.getChildren().forEach(e => {
                        if (e && e.active && Phaser.Math.Distance.Between(e.x, e.y, trap.x, trap.y) <= trap.radius) {
                            this.damageEnemy(e, 24, 'other');
                        }
                    });
                }
                if (trap.timer >= 2000) {
                    trap.state = 'idle';
                    trap.timer = 0;
                    trap.gfx.setFillStyle(0x555555, 0.25);
                    trap.gfx.setStrokeStyle(3, 0xf39c12, 0.65);
                }
            }
        }
    }

    startShrineEvent() {
        const ang = Phaser.Math.FloatBetween(0, Math.PI * 2);
        const dist = Phaser.Math.Between(260, 460);
        const sx = Phaser.Math.Clamp(this.player.x + Math.cos(ang) * dist, 150, this.arenaSize - 150);
        const sy = Phaser.Math.Clamp(this.player.y + Math.sin(ang) * dist, 150, this.arenaSize - 150);
        const gfx = this.add.graphics().setDepth(3);
        const icon = this.add.text(sx, sy, '⛩️', { fontSize: '28px' }).setOrigin(0.5).setDepth(4);
        this.shrineEvent = { x: sx, y: sy, radius: 105, progress: 0, goal: 5000, ttl: 35000, gfx, icon };
        this.showDamageText(this.player.x, this.player.y - 54, '⛩️ ЗАХВАТИ АЛТАРЬ ПОБЛИЗОСТИ!', '#ffd700');
    }

    updateShrineEvent(delta) {
        const s = this.shrineEvent;
        if (!s) return;
        s.ttl -= delta;
        const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, s.x, s.y);
        if (dist <= s.radius) {
            s.progress += delta;
        }
        const pct = Math.min(1, s.progress / s.goal);
        s.gfx.clear();
        s.gfx.fillStyle(dist <= s.radius ? 0x2ecc71 : 0xf1c40f, 0.16);
        s.gfx.fillCircle(s.x, s.y, s.radius);
        s.gfx.lineStyle(3, 0xf1c40f, 0.85);
        s.gfx.strokeCircle(s.x, s.y, s.radius);
        if (pct > 0) {
            s.gfx.lineStyle(6, 0x2ecc71, 0.95);
            s.gfx.beginPath();
            s.gfx.arc(s.x, s.y, s.radius - 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct, false);
            s.gfx.strokePath();
        }

        if (s.progress >= s.goal) {
            this.spawnChest(s.x, s.y);
            this.addXp(35);
            this.showDamageText(s.x, s.y - 45, '⛩️ АЛТАРЬ ЗАХВАЧЕН! +СУНДУК', '#ffd700');
            if (window.soundManager) window.soundManager.playChestOpen();
            s.gfx.destroy();
            s.icon.destroy();
            this.shrineEvent = null;
        } else if (s.ttl <= 0) {
            s.gfx.destroy();
            s.icon.destroy();
            this.shrineEvent = null;
        }
    }

    showDamageText(x, y, text, color = '#ffffff', fontSize = '18px') {
        const dmgText = this.add.text(x, y, text, {
            fontSize,
            fontFamily: 'sans-serif',
            fontStyle: 'bold',
            fill: color,
            stroke: '#000000',
            strokeThickness: 3
        });
        dmgText.setOrigin(0.5);
        dmgText.setDepth(20);

        this.tweens.add({
            targets: dmgText,
            y: y - 35,
            alpha: 0,
            duration: 650,
            ease: 'Power1',
            onComplete: () => dmgText.destroy()
        });
    }

    pauseGame() {
        this.isPaused = true;
        this.physics.pause();
    }

    resumeGame() {
        this.isPaused = false;
        this.physics.resume();
    }

    revivePlayer() {
        this.hp = Math.round(this.maxHp * 0.75);
        this.invulnerableTimer = 3500;
        this.isGameOver = false;
        if (this.player) {
            this.player.hurtTimer = 0;
            this.player.clearTint();
        }

        this.enemies.getChildren().slice().forEach(e => {
            if (!e.active) return;
            if (!Number.isFinite(e.hp) || e.hp <= 0) {
                this.killEnemy(e);
                return;
            }
            const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, e.x, e.y);
            if (dist < 320) {
                this.damageEnemy(e, 100, 'revive_nova');
                const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, e.x, e.y);
                e.x += Math.cos(ang) * 160;
                e.y += Math.sin(ang) * 160;
            }
        });

        const vig = document.getElementById('damage-vignette');
        if (vig) vig.classList.remove('active', 'low-hp-pulse');

        this.resumeGame();
        if (window.uiManager) {
            window.uiManager.updateHUD();
            window.uiManager.hideGameOverModal();
        }
        if (window.soundManager) window.soundManager.playMeow();
    }

    triggerGameOver() {
        this.isGameOver = true;
        this.pauseGame();

        const vig = document.getElementById('damage-vignette');
        if (vig) vig.classList.remove('active', 'low-hp-pulse');

        if (window.soundManager) window.soundManager.playGameOver();
        if (window.uiManager) {
            if (typeof window.uiManager.recordRunKills === 'function') {
                window.uiManager.recordRunKills(this.runKillsByType);
            }
            window.uiManager.showGameOverModal();
        }
    }

    startEvacuationSequence() {
        try {
            this.evacTriggered = true;
            this.evacCountdown = 30;

            const banner = document.getElementById('evac-hud-banner');
            if (banner) banner.classList.remove('hidden');

            if (window.soundManager && typeof window.soundManager.playEvacAlarm === 'function') {
                window.soundManager.playEvacAlarm();
            }

            const center = this.arenaSize / 2;
            const padX = center;
            const padY = center;

            if (!this.helipad) {
                this.helipad = this.add.image(padX, padY, 'helipad_zone');
                this.helipad.setDepth(2);
                this.helipad.setScale(1.2);
                this.tweens.add({
                    targets: this.helipad,
                    scaleX: 1.35,
                    scaleY: 1.35,
                    alpha: 0.7,
                    yoyo: true,
                    repeat: -1,
                    duration: 700
                });
            }

            this.cameras.main.flash(500, 46, 204, 113);
            this.showDamageText(this.player.x, this.player.y - 60, '🚁 ЭВАКУАЦИЯ! БОРТ «9 ЖИЗНЕЙ» НА ПОДХОДЕ! 🚁', '#2ecc71');
        } catch (err) {
            console.error('Evacuation sequence error:', err);
        }
    }

    executeHelicopterRescue() {
        if (this.evacCompleted) return;
        this.evacCompleted = true;

        try {
            const banner = document.getElementById('evac-hud-banner');
            if (banner) banner.classList.add('hidden');

            // Immunity and pause game battle
            this.invulnerableTimer = 999999;
            this.isDashing = false;
            this.pauseGame();

            // Play cinematic in-game mini video ending cutscene!
            if (window.uiManager && typeof window.uiManager.playEndingCutscene === 'function') {
                window.uiManager.playEndingCutscene(() => {
                    this.triggerVictory();
                });
            } else {
                this.triggerVictory();
            }
        } catch (err) {
            console.error('Rescue execution error:', err);
            this.triggerVictory();
        }
    }

    triggerVictory() {
        this.isGameOver = true;
        this.pauseGame();

        const vig = document.getElementById('damage-vignette');
        if (vig) vig.classList.remove('active', 'low-hp-pulse');

        if (window.uiManager) {
            if (typeof window.uiManager.recordRunKills === 'function') {
                window.uiManager.recordRunKills(this.runKillsByType);
            }
            if (this.isHardcoreHero) {
                window.uiManager.hardcoreVictory = true;
            }
            window.uiManager.showVictoryModal();
        }
    }

    resumeEndlessMode() {
        this.isEndlessMode = true;
        this.isGameOver = false;
        this.evacCompleted = true;
        this.invulnerableTimer = 2500;
        this.player.setAlpha(1);
        if (this.playerShadow) this.playerShadow.setAlpha(0.65);
        this.player.setScale(1);

        if (this.chopper) {
            this.chopper.destroy();
            this.chopper = null;
        }
        if (this.chopperRotor) {
            this.chopperRotor.destroy();
            this.chopperRotor = null;
        }
        if (this.chopperShadow) {
            this.chopperShadow.destroy();
            this.chopperShadow = null;
        }
        if (this.chopperDownwash) {
            this.chopperDownwash.destroy();
            this.chopperDownwash = null;
        }

        this.resumeGame();
        if (window.soundManager) window.soundManager.startMusic();

        this.showDamageText(this.player.x, this.player.y - 50, '⚔️ БЕСКОНЕЧНЫЙ РЕЖИМ! ⚔️', '#ffd700');
    }
}

window.GameScene = GameScene;
window.BootScene = BootScene;
