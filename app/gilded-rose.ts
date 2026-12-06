import type { ItemUpdater } from './item-updater';
import { SulfurasUpdater } from './sulfuras-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassesUpdater } from './backstage-passes-updater';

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

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updateItem(item);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    const updater = this.updaterFor(item);
    if (updater) {
      updater.update(item);
      return;
    }

    this.updateQualityForTheDay(item);
    this.decreaseSellIn(item);
    if (this.isExpired(item)) {
      this.updateQualityOnceExpired(item);
    }
  }

  private updaterFor(item: Item): ItemUpdater | null {
    if (item.name === SULFURAS) {
      return new SulfurasUpdater();
    }

    if (item.name === AGED_BRIE) {
      return new AgedBrieUpdater();
    }

    if (item.name === BACKSTAGE_PASSES) {
      return new BackstagePassesUpdater();
    }

    return null;
  }

  private updateQualityForTheDay(item: Item): void {
    this.decreaseQuality(item);
  }

  private decreaseSellIn(item: Item): void {
    item.sellIn = item.sellIn - 1;
  }

  private updateQualityOnceExpired(item: Item): void {
    this.decreaseQuality(item);
  }

  private decreaseQuality(item: Item): void {
    if (item.quality > MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }

  private isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }
}
