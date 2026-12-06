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
const BACKSTAGE_DOUBLE_INCREASE_THRESHOLD = 11;
const BACKSTAGE_TRIPLE_INCREASE_THRESHOLD = 6;

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updateQualityForTheDay(item);
      this.decreaseSellIn(item);
      if (this.isExpired(item)) {
        this.updateQualityOnceExpired(item);
      }
    }

    return this.items;
  }

  private updateQualityForTheDay(item: Item): void {
    if (item.name != AGED_BRIE && item.name != BACKSTAGE_PASSES) {
      if (item.name != SULFURAS) {
        this.decreaseQuality(item);
      }
    } else {
      if (item.quality < MAX_QUALITY) {
        item.quality = item.quality + 1;
        if (item.name == BACKSTAGE_PASSES) {
          if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
            this.increaseQuality(item);
          }
          if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
            this.increaseQuality(item);
          }
        }
      }
    }
  }

  private decreaseSellIn(item: Item): void {
    if (item.name != SULFURAS) {
      item.sellIn = item.sellIn - 1;
    }
  }

  private updateQualityOnceExpired(item: Item): void {
    if (item.name != AGED_BRIE) {
      if (item.name != BACKSTAGE_PASSES) {
        if (item.name != SULFURAS) {
          this.decreaseQuality(item);
        }
      } else {
        item.quality = MIN_QUALITY;
      }
    } else {
      this.increaseQuality(item);
    }
  }

  private increaseQuality(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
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
