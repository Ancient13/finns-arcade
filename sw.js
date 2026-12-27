// Finn's Arcade Service Worker
const CACHE = 'finns-arcade-v11';
const BASE = '/finns-arcade/';
const ASSETS = [
  BASE,
  BASE + 'index.html',
  BASE + 'leaderboard.html',
  BASE + 'leaderboard.js',
  BASE + 'apple-catch.html',
  BASE + 'appleman-shooter.html',
  BASE + 'batman-shooter.html',
  BASE + 'block-blaster.html',
  BASE + 'cupcake-hide.html',
  BASE + 'cupcake-vs-nightmare.html',
  BASE + 'dino-hide.html',
  BASE + 'fnaf-block-shooter.html',
  BASE + 'fnaf-turret-defense.html',
  BASE + 'fnaf4-3d.html',
  BASE + 'fnaf4-3p.html',
  BASE + 'fnaf4-run.html',
  BASE + 'foxy-closet.html',
  BASE + 'freddy-space.html',
  BASE + 'haunted-cupcake.html',
  BASE + 'helpy-run.html',
  BASE + 'mangle-dino.html',
  BASE + 'mangle-shooter.html',
  BASE + 'mr-cupcake-3d.html',
  BASE + 'nightmare-bonnie-blast.html',
  BASE + 'nightmare-shooter.html',
  BASE + 'puppet-box.html',
  BASE + 'puppet-chase-fp.html',
  BASE + 'puppet-chase.html',
  BASE + 'puppet-shooter.html',
  BASE + 'turret-battle.html',
  BASE + 'turret-block-blast.html',
  BASE + 'five-nights-peppys.html',
  BASE + 'airlock.html',
  BASE + 'alien-invasion-experiments.html',
  BASE + 'axolotl-sushi-chef.html',
  BASE + 'balloon-siege.html',
  BASE + 'beetle-beats.html',
  BASE + 'block-bot-fortress.html',
  BASE + 'block-mission.html',
  BASE + 'body-tycoon.html',
  BASE + 'bolt-vs-the-cinder-fiend.html',
  BASE + 'bread-island.html',
  BASE + 'bread-man.html',
  BASE + 'brick-alien.html',
  BASE + 'brick-assault-serpent-siege.html',
  BASE + 'cable-car-climb.html',
  BASE + 'chatty-the-game.html',
  BASE + 'chopper-heroes.html',
  BASE + 'circle-guard.html',
  BASE + 'compliment-world.html',
  BASE + 'computer-bot-tycoon.html',
  BASE + 'creepy-hotel-2-movie.html',
  BASE + 'creepy-sushi.html',
  BASE + 'crusher-tram.html',
  BASE + 'cube-breakout.html',
  BASE + 'cute-bot-tycoon.html',
  BASE + 'deep-secret.html',
  BASE + 'defend-the-dead-fish.html',
  BASE + 'drum-jam.html',
  BASE + 'endless-train.html',
  BASE + 'fighter-jet-strike.html',
  BASE + 'finns-tower-defense.html',
  BASE + 'five-nights-at-the-emoji-diner.html',
  BASE + 'flatten-town.html',
  BASE + 'flying-fortress.html',
  BASE + 'Food%20Night%20Watch.html',
  BASE + 'freddys-hideout.html',
  BASE + 'french-hot-dog-frenzy.html',
  BASE + 'friendly-bomber-5d.html',
  BASE + 'ghost-in-the-dark.html',
  BASE + 'giant-dino.html',
  BASE + 'halloween-ship.html',
  BASE + 'helsinki-night-train.html',
  BASE + 'hide-from-the-villager.html',
  BASE + 'hide-from-the-wave.html',
  BASE + 'homeland-rebuild.html',
  BASE + 'hum-isle.html',
  BASE + 'japan-tycoon.html',
  BASE + 'juice-box-rescue.html',
  BASE + 'kitten-boss-battle.html',
  BASE + 'kitten-catch.html',
  BASE + 'kitten-shooter.html',
  BASE + 'lava-rain-run.html',
  BASE + 'leftover-pup.html',
  BASE + 'missile-boss-3d.html',
  BASE + 'monorail-defender.html',
  BASE + 'monorail-tycoon.html',
  BASE + 'monster-mogg-smash.html',
  BASE + 'mr-cupcake.html',
  BASE + 'nibs-heist-games.html',
  BASE + 'night-watch-3d.html',
  BASE + 'night-watch-flashlight.html',
  BASE + 'open-hands.html',
  BASE + 'outback-tycoon.html',
  BASE + 'patu-night-watch-practice.html',
  BASE + 'patu-night-watch.html',
  BASE + 'patus-library-run.html',
  BASE + 'penguin-vs-the-box-3d.html',
  BASE + 'penguin-vs-the-box.html',
  BASE + 'plane-defender.html',
  BASE + 'planet-killer-2.html',
  BASE + 'planet-killer.html',
  BASE + 'rebuild.html',
  BASE + 'reef-rescue.html',
  BASE + 'road-defender.html',
  BASE + 'robot-defender.html',
  BASE + 'robot-tycoon.html',
  BASE + 'satellite-smash.html',
  BASE + 'serpent-guard.html',
  BASE + 'ship-defender.html',
  BASE + 'skerry-run.html',
  BASE + 'sky-clash.html',
  BASE + 'skybolt.html',
  BASE + 'snow-buddy.html',
  BASE + 'snowman-guard.html',
  BASE + 'spot-the-lion.html',
  BASE + 'sprocket-skies-10.html',
  BASE + 'sprocket-skies-11.html',
  BASE + 'sprocket-skies-12.html',
  BASE + 'sprocket-skies-2.html',
  BASE + 'sprocket-skies-3.html',
  BASE + 'sprocket-skies-4.html',
  BASE + 'sprocket-skies-5.html',
  BASE + 'sprocket-skies-6.html',
  BASE + 'sprocket-skies-7.html',
  BASE + 'sprocket-skies-8.html',
  BASE + 'sprocket-skies-9.html',
  BASE + 'sprocket-skies.html',
  BASE + 'super-drill.html',
  BASE + 'sushi-aliens-escape-pod.html',
  BASE + 'sushi-fish-feeder.html',
  BASE + 'sushi-night-watch.html',
  BASE + 'sushi-roll-rush.html',
  BASE + 'sushi-station-horror.html',
  BASE + 'sushi-train-terror.html',
  BASE + 'sushi-tycoon.html',
  BASE + 'taskleto-stomps-finland.html',
  BASE + 'the-golden-fish.html',
  BASE + 'town-defender.html',
  BASE + 'train-defender.html',
  BASE + 'trapped.html',
  BASE + 'twisted-ones.html',
  BASE + 'ultimate-custom-night.html',
  BASE + 'zappo-island.html',
  BASE + 'manifest.json',
  BASE + 'icon-192.png',
  BASE + 'icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first for HTML & JS (always get latest code, fall back to cache if offline)
// Cache-first for images (they never change)
self.addEventListener('fetch', e => {
  const url = e.request.url;
  const isImage = /\.(png|jpg|jpeg|gif|webp|ico|svg)(\?|$)/i.test(url);

  if (isImage) {
    // Cache-first: images don't change
    e.respondWith(
      caches.match(e.request)
        .then(cached => cached || fetch(e.request).then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
          return res;
        }))
    );
  } else {
    // Network-first: always try to get the latest HTML/JS, fall back to cache offline
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
          return res;
        })
        .catch(() => caches.match(e.request)
          .then(cached => cached || caches.match(BASE + 'index.html'))
        )
    );
  }
});
