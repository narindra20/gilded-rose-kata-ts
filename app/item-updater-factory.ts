import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassesUpdater } from './backstage-passes-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED_PREFIX = 'Conjured';

const NORMAL_RATE = 1;
const CONJURED_RATE = 2;

export class ItemUpdaterFactory {
  private readonly normal: ItemUpdater = new DegradingItemUpdater(NORMAL_RATE);
  private readonly conjured: ItemUpdater = new DegradingItemUpdater(CONJURED_RATE);
  private readonly agedBrie: ItemUpdater = new AgedBrieUpdater();
  private readonly sulfuras: ItemUpdater = new SulfurasUpdater();
  private readonly backstagePasses: ItemUpdater = new BackstagePassesUpdater();

  updaterFor(item: Item): ItemUpdater {
    if (item.name.indexOf(CONJURED_PREFIX) === 0) {
      return this.conjured;
    }

    switch (item.name) {
      case AGED_BRIE:
        return this.agedBrie;
      case SULFURAS:
        return this.sulfuras;
      case BACKSTAGE_PASSES:
        return this.backstagePasses;
      default:
        return this.normal;
    }
  }
}
