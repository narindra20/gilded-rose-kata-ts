import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

export class ConjuredItemUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    this.degrade(item);
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.degrade(item);
  }

  private degrade(item: Item): void {
    this.decreaseQuality(item);
    this.decreaseQuality(item);
  }
}
