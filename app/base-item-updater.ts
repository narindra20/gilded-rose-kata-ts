import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';

export const MIN_QUALITY = 0;
const MAX_QUALITY = 50;

export abstract class BaseItemUpdater implements ItemUpdater {
  update(item: Item): void {
    this.updateQualityForTheDay(item);
    this.decreaseSellIn(item);
    if (item.sellIn < 0) {
      this.updateQualityOnceExpired(item);
    }
  }

  protected abstract updateQualityForTheDay(item: Item): void;

  protected abstract updateQualityOnceExpired(item: Item): void;

  protected decreaseSellIn(item: Item): void {
    item.sellIn = item.sellIn - 1;
  }

  protected increaseQuality(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  protected decreaseQuality(item: Item): void {
    if (item.quality > MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }
}
