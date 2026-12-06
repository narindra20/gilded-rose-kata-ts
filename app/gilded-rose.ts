import type { ItemUpdater } from './item-updater';
import { SulfurasUpdater } from './sulfuras-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassesUpdater } from './backstage-passes-updater';
import { NormalItemUpdater } from './normal-item-updater';

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updaterFor(item).update(item);
    }

    return this.items;
  }

  private updaterFor(item: Item): ItemUpdater {
    if (item.name === SULFURAS) {
      return new SulfurasUpdater();
    }

    if (item.name === AGED_BRIE) {
      return new AgedBrieUpdater();
    }

    if (item.name === BACKSTAGE_PASSES) {
      return new BackstagePassesUpdater();
    }

    return new NormalItemUpdater();
  }
}
