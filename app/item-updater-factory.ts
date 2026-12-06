import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassesUpdater } from './backstage-passes-updater';
import { ConjuredItemUpdater } from './conjured-item-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED_PREFIX = 'Conjured';

export class ItemUpdaterFactory {
  private readonly normal: ItemUpdater = new NormalItemUpdater();
  private readonly agedBrie: ItemUpdater = new AgedBrieUpdater();
  private readonly sulfuras: ItemUpdater = new SulfurasUpdater();
  private readonly backstagePasses: ItemUpdater = new BackstagePassesUpdater();
  private readonly conjured: ItemUpdater = new ConjuredItemUpdater();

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
