import { ready } from './site.js';

// every project, in the order they are shown. A project with a page of its own has an address ending in its name
export const projects = [
  { slug: 'store-themes', draft: true, name: 'Store Themes', line: 'Two online stores, redesigned from scratch', address: '/projects/store-themes/', text: "I redesigned two stores and wrote a custom theme for each one. They load faster, they work well on a phone, and they're a lot easier to update." },
  { slug: 'sale-manager', name: 'Sale Manager', line: 'Store wide sales that start and stop on their own', address: '/projects/sale-manager/', text: "I can put hundreds of products on sale at once. The discount shows right on the product page, and the prices go back on their own when it's over. It's in daily use." },
  { slug: 'review-sharer', name: 'Review Sharer', line: 'One good review, shared with every store', address: '/projects/review-sharer/', text: 'When someone reviews a product on one store, the other stores that sell the same thing get that review too, and nobody has to copy it over.' },
  { slug: 'analytics-tool', name: 'Analytics Tool', line: 'More out of the numbers you already have', address: '/projects/analytics-tool/', text: "It puts store, web and social numbers side by side, so I don't have to jump between dashboards to see what's working. It's still growing." },
  { slug: 'hue-tv-sync', name: 'Hue TV Sync', line: 'Living room lights that follow the movie', address: '/projects/#hue-tv-sync', text: 'I wanted movie nights to feel a bit more cinematic. The app reads a tiny copy of the TV screen and sends the colours to the Philips Hue lights around it, many times a second, so an explosion lights up the whole room.' },
  { slug: 'knee-jar', name: 'Knee Jar', line: 'Dark, experimental electronic music', address: '/projects/#knee-jar', text: "This is the name I make music under. It's experimental electronic stuff, on the dark and ambient side, and I follow whatever sounds good." },
  { slug: 'the-game', name: 'The game', line: 'Big battles and strategy, built in Unity', address: '/projects/#the-game', text: "You run big battles with a lot of moving parts at once, which, now that I think about it, isn't that far from my day job. The first build is done and a few people I know are testing it." },
].filter(ready);
